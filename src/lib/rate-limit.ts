import { NextRequest } from "next/server";

interface RateLimitResult {
    success: boolean;
    remaining: number;
}

const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const WINDOW_SIZE = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 10;

export function rateLimit(ip: string): RateLimitResult {
    const now = Date.now();
    const record = rateLimitMap.get(ip);

    if (!record) {
        rateLimitMap.set(ip, { count: 1, lastReset: now });
        return { success: true, remaining: MAX_REQUESTS - 1 };
    }

    if (now - record.lastReset > WINDOW_SIZE) {
        record.count = 1;
        record.lastReset = now;
        return { success: true, remaining: MAX_REQUESTS - 1 };
    }

    if (record.count >= MAX_REQUESTS) {
        return { success: false, remaining: 0 };
    }

    record.count += 1;
    return { success: true, remaining: MAX_REQUESTS - record.count };
}

export function getClientIp(req: NextRequest): string {
    const forwardedFor = req.headers.get("x-forwarded-for");
    if (forwardedFor) {
        return forwardedFor.split(",")[0].trim();
    }
    return "127.0.0.1";
}
