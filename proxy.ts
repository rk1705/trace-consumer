import { NextRequest, NextResponse } from "next/server";

// Schützt /admin per HTTP Basic Auth (User beliebig, Passwort = ADMIN_PASSWORD).
export const config = {
  matcher: ["/admin/:path*"],
};

export function proxy(req: NextRequest) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return new NextResponse("ADMIN_PASSWORD ist nicht gesetzt.", { status: 500 });
  }

  const header = req.headers.get("authorization");
  if (header?.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const password = decoded.slice(decoded.indexOf(":") + 1);
      if (password === expected) return NextResponse.next();
    } catch {
      // fällt unten auf 401 durch
    }
  }

  return new NextResponse("Authentifizierung erforderlich.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Trace.health Admin"' },
  });
}
