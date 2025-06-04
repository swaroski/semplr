// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/dashboard/:path*",
  // remove "/generate-logo" here so that GET /generate-logo stays public
  "/logo-pro/:path*",
  "/api/create-checkout-session",
  "/api/ai-logo-model",        // protect the POST endpoint
  "/api/ai-logo-model/:path*", // protect any sub-paths (if you ever add them)
]);

const isPublicRoute = createRouteMatcher([
  "/api/stripe/webhook/:path*",
  "/api/clerk-webhook/:path*",
]);

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;
  console.log(">>> middleware sees path:", pathname);

  if (isPublicRoute(req)) {
    console.log("⚪ [middleware] public route, skipping auth:", pathname);
    return;
  }

  if (isProtectedRoute(req)) {
    console.log("🔒 [middleware] protecting:", pathname);
    try {
      await auth.protect();
      console.log("✅ [middleware] auth.protect() passed for:", pathname);
    } catch (err) {
      console.error("❌ [middleware] auth.protect() failed for:", pathname, err);
    }
  } else {
    console.log("⚪ [middleware] not protected (public) path:", pathname);
  }
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    // do NOT include "/generate-logo" here
    "/logo-pro/:path*",
    "/api/create-checkout-session",
    "/api/stripe/webhook/:path*",
    "/api/clerk-webhook/:path*",
    "/api/ai-logo-model",
    "/api/ai-logo-model/:path*",
  ],
};
