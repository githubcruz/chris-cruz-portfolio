import {notFound} from "next/navigation";
import CreativeEditorialProject from "@/components/CreativeEditorialProject";
import {creativeProjects,getCreativeProject} from "@/data/creativeProjects";
import {getCreativeCover,getCreativeProjectsInEditorialOrder} from "@/data/creativeEditorial";

export function generateStaticParams(){
  return creativeProjects.map(({slug})=>({slug}));
}
export async function generateMetadata({params}){
  const {slug}=await params;
  const project=getCreativeProject(slug);
  if(!project)return { title: "Page Not Found", description: "This portfolio page does not exist.", robots: { index: false, follow: false }, openGraph: null, twitter: null };
  const title = `${project.title} | Creative Work`;
  const url = `/creative/${slug}`;
  const cover = getCreativeCover(slug);
  const images = cover ? [{url:cover.src,alt:cover.alt || project.title,...(cover.width && cover.height ? {width:cover.width,height:cover.height} : {})}] : [];
  return {title,description:project.intro,alternates:{canonical:url},openGraph:{title:`${title} | Chris Cruz`,description:project.intro,url,images},twitter:{card:"summary_large_image",title:`${title} | Chris Cruz`,description:project.intro,images:images.map(image=>image.url)}};
}
export default async function CreativeProjectPage({params}){
  const {slug}=await params;
  const project=getCreativeProject(slug);
  if(!project)notFound();
  const ordered=getCreativeProjectsInEditorialOrder(creativeProjects);
  const index=ordered.findIndex(p=>p.slug===slug);
  const next=ordered[(index+1)%ordered.length];
  return <CreativeEditorialProject project={project} next={next}/>;
}
