import { NextResponse } from "next/server";

const publicRoutes = ["/", "/products", "/categories", "/about", "/contact", "/help", "/terms", "/privacy", "/verification"];
const authRoutes = ["/auth/login", "/auth/register"];

function getSessionCookie(request) {
  const cookies = request.cookies;
  // Check all possible Better-Auth cookie names
  for (const [name, value] of cookies) {
    if (name.includes("session") && value) {
      return true;
    }
  }
  return false;
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const isLoggedIn = getSessionCookie(request);

  // Auth pages (login/register) - redirect to dashboard if already logged in
  if (authRoutes.some((route) => pathname.startsWith(route))) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // Dashboard routes - require login
  if (pathname.startsWith("/dashboard")) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  // Checkout/payment - require login
  if (pathname === "/checkout" || pathname === "/payment-success") {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  return NextResponse.next();
}

module.exports = (app, collections) => {
  // মিডলওয়্যারটি সরিয়ে ফেলুন যদি এই রাউটের জন্য অথেন্টিকেশন বাধ্যতামূলক না হয়
  app.get("/api/users/profile", async (req, res) => {
    try {
      const email = req.query.email;
      if (!email) {
        return res
          .status(400)
          .json({ success: false, message: "Email is required" });
      }

      const user = await collections.usersCollection.findOne({ email });
      if (user) {
        res.json({ success: true, user });
      } else {
        res.status(404).json({ success: false, message: "User not found" });
      }
    } catch (error) {
      res.status(500).json({ success: false, message: "Server Error" });
    }
  });
};

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
