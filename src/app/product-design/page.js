import RecruiterLanding from "@/components/RecruiterLanding";

export const metadata = {
  title: "Senior Product Designer",
  description: "Chris Cruz — senior product designer in the San Francisco Bay Area. Explore reusable design systems, responsive digital experiences, interaction design and UX research.",
  alternates: { canonical: "/product-design" },
  openGraph: { title: "Chris Cruz | Senior Product Designer", description: "Design systems, interaction design and responsive digital experiences.", url: "/product-design", images: [{url:"/portfolio-media/meta-blueprint-gallery.webp", alt:"Meta Blueprint product and visual systems work"}] },
  twitter: { card:"summary_large_image", title:"Chris Cruz | Senior Product Designer", description:"Design systems, interaction design and responsive digital experiences.", images:["/portfolio-media/meta-blueprint-gallery.webp"] },
};

export default function ProductDesignPage() {
  return <RecruiterLanding mode="product"/>;
}
