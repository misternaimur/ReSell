/** @format */

import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

const { POST: authPOST, GET: authGET } = toNextJsHandler(auth);

const sessionDataCookiePattern =
  /^(?:__Secure-)?better-auth\.session_data(?:\.\d+)?$/;
const base64UrlPattern = /^[A-Za-z0-9_-]+$/;

function sanitizeSessionDataCookie(request) {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return request;

  const cookies = cookieHeader
    .split(";")
    .map((cookie) => cookie.trim())
    .filter(Boolean)
    .map((cookie) => {
      const separatorIndex = cookie.indexOf("=");
      if (separatorIndex === -1) return { name: cookie, value: "" };
      return {
        name: cookie.slice(0, separatorIndex),
        value: cookie.slice(separatorIndex + 1),
      };
    });

  const hasMalformedSessionDataCookie = cookies.some(
    ({ name, value }) =>
      sessionDataCookiePattern.test(name) &&
      !base64UrlPattern.test(decodeURIComponent(value)),
  );

  if (!hasMalformedSessionDataCookie) return request;

  const sanitizedCookieHeader = cookies
    .filter(({ name }) => !sessionDataCookiePattern.test(name))
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");

  const headers = new Headers(request.headers);
  if (sanitizedCookieHeader) headers.set("cookie", sanitizedCookieHeader);
  else headers.delete("cookie");

  return new Request(request, { headers });
}

export async function GET(request) {
  return authGET(sanitizeSessionDataCookie(request));
}

export async function POST(request) {
  return authPOST(sanitizeSessionDataCookie(request));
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
