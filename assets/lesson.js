'use strict';
const route=[0,5,6,1,2,7,3,4],mins=[5,15,10,15,15,15,5,10],theoryOpen={},showWork={},caseCursor={},typed={},feedback={};
function routeNav(){
 return '<div class="steps steps8">'+route.map((i,j)=>btn('tab',`<span>${(i===4&&passed(w))||(i===3&&state.lab[w])||(i===7&&state.solved[2*w]&&state.solved[2*w+1])?ic('check',14):pad(j+1)}</span><b>${tasks[i]}</b><small>${mins[j]} 分</small>`,i===tab?'active':'',i,'aria-pressed="'+(i===tab)+'"')).join('')+'</div>'
}
function agenda(){
 const j=route.indexOf(tab);
 let t=0;
 return `<div class="lessonmap"><strong>${ic('time',16)}${w===17?'90 分钟 · 答辩预演':w>17?'选修 · 90 分钟':'双学时 · 90 分钟'}</strong><span>${j<4?'上半场':'下半场'}　${mins.slice(0,j).reduce((a,b)=>a+b,0)}–${mins.slice(0,j+1).reduce((a,b)=>a+b,0)} 分钟</span>${btn('timeline','课堂安排 '+ic('down',15),'textlink')}${D.teacher?btn('coach','备课卡','textlink'):''}${stage?btn('period','本环节计时','mini'):''}</div>`
}
function timeline(){
 let t=0,a=D.theory[w],c=D.cases.slice(2*w,2*w+2);
 const flow=[current().q,a[0]+'。'+a[5],boards[w][2],current().se.join(' → ')+'。找到一行能支持判断的输出。',current().lab,'先用 7 分钟算“'+c[0].title+'”，再用 8 分钟讨论“'+c[1].title+'”。','复原 '+cue[w]+'，让同桌解释变量顺序。','完成两题，写出数据来源、比较对象、结果单位与一句限制。'];
 pop(labTitle(w)+' · 90 分钟课堂安排',`<p>${w===17?'本路线用于答辩预演。正式答辩可改用 16 组各 5 分钟加 10 分钟点评，理论与案例提前完成。':w>17?'独立选修，不占用主课 36 学时。':'前 45 分钟理解概念、对照命令。后 45 分钟动手练习、独立解释。中途休息另计。'}</p><div class="agenda">${route.map((i,j)=>{let start=t;t+=mins[j];return btn('jumpStep',`<small>${start}–${t} 分</small><b>${tasks[i]}</b><span>${esc(flow[j])}</span>`,i===tab?'now':'',i)}).join('')}</div>`,true)
}
function theory(){
 const [title,idea,rule,math,boundary,task,q,a]=D.theory[w];
 return `<div class="cols learning"><section class="panel theory"><div class="topicline">${ic('book')}理论讲授　·　15 分钟</div><h2>${esc(title)}</h2><p>${esc(idea)}</p>
 <div class="formula">${esc(rule)}</div>
 ${chalkStart()}<h3>跟着算一遍</h3><p>${esc(math)}</p><h3>什么情况下要小心？</h3><p>${esc(boundary)}</p>
 </section><aside class="panel teach"><div class="topicline">${ic('idea')}两人讨论</div><p>${esc(task)}</p><hr><h3>${esc(q)}</h3>
 ${btn('theoryAnswer',theoryOpen[w]?'收起解释':'先想一想，再看解释','outline')}${theoryOpen[w]?'<div class="feedback">'+esc(a)+'</div>':''}
 <div class="related"><small>带着这个问题看图</small><b>${esc(boards[w][2])}</b>${btn('tab','进入图解 '+ic('arrow',15),'textlink',6)}</div></aside></div>
 <div class="footnav">${btn('tab',ic('left')+'回到导入','outline',0)}${btn('tab','图解原理 '+ic('arrow'),'primary',6)}</div>`
}
function diagram(){
 const [title,tags,guess]=boards[w],k=boardChoice[w]??0;
 return `<div class="cols learning"><section class="panel theory visual"><div class="topicline">${ic('chart')}图解原理　·　10 分钟</div><h2>${esc(title)}</h2>
 <div class="switches">${tags.split('/').map((t,j)=>btn('board',esc(t),k===j?'on':'',j,'aria-pressed="'+(j===k)+'"')).join('')}</div>
 <div class="illustration" aria-live="polite">${paint(w,k)}</div></section>
 <aside class="panel teach"><div class="topicline">${ic('idea')}先预测，再切换</div><h3>${esc(guess)}</h3><div class="formula">${esc(D.theory[w][2])}</div>
 <p>${esc(D.theory[w][5])}</p>
 <div class="related"><small>下一步，在主课 DO 中定位</small><code>${esc(cue[w])}</code>${btn('tab','查看命令与输出 '+ic('arrow',15),'textlink',1)}</div></aside></div>
 <div class="footnav">${btn('tab',ic('left')+'理论讲授','outline',5)}${btn('tab','进入 DO 精读 '+ic('arrow'),'primary',1)}</div>`
}
function caseNo(){return w*2+(caseCursor[w]||0)}
function caseFile(i){return labTitle(i)+'：双案例实训.do'}
function caseLab(){
 const idx=caseNo(),c=D.cases[idx],s=showWork[idx]??={},hit=state.solved[idx],entry=typed[idx]??'',fb=feedback[idx];
 const pair=D.cases.slice(w*2,w*2+2);
 return `<div class="casetabs">${pair.map((z,j)=>btn('caseSelect',`<small>${['案例甲　7 分钟','案例乙　8 分钟'][j]}</small><b>${esc(z.title)} ${state.solved[2*w+j]?ic('check',16):''}</b>`,j===idx%2?'chosen':'',j)).join('')}</div>
 <div class="cols learning practice"><section class="panel theory"><div class="topicline">${ic('file')}教学模拟　·　${esc(c.title)}</div>
 <p>${esc(c.story)}</p><div class="miniwrap"><table class="miniData"><thead><tr>${c.col.map((h,j)=>'<th>'+esc(h)+' <small>x'+(j+1)+'</small></th>').join('')}</tr></thead>
 <tbody>${c.rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v==='.'?'· 未知':v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
 <div class="casePrompt"><h3>${esc(c.q)}</h3>
 <div class="entry"><input aria-label="填写计算结果" maxlength="28" type="text" value="${esc(entry)}" placeholder="输入数字，可带负号" id="caseValue" autocomplete="off"><label for="caseValue">${esc(c.unit)}</label>${btn('caseCheck','核对答案','primary')}</div>
 <small>请按题目单位作答。数值保留两位小数，百分数直接填数字。</small>
 <div aria-live="polite" id="result">${fb?'<div class="feedback '+(fb.ok?'':'miss')+'">'+esc(fb.txt)+'</div>':hit?'<p class="already">这道案例已答对，可以重新验算。</p>':''}</div>
 <div class="row">${btn('fold',s.hint?'收起提示':'给我提示','textlink','hint')}${btn('fold',s.answer?'收起推导':'查看完整推导','textlink','answer')}${btn('caseClear','重做','textlink')}</div>
 ${s.hint?'<p class="clue">'+esc(c.hint)+'</p>':''}${s.answer?'<div class="formula">'+esc(c.solution)+'</div>':''}</div>
 </section><aside class="panel teach"><div class="topicline">${ic('idea')}再问一步</div><h3>${esc(c.ask)}</h3>${btn('fold',s.discuss?'收起讨论':'看参考回答','outline','discuss')}${s.discuss?'<div class="feedback">'+esc(c.reply)+'</div>':''}
 <div class="related"><small>用 Stata 复算</small><b>${caseFile(w)}</b><p>本页两例都附有数据。先保存工作，再用 Stata 17 直接运行。网页里的练习不会更改原稿。</p>
 <div class="row">${btn('caseDo',ic('download',16)+'下载本讲两例','primary')}${btn('caseCode','看本例代码','outline')}</div>
 ${btn('caseAll','下载全部 44 例 '+ic('download',14),'textlink')}${btn('handout','下载可打印练习单 '+ic('file',14),'textlink')}</div>
 </aside></div><div class="footnav">${btn('tab',ic('left')+'回看实验','outline',2)}${idx%2===0?btn('caseSelect','做案例乙 '+ic('arrow'),'primary',1):btn('tab','命令拼图 '+ic('arrow'),'primary',3)}</div>`
}
function caseCheck(){
 const i=caseNo(),c=D.cases[i],raw=$('#caseValue').value.trim();typed[i]=raw;
 const v=raw.normalize('NFKC').replace(/−/g,'-').trim().replace(c.unit==='%'?/%$/:/$/,'');
 const ok=/^[+-]?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?|\.\d+)$/.test(v);
 const x=Number(v.replaceAll(',','')),right=ok&&Math.abs(x-c.key)<0.0050001;
 let t=!ok?'请输入一个数字，检查小数点和正负号。':right?'计算正确。'+c.solution:x!==0&&Math.sign(x)!==Math.sign(c.key)&&c.key!==0?'检查相减方向或残差的正负。'+c.hint:Math.abs(x*100-c.key)<.01&&['%','个百分点'].includes(c.unit)?'先把小数换成题目要求的百分数或百分点。':'再核对一次。'+c.hint;
 if(right){state.solved[i]=1;save()}
 feedback[i]={ok:right,txt:t};render(false)
}
function caseEvents(a,x,v){
 const i=caseNo();
 switch(a){
 case 'timeline':timeline();break;
 case 'jumpStep':$('#dialog').close();moveTab(v);break;
 case 'period':secs=mins[route.indexOf(tab)]*60;clockEnd=Date.now()+secs*1000;render(false);break;
 case 'theoryAnswer':theoryOpen[w]=!theoryOpen[w];render(false);break;
 case 'board':boardChoice[w]=v;render(false);break;
 case 'caseSelect':caseCursor[w]=v;render();break;
 case 'caseCheck':caseCheck();break;
 case 'caseClear':delete typed[i];delete feedback[i];delete showWork[i];render(false);$('#caseValue').focus();break;
 case 'fold':{const s=showWork[i]??={};s[x]=!s[x];render(false);break}
 case 'caseDo':download(D.caseFiles[w],caseFile(w));break;
 case 'caseAll':download(D.casePack,'44个应用案例_配套DO.zip',true);break;
 case 'caseCode':pop(D.cases[i].title+' · Stata 17','<p>这段代码会清空内存中的数据，运行前请先保存工作。</p><pre class="log">'+esc(D.cases[i].code)+'</pre>'+btn('copyCase','复制本例','primary'),true);break;
 case 'copyCase':copy(D.cases[i].code);break;
 case 'unfinished':{const j=D.cases.findIndex((_,r)=>!state.solved[r]);if(j>=0){caseCursor[Math.floor(j/2)]=j%2;visit(Math.floor(j/2),7)}break}
 }
}
function caseStats(){const n=Object.keys(state.solved).length;return '<span>双案例计算 <b>'+n+' / 44</b></span>'+(n<44?btn('unfinished','继续案例','outline'):'<small>全部案例已答对</small>')}
document.addEventListener('input',e=>{if(e.target.id==='caseValue'){const i=caseNo();typed[i]=e.target.value;delete feedback[i];$('#result').textContent=''}});
document.addEventListener('keydown',e=>{if(e.target.id==='caseValue'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();caseCheck()}});

document.addEventListener('click',e=>{
 const a=e.target.closest('[data-a]')?.dataset.a;
 if(a==='handout'||a==='coach'&&D.teacher){
  download(D[a],a==='handout'?'学生双案例练习单.html':'教师逐讲备课卡.html');
  toast('用浏览器打开下载的文件，选好讲次后即可打印。')
 }
});
