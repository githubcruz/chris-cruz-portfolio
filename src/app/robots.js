export default function robots() {
 return {
  rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin", "/coming-soon"] }],
  sitemap: "https://www.chriscruz.tech/sitemap.xml",
 };
}
