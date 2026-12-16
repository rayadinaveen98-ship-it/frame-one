import {useEffect,useRef,useState} from 'react';
import curriculum from '../data/curriculum.v08b.json';
import './cinematic-workbench-preview.css';

/**
 * Gate B native-React design proof, not a learner-facing production route.
 * Activated only by ?workbench-preview=gate-b in src/main.tsx.
 * This component NEVER reads/writes the production learning bridge,
 * localStorage, IndexedDB, backup, audio, Android or project state.
 */
type Page='home'|'journey'|'lighting'|'editing'|'create'|'progress';
type LightDirection='front'|'side'|'back';
type ShotId='place'|'clock'|'person';
const chapterData=[
  {title:'Discover cinema',subtitle:'The language of moving pictures',ids:['why','history','units','genres','india']},
  {title:'Tell a human story',subtitle:'Character, conflict and consequence',ids:['story','script','acting','character','dialogue','showdonttell']},
  {title:'Learn visual language',subtitle:'Camera, light and composition',ids:['shot','camera','lighting','composition','movement','lenses','colour']},
  {title:'Sound and editing',subtitle:'How images and sound unfold in time',ids:['sound','editing','ambience','music','continuity','rhythm']},
  {title:'People behind a film',subtitle:'The people and choices behind a frame',ids:['crew','craft24','teams','pipeline']},
  {title:'Make your first film',subtitle:'From idea to your first finished scene',ids:['making','shotlist','shootscene','editminute','review']}
] as const;
const shotInfo:Record<ShotId,{title:string;code:string;observation:string}>={
  place:{title:'The empty stop',code:'01 · PLACE',observation:'Where are we? The location is the first information shown.'},
  clock:{title:'The clock',code:'02 · DETAIL',observation:'The clock becomes the first clue. Time may be important.'},
  person:{title:'The waiting person',code:'03 · CHARACTER',observation:'The character is introduced before we know where or when.'}
};
const lightNotes:Record<LightDirection,string>={
  front:'Front light tends to reveal facial detail because the surface faces the source.',
  side:'Side light creates a visible difference between the lit and shadowed sides.',
  back:'Back light can define an edge while leaving frontal features comparatively dark.'
};
const lessonById=new Map(curriculum.lessons.map(item=>[item.id,item]));
const lightingLesson=lessonById.get('lighting')!;
const editingLesson=lessonById.get('editing')!;

