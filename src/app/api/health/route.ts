import { NextResponse } from "next/server";

/** Liveness probe for the frontend container (used by nginx/Docker healthchecks). */
export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "web",
    timestamp: new Date().toISOString(),
  });
}
