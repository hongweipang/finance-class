'use strict';
const logo=`<svg width="41" height="41" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#0d6668"/><circle cx="31" cy="12" r="4" fill="#ffbf61"/><path d="m4 31 14-23 8 13 3-5 11 15-12-8-4 5-6-11-6 10 5-4 6 10-7-4-6 4Z" fill="#fff"/><path d="m20 34 10-7 9 6-9-2Z" fill="#94d6cc"/></svg>`;
const tasks=['问题导入','DO 精读','动手实验','命令拼图','随堂挑战','理论讲授','图解原理','双案例'],total=()=>L.filter((x,i)=>passed(i)).length;
function nav(){
 $('#bar').innerHTML=btn('menu',ic('menu',22),'icon menubtn','','aria-label="课程目录"')+`<div class="brand">${logo}<div><b>金融数据分析</b><small>西藏大学 · 互动课堂</small></div></div><nav aria-label="互动课堂导航"><a class="classroom-home" href="${location.protocol==='file:'?'./index.html':'./'}">${ic('left',16)}<span>返回教材首页</span></a>${[['home','book','课堂学习'],['library','code','DO 文档库'],['record','chart','学习记录']].map(([a,b,c])=>btn(a,ic(b)+c,mode===a?'active':'')).join('')}</nav><div class="actions">${D.teacher?btn('tips',ic('book')+'教师手册','link teacher','','aria-label="教师手册"'):''}${location.protocol.startsWith('http')&&mode==='home'?btn('url',ic('copy',16)+'<span>分享本页</span>','link share','','aria-label="复制本环节网址"'):''}${btn('help',ic('help')+'<span>使用指南</span>','link','','aria-label="使用指南"')}${btn('stage',ic('monitor')+'<span>投屏模式</span>','outline','','aria-label="投屏模式"')}</div>`;
 const offset=$('#chapters')?.scrollTop||0;
 $('#side').innerHTML=`<div class="sidehead"><div class="between"><h2>课程目录</h2><small>36 学时</small></div><div class="progress"><i style="width:${done()/18*100}%"></i></div><div class="between"><span>已通关 ${done()} / 18讲</span><b>${Math.round(done()/18*100)}%</b></div></div><div id="chapters">${titles.map((t,j)=>{
 let open=shown.includes(j);
 return btn('expand',`<span>${j===4?ic('star',15):'0'+(j+1)}</span>${t}${ic('down',16)}`,'group '+(open?'open':''),j,'aria-expanded="'+open+'"')+(open?L.slice(bounds[j],bounds[j+1]).map((l,n)=>{
 let i=bounds[j]+n;return btn('lesson',`<small>${labTitle(i)}</small><span>${l.title}</span>${passed(i)?ic('check',16):i===w?ic('play',14):''}`,'wk '+(w===i?'active':''),i,'title="'+l.title+'"')}).join(''):'')}).join('')}</div><div class="pack"><a class="book-link" href="./chapters.html">教材导读</a>${btn('pack',ic('download')+'下载'+(D.teacher?'教师':'学生')+'上机包','outline')}<small>Stata 17 · ${Object.keys(docs).length} 份 do 文件</small></div>`;
 $('#chapters').scrollTop=offset
}
function visit(i,step=0){
 shade=false;w=Math.max(0,Math.min(i,21));tab=step;mode='home';sect=0;table=false;logmode=0;codeMode=0;qi=ok(w,1)&&!ok(w,2)?2:1;picked=-1;document.body.classList.remove('menuopen');render();let c=$('#chapters'),e=c.querySelector('.wk.active');if(e&&(e.offsetTop<c.scrollTop||e.offsetTop+e.offsetHeight>c.scrollTop+c.clientHeight))c.scrollTop=e.offsetTop-70;
}
function head(){
 return `<div class="stageTop">${btn('prev',ic('left'),'icon','','aria-label="上一讲"')}<b>${labTitle(w)}　${current().title}</b>${btn('next',ic('arrow'),'icon','','aria-label="下一讲"')}<div class="grow"></div>${tab===0?btn('shade',shade?'揭晓数据':'先隐藏图表','mini'):''}${btn('random',ic('dice',16)+'抽题','mini')}${timeControls()}${btn('stage',ic('close',17)+'退出投屏','outline')}</div>
 <section class="hero ${tab?'compact':''}"><div class="scene">${heroArt}</div><div class="herotext"><div class="eyebrow">${labTitle(w)}${w<18?titles[group(w)]:' · 拓展实验'}</div><h1>${current().title}</h1><p>${current().q}</p></div></section>
 ${stage?'<p class="stageQ">'+current().q+'</p>':''}${agenda()}${routeNav()}`
}
function plot(d){
 return `<section class="panel chart"><div class="between"><h2>${d.title}</h2><div class="segment views">${btn('view',ic('chart',16)+'图表',table?'':'active',0)}${btn('view',ic('table',16)+'表格',table?'active':'',1)}</div></div>
 <div class="leg">${d.names.map((x,j)=>`<span><i style="background:${[teal,gold,blue][j]}"></i>${x}</span>`).join('')}<small>单位 · ${d.unit}</small></div>
 ${chart(d,table)}<div class="byline">${ic('file',14)}${d.source}${w===21?btn('source','查看公报','textlink'):''}</div></section>`
}
function question(i,q){
 let [text,a,key,why]=L[i].quiz[q],k=i+'_'+q,v=state.answers[k],graded=v!==undefined,right=v===key;
 return `<div class="between"><strong class="eyetitle">${ic(q?'medal':'idea',20)}${q?'随堂挑战 · '+q+' / 2':'先猜一猜'}</strong>${graded?btn('retry',ic('reset',15)+'重答','textlink',q):'<small>单选</small>'}</div><h3 class="ask">${text}</h3><div class="options">${a.map((v0,n)=>btn('answer',`<span>${'ABC'[n]}</span>${esc(v0)}${graded&&n===key?ic('check'):(graded&&n===v?ic('close'):'')}`,'ans '+(graded?(n===key?'good':n===v?'bad':''):picked===n?'picked':''),n,graded?'disabled':'aria-pressed="'+(picked===n)+'"')).join('')}</div>
 ${graded?`<div class="feedback ${right?'':'miss'}"><b>${right?'答对了！':'再想一步'}</b>${why}</div>`:''}
 <div class="push"></div>${!graded?btn('grade',q?'提交答案':'验证猜想','primary wide',q,picked<0?'disabled':''):!q?btn('tab','理论讲授 '+ic('arrow'),'primary wide',5):!right?btn('retry','再试一次','primary wide',q):q===1?btn('qstep','下一题 '+ic('arrow'),'primary wide',2):!passed(w)?btn('qstep','回到第 1 题','primary wide',1):btn(w===21?'record':'next',w===21?'查看学习记录':'学习下一讲 '+ic('arrow'),'primary wide')}`
}
function intro(){
 const t=current(),d=lab(w,false).d;
 return `<div class="cols">${shade?'<section class="panel cover"><strong>先投票，再看图</strong><p>'+esc(t.q)+'</p>'+btn('shade','揭晓数据','primary')+'</section>':plot(d)}<section class="panel quiz">${stage&&shade?'<h2>先独立判断</h2><h3>'+esc(t.quiz[0][0])+'</h3>'+t.quiz[0][1].map((z,j)=>'<p>'+'ABC'[j]+'　'+esc(z)+'</p>').join(''):question(w,0)}</section></div>
 <section class="panel snippet"><div class="between"><h2>${ic('code',20)}本讲关键命令 <small>${t.file}</small></h2>${btn('tab','先学理论 '+ic('arrow',16),'textlink',5)}</div><div class="sample"><code>${highlight(cue[w])}</code>${btn('snippet',ic('copy',16),'icon','','aria-label="复制关键命令"')}</div><p>${t.concept}</p></section>`
}
function showlab(){
 let a=lab(w,true);
 return `<div class="cols labs"><div class="labview">${plot(a.d)}</div><section class="panel ctrl"><h2>${ic('lab',21)}动手实验 ${btn('reset',ic('reset',15)+'重置','textlink')}</h2><p>${current().lab}</p>${a.controls}<div id="explain">${explain(a)}</div>${w===17&&!stage?timeControls():''}</section></div>
 <section class="panel snippet"><div class="between"><h2>${ic('code')}在 Stata 里试一试</h2><div class="row">${btn('labdo',ic('download',15)+'下载实验 DO','outline')}${btn('trycopy',ic('copy',15)+'复制片段','textlink')}</div></div><pre id="trycode">${esc(a.code)}</pre><p>下载的实验 DO 会补齐数据准备步骤。请先保存工作，在 Finance36 目录运行 00_上机准备.do，再运行实验文件。只复制片段时，请保留原稿前置命令。调查图表使用样本汇总，模拟数据的数值会不同。</p></section>
 <div class="footnav">${btn('tab',ic('left')+'回看代码','outline',1)}${btn('tab','双案例实训 '+ic('arrow'),'primary',7)}</div>`
}
function explain(a){return `<div class="feedback"><b>${a.answer}</b>${a.how}</div>`}
function note(){return `<section class="panel note"><div class="between"><h2>${ic('pen')}我的分析笔记</h2><small id="savestatus">${saved?'本机保存':'暂存本页'}</small></div><p>${current().ex}</p><textarea aria-label="分析笔记" maxlength="4000" placeholder="我比较了……，观察到……，还不能据此判断……">${esc(state.notes[w]||'')}</textarea><div class="between"><small>请勿写入受访者信息</small>${btn('export','导出学习报告','textlink')}</div></section>`}
function quiz(){return `<div class="cols challenge"><div class="panel quiz"><div class="qnums">${[1,2].map(n=>btn('qstep','第 '+n+' 题 '+(ok(w,n)?'✓':''),qi===n?'active':'',n)).join('')}</div>${question(w,qi)}${passed(w)?'<div class="award">'+ic('medal',24)+'本讲已通关 · '+current().title+'</div>':''}</div>${note()}</div>`}
function pieces(){
 const l=current(),a=docs[l.file].trimEnd().split('\n'),b=l.starts,at=sect<0?0:b[sect],to=sect<0?a.length:(b[sect+1]||a.length);
 let log=l.logs[logmode]||l.logs[0],pts=[...log.matchAll(/^\. \*-> \d+\./gm)].map(x=>x.index);
 if(sect>=0&&pts.length===b.length)log=log.slice(pts[sect],pts[sect+1]??log.length);
 return {code:sect<0?docs[l.file]:a.slice(at,to).join('\n'),at,log}
}
function listing(t,start=0,query=''){
 return `<div class="listing">${t.trimEnd().split('\n').map((l,n)=>`<div data-row="${n+start}" class="ln ${query&&l.toLowerCase().includes(query.toLowerCase())?'matched':''}" ${bank[keyword(l)]?'tabindex="0" role="button"':''}><i>${n+1+start}</i><code>${highlight(l)||' '}</code></div>`).join('')}</div>`
}
function cmds(t){return Array.from(new Set(t.split('\n').map(keyword).filter(k=>Object.hasOwn(bank,k))))}
function cmdBlock(t){
 const a=cmds(t);
 return `<h3>${ic('book')}命令速查</h3><div class="tokens">${a.map((v,j)=>btn('cmd',v,j===0?'active':'',v)).join('')}</div><div id="what">${a.length?bank[a[0]]:'这段是课堂说明，按注释完成练习。'}</div>`
}
function chartPics(){return Object.keys(D.pics).filter(x=>x.startsWith(labTitle(w)))}
function code(){
 let l=current(),p=pieces(),many=l.logs.length>1,pics=chartPics();
 return `<section class="panel doc"><div class="tools"><h2>${ic('file',19)}${l.file}</h2><div class="grow"></div>${btn('copy',ic('copy',15)+(sect<0?'复制全文':'复制本段'),'link')}${btn('download',ic('download',16)+'下载原稿','outline',l.file)}</div>
 <div class="segrow">${['全文',...l.se].map((s,j)=>btn('sect',(j?j+'. ':'')+s,j-1===sect?'active':'',j-1)).join('')}</div>
 <div class="splitdoc"><div class="reader"><div class="linebar">${btn('codeMode','DO 源码',!codeMode?'active':'',0)}${btn('codeMode','Stata 输出',codeMode===1?'active':'',1)}${pics.length?btn('codeMode','结果图',codeMode===2?'active':'',2):''}<div class="grow"></div>${btn('enlarge',ic('focus',17),'icon','','aria-label="放大阅读"')}</div>
 ${codeMode===0?listing(p.code,p.at):codeMode===1?`<div class="logtags">${many?`<div class="segment">${btn('logMode','调查样本',!logmode?'active':'',0)}${btn('logMode','模拟上机',logmode?'active':'',1)}</div>`:''}Stata 17 实测节选</div><pre class="log">${esc(p.log)}</pre>`:`<div class="pictures">${pics.map(x=>'<img src="'+esc(D.pics[x])+'" alt="Stata 运行图形">').join('')}<p>本讲图形 · '+(many?'模拟上机数据':'课堂数据')+'</p></div>`}</div>
 <div class="lookup">${codeMode===0&&many?'<div class="segment sources">'+btn('logMode','调查样本',!logmode?'active':'',0)+btn('logMode','模拟上机',logmode?'active':'',1)+'</div>':''}<h3>${ic('idea')}读数提示</h3><p>${readHint()}</p>${cmdBlock(p.code)}<div id="evidence"></div><hr><small>点命令行查看释义与对应输出。分段用于阅读，上机时请先运行 00_上机准备.do，保留本讲前置命令。输出为已有记录，网页不执行 Stata。</small></div></div>
 </section><div class="footnav">${btn('sect',ic('left')+(sect>0?'上一段':'回到全文'),'outline',Math.max(-1,sect-1))}${sect<l.se.length-1?btn('sect','下一段 '+ic('arrow'),'outline',sect+1):''}${btn('tab','动手实验 '+ic('arrow'),'primary',2)}</div>`
}
const lists=['全部','分讲','拓展','合订','工具','收藏'];
function fileInfo(p){
 const i=L.findIndex(l=>l.file===p);
 if(i>=0)return [L[i].title,i<18?1:2,i];
 if(/^第[1-4]部分/.test(p))return [titles[+p[1]-1],3,-1];
 return [({'00_上机准备.do':'环境与数据准备','99_运行全部主课.do':'连续运行 18讲','五次上机实验.do':'五次上机作业','lib/load.do':'读取、匹配与模拟数据'})[p]||p,4,-1]
}
function star(p){return btn('star',ic('star',17),state.stars.includes(p)?'icon star':'icon',p,'title="收藏或取消收藏" aria-label="收藏或取消收藏"')}
function matches(){let q=libquery.toLowerCase().trim();return Object.keys(docs).filter(p=>{let [t,f]=fileInfo(p);return (!libfilter||libfilter===f||libfilter===5&&state.stars.includes(p))&&(p+t+docs[p]).toLowerCase().includes(q)}).sort((a,b)=>{const A=fileInfo(a)[2],B=fileInfo(b)[2];return(A<0?99:A)-(B<0?99:B)||a.localeCompare(b)})}
function liblist(){let a=matches();return a.length?a.map(p=>`<div class="fileitem ${file===p?'active':''}">${btn('file',`<b>${p}</b>${fileInfo(p)[1]===4?'<small>'+fileInfo(p)[0]+'</small>':''}`,'',p)}${star(p)}</div>`).join(''):'<div class="empty">没有匹配文档。换个命令或清除筛选再试试。</div>'}
function libdoc(){
 let [t,f,i]=fileInfo(file),content=docs[file];
 return `<div class="tools"><h2>${ic('code')}${file}</h2><div class="grow"></div>${btn('copy',ic('copy',16)+'复制','link')}${btn('download',ic('download',16)+'下载','outline',file)}</div><div class="libdesc">${t} · ${content.trimEnd().split('\n').length} 行 ${i>=0?btn('goto','进入精读 '+ic('right',14),'textlink',i):''}</div>${listing(content,0,libquery.trim())}<div class="libhint" id="what">点击一行命令看释义。用左侧搜索框查找文件名、主题或代码。</div>`
}
function library(){return `<div class="pagehead"><div><h1>DO 文档库</h1><p>${Object.keys(docs).length} 份原稿 · 另附 44 个独立演练案例</p></div><div class="row">${btn('caseAll',ic('download')+'44 例 DO','outline')}${btn('pack',ic('download')+'主课上机包','primary')}</div></div>
 <div class="libgrid"><div class="panel files"><div class="search">${ic('search')}<input id="search" aria-label="搜索文档" value="${esc(libquery)}" placeholder="搜索主题或命令"></div><div class="filters">${lists.map((x,i)=>btn('filter',x,i===libfilter?'active':'',i)).join('')}</div><div id="files">${liblist()}</div></div><div class="panel libdoc" id="libdoc">${libdoc()}</div></div>`}
