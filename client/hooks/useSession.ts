import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';

type SessionData = {
  success: boolean;
  name?: string;
  image?: string;
};

export function useSession() {
  return useQuery({
    queryKey: ['checksignedin'],
    queryFn: async () => {
      const response = await api.get<SessionData>('/api/checkvalidsession');
      return response.data;
    },
    staleTime: 10000 * 60 * 10,
  });
}
