'use strict';
function showGuide(){
 pop('从课堂演示到 Stata 上机',`<div class="guide"><h3>01　先猜，再讲，再演示</h3><p>每讲从一个问题出发。点柱形看具体数值，也能换成表格。先猜一题，再看解释。猜错不扣分。点击“课堂安排”查看 90 分钟路线。先听理论讲授，再切换三种图解情境。</p><h3>02　读代码，对照结果</h3><p>进入 DO 精读，按小节查看原稿。点击命令可查看用法，切到「Stata 输出」核对实测记录。需要自己运行时，请下载上机包并用 Stata 17 打开。网页内的读数与实验可离线使用。</p><h3>03　改一个条件，再拼一条命令</h3><p>在动手实验中改参数，观察图表和结论。模拟账本由浏览器重算，调查案例用已核对的汇总值。进入“双案例”，每题先手算，再看提示和推导。按题目单位输入数字。可下载本讲的独立案例 DO，或在文档库下载全部案例。案例通过情况与随堂题分开保存。在「命令拼图」点选词块，试着跟同桌解释结果。答错的随堂题可在「学习记录」重练。答对两道挑战就能通关。在学习记录中导出笔记和备份。</p><h3>04　首次上机</h3><p>解压上机包，将 Stata 工作目录设为 Finance36。先保存当前工作，在命令窗口依次输入</p><pre>do "00_上机准备.do"\ndo "第01讲：Stata 入门与家庭账本.do"</pre><p>未放入授权文件时，包内会自动模拟 800 户或 600 家企业。此时在精读中选择「模拟上机」。真实调查结果只用于理解样本，CHFS 2021 不含西藏。分讲文件会替换内存数据与同名输出。</p><div class="row">${btn('pack',ic('download')+'下载上机包','primary')}${btn('how','详细说明','outline')}</div><h3>投屏与快捷键</h3><p>进入投屏模式后可开启课堂计时，左右方向键切换环节，Esc 退出。手机点左上角展开目录。记录保存在当前浏览器，移动网页前请先备份。</p></div>`)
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
 case 'url':copy(location.href,'已复制本环节网址');break;
 case 'review':redo();break;
 case 'shade':shade=!shade;render(false);break;
 case 'revealOutput':pop('对应命令与输出','<pre class="log">'+esc($('.ln.selected code').textContent+'\n'+$('#evidence pre').textContent)+'</pre>',true);break;
 case 'home':case 'library':case 'record':mode=a;document.body.classList.remove('menuopen');if(a==='library'){file=l.file;libquery='';libfilter=0}render();break;
 case 'fileGo':mode='library';file=l.file;libquery='';libfilter=0;render();break;
 case 'menu':if(mode!=='home'){mode='home';render()}document.body.classList.toggle('menuopen');break;
 case 'expand':shown=shown.includes(v)?shown.filter(j=>j!==v):shown.concat(v);nav();break;
 case 'prev':visit(w-1);break;case 'next':visit(w+1);break;
 case 'lesson':case 'work':case 'goto':case 'jump':$('#dialog').close();visit(v,a==='work'?4:a==='goto'?1:0);break;
 case 'tab':moveTab(v);break;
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
 if(f.size>1e6)throw 1;let obj=JSON.parse(await f.text());if(!['finance36_v4','finance36_v3'].includes(obj.course))throw 1;
 const n=validated(obj.state,obj.course==='finance36_v3');
 if(!confirm('将用备份中的学习记录和笔记替换本机记录，继续吗？'))return;
 Object.assign(state,n);for(const ob of [feedback,typed,showWork,caseCursor,boardChoice,theoryOpen])for(const k of Object.keys(ob))delete ob[k];for(const k of Object.keys(builds))delete builds[k];solutions.clear();visit(n.wk,n.page);toast('进度已导入')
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
window.addEventListener('resize',()=>{if(wasNarrow!==(innerWidth<600)){wasNarrow=innerWidth<600;if(mode==='home'&&(tab===0||tab===2))render(false)}});
if(!goLink())visit(w,tab)