function progress(){
 return `<div class="pagehead"><div><h1>学习记录</h1><p>${saved?'仅存本机浏览器，换设备或移动文件前请导出。':'当前浏览器限制本机记录，退出前请导出。'}</p></div><div class="row">${btn('import','导入进度','outline')}${btn('backup','导出进度','outline')}${btn('export','学习报告','primary')}</div></div>
 <section class="hero record"><div class="scene">${heroArt}</div><div class="herotext"><h1>${done()} / 18讲已通关</h1><p>拓展 ${total()-done()} / 4　·　笔记 ${Object.values(state.notes).filter(v=>v.trim()).length} 篇</p>${btn('random',ic('dice')+'随机抽题','primary')}</div></section>
 ${reviewLine()}<p class="muted">两道随堂挑战都答对即通关。记录按最近一次答案更新，课前猜想不计入通关。</p><div class="panel summary">${L.map((l,i)=>`<div class="sumline"><span>${labTitle(i)}</span>${btn('lesson',l.title,'',i)}<small>${state.notes[i]?.trim()?'已记笔记':state.seen[i]?'学习中':'未开始'}</small>${btn('work',passed(i)?ic('check',15)+' 已通关':'挑战 '+(+ok(i,1)+ +ok(i,2))+'/2','mini '+(passed(i)?'good':''),i)}</div>`).join('')}</div>`
}
function render(scroll=true){
 if(mode==='home'){state.seen[w]=1;if(!shown.includes(group(w)))shown.push(group(w))}
 if(stage&&mode!=='home')exitStage();
 document.body.classList.toggle('present',stage);document.body.classList.toggle('other',mode!=='home');
 save();nav();persistLink();
 $('#main').innerHTML=mode==='library'?library():mode==='record'?progress():head()+[intro,code,showlab,puzzle,quiz,theory,diagram,caseLab][tab]()+`<div class="paging">${w?btn('prev',ic('left',15)+'上一讲','link'):'<span></span>'}${btn('fileGo',ic('file',15)+current().file,'link')}${w<21?btn('next','下一讲'+ic('right',15),'link'):btn('record','查看学习记录','link')}</div>`;
 if(scroll)window.scrollTo(0,0);
}
