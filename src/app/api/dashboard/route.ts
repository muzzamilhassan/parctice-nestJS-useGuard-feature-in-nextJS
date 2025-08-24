import { NextResponse } from "next/server";
import { withGuards, TokenGuard } from "@/lib/guards";

// Real handler
async function handler() {
  return NextResponse.json({ message: "Welcome to protected dashboard!" });
}
  
// Apply guard
export const GET = withGuards(handler, [TokenGuard]);
