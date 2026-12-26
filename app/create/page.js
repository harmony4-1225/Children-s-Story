import Creator from '../../components/Creator';
import {allStories} from '../../lib/stories';
export const metadata={title:'내가 만드는 동화 | 도담도담 동화나라'};
export default async function CreatePage({searchParams}){const params=await searchParams;const story=allStories.find(s=>s.id===params.from);const requested=Number(params.page);const selectedPage=Number.isInteger(requested)&&requested>=0&&story&&requested<story.pages.length?requested:0;return <Creator sourceStory={story||null} selectedPage={selectedPage}/>}
