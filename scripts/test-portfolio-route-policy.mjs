import assert from "node:assert/strict";
import {portfolioRouteKind, requiresPortfolioPassword, isAdminRoute, isApiRoute, NOT_FOUND_REWRITE} from "../src/lib/portfolioRoutePolicy.mjs";

const paths = {
 public: ["/", "/about", "/contact", "/resume", "/visual-design", "/product-design", "/projects", "/creative", "/lab", "/projects/meta-blueprint", "/creative/raices-real-estate", "/lab/dibs-marketplace", "/projects/unknown", "/creative/unknown/", "/lab/unknown", "/Chris_Cruz_Product_Designer_ATS.pdf", "/Chris_Cruz_Visual_Designer_ATS.pdf", NOT_FOUND_REWRITE],
 private: ["/admin", "/admin/login", "/admin/inquiries", "/admin/example.js", "/ADMIN", "/%61dmin/settings", "/api", "/api/admin/login", "/api/inquiries", "/api/contact", "/api/settings/example.txt", "/api/portfolio-access/anything", "/project", "/project/example", "/coming-soon"],
 access: ["/portfolio-access", "/api/portfolio-access", "/api/portfolio-access/", "/favicon.ico", "/icon.svg", "/manifest.webmanifest"],
 asset: ["/_next/static/chunk.js", "/photo/portrait.jpg", "/assets/example", "/videos/demo.mp4", "/creative-media/portfolio/example.webp", "/robots.txt", "/sitemap.xml", "/icon.png", "/safeshare/example.webp", "/portfolio-media/cover.webp", "/icons/example.svg", "/llms-full.txt", "/card-front.webp"],
 "not-found": ["/not-a-real-page", "/projects/meta-blueprint/old-link", "/new-unreviewed-route", "/new-unreviewed-route.js", "/creative-media/portfolio/README.md", "/portfolio-access/old-link", "/work"],
};
for (const [expected, list] of Object.entries(paths)) {
 for (const path of list) assert.equal(portfolioRouteKind(path), expected, path);
 assert.equal(requiresPortfolioPassword(expected, false), expected === "private", expected);
 assert.equal(requiresPortfolioPassword(expected, true), !["access","asset"].includes(expected), expected);
}
assert.ok(isAdminRoute("/%61dmin/login"));
assert.ok(isApiRoute("/api/inquiries"));
assert.ok(!isApiRoute("/apiary"));
console.log("PASS route classification, optional visitor gate, private namespaces and fail-closed unknown routes");
