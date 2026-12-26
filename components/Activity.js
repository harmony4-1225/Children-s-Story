import Link from 'next/link';
export default function Activity({story}) {
 const a=story.activity;
 if(!a) return null;
 return <section className="activity" aria-labelledby="activity-title">
  <span className="eyebrow">함께 듣고 · 읽고 · 생각하고 · 만들어요</span>
  <h2 id="activity-title">이야기와 함께 놀아요</h2>
  <p className="activity-intro">{story.age} · 아이의 속도에 맞춰 즐겁게 함께해 주세요.</p>
  <div className="activity-grid">
   <article><h3>🎧 1. 동화 듣기</h3><p>위의 동화 듣기 재생 버튼을 누르면 시범 낭독을 들을 수 있어요.</p><p className="activity-hint">AI로 만든 한국어 음성입니다. 발음과 내용은 검토 중이에요.</p></article>
   <article><h3>🗣️ 2. 소리 내어 읽기</h3><p className="practice">“{a.read}”</p><ol>{(a.readSteps||['천천히 듣고 자신의 속도로 따라 읽어요.']).map((step,i)=><li key={i}>{step}</li>)}</ol><p className="activity-hint">정확성보다 편안하게 말하는 즐거움을 먼저 느껴 보세요.</p></article>
   <article><h3>💛 3. 생각과 마음 나누기</h3><ul>{(a.thoughts||[a.question]).map((q,i)=><li key={i}>{q}</li>)}</ul><p className="activity-hint">{a.caregiver||'정답을 요구하지 말고 아이의 말을 들어 주세요.'}</p></article>
   <article><h3>✨ 4. 이야기 바꾸어 짓기</h3><p>{a.creative}</p><Link className="activity-link" href={'/create?from='+encodeURIComponent(story.id)+'&page=2'}>내 이야기로 바꾸기 →</Link></article>
   <article><h3>🎵 5. 동시 읽고 낭송하기</h3>{a.poemTitle&&<h4>{a.poemTitle}</h4>}<p className="poem">{a.poem}</p><p className="activity-hint">{a.poemGuide||'한 줄씩 천천히 읽거나 손짓으로 표현해 보세요.'}</p><small>이 동시는 활동을 위해 새로 쓴 예시입니다.</small></article>
   <article><h3>🌱 함께 해 보기</h3><p>{a.practice}</p></article>
  </div>
 </section>
}
