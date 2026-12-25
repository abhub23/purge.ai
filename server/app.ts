import express from "express";
import "helmet";
import cors from "cors";
import { createRequire } from "node:module";
import type { RequestHandler } from "express";
import type { HelmetOptions } from "helmet";
import cookieParser from "cookie-parser";
import { toNodeHandler } from 'better-auth/node'
import { auth } from './lib/auth.js'
import { FRONTEND_URL, isProd } from "./lib/config.js";
import chat from './modules/chat/chat.routes.js';
import health from './modules/health/health.routes.js'
import checkValidSession from './modules/check-valid-session/check-valid-session.routes.js'
import orderPay from './modules/order-pay/order-pay.routes.js'
import verifyPay from './modules/verify-payment/verify-payment.routes.js'
import review from './modules/review/review.routes.js'

const app = express();
const helmet: (options?: HelmetOptions) => RequestHandler =
  createRequire(import.meta.url)("helmet");

app.use(cors({
  origin: isProd ? [FRONTEND_URL] : [FRONTEND_URL, /^http:\/\/(localhost|127\.0\.0\.1):\d+$/],
  credentials: true
}));

app.use(helmet())
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.set('trust proxy', 1);

app.all('/api/auth/{*any}', toNodeHandler(auth));
app.use(express.json());

app.use('/health', health)
app.use('/api/chat', chat)
app.use('/api/checkvalidsession', checkValidSession)
app.use('/api/orderpay', orderPay)
app.use('/api/verifypayment', verifyPay)
app.use('/api/review', review)

export default app;
