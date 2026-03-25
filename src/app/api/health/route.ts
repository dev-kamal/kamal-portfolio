import { NextResponse } from "next/server";

import { env } from "@/lib/env";
import { siteConfig } from "@/lib/site";

export async function GET() {
  return NextResponse.json({
    owner: env.PORTFOLIO_OWNER,
    site: siteConfig.name,
    status: "ok",
    timestamp: new Date().toISOString(),
  });
}
