import {notFound} from 'next/navigation';
import {allStories} from '../../../lib/stories';
import Reader from '../../../components/Reader';
export function generateStaticParams(){return allStories.map(s=>({id:s.id}))}
export default async function StoryPage({params}){const {id}=await params;const story=allStories.find(s=>s.id===id);if(!story)notFound();return <Reader story={story}/>}
