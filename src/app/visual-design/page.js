import RecruiterLanding from "@/components/RecruiterLanding";

export const metadata = {
  title: "Senior Visual Designer",
  description: "Chris Cruz — senior visual designer in the San Francisco Bay Area. Explore published Meta Blueprint visual systems, client brand identities, art direction, digital design and motion.",
  alternates: { canonical: "/visual-design" },
  openGraph: { title: "Chris Cruz | Senior Visual Designer", description: "Visual systems, brands, digital experiences and motion.", url: "/visual-design", images: [{url:"/portfolio-media/meta-blueprint-gallery.webp", alt:"Meta Blueprint visual design collection"}] },
  twitter: { card:"summary_large_image", title:"Chris Cruz | Senior Visual Designer", description:"Visual systems, brands, digital experiences and motion.", images:["/portfolio-media/meta-blueprint-gallery.webp"] },
};

export default function VisualDesignPage() {
  return <RecruiterLanding mode="visual"/>;
}
