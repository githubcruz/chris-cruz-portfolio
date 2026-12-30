// The routing policy is kept separate from JWT verification so it can be unit tested.
const PUBLIC_PATHS = new Set(["/portfolio-access", "/favicon.ico", "/icon.svg", "/manifest.webmanifest"]);
const PUBLIC_RESUMES = new Set(["/Chris_Cruz_Product_Designer_ATS.pdf", "/Chris_Cruz_Visual_Designer_ATS.pdf"]);
export const NOT_FOUND_REWRITE = "/projects/__portfolio-not-found__";
// Root-level files and media directories are intentionally public (as before).
// Keep this set in sync when adding a root-level public asset.
const ASSET_ROOTS = ["/_next", "/photo", "/assets", "/videos"];
const MEDIA_ROOTS = ["/portfolio-media", "/creative-media", "/safeshare", "/icons"];
const ROOT_ASSETS = new Set([
 "/apple-icon.png", "/icon.png", "/robots.txt", "/sitemap.xml", "/llms.txt", "/llms-full.txt",
 "/band.svg", "/brand-mark-animated-bright.svg", "/brand-mark-animated.svg", "/brand-mark-preview.svg",
 "/card-back.png", "/card-back.svg", "/card-front.webp", "/chris-avatar.jpg",
 "/logo-hover-animated-bright.svg", "/logo-hover-animated-dark.svg", "/logo-hover-animated.svg", "/logo-hover.svg",
]);

function decodedPath(pathname) {
 try { return decodeURIComponent(pathname).toLowerCase(); } catch { return pathname.toLowerCase(); }
}

function isNamespace(pathname, root) {
 const path = decodedPath(pathname);
 return path === root || path.startsWith(root + "/");
}

export const isApiRoute = pathname => isNamespace(pathname, "/api");
export const isAdminRoute = pathname => isNamespace(pathname, "/admin");

export function portfolioRouteKind(pathname) {
 // Only the existing password endpoint is exempt; private namespaces take
 // precedence over file extensions, even if a request looks like an asset.
 if (pathname === "/api/portfolio-access" || pathname === "/api/portfolio-access/") return "access";
 if (isAdminRoute(pathname) || isApiRoute(pathname) ||
     isNamespace(pathname, "/project") || isNamespace(pathname, "/coming-soon")) return "private";
 if (PUBLIC_PATHS.has(pathname)) return "access";
 if (ROOT_ASSETS.has(pathname) || ASSET_ROOTS.some(root => pathname.startsWith(root + "/")) ||
     (MEDIA_ROOTS.some(root => pathname.startsWith(root + "/")) && /\.(?:ico|png|jpg|jpeg|webp|svg|woff2?|css|js|txt|xml|mp4)$/i.test(pathname))) return "asset";
 if (pathname === "/" || PUBLIC_RESUMES.has(pathname) ||
     /^\/(?:about|contact|resume|visual-design|product-design|projects|creative|lab)\/?$/.test(pathname) ||
     /^\/(?:projects|creative|lab)\/[^/]+\/?$/.test(pathname)) return "public";
 // Do not pass arbitrary unknown paths through to potentially private future
 // routes. Rewrite to an intentionally missing case slug, which uses notFound().
 return "not-found";
}

export function requiresPortfolioPassword(kind, passwordRequired) {
 return kind !== "access" && kind !== "asset" && (passwordRequired || kind === "private");
}
