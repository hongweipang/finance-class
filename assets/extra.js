'use strict';
const builds={},solutions=new Set();
let shade=false;
function blocks(i){
 const ans=cue[i].match(/(?:[^\s(]|\([^()]*\))+/g);
 return [...ans,D.practice[i][2]]
}
function puzzle(){
 const [title,task,trap,hint,read,ask,speak]=D.practice[w],tokens=blocks(w),n=tokens.length-1;
 const b=builds[w]??={selected:[],fb:'',hint:false,show:false};
 const result=b.selected.map(j=>tokens[j]).join(' '),right=result===cue[w],finished=!!state.lab[w];
 let mix=tokens.map((_,i)=>i).sort((a,b)=>Math.sin(17*(a+2)*(w+4))-Math.sin(17*(b+2)*(w+4)));
 if(mix.filter(j=>j!==n).every((a,i)=>i===a))mix.reverse();
 return `<div class="cols build"><section class="panel make">
 <div class="between"><strong class="eyetitle">${ic('code')}命令拼图 · ${finished?'已完成':(b.selected.length+' / '+n)}</strong>${btn('again',ic('reset',15)+'重拼','textlink')}</div>
 <h2>${esc(title)}</h2><p>${esc(task)}</p>
 <div class="board" aria-live="polite">${b.selected.length?b.selected.map((j,k)=>btn('drop',esc(tokens[j]),'piece',k,'title="点击移除"')).join(''):'<span>点击下方词块，按顺序组成一行命令</span>'}</div>
 <div class="tray">${mix.map(j=>btn('piece',esc(tokens[j]),'piece',j,b.selected.includes(j)||b.selected.length===n?'disabled':'')).join('')}</div>
 <small>有一个多余项。点击已选词块可撤回，按讲义中的顺序拼写。</small>
 <div class="row checkrow">${btn('check','核对命令','primary','',b.selected.length?'':'disabled')}${btn('undo','退一步','outline','',b.selected.length?'':'disabled')}${btn('clue',b.hint?'收起提示':'给我提示','textlink')}${btn('sample',b.show?'收起原句':'对照原句','textlink')}</div>
 <div role="status">${b.fb?'<div class="feedback '+(right?'':'miss')+'"><b>'+esc(b.fb)+'</b>'+(right?esc(read):'')+'</div>':''}</div>
 ${b.hint?'<p class="clue">'+esc(hint)+'</p>':''}${b.show||right&&b.fb?'<div class="sample"><code>'+highlight(cue[w])+'</code>'+btn('snippet',ic('copy',16),'icon','','aria-label="复制原句"')+'</div><small>请结合本讲 DO 中的前置步骤运行。此处只核对讲义写法。</small>':''}
 </section><aside class="panel partner"><strong class="eyetitle">${ic('idea')}同桌追问</strong><h3>${esc(ask)}</h3><p>先用 30 秒把答案讲给同桌。对方追问一句“你是从哪里看出来的？”</p>
 ${btn('speak',solutions.has(w)?'收起参考思路':'说完了，看参考思路','outline')}${solutions.has(w)?'<div class="feedback">'+esc(speak)+'</div>':''}
 </aside></div><div class="footnav">${btn('tab',ic('left')+'双案例','outline',7)}${btn('tab','进入挑战 '+ic('arrow'),'primary',4)}</div>`
}
function play(a,v){
 const b=builds[w],t=blocks(w),s=b.selected,n=t.length-1;
 if(['piece','drop','undo','again'].includes(a))b.fb='';
 if(a==='piece'&&s.length<n&&!s.includes(v))s.push(v);
 if(a==='drop')s.splice(v,1);
 if(a==='undo')s.pop();
 if(a==='again'){delete builds[w];solutions.delete(w)}
 if(a==='clue')b.hint=!b.hint;
 if(a==='sample')b.show=!b.show;
 if(a==='speak')solutions.has(w)?solutions.delete(w):solutions.add(w);
 if(a==='check'){
  const k=s.findIndex((j,i)=>j!==i);
  if(s.includes(n))b.fb='再检查“'+t[n]+'”。'+D.practice[w][3];
  else if(k>=0)b.fb='从第 '+(k+1)+' 块开始与原稿顺序不同。'+(k?'检查变量和选项的顺序。':'先选一个告诉 Stata 做什么的命令。');
  else if(s.length<n)b.fb='前 '+s.length+' 块顺序正确，还差 '+(n-s.length)+' 块。';
  else {b.fb='拼对了！接下来读哪一行？';state.lab[w]=1}
 }
 render(false)
}
function due(){return Object.keys(state.misses).filter(k=>state.misses[k])}
function reviewLine(){
 const a=due();
 return `<div class="reviewbar">${caseStats()}<span>命令拼图 <b>${Object.keys(state.lab).length} / 22</b></span><span>待重练 <b>${a.length} 题</b></span>${a.length?btn('review','重练错题 '+ic('arrow',15),'outline'):'<small>答错的随堂挑战会收在这里</small>'}</div>`
}
function redo(){
 const k=due()[0];if(!k)return;
 const [i,q]=k.split('_').map(Number);
 delete state.answers[k];visit(i,4);qi=q;render(false)
}
function spotlight(d){
 const [lo,mid,hi]=d.data[0],ref=d.ref;
 const X=v=>43+474*v/2200,Y=110,c=teal;
 const dot=typeof ref==='number';
 const axis=[0,500,1000,1500,2000].map(v=>`<path d="M${X(v)} 43V159" stroke="#d2e1e7" stroke-dasharray="3 4"/><text x="${X(v)}" y="182">${v}</text>`).join('');
 return `<div class="plotwrap"><svg class="plot interval" viewBox="0 0 560 213" role="img" aria-label="95% 置信区间 ${lo} 至 ${hi} 元。点估计 ${mid} 元。"><g text-anchor="middle" font-size="16" fill="#415d6d">${axis}
 <path d="M43 159H517" stroke="#afc9d1"/><path d="M${X(lo)} 99v22m0 -11H${X(hi)}m0 -11v22" stroke="${c}" stroke-width="4" fill="none"/>
 <circle cx="${X(mid)}" cy="110" r="7" fill="${c}"/>
 <text x="${X(mid)}" y="80" font-weight="700">${fx(mid)} 元</text>
 <text x="${X(lo)-6}" text-anchor="end" y="141">${fx(lo)}</text><text x="${X(hi)+6}" text-anchor="start" y="141">${fx(hi)}</text>
 ${dot?`<path d="M${X(ref)} 35V156" stroke="#dc802c" stroke-dasharray="6 4" stroke-width="2.5"/><text x="${Math.min(475,Math.max(85,X(ref)))}" y="24" style="fill:#a95211">检验值 ${ref} 元</text>`:'<text x="280" y="24">同一把尺子，比较区间宽度</text>'}</g></svg><p class="axisnote">横线为 95% 置信区间，圆点为点估计。单位为元。</p></div>`
}
function evidence(t,idx){
 if(mode!=='home'||tab!==1||codeMode!==0||!$('#evidence'))return;
 const p=pieces(),cmd=t.trim(),box=$('#evidence');
 box.textContent='';if(!cmd||cmd.startsWith('*'))return;
 const norm=x=>x.trim().replace(/\s+/g,' ');
 const list=p.log.split(/^\.\s(?=\S)/gm).filter(s=>s.length);
 const matches=list.filter(s=>norm(s.split('\n')[0])===norm(cmd));
 const counter=p.code.split('\n').slice(0,idx-p.at).filter(s=>norm(s)===norm(cmd)).length;
 const output=matches[counter]?.split('\n').slice(1).join('\n').trim();
 const label=current().logs.length>1?(logmode?'模拟上机':'调查样本'):'本讲记录';
 box.innerHTML=output?'<h3>这行的输出 · '+label+'</h3><pre>'+esc(output)+'</pre>'+btn('revealOutput','放大输出','textlink'):'<small>这行没有可单独显示的输出。排序、生成变量等操作可用后续的 list 或 summarize 核对。</small>';
 if(innerWidth>950)box.closest('.lookup').scrollTop=box.offsetTop-box.closest('.lookup').offsetTop-90
}
function goLink(){
 let m=location.hash.match(/^#lecture-(\d{2})-([1-8])$/);
 const resume=location.hash==='#classroom';
 const classroom=resume||(m&&+m[1]>=1&&+m[1]<=22);
 document.body.classList.toggle('portal-mode',!classroom);
 document.title=classroom?'金融数据分析 · 互动课堂':'金融数据分析 · 教材与互动课堂';
 if(resume){visit(w,tab);return true}
 if(classroom){visit(+m[1]-1,+m[2]-1);return true}
 document.body.classList.remove('menuopen','present','other');
 if(stage)exitStage();
 if($('#dialog').open)$('#dialog').close();
 return false
}
window.addEventListener('hashchange',goLink);
function persistLink(){
 if(mode!=='home'||document.body.classList.contains('portal-mode'))return;
 try{history.replaceState(null,'','#lecture-'+pad(w+1)+'-'+(tab+1))}catch{}
}

function experiment(){
 const t=docs[current().file],run=lab(w,true);
 const source=['tiny','tiny','tiny','family','family','tiny','tiny','tiny','family','family','family','firm','month','month','family','family','family','family','family','','',''][w];
 let s='* '+current().file.slice(0,-3)+'  /  自选实验\n* 请保存当前工作，在 Finance36 目录先运行 00_上机准备.do。本文件会重新载入数据。\n* 网页呈现课堂案例。使用模拟库时，微观结果和调查汇总值不同。\nversion 17\nset more off\nif "$F36"=="" {\n    display as error "请先在 Finance36 目录运行 00_上机准备.do"\n    exit 601\n}\n';
 if(source)s+='do "$F36/lib/load.do" '+source+'\n';
 const segment=(a,b)=>t.slice(t.indexOf(a),t.indexOf(b,t.indexOf(a))).trim()+'\n';
 switch(w){
 case 1:s+='clonevar reported=inc\n';break;
 case 2:s+='gen shock=inc\n';break;
 case 7:s+='clonevar persons=n\nregress spend inc\n';break;
 case 10:s+=segment('gen byte acct=','tab hi held, row');break;
 case 11:s+='gen byte eligible=e1014==2 & inlist(e1015,1,2,3,4)\ngen byte innov=d1001==1 if inlist(d1001,1,2)\n';break;
 case 12:s+='gen double balance=m2/10000\ngen double db=D.balance\ngen dg=D.m2_yoy\n';break;
 case 15:s+=segment('regress total_consump','assert e(N)');break;
 case 16:s+='regress spend inc n, vce(robust)\ngen byte base=e(sample)\n';break;
 case 18:s+='gen byte account=d3101==1 if inlist(d3101,1,2)\ngen byte high=inc>=5 if !missing(inc)\ngen byte big=n>=4 if !missing(n)\nquietly logit account i.high n, vce(robust) nolog\ngen byte used=e(sample)\n';break;
 case 19:s+=segment('use "$F36/data/','list date m2_yoy ar');break;
 case 20:s+=segment('use "$F36/data/','summarize bp, detail');break;
 case 21:s+=segment('\nclear\ninput','list year dep hhdep');break
 }
 return s+'\n* 本次操作\n'+run.code+'\n'
}


$('#dialog').addEventListener('close',()=>{if(!$('#dialog').open)$('#dialog').replaceChildren()});
