import { NextResponse } from "next/server";
import { withGuards, AuthGuard } from "@/lib/guards";

async function handler() {
  return NextResponse.json({ message: "You passed the guard!" });
}

export const GET = withGuards(handler, [AuthGuard]);
