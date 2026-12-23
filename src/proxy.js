import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: await headers(), // headers containing the user's session token
  });
  if (!session) {
    return NextResponse.redirect(new URL("/signUp", request.url));
  }
}

export const config = {
  matcher: [
    "/all-facilities/:path",
    "/my-bookings",
    "/add-facilities",
    "/manage-facilities",
  ],
};
