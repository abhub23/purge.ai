import axios from 'axios';
import { AppError } from '../../lib/errors.js';

const REQUEST_TIMEOUT = 25_000;
const MAX_DIFF_BYTES = 6 * 1024 * 1024;
const MAX_LINES_PER_FILE = 400;

export type PrRef = {
  owner: string;
  repo: string;
  number: number;
};

export type DiffLine = {
  kind: 'add' | 'del' | 'context';
  oldNo: number | null;
  newNo: number | null;
  text: string;
};

export type DiffHunk = {
  header: string;
  lines: DiffLine[];
};

export type ReviewFile = {
  path: string;
  status: string;
  additions: number;
  deletions: number;
  hunks: DiffHunk[];
};

export function parsePrUrl(input: string): PrRef | null {
  const match = input
    .trim()
    .match(/^https?:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/pull\/(\d+)(?:[/?#].*)?$/i);
  if (!match) return null;
  return { owner: match[1], repo: match[2], number: Number(match[3]) };
}

async function fetchPullDiff({ owner, repo, number }: PrRef): Promise<string> {
  try {
    const response = await axios.get<string>(
      `https://github.com/${owner}/${repo}/pull/${number}.diff`,
      {
        responseType: 'text',
        transformResponse: [(data) => data],
        timeout: REQUEST_TIMEOUT,
        maxContentLength: MAX_DIFF_BYTES,
        maxRedirects: 5,
        headers: { 'User-Agent': 'purgeai-diff-viewer' },
      }
    );
    const data = typeof response.data === 'string' ? response.data : '';
    if (!data.includes('diff --git ')) {
      throw new AppError(
        'Pull request not found, private, or has no diff. Only public PRs are supported.',
        404
      );
    }
    return data;
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new AppError('Pull request not found. It may be private or the link is wrong.', 404);
    }
    throw new AppError('Could not fetch the pull request diff from GitHub.', 502);
  }
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

async function fetchPrTitleAndAuthor(
  { owner, repo, number }: PrRef
): Promise<{ title: string; author: string } | null> {
  try {
    const response = await axios.get<string>(
      `https://github.com/${owner}/${repo}/pull/${number}`,
      {
        responseType: 'text',
        transformResponse: [(data) => data],
        timeout: REQUEST_TIMEOUT,
        maxContentLength: MAX_DIFF_BYTES,
        headers: { 'User-Agent': 'purgeai-diff-viewer' },
      }
    );
    const html = typeof response.data === 'string' ? response.data : '';
    const metaTag = html.match(/<meta[^>]+property=["']og:title["'][^>]*>/i)?.[0];
    const content = metaTag?.match(/content=["']([^"']*)["']/i)?.[1];
    if (!content) return null;
    const decoded = decodeHtmlEntities(content);
    const parsed = decoded.match(/^(.*) by ([A-Za-z0-9-]+) · Pull Request #\d+ · /);
    if (!parsed) return null;
    return { title: parsed[1].trim(), author: parsed[2] };
  } catch {
    return null;
  }
}

function parseUnifiedDiff(raw: string): ReviewFile[] {
  const files: ReviewFile[] = [];
  let current: ReviewFile | null = null;
  let oldNo = 0;
  let newNo = 0;

  for (const line of raw.replace(/\r\n/g, '\n').split('\n')) {
    if (line.startsWith('diff --git ')) {
      const match = line.match(/^diff --git a\/(.*?) b\/(.*)$/);
      const path = match ? match[2] : line.slice('diff --git '.length).trim();
      current = { path, status: 'modified', additions: 0, deletions: 0, hunks: [] };
      files.push(current);
      continue;
    }
    if (!current) continue;

    if (line.startsWith('new file mode')) {
      current.status = 'added';
      continue;
    }
    if (line.startsWith('deleted file mode')) {
      current.status = 'removed';
      continue;
    }
    if (line.startsWith('rename to ')) {
      current.path = line.slice('rename to '.length).trim();
      current.status = 'renamed';
      continue;
    }
    if (
      line.startsWith('index ') ||
      line.startsWith('--- ') ||
      line.startsWith('+++ ') ||
      line.startsWith('rename from ') ||
      line.startsWith('similarity index') ||
      line.startsWith('old mode') ||
      line.startsWith('new mode') ||
      line.startsWith('Binary files ') ||
      line === 'GIT binary patch'
    ) {
      continue;
    }

    const hunkMatch = line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (hunkMatch) {
      oldNo = Number(hunkMatch[1]);
      newNo = Number(hunkMatch[2]);
      current.hunks.push({ header: line, lines: [] });
      continue;
    }
    if (line.startsWith('\\')) continue;

    const hunk = current.hunks[current.hunks.length - 1];
    if (!hunk) continue;

    const marker = line[0];
    const text = line.slice(1);
    if (marker === '+') {
      hunk.lines.push({ kind: 'add', oldNo: null, newNo: newNo++, text });
      current.additions++;
    } else if (marker === '-') {
      hunk.lines.push({ kind: 'del', oldNo: oldNo++, newNo: null, text });
      current.deletions++;
    } else if (marker === ' ') {
      hunk.lines.push({ kind: 'context', oldNo: oldNo++, newNo: newNo++, text });
    }
  }

  return files;
}

function limitHunks(hunks: DiffHunk[], maxLines: number): DiffHunk[] {
  const result: DiffHunk[] = [];
  let count = 0;
  for (const hunk of hunks) {
    const remaining = maxLines - count;
    if (remaining <= 0) break;
    if (hunk.lines.length <= remaining) {
      result.push(hunk);
      count += hunk.lines.length;
    } else {
      result.push({ header: hunk.header, lines: hunk.lines.slice(0, remaining) });
      count = maxLines;
    }
  }
  return result;
}

async function loadPullSnapshot(ref: PrRef) {
  const { owner, repo, number } = ref;

  const [rawDiff, meta] = await Promise.all([
    fetchPullDiff(ref),
    fetchPrTitleAndAuthor(ref),
  ]);

  const parsedFiles = parseUnifiedDiff(rawDiff);
  const allFiles = parsedFiles.map((file) => ({
    ...file,
    hunks: limitHunks(file.hunks, MAX_LINES_PER_FILE),
  }));

  const additions = allFiles.reduce((sum, file) => sum + file.additions, 0);
  const deletions = allFiles.reduce((sum, file) => sum + file.deletions, 0);

  const pr = {
    url: `https://github.com/${owner}/${repo}/pull/${number}`,
    owner,
    repo,
    number,
    title: meta?.title ?? `Pull request #${number}`,
    author: meta?.author ?? 'unknown',
    additions,
    deletions,
    changedFiles: allFiles.length,
  };

  return { pr, allFiles };
}

export async function getPullRequestDiff(ref: PrRef) {
  const { pr, allFiles } = await loadPullSnapshot(ref);

  const files: ReviewFile[] = allFiles
    .filter((file) => file.hunks.length > 0)
    .map(({ path, status, additions, deletions, hunks }) => ({
      path,
      status,
      additions,
      deletions,
      hunks,
    }));

  return { pr, files };
}
