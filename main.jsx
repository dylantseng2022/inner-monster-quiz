import React, { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import html2canvas from "html2canvas";
import { ArrowLeft, ArrowRight, Sparkles, RotateCcw, Share2, Download, Languages, MoonStar, Zap } from "lucide-react";
import "./style.css";

const monsters = [
  { id:"prank", emoji:"👹", name:"搗蛋魔王", en:"Prank Overlord", posterTag:"最愛惡作劇的", color:"#269bd5", tagline:"你的快樂，來自世界突然歪掉的那一秒。", desc:"你有一顆停不下來的惡作劇腦袋。擅長把平凡日常變成驚喜現場，而且很懂得拿捏分寸——最好笑的不是混亂，而是大家一起笑出來。", skill:"氣氛瞬間改造", weakness:"看到「禁止搞笑」四個字就會手癢", quote:"我沒有搗蛋，我只是在替生活加點特效。", stats:[92,76,66] },
  { id:"schemer", emoji:"🦇", name:"腹黑小妖", en:"Little Schemer", posterTag:"表面無害的", color:"#f0443d", tagline:"你不動聲色，但腦內劇場已經演到第三季。", desc:"你觀察力敏銳，總能發現別人沒注意到的小細節。你不一定是第一個出手的人，卻常常是那個早就想好整套計畫的人。", skill:"神祕布局術", weakness:"計畫太完美，常常忘了開始執行", quote:"嘻嘻……你現在才發現嗎？", stats:[78,95,58] },
  { id:"chaos", emoji:"🔥", name:"暴走怪獸", en:"Chaos Beast", posterTag:"行動派的", color:"#f59a24", tagline:"靈感一來，理智請先靠邊站。", desc:"你充滿行動力，想到有趣的事就想立刻試試看。你帶來的能量很有感染力，常常讓一群人從「蛤？」變成「好啦一起玩！」", skill:"三秒啟動衝刺", weakness:"開始前很少先看說明書", quote:"先做再說！人生不能只有待辦清單！", stats:[97,57,79] },
  { id:"lazy", emoji:"💤", name:"懶散怪", en:"The Lazy Gremlin", posterTag:"能躺就不站的", color:"#8ccf32", tagline:"能用一根手指解決，絕不用兩根。", desc:"你追求舒服、有效率，而且很會替自己找出最省力的路。你的幽默通常淡淡的，卻常常一擊命中。你不是沒想法，只是不想浪費電量。", skill:"極限省電模式", weakness:"起身拿遙控器像是一場遠征", quote:"我不是懶，我是在優化能量配置。", stats:[55,69,98] },
  { id:"drama", emoji:"🎭", name:"戲精怪", en:"Drama Sprite", posterTag:"人生就是舞台的", color:"#9956d9", tagline:"人生沒有小事，只有還沒配樂的大場面。", desc:"你情感豐富、表達力十足，平淡的事情到你手上都能變得有趣。你很會帶動氣氛，也知道怎麼用一點誇張讓大家記住這個瞬間。", skill:"情境渲染大法", weakness:"講一件小事常常需要前情提要", quote:"等一下，這段我要從頭演一次。", stats:[86,72,74] },
  { id:"idea", emoji:"🧪", name:"鬼點子怪", en:"Idea Goblin", posterTag:"腦洞無限的", color:"#16b79d", tagline:"你的腦袋不是轉不停，是根本沒有關機鍵。", desc:"你喜歡新鮮、有趣又不按牌理出牌的點子。你能把不起眼的小東西重新組合，變成一個讓人眼睛一亮的玩法。", skill:"腦洞無限生成", weakness:"同時開了太多分頁，忘了原本要做什麼", quote:"等等！我又想到一個更好玩的！", stats:[82,89,70] },
  { id:"mystery", emoji:"🌙", name:"神祕怪", en:"Mystery Mite", posterTag:"不按牌理出牌的", color:"#7654c7", tagline:"你安靜地觀察，偶爾丟出一句神祕發言。", desc:"你有自己的節奏，不急著成為全場焦點。你喜歡保留一點神祕感，也常用意想不到的角度看事情，讓人猜不透你下一步。", skill:"神祕感結界", weakness:"別人常問你「你剛剛在想什麼？」", quote:"知道太多，就不好玩了。", stats:[66,91,77] },
  { id:"roast", emoji:"😈", name:"嘴砲怪", en:"Roast Imp", posterTag:"反應超快的", color:"#f5b21b", tagline:"你的反應速度，快過別人的載入動畫。", desc:"你反應靈活，擅長用一句話點出有趣之處。你喜歡機智互動，懂得用幽默拉近距離；最棒的吐槽，是讓當事人也忍不住笑出來。", skill:"神級接梗反射", weakness:"腦中吐槽太多，偶爾忘記先過濾", quote:"我不是在吐槽，我是在提供精簡版觀點。", stats:[88,84,63] }
];

const questions = [
 { q:"朋友說「我有一個超重要的秘密要告訴你」，你第一個反應是？", en:"A friend says, “I have a very important secret.” What's your first reaction?", a:[
  ["眼睛發亮：快說快說！","Lean in: Tell me everything!","idea"],["先觀察他的表情，感覺有戲。","Study their expression. This could be interesting.","mystery"],["先準備好誇張的驚訝表情。","Prepare an outrageously shocked face.","drama"],["我先猜十種可能，看看中不中。","Guess ten possibilities before they speak.","schemer"]] },
 { q:"如果你的房間突然出現一顆神祕按鈕，按下去會發生未知的事，你會？", en:"A mysterious button appears in your room. Pressing it does something unknown. You…", a:[
  ["立刻按！人生就是要有驚喜。","Press it immediately. Surprise me!","chaos"],["先找找看有沒有使用說明。","Look for an instruction manual first.","schemer"],["叫朋友來一起承擔後果。","Invite a friend to share the consequences.","prank"],["先坐著研究它，暫時不耗體力。","Study it from a comfy spot.","lazy"]] },
 { q:"聚會突然冷場，你最可能做什麼？", en:"A party suddenly gets awkwardly quiet. What are you most likely to do?", a:[
  ["丟出一個奇怪但有趣的問題。","Ask a wonderfully weird question.","idea"],["即興演出一段小劇場。","Launch into a tiny improvised drama.","drama"],["精準吐槽剛剛發生的事。","Deliver a perfectly timed witty comment.","roast"],["默默觀察，等一個完美時機。","Quietly wait for the perfect moment.","mystery"]] },
 { q:"你收到一份沒有署名的神祕包裹，裡面會是什麼？", en:"An unsigned mystery package arrives. What would you hope is inside?", a:[
  ["一個能製造無害驚喜的小道具。","A harmless gadget for surprising people.","prank"],["一個造型奇特、用途不明的發明。","A bizarre invention with an unknown purpose.","idea"],["一封只有暗號的信。","A letter written entirely in code.","mystery"],["一張寫著「今天不用努力」的通行證。","A pass that says “No effort required today.”","lazy"]] },
 { q:"如果你可以替自己的日常加上一個特殊技能，你會選？", en:"If you could add one special ability to everyday life, what would it be?", a:[
  ["讓任何平凡場合瞬間變好玩。","Make any ordinary moment hilarious.","prank"],["讓腦中的點子立刻變成現實。","Turn every idea into reality instantly.","idea"],["想出一句永遠不會冷場的回覆。","Always have the perfect comeback.","roast"],["需要時能瞬間隱形，安靜充電。","Turn invisible whenever you need a quiet recharge.","mystery"]] },
 { q:"你的朋友不小心把飲料打翻了，你會？", en:"Your friend accidentally spills a drink. What do you do?", a:[
  ["先幫忙，再用一句話緩和氣氛。","Help clean up, then lighten the mood.","roast"],["立刻拿紙巾，行動最重要。","Grab tissues right away. Action first.","chaos"],["演出一段慢動作災難現場。","Narrate it like a slow-motion disaster movie.","drama"],["默默遞上衛生紙，保持淡定。","Calmly hand them some tissues.","lazy"]] },
 { q:"如果你的小怪物有一個祕密基地，你希望它長什麼樣？", en:"If your little monster had a secret hideout, what would it look like?", a:[
  ["滿滿機關與驚喜陷阱的密室。","A room full of harmless surprises and secret switches.","prank"],["堆滿奇怪發明與草圖的工作室。","A workshop packed with strange inventions.","idea"],["燈光昏暗、線索滿滿的神祕空間。","A dim hideout filled with mysterious clues.","schemer"],["有沙發、零食和超大毯子的洞穴。","A cave with a sofa, snacks, and a giant blanket.","lazy"]] },
 { q:"當大家都在認真討論一件小事，你腦中最可能冒出？", en:"Everyone is seriously debating a tiny issue. What pops into your mind?", a:[
  ["這件事值得拍成八點檔。","This deserves a full soap opera episode.","drama"],["我有一個完全不同的解法。","I have a completely different solution.","idea"],["這個討論可以再精簡一點嗎？","Could this discussion be… shorter?","lazy"],["我已經想到三句吐槽了。","I've already thought of three comebacks.","roast"]] }
];

const copy = {
 zh:{start:"開始探索",subtitle:"你以為你很正常？那可不一定。",intro:"回答 8 道直覺情境題，看看藏在你內心深處的調皮怪物是誰。沒有標準答案，只有意想不到的真相。",disclaimer:"純娛樂性格測驗，結果不代表心理診斷或專業評估。",next:"下一題",result:"召喚我的怪物",restart:"再測一次",share:"分享結果",download:"下載怪物卡",progress:"探索進度",question:"第",of:"題，共",your:"你的內在怪物是",skill:"專屬技能",weak:"致命弱點",quote:"怪物語錄",stats:["惡搞能量","腦洞指數","省電能力"],done:"你已完成探索！",home:"回到首頁"},
 en:{start:"Start the quiz",subtitle:"Think you're perfectly normal? Think again.",intro:"Answer 8 instinctive scenarios and meet the mischievous monster hiding within. No right answers—just unexpected fun.",disclaimer:"For entertainment only. This is not a psychological diagnosis or professional assessment.",next:"Next question",result:"Reveal my monster",restart:"Try again",share:"Share result",download:"Download monster card",progress:"Your progress",question:"Question",of:"of",your:"Your inner monster is",skill:"Special skill",weak:"Weak spot",quote:"Monster quote",stats:["Mischief","Imagination","Chill mode"],done:"You've completed the quest!",home:"Back to home"}
};

function App(){
 const [lang,setLang]=useState("zh"), [stage,setStage]=useState("home"), [idx,setIdx]=useState(0), [answers,setAnswers]=useState([]), [result,setResult]=useState(null);
 const cardRef=useRef(null), t=copy[lang];
 const choose=(id)=>setAnswers(old=>{const n=[...old];n[idx]=id;return n;});
 const reveal=()=>{
  const scores=Object.fromEntries(monsters.map(m=>[m.id,0]));
  answers.forEach(id=>{if(id)scores[id]=(scores[id]||0)+1;});
  const winner=monsters.reduce((a,b)=>scores[b.id]>scores[a.id]?b:a,monsters[0]);
  setResult(winner);setStage("result");
 };
 const progress=(idx+1)/questions.length*100;
 const share=async()=>{
  const text=`我測出的內在惡搞小怪物是「${result.name}」！你的是哪一隻？`;
  if(navigator.share){try{await navigator.share({title:"內在惡搞小怪物",text,url:location.href});}catch(e){}}
  else if(navigator.clipboard){await navigator.clipboard.writeText(text+" "+location.href);alert("結果文字與網址已複製！");}
  else alert(text);
 };
 const download=async()=>{
  if(!cardRef.current)return;
  const canvas=await html2canvas(cardRef.current,{backgroundColor:"#171226",scale:2});
  const link=document.createElement("a");link.download=`inner-monster-${result.id}.png`;link.href=canvas.toDataURL("image/png");link.click();
 };
 const reset=()=>{setIdx(0);setAnswers([]);setResult(null);setStage("home");};
 return <div className="app-shell">
  <header className="topbar"><a className="brand" onClick={reset}><span className="brand-icon">✦</span> INNER MONSTER <span className="brand-sub">LAB</span></a><button className="lang" onClick={()=>setLang(lang==="zh"?"en":"zh")}><Languages size={16}/>{lang==="zh"?"EN":"中文"}</button></header>
  <main>
   {stage==="home"&&<section className="hero">
    <div className="orb orb-a"/><div className="orb orb-b"/>
    <div className="eyebrow"><span className="pulse"/> CLASSIFIED PERSONALITY EXPERIMENT</div>
    <div className="hero-art"><div className="ring ring-one"/><div className="ring ring-two"/><img className="monster-main" src="/prank.webp" alt="搗蛋魔王" style={{display:"block",width:"min(62vw, 340px)",maxHeight:"340px",height:"auto",objectFit:"contain",filter:"drop-shadow(0 18px 28px rgba(0,0,0,.28))"}} /><span className="spark s1">✦</span><span className="spark s2">✧</span><span className="spark s3">✦</span><span className="floating-tag">SUBJECT #008</span></div>
    <h1>{lang==="zh"?<>探索你內在的<br/><em>惡搞小怪物</em></>:<>Meet Your<br/><em>Inner Monster</em></>}</h1>
    <p className="hero-sub">{t.subtitle}</p><p className="intro">{t.intro}</p>
    <button className="primary" onClick={()=>setStage("quiz")}>{t.start}<ArrowRight size={18}/></button>
    <p className="tiny-note"><MoonStar size={13}/> {t.disclaimer}</p>
    <div className="hero-bottom"><span>8 QUESTIONS</span><span>✦</span><span>8 MONSTER TYPES</span><span>✦</span><span>100% FOR FUN</span></div>
   </section>}
   {stage==="quiz"&&<section className="quiz-wrap">
    <div className="quiz-top"><button className="back" onClick={()=>idx===0?setStage("home"):setIdx(idx-1)}><ArrowLeft size={16}/></button><div className="progress-label">{t.progress}<b>{idx+1} / {questions.length}</b></div></div>
    <div className="progress-track"><div className="progress-fill" style={{width:`${progress}%`}}/></div>
    <div className="question-kicker">FIELD TEST <span>/{String(idx+1).padStart(2,"0")}</span></div>
    <h2>{lang==="zh"?questions[idx].q:questions[idx].en}</h2>
    <p className="choose-hint">{lang==="zh"?"選一個最接近你直覺的答案":"Choose the answer that feels most like you."}</p>
    <div className="answers">{questions[idx].a.map((a,i)=><button key={i} className={`answer ${answers[idx]===a[2]?"selected":""}`} onClick={()=>choose(a[2])}><span className="answer-letter">{String.fromCharCode(65+i)}</span><span>{lang==="zh"?a[0]:a[1]}</span><span className="radio-dot"/></button>)}</div>
    <div className="quiz-footer"><span>{idx+1} / 08</span><button className="primary next" disabled={!answers[idx]} onClick={()=>idx===questions.length-1?reveal():setIdx(idx+1)}>{idx===questions.length-1?t.result:t.next}<ArrowRight size={17}/></button></div>
   </section>}
   {stage==="result"&&result&&<section className="result-wrap">
    <div className="result-kicker"><Sparkles size={15}/> {t.done}</div>
    <h2>{t.your}</h2>
    <div className="result-card" ref={cardRef} style={{"--monster":result.color}}>
     <div className="poster-head">
      <div className="poster-kicker">{lang==="zh"?result.posterTag:"MEET THE MONSTER"}</div>
      <div className="poster-title">{lang==="zh"?result.name:result.en}</div>
      <div className="poster-number">INNER MONSTER No.{String(monsters.indexOf(result)+1).padStart(2,"0")}</div>
     </div>
     <div className="poster-image"><img src={`/${result.id}.webp`} alt={result.name} /></div>
     <div className="poster-caption">{result.tagline}</div>
     <div className="poster-details">
      <div className="card-top"><span>INNER MONSTER LAB</span><span>SUBJECT #{String(monsters.indexOf(result)+1).padStart(3,"0")}</span></div>
      <p className="monster-desc">{result.desc}</p>
      <div className="stat-list">{result.stats.map((v,i)=><div className="stat" key={i}><div className="stat-head"><span>{t.stats[i]}</span><b>{v}%</b></div><div className="stat-track"><div style={{width:`${v}%`}}/></div></div>)}</div>
      <div className="card-facts"><div><small>{t.skill}</small><b>{result.skill}</b></div><div><small>{t.weak}</small><b>{result.weakness}</b></div></div>
      <div className="monster-quote">「{result.quote}」</div>
      <div className="card-bottom">JUST FOR FUN · NOT A DIAGNOSIS</div>
     </div>
    </div>
    <div className="result-actions"><button className="primary" onClick={share}><Share2 size={17}/>{t.share}</button><button className="secondary" onClick={download}><Download size={17}/>{t.download}</button></div>
    <button className="again" onClick={reset}><RotateCcw size={15}/>{t.restart}</button>
    <p className="tiny-note">{t.disclaimer}</p>
   </section>}
  </main>
  <footer><span>© 2026 INNER MONSTER LAB</span><span>MADE FOR MISCHIEF <Zap size={12}/></span></footer>
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
