// lib/guards.ts
import { NextRequest, NextResponse } from "next/server";

export type Guard = (req: NextRequest) => Promise<boolean> | boolean;

// Example guard: Check authentication
export const AuthGuard: Guard = async (req) => {
  const token = req.headers.get("authorization");
  return token === "Bearer secret-token"; // replace with real JWT/session check
};

// Guard executor
export function withGuards(
  handler: (req: NextRequest) => Promise<NextResponse>,
  guards: Guard[]
) {
  return async (req: NextRequest) => {
    for (const guard of guards) {
      const allowed = await guard(req);
      if (!allowed) {
        return NextResponse.json({ message: "Forbidden" }, { status: 403 });
      }
    }
    return handler(req);
  };
}
