import { clerkClient, clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);
const isProtectedRoute = createRouteMatcher(["/dashboard(.*)", "/profile", "/forum(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  // protect the protected routes
  if (isProtectedRoute(request)) {
    await auth.protect();
  }

  // Get user id from request
  // const { userId } = await auth();
});



export const config = {
  matcher: [
    // Match all pages except Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|webp|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always protect API routes
    "/(api|trpc)(.*)",
  ],
};