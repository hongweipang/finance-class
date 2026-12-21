'use strict';
function showGuide(){
 pop('从课堂演示到 Stata 上机',`<div class="guide"><h3>随讲练习</h3><p>用“讲义核算”检查本讲数值，用“本讲写作”练习解释结果。核算题可替换课堂演示，或课后练习。开课诊断、课堂项目与审稿各自保存。导入进度前请先备份草稿，网站不收集作业。</p><h3>01　先猜，再讲，再演示</h3><p>每讲从一个问题出发。点柱形看具体数值，也能换成表格。先猜一题，再看解释。猜错不扣分。点击“课堂安排”查看 90 分钟路线。先听理论讲授，再切换三种图解情境。</p><h3>02　读代码，对照结果</h3><p>进入 DO 精读，按小节查看原稿。点击命令可查看用法，切到「Stata 输出」核对实测记录。需要自己运行时，请下载上机包并用 Stata 17 打开。网页内的读数与实验可离线使用。</p><h3>03　改一个条件，再拼一条命令</h3><p>在动手实验中改参数，观察图表和结论。模拟账本由浏览器重算，调查案例用已核对的汇总值。进入“双案例”，每题先手算，再看提示和推导。按题目单位输入数字。可下载本讲的独立案例 DO，或在文档库下载全部案例。案例通过情况与随堂题分开保存。在「命令拼图」点选词块，试着跟同桌解释结果。答错的随堂题可在「学习记录」重练。答对两道挑战就能通关。在学习记录中导出笔记和备份。</p><h3>04　首次上机</h3><p>解压上机包，将 Stata 工作目录设为 Finance36。先保存当前工作，在命令窗口依次输入</p><pre>do "00_上机准备.do"\ndo "第01讲：Stata 入门与家庭账本.do"</pre><p>未放入授权文件时，包内会自动模拟 800 户或 600 家企业。此时在精读中选择「模拟上机」。真实调查结果只用于理解样本，CHFS 2021 不含西藏。宏观练习所需的原始 M2、Shibor 文件由教师按授权提供。分讲文件会替换内存数据与同名输出。</p><div class="row">${btn('pack',ic('download')+'下载上机包','primary')}${btn('how','详细说明','outline')}</div><h3>投屏与快捷键</h3><p>进入投屏模式后可开启课堂计时，左右方向键切换环节，Esc 退出。手机点左上角展开目录。记录保存在当前浏览器，移动网页前请先备份。</p></div>`)
}
function drawRandom(){
 const i=Math.floor(Math.random()*L.length),n=1+Math.floor(Math.random()*2),q=L[i].quiz[n];
 pop('课堂抽题 · '+labTitle(i),`<h3>${esc(q[0])}</h3><div class="options">${q[1].map((v,j)=>btn('lucky',`<span>${'ABC'[j]}</span>${esc(v)}`,'ans',[i,n,j].join('_'))).join('')}</div><div id="reason"></div><div class="footnav">${btn('jump','查看这一讲','outline',i)}${btn('random',ic('dice')+'换一题','primary')}</div><small>自由练习，不改变通关进度。</small>`)
}
function changeFile(){
 const a=matches();if(a.length&&!a.includes(file))file=a[0];
 $('#files').innerHTML=liblist();$('#libdoc').innerHTML=a.length?libdoc():'<div class="empty">没有符合筛选条件的文件。</div>';
 $('#libdoc .matched')?.parentElement?.scrollTo(0,Math.max(0,($('#libdoc .matched')?.offsetTop||0)-50))
}
function exitStage(){stage=false;shade=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
function moveTab(v){shade=false;tab=v;table=false;picked=-1;render()}
function lineNote(t){
 let k=keyword(t);
 if(!Object.hasOwn(bank,k)){if(t.trim().startsWith('*'))toast('绿色星号开头的行是注释，用来说明操作。');return}
 if($('#dialog').open){if($('#enlargedNote'))$('#enlargedNote').textContent=k+'　'+bank[k];return}
 if($('#what'))$('#what').innerHTML='<b>'+esc(k)+'</b>　'+esc(bank[k]);
 $$('.tokens button').forEach(el=>el.classList.toggle('active',el.dataset.x===k));
 if(innerWidth<940)toast(k+'　'+bank[k])
}
function report(){return ['金融数据分析 · 个人学习报告',new Date().toLocaleDateString('zh-CN'),'主课已通关 '+done()+' / 18讲  拓展 '+(total()-done())+' / 4','命令拼图 '+Object.keys(state.lab).length+' / 22　待重练 '+due().length+' 题','案例计算 '+Object.keys(state.solved).length+' / 44','仅记录个人练习，不作为正式考核凭证。','',...L.map((l,i)=>labTitle(i)+' '+l.title+'　'+(passed(i)?'已通关':state.seen[i]?'学习中':'未开始')+'\n'+[1,2].map(j=>'  '+l.quiz[j][0]+'　'+(ok(i,j)?'答对':state.answers[i+'_'+j]===undefined?'未作答':'待复习')).join('\n')+'\n'+D.cases.slice(i*2,i*2+2).map((c,j)=>'  '+c.title+'　'+(state.solved[i*2+j]?'已算对':'待练习')).join('\n')+'\n笔记　'+(state.notes[i]||'暂无')+'\n')].join('\n')}
document.addEventListener('click',e=>{
 const line=e.target.closest('.ln');
 if(line){$$('.ln.selected').forEach(n=>n.classList.remove('selected'));line.classList.add('selected');lineNote(line.querySelector('code').textContent);evidence(line.querySelector('code').textContent,+line.dataset.row);return}
 const el=e.target.closest('[data-a]');if(!el)return;
 let {a,x}=el.dataset,v=Number(x),l=current();
 switch(a){
 case 'timeline':case 'jumpStep':case 'period':case 'theoryAnswer':case 'board':case 'caseSelect':case 'caseCheck':case 'caseClear':case 'fold':case 'caseDo':case 'caseAll':case 'caseCode':case 'copyCase':case 'unfinished':caseEvents(a,x,v);break;
 case 'piece':case 'drop':case 'undo':case 'check':case 'clue':case 'again':case 'sample':case 'speak':play(a,v);break;
 case 'url':copy(location.href,'已复制本环节网址','自动复制未成功，请从地址栏复制本环节网址。');break;
 case 'review':redo();break;
 case 'shade':shade=!shade;render(false);break;
 case 'revealOutput':pop('对应命令与输出','<pre class="log">'+esc($('.ln.selected code').textContent+'\n'+$('#evidence pre').textContent)+'</pre>',true);break;
 case 'home':case 'library':case 'record':mode=a;document.body.classList.remove('menuopen');if(a==='library'){file=l.file;libquery='';libfilter=0}render();break;
 case 'fileGo':mode='library';file=l.file;libquery='';libfilter=0;render();break;
 case 'menu':if(mode!=='home'){mode='home';render()}document.body.classList.toggle('menuopen');break;
 case 'expand':shown=shown.includes(v)?shown.filter(j=>j!==v):shown.concat(v);nav();break;
 case 'prev':visit(w-1);break;case 'next':visit(w+1);break;
 case 'lesson':case 'work':case 'goto':case 'jump':$('#dialog').close();visit(v,a==='work'?4:a==='goto'?1:0);break;
 case 'tab':
   moveTab(v);
   document.querySelector(`.steps [data-a="tab"][data-x="${v}"]`)?.focus({preventScroll:true});
   break;
 case 'stage':shade=false;document.body.classList.remove('menuopen');stage=!stage;if(stage){mode='home';try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});render();break;
 case 'clock':pop('课堂倒计时',`<div class="row">${[1,3,5,10,15,20,25,30].map(n=>btn('setClock',n+' 分钟','outline',n)).join('')}</div><p>选定时间后点击「开始」。多个页面共用一个倒计时。</p>`);break;
 case 'setClock':clockEnd=0;secs=v*60;$('#dialog').close();render(false);break;
 case 'toggleClock':if(clockEnd){secs=Math.max(0,Math.ceil((clockEnd-Date.now())/1000));clockEnd=0}else{if(!secs)secs=180;clockEnd=Date.now()+secs*1000}$$('.timerbtn').forEach(n=>n.textContent=clockEnd?'暂停':'开始');break;
 case 'labdo':download(experiment(),labTitle(w)+'：自选实验.do');break;
 case 'pack':download(D.pack,D.pname,true);break;
 case 'download':download(docs[x],x.split('/').pop());break;
 case 'snippet':copy(cue[w]);break;case 'trycopy':copy(lab(w,true).code);break;
 case 'copy':copy(mode==='library'?docs[file]:pieces().code);break;
 case 'view':table=!!v;render(false);break;
 case 'answer':picked=v;el.parentElement.querySelectorAll('button').forEach((n,j)=>{n.classList.toggle('picked',j===v);n.setAttribute('aria-pressed',j===v)});$('.quiz .wide').disabled=false;break;
 case 'grade':if(picked<0)break;if(v){if(picked!==current().quiz[v][2])state.misses[w+'_'+v]=1;else delete state.misses[w+'_'+v]}state.answers[w+'_'+v]=picked;shade=false;picked=-1;render(false);if(v&&passed(w))toast('挑战通过！已点亮 '+labTitle(w));break;
 case 'retry':delete state.answers[w+'_'+v];picked=-1;render(false);break;
 case 'qstep':qi=v;picked=-1;render(false);break;
 case 'choose':{let [k,j]=x.split('_');inputs[w][k]=+j;render(false);break}
 case 'reset':delete inputs[w];table=false;render(false);break;
 case 'sect':sect=v;codeMode=0;render(false);break;
 case 'codeMode':codeMode=v;render(false);break;
 case 'logMode':{const r=$('.ln.selected')?.dataset.row;logmode=v;render(false);if(r!==undefined)$('.ln[data-row="'+r+'"]')?.click();break}
 case 'enlarge':pop(l.file+' · '+(sect<0?'全文':l.se[sect]),codeMode===2?$('.pictures').outerHTML:codeMode===1?'<pre class="log">'+esc(pieces().log)+'</pre>':listing(pieces().code,pieces().at)+'<p id="enlargedNote">点选命令查看释义</p>',true);break;
 case 'cmd':lineNote(x);if($('#evidence'))$('#evidence').textContent='';break;
 case 'star':state.stars=state.stars.includes(x)?state.stars.filter(n=>n!==x):state.stars.concat(x);save();changeFile();break;
 case 'filter':libfilter=v;$$('.filters button').forEach((n,i)=>n.classList.toggle('active',i===v));changeFile();break;
 case 'file':file=x;changeFile();if(innerWidth<941)$('#libdoc').scrollIntoView({block:'start'});break;
 case 'help':showGuide();break;case 'dismiss':$('#dialog').close();break;
 case 'how':pop('上机说明','<pre class="txt">'+esc(D.how)+'</pre>');break;
 case 'random':drawRandom();break;
 case 'lucky':{let [i,n,j]=x.split('_').map(Number),q=L[i].quiz[n];$('#reason').innerHTML='<div class="feedback"><b>'+(q[2]===j?'答对了':'正确选项为 '+('ABC'[q[2]]))+'</b>'+q[3]+'</div>';$$('[data-a="lucky"]').forEach((e,r)=>{e.disabled=true;e.classList.toggle('good',r===q[2]);e.classList.toggle('bad',r===j&&r!==q[2])});break}
 case 'export':download('\uFEFF'+report(),'金融数据分析_学习报告.txt');break;
 case 'backup':download(JSON.stringify({course:'finance36_v4',state}),'金融数据分析_学习进度.json');break;
 case 'import':$('#file').click();break;
 case 'source':pop('西藏自治区统计公报','<p>各年年末金融机构人民币口径。查看原文需联网。</p>'+[...docs[l.file].matchAll(/^\* (\d{4}) (https:[^\s]+)/gm)].map(x=>'<p><a href="'+x[2]+'" target="_blank" rel="noopener">'+x[1]+' 年西藏自治区国民经济和社会发展统计公报 ↗</a></p>').join(''));break;
 }
});
document.addEventListener('input',e=>{const el=e.target;
 if(el.closest('.rx'))return;
 if(el.matches('textarea')){state.notes[w]=el.value;save();$('#savestatus').textContent=saved?'已在本机保存':'请在离开前导出';return}
 if(el.id==='search'){libquery=el.value;changeFile();return}
 if(el.hasAttribute('data-range')){
 let key=+el.dataset.range;inputs[w][key]=+el.value;
 if(w===0&&key===0){delete inputs[w][1];let next=$('[data-range="1"]');next.value=sp[+el.value-1];next.previousElementSibling.lastElementChild.textContent=next.value+' 万元'}
 const d=lab(w,true);
 const box=el.previousElementSibling.lastElementChild;box.textContent=el.value+' '+box.textContent.split(' ').pop();
 $('.labview').innerHTML=plot(d.d);$('#explain').innerHTML=explain(d);$('#trycode').textContent=d.code;
 }
});
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{
 if(f.size>5e6)throw 1;let obj=JSON.parse(await f.text());if(!['finance36_v4','finance36_v3'].includes(obj.course))throw 1;
 const n=validated(obj.state,obj.course==='finance36_v3');
 if(!confirm('导入会覆盖本机的学习记录、笔记和论文草稿。旧版备份可能不含草稿，继续吗？'))return;
 Object.assign(state,n);window.resetResearch();for(const ob of [feedback,typed,showWork,caseCursor,boardChoice,theoryOpen])for(const k of Object.keys(ob))delete ob[k];for(const k of Object.keys(builds))delete builds[k];solutions.clear();visit(n.wk,n.page);toast('进度已导入')
 }catch{toast('无法读取，请选择本课堂导出的 JSON 备份。')}
};
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.matches('.ln'))e.target.click();
 if($('#dialog').open||e.target.matches('textarea,input'))return;
 if(e.key==='Escape'){if(stage){exitStage();render()}document.body.classList.remove('menuopen')}
 if(stage&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();let n=route.indexOf(tab)+(e.key==='ArrowRight'?1:-1);if(n>=0&&n<route.length)moveTab(route[n])}
});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&stage){stage=false;shade=false;render()}});
function tooltip(e){
 let g=e.target.closest('.col');if(!g)return;const wr=g.closest('.plotwrap'),tt=wr.querySelector('.tip'),a=wr.getBoundingClientRect(),b=g.getBoundingClientRect();tt.textContent=g.dataset.tip;tt.style.display='block';tt.style.left=Math.max(0,Math.min(a.width-tt.offsetWidth,b.left-a.left+b.width/2-tt.offsetWidth/2))+'px'
}
for(const ev of ['pointerover','focusin','pointerdown'])document.addEventListener(ev,tooltip);
for(const ev of ['pointerout','focusout'])document.addEventListener(ev,e=>{let g=e.target.closest('.col');if(g&&!g.contains(e.relatedTarget))g.closest('.plotwrap').querySelector('.tip').style.display='none'});
let wasNarrow=innerWidth<600;
window.addEventListener('resize',()=>{if(wasNarrow!==(innerWidth<600)){wasNarrow=innerWidth<600;if(!document.body.classList.contains('portal-mode')&&mode==='home'&&(tab===0||tab===2))render(false)}});
;(function(){
const info=JSON.parse($('#research').textContent),ms=info.ms,
B=(act,label,x='',cls='')=>`<button type="button" class="rx-btn ${cls}" data-rx="${act}" data-val="${x}">${label}</button>`,
R=()=>state.research,g=k=>R()[k]||'',put=(k,v)=>{R()[k]=String(v);save();const t=$('#rx-save');if(t)t.textContent=saved?'已保存在本机':'暂存本页，请及时导出'},
table4=(rows,ix=-1)=>`<div class="rx-scroll"><table>${rows.map((row,j)=>`<tr class="${j===ix?'rx-hot':''}">${row.map(cell=>j?`<td>${esc(cell)}</td>`:`<th>${esc(cell)}</th>`).join('')}</tr>`).join('')}</table></div>`,
field=(k,label,n=3,ph='用自己的话写，不要填入个人信息或调查明细。')=>`<label class="rx-field">${esc(label)}<textarea data-write="${k}" rows="${n}" maxlength="6000" placeholder="${esc(ph)}">${esc(g(k))}</textarea></label>`,
note=(h,t)=>`<div class="rx-note"><b>${h}</b>${t}</div>`,
row=html=>'<div class="rx-row">'+html+'</div>',
choice=(act,ls,on)=>row(ls.map((x,i)=>B(act,x,i,i===on?'on':'')).join('')),
num=(i,j)=>'c'+i+'_'+j,
completed=()=>ms.reduce((t,m,i)=>t+[0,1].filter(j=>g('yes'+num(i,j))==='1').length,0),
tabs=['讲义核算','开课诊断','课堂项目','模拟审稿','上机索引','本讲写作','教师评分'],
tabOrder=[0,5,1,2,3,4,...(D.teacher?[6]:[])];
let win=0,side=0,route4=0,sec=0,mark=0,review=0,opened={},sample=1,challenge={},scoring=[];
const oldRender=render;
render=function(scroll=true){
 oldRender(scroll)
 let mount=mode==='home'?$('.lessonmap'):$('#main');if(!mount)return
 const m=ms[w];
 const practice=B('open','讲义核算',0)+B('open','本讲写作',5);
 const strip=`<section class="rx-banner"><div class="rx-symbol">${ic('book',21)}</div><div><small>随讲练习　·　${mode==='home'?'讲义 '+m.page+' 页':'讲义核算已核对 '+completed()+' / 44 题'}</small><strong>${mode==='home'?m.title:'讲义练习与项目草稿'}</strong></div><div class="rx-actions">${w===0&&mode==='home'?B('open','开课诊断',1):''}${mode==='home'?practice:B('open','讲义核算',0)}</div></section>`
 if(mode==='home'&&((tab!==0&&tab!==4)||stage))mount.insertAdjacentHTML('beforeend',`<div class="rx-actions classroom-writing-actions">${practice}</div>`)
 else mount.insertAdjacentHTML(mode==='home'?'afterend':'afterbegin',strip)
}
function lessonWriting(){
 const [title,prompt,example,chapter,paperSection]=D.writing[w];
 const guide='./chapter-'+pad(chapter)+'.html';
 const paperLabel={design:'课程论文 · 研究设计',audit:'课程论文 · 复现与敏感性',defense:'课程论文 · 审稿与答辩'};
 const paperLink=paperSection?`<a class="rx-btn" href="./paper.html#paper-${paperSection}">${paperLabel[paperSection]}</a>`:'';
 return `<section class="rx-writing">
 <h2>${esc(title)}</h2><p>${esc(prompt)}</p>
 ${field('memo'+w,'本讲写作草稿',5,'根据本讲的样本、图表或 Stata 输出写作。')}
 <details><summary>参考表述</summary><p>${esc(example)}</p></details>
 <div class="rx-row"><a class="rx-btn" href="${guide}">阅读教材第${chapter}章</a>${paperLink}</div>
 </section>`;
}
function open4(n,keep=false){
 win=n;const d=$('#dialog'),y=keep?d.scrollTop:0
 const cur=document.activeElement?.dataset?.rx, val=document.activeElement?.dataset?.val
 const content=[work,diagnose,paper,audit,index4,lessonWriting,grade4][win]()
 pop(`<span class="rx-head">${labTitle(w)} <em>／</em> 随讲练习</span>`,`<div class="rx"><nav>${tabOrder.map(i=>B('open',tabs[i],i,i===win?'on':'')).join('')}</nav>${content}<div class="rx-bottom"><span id="rx-save">${saved?'本机保存 · 学习记录可备份':'暂存本页，请及时导出'}</span>${B('text','导出学习单 TXT')+B('backup','备份进度 JSON')}</div></div>`,true)
 if(keep&&cur&&/^[a-z]+$/i.test(cur)&&/^[\w]*$/.test(val||''))d.querySelector(`[data-rx="${cur}"][data-val="${val}"]`)?.focus({preventScroll:true})
 d.scrollTop=y
}
const svg=(t,h,label)=>`<svg class="rx-fig" viewBox="0 0 430 ${h}" role="img" aria-label="${esc(label)}">${t}</svg>`,
txt=(x,y,t,a='middle',color='#315163')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="13" fill="${color}">${t}</text>`,
line=(a,b,c,d,color='#c5d7dc',size=1)=>`<path d="M${a} ${b} L${c} ${d}" stroke="${color}" stroke-width="${size}"/>`
function visual(){
 if(w===2){
 let vals=[0];for(let k=0;k<sample;k++)vals=vals.flatMap(x=>[2,4,6,8].map(y=>x+y))
 let counts=Array.from({length:13},(_,i)=>vals.filter(x=>x/sample===2+i/2).length)
 return choice('sample',['抽一户','独立抽四次'],sample===1?0:1)+svg(counts.map((c,i)=>{let h=98*c/Math.max(...counts),x=28+i*31;return (c?`<rect x="${x-11}" y="${129-h}" width="22" height="${h}" rx="3" fill="${i===6?'#d78538':'#13938c'}"/>`+txt(x,122-h,c):'')+(i%2?'':txt(x,149,2+i/2))}).join('')+line(12,130,419,130),157,'抽样均值分布，频数 '+counts.join(','))+`<small>横轴为抽样均值（万元），柱顶为 ${vals.length} 种等可能次序中的出现次数。两图纵轴分别缩放。</small>`
 }
 if(w===7||w===5||w===6){
 let X=[2,3,4,5,6,7,8,9],Y=[2,3,2,4,5,4,7,5],drop=w===7?(side?1:6):-1,
 ids=X.map((_,i)=>i).filter(i=>i!==drop),mean=v=>ids.reduce((a,i)=>a+v[i],0)/ids.length,
 b=ids.reduce((a,i)=>a+(X[i]-mean(X))*(Y[i]-mean(Y)),0)/ids.reduce((a,i)=>a+(X[i]-mean(X))**2,0),z=mean(Y)-mean(X)*b,
 fx=x=>42+(x-2)*49,fy=y=>206-24*y,fit=(a,b,col)=>line(fx(2),fy(a+b*2),fx(9),fy(a+b*9),col,3)
 return svg(line(26,14,26,206)+line(26,206,413,206)+txt(33,14,'年消费（万元）','start')+txt(412,241,'年收入（万元）','end')+fit(6/7,4/7,'#7896ad')+(drop>=0?fit(z,b,'#d6822a'):line(fx(8),fy(7),fx(8),fy(38/7),'#d6822a',3))+X.map((x,i)=>`<circle cx="${fx(x)}" cy="${fy(Y[i])}" r="6" stroke="${i===drop?'#cb6c1b':'#087972'}" stroke-width="2.5" fill="${i===drop?'white':'#087972'}"/>`+txt(fx(x),fy(Y[i])+(i===0||i===5||i===7?21:-12),(i+1)+'号')+txt(fx(x),222,x)).join('')+[2,4,6].map(v=>txt(13,fy(v)+5,v)).join(''),247,'八户收支散点，蓝线为全样本简单回归')+`<small>${drop>=0?'蓝线为八户简式，橙线为去掉空心点后的七户简式。切换两题，对比拟合线。':'蓝线为八户简单回归，橙线标出第 7 户的残差。'}</small>`
 }
 if(w===8||w===17){
 const lo=w===8?-50:-18,hi=w===8?210:4,scale=v=>95+(v-lo)*315/(hi-lo)
 const items=w===8?[['节省额',41.6,120,198.4],['净节省',-38.4,40,118.4]]:[['稳健',-14.61,-7.16,.29],['城市聚类',-15.59,-7.16,1.27]]
 return svg(line(scale(0),12,scale(0),122,'#b06b21',2)+txt(scale(0),138,0)+items.map(([t,a,b,c],i)=>{let y=i*54+43;return txt(6,y+4,t,'start')+line(scale(a),y,scale(c),y,'#148981',4)+`<circle cx="${scale(b)}" cy="${y}" r="6" fill="#153b53"/>`+txt(scale(a),y-13,a)+txt(scale(c),y-13,c)}).join(''),145,'估计点与95%区间')+'<small>点为估计值，横线为 95% 区间，竖线为零基准。'+(w===8?'单位为元。':'单位为百分点。')+'</small>'
 }
 if(w===16)return svg([[1121.76,1654.24],[3751.82,3621.31],[4259.54,4102.86]].map((r,i)=>txt(4,34+i*51,['完整','P1–99','P5–95'][i],'start')+r.map((v,j)=>line(63,21+i*51+15*j,63+v*.066,21+i*51+15*j,j?'#d7913d':'#13877e',10)+txt(70+v*.066,25+i*51+15*j,v,'start')).join('')).join(''),153,'不同收入窗口下的两轮拟合差')+'<small>绿条为 2021 轮，橙条为 2023 轮。统一从 0 开始，单位为元。</small>'
 if(w===11||w===14||w===15)return `<div class="rx-flow">${['5 497 家问卷','3 867 家无未偿贷款且需求题有效','1 017 家有需求','809 家进入两组比较','783 家信息完整'].slice(0,w===15?4:5).map((v,j)=>`<div style="margin-inline:${j*4}%">${v}</div>`).join('')}</div><small>从上到下逐层筛选，宽度仅示层次。原主比较剔除了申请中的 207 家及研发未答的 1 家。</small>`
 if(w===1)return `<div class="rx-dots">${Array.from({length:10},(_,j)=>`<b>${j<3?'有':j<8?'无':'？'}</b>`).join('')}</div><small>逐个圈出进入分母的家庭。问号只代表状态未知。</small>`
 return ''
}
function work(){
 const m=ms[w],q=m.qs[side],k=num(w,side),win0=g('yes'+k),visible=opened[k]||win0,done2=g('yes'+num(w,1-side))
 const grid=m.grid.map(r=>r.slice())
 if(w===7&&!visible&&!opened["un"+k])grid[side+1][2]='待揭晓'
 return `<div class="rx-kicker">讲义 ${m.page} 页　／　${m.src}</div><h2>${m.title}</h2><div class="rx-grid"><div class="rx-source">${table4(grid,w===7?side+1:-1)}${w===7&&!visible&&!opened["un"+k]?B('unmask','揭晓 B 列，先猜方向'):""}${visual()}
 <details class="rx-code"><summary>查看独立核算 DO</summary><pre>${esc(m.do)}</pre></details>
 ${row(B('do','下载本讲 DO')+B('zip','22 份核算包'))}<small>独立使用 Stata 17。先保存内存工作。原讲义中深入复算可查 ${m.path}。</small></div>
 <div><div class="rx-calc">${choice('side',m.qs.map((q,i)=>(i+1)+'　'+q[0]+(g('yes'+num(w,i))?' ✓':'')),side)}
 <h3>${q[1]}</h3><form id="rx-form"><label><input aria-label="填写计算结果" id="rx-num" autocomplete="off" maxlength="30" placeholder="${q[4]?'保留 '+q[4]+' 位小数':'填整数'}" value="${esc(g(k))}"><span>${q[2]}</span></label><button class="rx-btn on" type="submit">核对</button></form>
 <div id="rx-reply" role="status">${challenge[k]|| (win0?'已核对正确。':'')}</div>
 <details><summary>需要一点提示</summary>${m.hint}${w===7?' 七户简式斜率分别为 0.44262 和 0.60656。':''}</details>
 ${visible?note(q[3]+' ≈ '+q[5].toFixed(q[4])+' '+q[2],done2||opened[num(w,1-side)]?m.answer:'再算另一种情形，比较两次结果。')+B('side','换到另一题',1-side):B('reveal','看这题的算式')}
 </div>${field('memo'+w,m.prompt,3)}${D.teacher?note('课堂追问',m.coach):''}${row(B('open','写本讲的结果',5)+B('open','试做模拟审稿',3))}</div></div>`
}
function check4(){
 const q=ms[w].qs[side],k=num(w,side),raw=$('#rx-num').value.trim().replace(/[−－]/g,'-').replace(/％/g,'%'),v=raw.replace(q[2]==='%'?/%$/:/$/,'')
 if(!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$|^[+-]?\.\d+$/.test(v)){$('#rx-reply').textContent='请填写数字，单位已在右侧标明。';return}
 let x=Number(v.replaceAll(',','')),good=Math.abs(x-q[5])<(.5000001/10**q[4])||(w===7&&Math.abs(x-Number(q[5].toFixed(5)))<.0000101)
 put(k,raw);put('yes'+k,good?'1':'')
 challenge[k]=good?'✓ 计算正确，试着讲给同桌听。':x*q[5]<0?'差额方向相反，请检查被减数。':w===10&&!side&&x===7.2?'原讲义写作 7.20。请先用两个分数相减，最后再舍入。':Math.abs(x*100-q[5])<.03?'比例转成百分点时，别漏乘 100。':'再核对一次分母与单位。也可以展开提示。'
 open4(0,true);if(!good)$('#rx-num').focus({preventScroll:true})
}

const tests=[
['年收入为 2、3、25 万元，均值和中位数分别是多少？',['3 和 10','10 和 3','10 和 10'],1,'30÷3 得均值，排序后取中间值。把 25 改成 55，哪个量没动？','14–15'],
['持有率从 20% 升到 25%，怎样描述？',['升 5 个百分点，相对升 25%','升 5%，相对升 5%','升 25 个百分点'],0,'原来每百户有 20 户，现在多 5 户。相对变化要除以原来的 20。','10、46'],
['十户里三户持有、五户未持有、两户未答。回答者持有率是？',['30%','50%','37.5%'],2,'三户除以八个回答者。试着让两户未知都持有，换成全体十户会怎样？','10'],
['两轴都是万元，收入系数 0.4。收入高 1 万元对应消费拟合差多少？',['0.4 元','4 000 元','40 元'],1,'0.4 万元乘 10 000。若消费改用元，哪一个数会变？','25–27'],
['有贷款的企业研发更多，观察到这一点还能怎样解释？',['已排除选择差异','证明拒贷使研发减少','原本研发强的企业可能更易获贷'],2,'先查研发开始时间和审批时间，再考虑哪些企业会申请。','49–51']]
function diagnose(){
 let n=tests.filter((q,i)=>g('d'+i)).length
 return `<div class="rx-kicker">讲义第 4 页　／　10 分钟 · 个人自查 · 不计分</div><h2>开始上机前，先独立判断五次</h2>
 ${tests.map(([t,opts,key1,h,p],i)=>`<section class="rx-q"><strong>0${i+1}　${t}</strong>${choice('diag'+i,opts,+g('d'+i)-1)}${g('diagDone')?note(+g('d'+i)===key1+1?'判断正确':'回看第 '+p+' 页',h):''}</section>`).join('')}
 ${row(B('checkd','查看反馈　'+n+' / 5','','on')+B('again','重新自查'))}<div role="status" id="rx-reply">${g('diagDone')?'当前答对 '+tests.filter((t,i)=>+g('d'+i)===t[2]+1).length+' 题。请向同桌复述一条理由。':''}</div>
 ${D.teacher?note('机房分组建议','投票后按题统计独立答对人数。正确率低于 70% 的题，在下一讲开头留 15 分钟补练。以下按单题输入，不收集学生记录。')+`<div class="rx-counts"><label>到课人数<input type="number" min="1" max="999" data-write="classN" value="${esc(g('classN'))}"></label>${tests.map((t,i)=>`<label>第 ${i+1} 题答对<input type="number" min="0" max="999" data-write="class${i}" value="${esc(g('class'+i))}"><small id="ct${i}">${diagRate(i)}</small></label>`).join('')}</div>`:''}`
}
function diagRate(i){let n=+g('classN'),a=g('class'+i);return n>0&&n<=999&&a!==''&&+a>=0&&+a<=n&&Number.isInteger(+a)&&Number.isInteger(n)?(a/n*100).toFixed(1)+'% '+(a/n<.7?'补练 '+tests[i][4]+' 页':'可继续'):'待核对'}
const routes4=[
['家庭金融','收入达到 5 万元的家庭更常开户吗？','CHFS 2021 未加权汇总，限开户可判断的 21 951 户。该轮不含西藏。','开户 D3101，持股代理另看 D3104。把 76 户未知与明确未开户区分开。','未调整组差约 8.98 个百分点。控制人口、城乡后约 7.46 个百分点。对照时先固定行为再固定样本。','第 11 讲 · paper/01_family.do',10],
['企业融资','申请被拒组与有需求未申请组的创新报告率相差多少？','CMES 2015，先限无未还清贷款且需求题有效，再选比较组。','E1014 与 E1015 决定样本，D1001 为目前或曾有研发创新活动。核对筛选流失与行业重叠。','看示范论文表 4。再改参照组、检查城市聚类或行业可比范围。申请和研发的时间顺序尚不清楚。','第 12 讲 · paper/02_firm.do',11],
['宏观与地区','一月新增贷款比当年其余月平均多多少？','扩展表 2015–2022 年共 96 个月，每个年份须有 12 个月。','用 new_loan_month 从亿元换算到万亿元。核对 2022 年 6 月其他表中的同名近义字段，不自行拼接。','延长到 2025 年或换年度内占比。地区选题可改用西藏六个年末存款分解，分别核对两项增量。不从存量推定个人行为。','第 14 讲 · paper/03_macro.do 或 plus/G_region.do',13]]
const steps4=[
[4,'问题卡','研究对象、方向和范围','谁和谁比？数据能否覆盖目标人群？写出一个可被证据推翻的预期。','数据来源及变量字典','注明模拟或调查、调查轮次和指标时期、样本单位、缺失和分组。'],
[8,'初表','表题、列任务与筛选过程','逐列写 N、系数或均值、单位、分母、共同名单证据。宏观项目列月份。','复算入口','写相对文件名、关键命令、输出位置和一项手算。'],
[12,'改解释','用三句话报告发现','交代谁与谁比、差多少及区间、什么仍然不确定。','同桌复述和替代解释','复述中漏掉哪个控制条件？提出一条反向路径或共同因素。'],
[15,'初稿','论文草稿','约 3000 字可按摘要 200、引言 400、文献与预期 450、数据方法 550、主结果 650、对照讨论 500、结论 250 组织。写明真实引用。','一图一表与出处','图的横纵轴、窗口、表注、脚本和日志。粘贴文本或填写相对路径，原图另存。'],
[16,'复核','同伴的独立复算记录','列出脚本、预期值、实际值、误差容许值和最早分歧。未独立重跑请注明。','修订与证据','保留原表，写明修改哪一行、为何修改、重跑是否一致。'],
[17,'定稿','只改变一项的检验','说明选取窗口、参照组或误差结构的依据。对照前后分别写 N、方向、量级和精度。','修订后的正文或结论','指出保留和撤回的判断，引用图表位置。正式提交另附图表与可复算材料。'],
[18,'答辩','三分钟陈述','一句问题、一图一表、一句主要发现及限制。','个人追问记录','若删一条筛选，哪个数先变？定位一行命令。被追问后再改写一句。']]
const pk=(r,i,j)=>'proj'+r+'_'+i+'_'+j
function paper(){
 let r=routes4[route4],s=steps4[sec]
 return `<div class="rx-kicker">第 89–91、102 页　／　各方向独立保存 · 导出前核对本机内容</div>${choice('track',routes4.map(r=>r[0]),route4)}
 <div class="rx-grid"><section><h2>${r[1]}</h2><p>${r[2]}</p>${note('先找变量',r[3])}${note('只改变一项',r[4])}
 ${B('jump',r[5],r[6])}
 ${route4===1?firm():route4===2?macro():note('本地研究提醒','如要研究西藏家庭，需要另找覆盖目标人群的数据。可转向拓展 04，研究地区存款结构。')}
 <details><summary>带入本讲写作练习</summary><p style="white-space:pre-wrap">${esc(g('memo'+w)||'可先在“本讲写作”中写下结果。')}</p>${g('memo'+w)?B('append','追加到本阶段第一栏'):''}</details></section>
 <section class="rx-calc">${choice('phase',steps4.map((x,i)=>id(x[0]-1)+' '+x[1]+(g(pk(route4,i,0)).trim()&&g(pk(route4,i,1)).trim()?' ✓':'')),sec)}
 <h3>第${pad(s[0])}讲　${s[1]}</h3>${field(pk(route4,sec,0),s[2],sec===3||sec===5?10:5,s[3])}${field(pk(route4,sec,1),s[4],4,s[5])}
 <small>两栏填写后标记完成。每栏最多 6 000 字符。请勿写入受限原始记录。导出的文字稿不含图表文件。</small>
 ${row(B('draft','导出本方向草稿','','on')+(sec<6?B('phase','下一阶段',sec+1):B('open','模拟审稿',3)))}</section></div>`
}
function firm(){
 const a=info.firm[mark]
 return `<h3>从论文表 4 追到输出行</h3>${choice('spec',['① 原始','② 同样本','③ 加经营','④ 加行业地区','城市聚类','行业重叠','企业权重','申请中作参照'],mark)}
 ${table4([['企业数','差额','标准误','95% 区间'],[a[1],a[2],a[3],a[4]+' 至 '+a[5]]])}
 <small>单位均为百分点（家数除外）。CMES_table.csv 第 ${a[0]} 行。</small>
 ${note('读这一行',['809 家，未调整。','仅换到 783 家，暂不加控制。','在 783 家中加入经营年数和开业规模。','再控制行业和地区，95% 区间仍跨零。','与④相同方程，按 64 个城市聚类。','仅保留两类企业都出现的行业。','企业权重改变了各观测的相对贡献。','437 家未调整比较。参照组已换，不能与④直接相减解释。'][mark])}`
}
function macro(){return `<h3>先给数据字典挑错</h3>${table4([['月份','当月新增存款','deposit_ytd'],['2022-12','4 843.32','2 644 472.28'],['2023-01','69 462.50','2 713 934.78']])}<details><summary>跨年后，累计列清零了吗？</summary>单位亿元。差分恰好等于当月新增，226 次相邻月均符合这一关系。另有 2022 年 6 月两列贷款相差 31 219 亿元，先查口径和版本。讲义保留原值。</details>${B('jump','转到西藏存款分解',21)}`}
const issues=[
['全部 22 027 户','估计样本','账户状态未明确的 76 户没有进入回归。'],
['收入增长 1%','收入定义','比较跨越 5 万元收入线的两个组。'],
['持股','结果变量','D3101 反映开户，持股代理还要核对 D3104。'],
['提高 7.46%','差额单位','0.0746 对应约 7.46 个百分点的条件差。'],
['三列人数相同，所以名单相同','共同样本','比较每户的 e(sample) 标记。'],
['城乡是唯一机制','解释范围','加入变量改变比较条件，不能单凭系数差确认机制。'],
['区间不含零，故已证明因果','研究设计','估计精度无法排除财富等共同因素。'],
['在西藏牧区也必然有效','外推范围','当前轮次未覆盖西藏，且并未识别政策效果。']]
function audit(){
 return `<div class="rx-kicker">讲义第 100–101 页　／　CHFS 2021 · 未加权线性概率模型</div><h2>审稿人能从表里找到这句话吗？</h2><div class="rx-grid"><section>
 ${table4([['结果为开户','模型一','模型二','模型三'],['高收入组','0.0898','0.0980','0.0746'],['控制人口','否','是','是'],['控制城乡','否','否','是'],['家庭数','21 951','21 951','21 951'],['稳健 95% 区间','待补','0.0911–0.1049','0.0680–0.0811']])}
 <small>年收入达到 5 万元为高组。原表共 22 027 户。结果变量取 0 或 1。第一列区间留作核对。</small>
 <h3>点选草稿里有问题的词句</h3><div class="rx-mark">${['在','中，','会使','率','。','，','。','，而且','。'].map((t,i)=>t+(i<8?B('issue',issues[i][0],i,g('issue'+i)?'flag':''):'')).join('')}</div>
 <small>已标记 ${issues.filter((a,i)=>g('issue'+i)).length} 处。先独立尝试找出至少 6 处。</small>
 ${row(B('audit','对照审稿意见','','on')+B('firstci','核对第一列区间'))}
 ${opened.ci?note('Stata 17 独立重跑','paper/01_family.do 中 regress acct i.hi, vce(robust) 后运行 lincom 100*1.hi。差额为 8.98 个百分点，95% 区间约为 8.33 至 9.63 个百分点。'):''}</section>
 <section>${field('revision','把模型三改写成约 120 字的结果段',5,'写明有效样本、收入线、调整条件、差额、区间和一项限制。')}
 ${opened.review?issues.map(([a,b,c],i)=>note((g('issue'+i)?'✓ ':'漏查 · ')+b,c)).join('')+note('供订正后比较','2021 轮开户状态明确的 21 951 户中，在控制人口及城乡类别后，年收入达到 5 万元组的拟合开户概率较低收入组高约 7.46 个百分点（95% 区间 6.80 至 8.11）。该样本关联可能受家庭财富差异影响。'):note('同伴任务','用笔圈出结果段中的每个数字，逐个指出它来自哪一行、哪一列。没有对应证据的词，改成研究问题。')}
 ${row(B('open','回到课堂项目',2))}</section></div>`
}
function index4(){
 return `<div class="rx-kicker">从 Finance36 目录开始　／　原包与核算包分开使用</div><h2>选择一条能复算的路径</h2>
 ${note('手边只有网站','下方 22 份独立核算 DO 使用模拟记录或讲义汇总数，不需要调查原库。Stata 17 中请先保存内存数据。题内复算不等于独立重估调查模型。')}
 ${row(B('zip','下载 22 份核算 DO','','on')+B('do','下载当前讲核算 DO'))}
 <details open><summary>逐讲跳转 · ${completed()} / 44 题核对正确</summary><div class="rx-index">${ms.map((m,i)=>B('jump',labTitle(i)+'　'+m.title,i,w===i?'on':'')).join('')}</div></details>
 <h3>原讲义上机包 · 教师或获准机房另行提供</h3><p>以下为讲义原包的查找路径。网站不含这些原包数据。plus 与 paper 从 Finance36 起步，主课的自动模拟模式不作用于 paper。先保存工作，程序会替换内存。</p>
 ${table4([['目录与文件','对应课堂','复算时先确认'],...info.refs])}
 <details><summary>输出速查 · 讲义第 103 页</summary>先查表头与 N。估计后立即保存 e(sample)，用 ereturn list 查 e()。汇总后用 return list 查 r()，在下个同类命令前另存所需结果。再按变量单位换算系数与区间。</details>`
}

function grade4(){
 let n=0
 return `<div class="rx-kicker">教师用书第 9 页　／　平时 50 ＋ 项目 50</div><h2>一人一张评分单</h2><p>每次练习按最高正确率折合 2 分，记录单看结果和解释各 1 分。实验三项分别给 0、1 或 2 分。项目两人合作时，前 35 分可以共享，答辩 15 分按个人记。评分仅暂存在当前页面内存，换人前先导出。</p>
 <div class="rx-score">${info.grade.map(([t,ls])=>`<section><strong>${t}</strong>${ls.map(([l,max])=>{let i=n++;return `<label>${l}<input aria-label="${t+l}" data-pts="${i}" min="0" max="${max}" step="${l==='练习'?.01:1}" type="number" value="${esc(scoring[i]??'')}"> / ${max}</label>`}).join('')}</section>`).join('')}</div>
 <div id="rx-total" role="status"></div>${row(B('scores','下载本次评分单','','on')+B('empty','清空本次评分'))}`
}
function points(){
 let n=0,sums=[0,0,0],missing=0,bad=false
 let lines=info.grade.map(([t,a],i)=>t+'\n'+a.map(([l,m])=>{let v=scoring[n++]??''
 if(v==='')missing++;else if(!Number.isFinite(+v)||+v<0||+v>m||l!=='练习'&&!Number.isInteger(+v)||Math.abs(+v*100-Math.round(+v*100))>1e-6)bad=true
 else sums[i<5?0:i<9?1:2]+=+v
 return '  '+l+'　'+(v===''?'待评':v)+' / '+m}).join('\n')).join('\n\n')
 let t=bad?'存在超出范围的分值。仅练习可用小数，最多两位。':`平时 ${+sums[0].toFixed(2)} / 50　报告 ${sums[1]} / 35　个人 ${sums[2]} / 15　${missing?'已评小计':'总分'} ${+sums.reduce((a,b)=>a+b,0).toFixed(2)} / 100　待评 ${missing} 项`
 $('#rx-total').textContent=t
 return bad?'':t+'\n\n'+lines
}
const draft=r=>['金融数据分析 · '+routes4[r][0],'项目草稿　须另附图表与复算材料',...steps4.map((s,i)=>'第'+pad(s[0])+'讲　'+s[1]+'\n'+[0,1].map(j=>s[2+j*2]+'\n'+(g(pk(r,i,j))||'待填写')).join('\n'))].join('\n\n')
function sheet(){
 return ['金融数据分析 · 讲义练习　'+completed()+' / 44 题核对正确','开课自查',...tests.map(([q,a],i)=>q+'　'+(a[+g('d'+i)-1]||'未答')),...ms.map((m,i)=>[labTitle(i)+'　'+m.title,...m.qs.map((q,j)=>q[1]+'　'+(g(num(i,j))||'未填')+' '+q[2]+(g('yes'+num(i,j))?' ✓':'')),g('memo'+i)].join('\n')),'模拟审稿　'+issues.filter((t,i)=>g('issue'+i)).map(t=>t[0]).join('、'),g('revision')||'未改写',...[0,1,2].filter(r=>steps4.some((x,i)=>[0,1].some(j=>g(pk(r,i,j))))).map(draft)].join('\n\n')
}
document.addEventListener('input',e=>{
 let t=e.target;if(!t.closest('.rx'))return
 let k=t.dataset.write
 if(k){put(k,t.value);if(k.startsWith('proj')){let key=$('.rx-calc [data-rx="phase"].on');if(key)key.textContent=key.textContent.replace(' ✓','')+(g(pk(route4,sec,0)).trim()&&g(pk(route4,sec,1)).trim()?' ✓':'')}if(k.startsWith('class'))tests.forEach((_,i)=>$('#ct'+i).textContent=diagRate(i))}
 if(t.dataset.pts!==undefined){scoring[+t.dataset.pts]=t.value;points()}
 if(t.id==='rx-num'){let c=num(w,side);let token=$('.rx-calc .rx-row .on');if(token)token.textContent=token.textContent.replace(' ✓','');put(c,t.value);put('yes'+c,'');delete challenge[c];$('#rx-reply').textContent=''}
},true)
document.addEventListener('submit',e=>{if(e.target.id==='rx-form'){e.preventDefault();check4()}})
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-rx]');if(!el)return
 let a=el.dataset.rx,x=+el.dataset.val,k=num(w,side),m=ms[w]
 if(/^diag\d$/.test(a)){put('d'+a.slice(-1),x+1);put('diagDone','');open4(1,true);return}
 switch(a){
 case 'open':
 if(!$('#dialog').open){side=0;sec=Math.max(0,steps4.filter(t=>t[0]<=w+1).length-1);if(w>=18)sec=0;route4=+(g('chosen')||(w===11?1:[12,13,19,20,21].includes(w)?2:0))}
 open4(x);if(x===6)points();return
 case 'jump':$('#dialog').close();visit(x);side=0;sec=x>=18?0:Math.max(0,steps4.filter(t=>t[0]<=x+1).length-1);if(!g('chosen'))route4=x===11?1:[12,13,19,20,21].includes(x)?2:0;open4(0);return
 case 'side':side=x;break
 case 'reveal':opened[k]=1;break
 case 'unmask':opened['un'+k]=1;break
 case 'sample':sample=x?4:1;break
 case 'do':download(m.do.replace(/\n/g,'\r\n'),m.file);return
 case 'zip':download(info.zip,'22讲_讲义核算DO.zip',true);return
 case 'text':download('\ufeff'+sheet(),'讲义学习单.txt');return
 case 'draft':download('\ufeff'+draft(route4),routes4[route4][0]+'_项目草稿.txt');return
 case 'backup':download(JSON.stringify({course:'finance36_v4',state}),'金融数据分析_学习进度.json');return
 case 'again':tests.forEach((_,i)=>put('d'+i,''));put('diagDone','');break
 case 'checkd':if(tests.some((_,i)=>!g('d'+i))){$('#rx-reply').textContent='请先答完五题。';return}put('diagDone','1');open4(1);return
 case 'issue':put('issue'+x,g('issue'+x)?'':'1');break
 case 'audit':opened.review=!opened.review;break
 case 'firstci':opened.ci=!opened.ci;break
 case 'track':route4=x;put('chosen',x);break
 case 'phase':sec=x;break
 case 'append':{let q=pk(route4,sec,0),s=g(q);if(s.includes(g('memo'+w)))return;let v=(s?s+'\n':'')+g('memo'+w);if(v.length>6000){alert('已超过本栏字数，请先整理草稿。');return}put(q,v);break}
 case 'spec':mark=x;break
 case 'scores':{let t=points();if(t)download('\ufeff'+t,'课堂评分单.txt');return}
 case 'empty':if(!confirm('仅清空当前评分单，继续吗？'))return;scoring=[];break
 default:return
 }
 open4(win,true);if(win===6)points()
})
window.resetResearch=()=>{opened={};challenge={};side=0}
})();

goLink()
