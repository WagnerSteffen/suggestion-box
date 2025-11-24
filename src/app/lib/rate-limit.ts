import { NextRequest } from "next/server";

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

const store: RateLimitStore = {};

export function rateLimit(ip: string): { success: boolean; remaining: number } {
  const now = Date.now();
  const maxRequests = parseInt(process.env.RATE_LIMIT_MAX || "5");
  const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW || "3600000");

  if (!store[ip] || now > store[ip].resetTime) {
    store[ip] = {
      count: 1,
      resetTime: now + windowMs,
    };
    return { success: true, remaining: maxRequests - 1 };
  }

  if (store[ip].count >= maxRequests) {
    return { success: false, remaining: 0 };
  }

  store[ip].count++;
  return { success: true, remaining: maxRequests - store[ip].count };
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");

  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  if (realIp) {
    return realIp;
  }

  return "unknown";
}
