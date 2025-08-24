import { NextRequest, NextResponse } from "next/server";

// Guard type
export type Guard = (req: NextRequest) => Promise<boolean> | boolean;

// Example guard: check token from headers
export const TokenGuard: Guard = (req) => {
  const token = req.headers.get("authorization");
  return token === "Bearer my-secret-token"; // static token for demo
};

// Guard executor (like @UseGuards in NestJS)
export function withGuards(
  handler: (req: NextRequest) => Promise<NextResponse> | NextResponse,
  guards: Guard[]
) {
  return async (req: NextRequest) => {
    for (const guard of guards) {
      const allowed = await guard(req);
      if (!allowed) {
        return NextResponse.json(
          { message: "Forbidden – Guard check failed" },
          { status: 403 }
        );
      }
    }
    return handler(req);
  };
}