function ShotPicture({shot}:{shot:ShotId}){
  return <svg className="cw-shot-svg" viewBox="0 0 420 235" role="img" aria-label={shotInfo[shot].title+' illustrated frame'}>
    <rect width="420" height="235" fill="#17202a"/>
    {shot==='place'?<>
      <path d="M0 136h420v99H0z" fill="#40474b"/><path d="M0 172H420" stroke="#a19886" strokeWidth="2" strokeDasharray="20 11"/>
      <rect x="37" y="33" width="95" height="99" fill="#283945"/><path d="M53 44h21v23H53zm42 0h21v23H95zm-42 39h21v30H53zm42 0h21v30H95z" fill="#d7ae7c" opacity=".35"/>
      <rect x="186" y="98" width="194" height="8" fill="#d0b188"/><path d="M209 106v83m147-83v83" stroke="#d0b188" strokeWidth="5"/>
      <path d="M200 125h142l-11 11H211z" fill="#77858c"/><path d="M215 139h111m-97 1v22m81-22v22" stroke="#a6afb0" strokeWidth="4"/>
      <path d="M30 211h355" stroke="#8b8b7f" opacity=".35"/><circle cx="329" cy="51" r="22" fill="#d6ab72" opacity=".22"/>
    </>:shot==='clock'?<>
      <rect x="46" y="22" width="328" height="190" rx="4" fill="#34434b"/>
      <rect x="70" y="37" width="280" height="160" rx="2" fill="#1b2831"/>
      <circle cx="210" cy="118" r="80" fill="#d8d1bf"/><circle cx="210" cy="118" r="67" fill="none" stroke="#333d43" strokeWidth="2"/>
      {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;const x1=210+58*Math.sin(a),y1=118-58*Math.cos(a),x2=210+67*Math.sin(a),y2=118-67*Math.cos(a);return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#333d43" strokeWidth="2"/>})}
      <path d="M210 118v-45m0 45 29 16" fill="none" stroke="#26343c" strokeWidth="5" strokeLinecap="round"/><circle cx="210" cy="118" r="5" fill="#26343c"/>
    </>:<>
      <path d="M0 154h420v81H0z" fill="#3b4147"/><path d="M0 188h420" stroke="#a18f75" opacity=".6"/>
      <path d="M16 57h133v79H16z" fill="#26353e"/><path d="M182 115h170" stroke="#c7a777" strokeWidth="6"/>
      <path d="M201 119v83m141-83v83" stroke="#c7a777" strokeWidth="5"/>
      <ellipse cx="247" cy="77" rx="22" ry="26" fill="#b5987b"/><path d="M226 68q-4-35 21-35t23 34q-20-8-44 1" fill="#252e34"/>
      <path d="M227 107q20-14 40 0l18 73-73 1z" fill="#6a7d85"/><path d="M230 177v48m37-49v49" stroke="#232d34" strokeWidth="15"/>
      <path d="M229 119 208 162m58-43 16 43" stroke="#b5987b" strokeWidth="11" strokeLinecap="round"/>
    </>}
    <rect x="8" y="8" width="404" height="219" fill="none" stroke="#c89b65" strokeOpacity=".35"/>
  </svg>;
}

function LightingStage({direction,power,softness}:{direction:LightDirection;power:number;softness:number}){
  const shade=direction==='front'?.08:direction==='side'?.44:.78;
  const shadow=direction==='front'?.15:direction==='side'?.52:.82;
  return <div className="cw-light-stage">
    <svg viewBox="0 0 520 310" role="img" aria-label={'Illustrated facial light study: '+direction+' source, '+power+' percent power and '+softness+' percent edge softness'}>
      <defs>
        <linearGradient id="cw-face-fill" x1="0" x2="1"><stop offset="0%" stopColor="#d1aa84"/><stop offset="60%" stopColor="#a97b61"/><stop offset="100%" stopColor="#8e6458"/></linearGradient>
        <linearGradient id="cw-side-shadow"><stop offset="0%" stopColor="#111923" stopOpacity="0"/><stop offset="60%" stopColor="#111923" stopOpacity={shadow}/><stop offset="100%" stopColor="#111923" stopOpacity={shadow}/></linearGradient>
        <filter id="cw-shade-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={.7+softness/9}/></filter>
        <radialGradient id="cw-ambient"><stop offset="0%" stopColor="#a9865a" stopOpacity=".21"/><stop offset="100%" stopColor="#121a22" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="520" height="310" fill="#111a24"/>
      <rect width="520" height="310" fill="url(#cw-ambient)"/>
      <path d="M0 260h520" stroke="#5a5a58" strokeOpacity=".38"/>
      <ellipse cx="265" cy="296" rx="117" ry="17" fill="#000" opacity=".55"/>
      <path d="M177 310q-4-85 57-102h55q70 23 68 102" fill="#283743"/>
      {direction==='back'?<ellipse cx="260" cy="136" rx="84" ry="123" fill="none" stroke="#e4af70" strokeWidth={6+power/30} strokeOpacity={.2+power/190} filter="url(#cw-shade-soft)"/>:null}
      <rect x="225" y="185" width="70" height="50" rx="18" fill="#855f51"/>
      <ellipse cx="260" cy="127" rx="71" ry="94" fill="url(#cw-face-fill)"/>
      <path d="M189 111q-9-97 71-96 75-1 73 94l-21-30q-17-25-42-24-46 25-74 30z" fill="#252b2e"/>
      <path d="M218 127q13-9 29 0m29 0q15-10 29 0" fill="none" stroke="#3c302c" strokeWidth="5" strokeLinecap="round"/>
      <path d="M260 128l-8 42 13 4m-22 19q18 8 36-1" fill="none" stroke="#6d473c" strokeWidth="4" strokeLinecap="round"/>
      {direction==='front'?<ellipse cx="258" cy="129" rx="67" ry="87" fill="#f0cd98" opacity={power/350}/>:null}
      {direction==='side'?<ellipse cx="295" cy="134" rx="42" ry="89" fill="url(#cw-side-shadow)" filter="url(#cw-shade-soft)"/>:null}
      {direction==='back'?<ellipse cx="260" cy="130" rx="70" ry="92" fill="#0d1621" opacity={.78-power/800}/>:null}
      <rect width="520" height="310" fill="#0b1320" opacity={(100-power)/135}/>
      <g stroke="#dcb377" strokeWidth="2" strokeLinecap="round">
        {direction==='front'?<><path d="M260 12v20m-7-11 7 11 7-11"/><circle cx="260" cy="11" r="6" fill="#dcb377"/></>:direction==='side'?<><path d="M68 130h95m-10-7 10 7-10 7"/><circle cx="65" cy="130" r="7" fill="#dcb377"/></>:<><path d="M451 130h-89m10-7-10 7 10 7"/><circle cx="455" cy="130" r="7" fill="#dcb377"/></>}
      </g>
      <text x="19" y="27" fill="#d7b182" fontSize="11" fontWeight="700" letterSpacing="2">{direction.toUpperCase()} LIGHT</text>
      <text x="19" y="287" fill="#bdc0bf" fontSize="11">ILLUSTRATIVE STUDY · NOT A PHYSICS SIMULATION</text>
    </svg>
  </div>;
}

export function CinematicWorkbenchPreview(){
  const [page,setPage]=useState<Page>('home');
  const [chapter,setChapter]=useState(2);
  const [lightDirection,setLightDirection]=useState<LightDirection>('side');
  const [power,setPower]=useState(78);
  const [softness,setSoftness]=useState(40);
  const [lightStep,setLightStep]=useState(0);
  const [lightChoice,setLightChoice]=useState<number|null>(null);
  const [lightAnswer,setLightAnswer]=useState<number|null>(null);
  const [finished,setFinished]=useState(false);
  const [note,setNote]=useState('');
  const [order,setOrder]=useState<ShotId[]>(['place','clock','person']);
  const [durations,setDurations]=useState<Record<ShotId,number>>({place:2,clock:2,person:2});
  const [cutIndex,setCutIndex]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [playState,setPlayState]=useState('Ready to preview.');
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const scrollRef=useRef<HTMLDivElement>(null);
  const chapterInfo=chapterData[chapter];
  const currentCut=order[cutIndex];
  const totalDuration=order.reduce((sum,id)=>sum+durations[id],0);

  useEffect(()=>{
    if(!playing)return;
    timer.current=setTimeout(()=>{
      if(cutIndex+1>=order.length){setPlaying(false);setCutIndex(0);setPlayState('Sequence complete. Change the order and compare.');}
      else setCutIndex(i=>i+1);
    },durations[currentCut]*1000);
    return ()=>{if(timer.current!==null)clearTimeout(timer.current)};
  },[playing,cutIndex,currentCut,durations]);
  function navigate(target:Page){
    setPlaying(false);setCutIndex(0);
    setPage(target);
    if(target==='lighting')setLightStep(0);
    scrollRef.current?.scrollTo({top:0,behavior:'instant'});
  }
  function openChapter(index:number){
    setChapter(index);
    navigate('journey');
  }
  function moveShot(index:number,by:number){
    const target=index+by;
    if(target<0||target>=order.length||playing)return;
    setOrder(current=>{const copy=[...current];[copy[index],copy[target]]=[copy[target],copy[index]];return copy});
    setCutIndex(0);
    setPlayState('Sequence changed. Observe what is introduced first.');
  }
  function startPlayback(){
    setCutIndex(0);setPlayState('Playing the illustrated sequence.');setPlaying(true);
  }
  function resetCut(){
    setPlaying(false);setOrder(['place','clock','person']);setDurations({place:2,clock:2,person:2});
    setCutIndex(0);setPlayState('Sequence reset to the original order.');
  }
  const labels:Record<Page,string>={home:'Home',journey:'Journey',lighting:'Lighting study',editing:'Editing study',create:'Create',progress:'Progress'};
  const nav=[{id:'home' as Page,label:'Home'},{id:'journey' as Page,label:'Journey'},{id:'create' as Page,label:'Create'},{id:'progress' as Page,label:'Progress'}];
  return <div className="cw-preview" data-cw-gate-b-preview="true">
    <div className="cw-prototype-note">
      <strong>FRAME ONE / DESIGN PROOF</strong><span>Interactive React · isolated Gate B</span>
      <p>This preview does not save or modify your actual learning progress, notes or projects. Its artwork is still a design candidate.</p>
    </div>
    <div className="cw-device" role="region" aria-label="Frame One design preview">
      <header className="cw-header">
        <button type="button" onClick={()=>navigate('home')} className="cw-brand" aria-label="Return to Frame One Home"><span className="cw-monogram">F<span>1</span></span><span>FRAME ONE<small>THE ART OF FILM</small></span></button>
        <span className="cw-header-tag">DESIGN PREVIEW</span>
      </header>
      <div className="cw-scroller" ref={scrollRef} tabIndex={-1}>
        {page==='home'?<>
          <section className="cw-home-hero">
            <span className="cw-kicker">A PERSONAL FILM SCHOOL</span>
            <h1>Learn to see.<br/><em>Learn to make.</em></h1>
            <p>Study the craft of filmmaking by looking closer, making a choice and seeing what changes.</p>
            <button type="button" className="cw-button cw-button-gold" onClick={()=>openChapter(2)}>Explore visual language <span aria-hidden="true">↗</span></button>
            <div className="cw-filmstrip" aria-hidden="true">{(['place','person','clock'] as ShotId[]).map(id=><div key={id}><ShotPicture shot={id}/></div>)}</div>
          </section>
          <div className="cw-paper-section">
            <div className="cw-section-head"><span>THE JOURNEY</span><strong>06 chapters · 33 lessons</strong></div>
            <div className="cw-chapter-list">{chapterData.map((c,i)=><button type="button" key={c.title} className="cw-chapter-card" onClick={()=>openChapter(i)}>
              <span className="cw-chapter-index">{String(i+1).padStart(2,'0')}</span><span className="cw-chapter-name"><strong>{c.title}</strong><small>{c.ids.length} lessons · {c.subtitle}</small></span><span aria-hidden="true">↗</span>
            </button>)}</div>
          </div>
        </>:null}
        {page==='journey'?<div className="cw-paper-section cw-journey">
          <button className="cw-back" type="button" onClick={()=>navigate('home')}>← Home</button>
          <span className="cw-kicker cw-ink-kicker">CHAPTER {String(chapter+1).padStart(2,'0')} / 06</span>
          <h1>{chapterInfo.title}</h1><p className="cw-intro">{chapterInfo.subtitle}. Choose a lesson to explore.</p>
          <div className="cw-chapter-switch" role="group" aria-label="Select a chapter">{chapterData.map((c,i)=><button type="button" key={c.title} className={i===chapter?'active':''} aria-label={'Chapter '+(i+1)} aria-pressed={i===chapter} onClick={()=>openChapter(i)}>{String(i+1).padStart(2,'0')}</button>)}</div>
          <div className="cw-lesson-list">{chapterInfo.ids.map((id,i)=>{
            const item=lessonById.get(id);const available=id==='lighting'||id==='editing';
            return <button type="button" key={id} className="cw-lesson-row" disabled={!available} onClick={()=>navigate(id==='lighting'?'lighting':'editing')}>
              <span className="cw-lesson-number">{String(i+1).padStart(2,'0')}</span><span><strong>{item?.title??id}</strong><small>{available?'OPEN INTERACTIVE TEACHING PROOF':'Full lesson remains in current APK'}</small></span><span aria-hidden="true">{available?'↗':'—'}</span>
            </button>;
          })}</div>
          <p className="cw-note">Other lesson routes are intentionally disabled in this isolated preview. They remain available in your installed Frame One app.</p>
        </div>:null}
        {page==='lighting'?<div className="cw-lesson-page">
          <div className="cw-paper-section cw-lesson-intro">
            <button className="cw-back" type="button" onClick={()=>openChapter(2)}>← Chapter 03</button>
            <span className="cw-kicker cw-ink-kicker">LESSON 14 / CAMERA & LIGHT</span><h1>{lightingLesson.title}</h1>
            <p className="cw-intro">{lightingLesson.subtitle}</p>
            <div className="cw-stage-tabs" aria-label="Lesson stages">{['Observe','Decide','Explore','Make'].map((label,i)=><span key={label} className={i===lightStep?'active':i<lightStep?'complete':''}>{String(i+1).padStart(2,'0')} {label}</span>)}</div>
          </div>
          <div className="cw-dark-section">
            {lightStep===0?<><span className="cw-kicker">01 / OBSERVE</span><h2>Where does the light come from?</h2><p>Look at one face under three illustrative light positions. Which details are visible? Which parts fall into shadow?</p></>:null}
            {lightStep===1?<><span className="cw-kicker">02 / DECIDE</span><h2>Choose what to reveal.</h2><p>Which lighting direction best demonstrates a difference between the two sides of a face?</p></>:null}
            {lightStep===2?<><span className="cw-kicker">03 / EXPLORE</span><h2>Change one variable.</h2><p>Keep the subject still. Move the source, then adjust power and shadow-edge softness.</p></>:null}
            {lightStep===3?<><span className="cw-kicker">04 / MAKE</span><h2>Take the idea outside.</h2><p>Try the same experiment with a safe desk lamp and a still object. Write what changes.</p></>:null}
            <LightingStage direction={lightDirection} power={power} softness={softness}/>
            <div className="cw-direction-group" role="group" aria-label="Light direction">
              {(['front','side','back'] as LightDirection[]).map(d=><button type="button" key={d} className={d===lightDirection?'active':''} aria-pressed={d===lightDirection} onClick={()=>setLightDirection(d)}>{d.toUpperCase()}</button>)}
            </div>
            <p className="cw-teaching-note" aria-live="polite">{lightNotes[lightDirection]}</p>
            {lightStep>=2?<div className="cw-control-panel">
              <label htmlFor="cw-power">Illustrated brightness <b>{power}%</b></label><input id="cw-power" type="range" min="20" max="100" step="5" value={power} onChange={e=>setPower(Number(e.target.value))}/>
              <label htmlFor="cw-softness">Illustrated shadow-edge softness <b>{softness}%</b></label><input id="cw-softness" type="range" min="0" max="100" step="5" value={softness} onChange={e=>setSoftness(Number(e.target.value))}/>
            </div>:null}
          </div>
          <div className="cw-paper-section cw-lesson-actions">
            {lightStep===0?<><h3>Why direction matters</h3><p>{lightingLesson.sections[1][1]}</p><button className="cw-button" type="button" onClick={()=>setLightStep(1)}>Continue to a decision →</button></>:null}
            {lightStep===1?<><h3>Make a directing choice</h3>
              {['Front light','Side light','Back light'].map((x,i)=><button type="button" key={x} className={'cw-answer '+(lightChoice===i?'selected':'')} aria-pressed={lightChoice===i} onClick={()=>{setLightChoice(i);setLightDirection((['front','side','back'] as LightDirection[])[i])}}>{x}</button>)}
              <p className="cw-note">This choice is a learning observation, not a test of emotional meaning.</p>
              <button className="cw-button" type="button" disabled={lightChoice===null} onClick={()=>setLightStep(2)}>See the comparison →</button></>:null}
            {lightStep===2?<><h3>Knowledge check</h3><p>{lightingLesson.q}</p>
              {lightingLesson.opts.map((x,i)=><button type="button" key={x} className={'cw-answer '+(lightAnswer===i?'selected':'')} aria-pressed={lightAnswer===i} onClick={()=>setLightAnswer(i)}>{x}</button>)}
              {lightAnswer!==null?<p role="status" className={lightAnswer===lightingLesson.answer?'cw-correct':'cw-retry'}>{lightAnswer===lightingLesson.answer?lightingLesson.feedback:'Not quite. Consider how the properties of the source change the light.'}</p>:null}
              <button className="cw-button" type="button" disabled={lightAnswer!==lightingLesson.answer} onClick={()=>setLightStep(3)}>Apply this idea →</button></>:null}
            {lightStep===3?<><h3>One real-world test</h3><p>{lightingLesson.try}</p>
              <label htmlFor="cw-practice">Optional practice observation</label><textarea id="cw-practice" maxLength={240} value={note} onChange={e=>setNote(e.target.value)} placeholder="What did you notice about the shadows?"/>
              <button className="cw-button" type="button" onClick={()=>{setFinished(true);navigate('progress')}}>Complete sample lesson →</button>
              <p className="cw-note">Sample completion exists only in this React preview session. It does not alter saved lessons or backups.</p></>:null}
          </div>
        </div>:null}
        {page==='editing'?<div className="cw-edit-page">
          <div className="cw-paper-section cw-lesson-intro">
            <button className="cw-back" type="button" onClick={()=>openChapter(3)}>← Chapter 04</button>
            <span className="cw-kicker cw-ink-kicker">LESSON 20 / SOUND & EDITING</span><h1>{editingLesson.title}</h1><p className="cw-intro">{editingLesson.subtitle}</p>
          </div>
          <div className="cw-dark-section">
            <span className="cw-kicker">LIVE SHOT-ORDER EXPERIMENT</span><h2>What does the viewer learn first?</h2>
            <div className="cw-edit-screen"><ShotPicture shot={currentCut}/><div className="cw-edit-screen-caption"><span>{shotInfo[currentCut].code}</span><span>{cutIndex+1} / 3</span></div></div>
            <p className="cw-teaching-note" aria-live="polite">{shotInfo[order[0]].observation}</p>
            <div className="cw-playback-controls">
              <button type="button" className="cw-button cw-button-gold" onClick={startPlayback} disabled={playing}>▶ Play {totalDuration}s sequence</button>
              <button type="button" className="cw-button cw-button-outline" onClick={()=>{setPlaying(false);setCutIndex(0);setPlayState('Stopped at the beginning.')}} disabled={!playing}>■ Stop</button>
            </div>
            <p role="status" className="cw-play-status">{playing?'Playing shot '+(cutIndex+1)+' of 3.':playState}</p>
          </div>
          <div className="cw-paper-section cw-edit-controls">
            <div className="cw-section-head"><span>EDIT DESK</span><strong>3 illustrated shots</strong></div>
            <h3>Arrange the sequence.</h3><p>Reorder each shot or change its hold. Then play the result to compare what the audience sees first.</p>
            <div className="cw-shot-list">{order.map((id,i)=><div className="cw-edit-row" key={id}>
              <div className="cw-shot-thumb"><ShotPicture shot={id}/></div><div className="cw-edit-row-info"><strong>{shotInfo[id].title}</strong><small>Shot {i+1}</small>
                <label htmlFor={'cw-hold-'+id}>Hold <b>{durations[id]}s</b></label>
                <input type="range" id={'cw-hold-'+id} min="1" max="5" step="1" disabled={playing} value={durations[id]} onChange={e=>setDurations(d=>({...d,[id]:Number(e.target.value)}))}/>
              </div><div className="cw-reorder">
                <button type="button" aria-label={'Move '+shotInfo[id].title+' earlier'} disabled={playing||i===0} onClick={()=>moveShot(i,-1)}>↑</button>
                <button type="button" aria-label={'Move '+shotInfo[id].title+' later'} disabled={playing||i===2} onClick={()=>moveShot(i,1)}>↓</button>
              </div>
            </div>)}</div>
            <button className="cw-button cw-button-minimal" type="button" onClick={resetCut}>Reset sequence</button>
            <h3>The principle</h3><p>{editingLesson.sections[1][1]}</p><p>{editingLesson.sections[2][1]}</p>
            <p className="cw-note">This exercise plays original drawn storyboard shots. It does not edit, render or export video.</p>
          </div>
        </div>:null}
        {page==='create'?<div className="cw-paper-section cw-create">
          <span className="cw-kicker cw-ink-kicker">THE WORKBENCH</span><h1>Try the craft.</h1><p className="cw-intro">Two different teaching tools, two different decisions. The seven real production labs are preserved in your existing app.</p>
          <button type="button" className="cw-feature-card" onClick={()=>navigate('lighting')}><span>01 / CAMERA</span><strong>Shape the light</strong><small>Compare front, side and back source positions.</small><span aria-hidden="true">↗</span></button>
          <button type="button" className="cw-feature-card" onClick={()=>navigate('editing')}><span>02 / EDITING</span><strong>Reorder three shots</strong><small>Change the information revealed and play the sequence.</small><span aria-hidden="true">↗</span></button>
          <p className="cw-note">These are new teaching proofs, not replacements for the original seven functioning Creative Labs.</p>
        </div>:null}
        {page==='progress'?<div className="cw-paper-section cw-progress">
          <span className="cw-kicker cw-ink-kicker">YOUR PRACTICE / DEMO ONLY</span><h1>Every frame teaches.</h1>
          <div className="cw-progress-card"><strong>{finished?'1 / 33':'0 / 33'}</strong><span>Sample lesson completions in this preview session</span></div>
          <p className="cw-intro">{finished?'You explored the lighting example and completed its demonstration.':'Start the lighting study to see how the sample completion state works.'}</p>
          <button className="cw-button" type="button" onClick={()=>navigate('lighting')}>{finished?'Revisit lighting study':'Start lighting study'} →</button>
          <p className="cw-note">Your installed Frame One learning progress is neither read nor changed by this route.</p>
        </div>:null}
      </div>
      <nav className="cw-bottom-nav" aria-label="Frame One preview navigation">{nav.map(item=><button type="button" key={item.id} className={page===item.id||((page==='lighting'||page==='editing')&&item.id==='journey')?'active':''} aria-current={page===item.id?'page':undefined} onClick={()=>navigate(item.id)}>{item.label}</button>)}</nav>
    </div>
    <div className="cw-preview-footnote"><strong>{labels[page]}</strong><p>Separate React proof. Actual APK and course data remain untouched.</p></div>
  </div>;
}
