import {notFound} from "next/navigation";
import CreativeEditorialProject from "@/components/CreativeEditorialProject";
import {creativeProjects,getCreativeProject} from "@/data/creativeProjects";

export function generateStaticParams(){
  return creativeProjects.map(({slug})=>({slug}));
}
export async function generateMetadata({params}){
  const {slug}=await params;
  const project=getCreativeProject(slug);
  if(!project)return {title:"Creative Work"};
  return {title:`${project.title} | Creative Work`,description:project.intro,alternates:{canonical:`/creative/${slug}`}};
}
export default async function CreativeProjectPage({params}){
  const {slug}=await params;
  const project=getCreativeProject(slug);
  if(!project)notFound();
  const index=creativeProjects.findIndex(p=>p.slug===slug);
  const next=creativeProjects[(index+1)%creativeProjects.length];
  return <CreativeEditorialProject project={project} next={next}/>;
}
