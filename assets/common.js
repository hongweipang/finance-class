'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),D=JSON.parse($('#curriculum').textContent),L=D.lessons,docs=D.docs;
D.legacy=JSON.parse(atob(D.legacy));
const titles=['基础与描述统计','回归与结果解释','金融专题应用','研究项目与答辩','拓展实验'],bounds=[0,5,10,14,18,22],group=i=>bounds.findIndex(x=>x>i)-1;
const I={book:'M12 6C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2v15',code:'M7 7 2 12l5 5m10-10 5 5-5 5m-3-14-4 18',chart:'M4 20V10m8 10V4m8 16V8',lab:'M9 3h6m-5 0v7L3 20q0 1 2 1h14q2 0 2-1L14 10V3M7 15h10',medal:'M8 15 6 22l6-3 6 3-2-7M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM10 9l1.5 1.5L15 7',down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',arrow:'M3 12h17m-6-6 6 6-6 6',left:'M21 12H4m6 6-6-6 6-6',monitor:'M2 3h20v14H2zM8 21h8m-4-4v4',menu:'M3 5h18M3 12h18M3 19h18',close:'m5 5 14 14M5 19 19 5',check:'m4 12 5 5L20 6',help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.2 2.8Q12 12.5 12 14m0 3h.01',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',copy:'M8 8h13v13H8zM4 16H3V3h13v1',download:'M12 2v13m-5-5 5 5 5-5M3 15v5h18v-5',table:'M3 4h18v16H3zM3 9h18M3 14h18M10 9v11',file:'M5 2h10l5 5v15H5zM14 2v6h5M9 13h7M9 17h5',time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',idea:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4',focus:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 12l9-9',pen:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',reset:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6',play:'M7 4v16l13-8Z',star:'m12 2 3 7 7 .6-5 4.7 1.5 7L12 18l-6.5 3.3 1.5-7L2 9.6 9 9z',dice:'M3 3h18v18H3ZM7 7h.3M17 7h.3M12 12h.3M7 17h.3M17 17h.3',pin:'M5 4h14v18l-7-5-7 5Z',swap:'M3 7h18l-4-4M21 17H3l4 4'};
function ic(id,s=18){return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[id]}"/></svg>`}
function esc(t){return String(t??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
const btn=(a,label,cls='',x='',att='')=>`<button type="button" class="${cls}" data-a="${a}" data-x="${esc(x)}" ${att}>${label}</button>`,pad=n=>String(n).padStart(2,'0'),id=i=>pad(i<18?i+1:i-17),labTitle=i=>i<18?'第'+id(i)+'讲':'拓展'+id(i);
const cue=['gsort -spend id','count if !missing(reported)','tabstat inc shock, statistics(n mean p50 min max)','tabstat spend, by(high) stat(n mean p50 sd)','pwcorr spend inc n, obs','regress spend inc','regress spend inc n','gen byte common=e(sample)','lincom 10000*inc, level(95)','regress spend inc n if chosen, vce(robust)','tab hi held, row','tab refused innov, row','gen tm=monthly(date,"YM")','correlate m0_yoy m2_yoy','estimates table one15 two15, b(%9.4f) se(%9.4f) stats(N r2)','assert abs(_b[inc]*10000-calcB)<.0001','regress spend inc n if mid, vce(robust)','xtile band=inc, nq(10)','margins, dydx(high)','regress m2_yoy prev if train','gen double bp=100*D.shibor_1W','gen double share=100*hhdep/dep'];
const key='f36_class_4'+D.teacher+':'+location.pathname,empty=()=>({wk:0,answers:{},notes:{},stars:[],seen:{},lab:{},misses:{},solved:{},page:0}),state=empty();let saved=true;
function validated(t,old=false){
 const n=empty();
 if(!t||!Number.isInteger(t.wk)||!L[t.wk]||!Number.isInteger(t.page)||t.page<0||t.page>7||!Array.isArray(t.stars))throw Error('record');
 for(let r=0;r<44;r++)if(t.solved?.[r]===1)n.solved[r]=1;
 n.wk=t.wk;n.page=old&&t.page===3?4:t.page;
 for(let i=0;i<L.length;i++){
  if(t.seen?.[i])n.seen[i]=1;
  if(t.lab?.[i]===1)n.lab[i]=1;
  if(typeof t.notes?.[i]==='string')n.notes[i]=t.notes[i].slice(0,4000);
  for(let q=0;q<3;q++){
   const k=i+'_'+q,v=t.answers?.[k];if([0,1,2].includes(v))n.answers[k]=v;
   if(q&&v!==L[i].quiz[q][2]&&(n.answers[k]!==undefined||t.misses?.[k]))n.misses[k]=1
  }
 }
 n.stars=Object.keys(docs).filter(f=>t.stars.includes(f)||old&&t.stars.some(a=>D.legacy[a]===f));return n
}
try{const raw=localStorage.getItem(key);if(raw)Object.assign(state,validated(JSON.parse(raw)))}catch{saved=false}
let w=state.wk,tab=state.page||0,sect=0,mode='home',shown=[0,1],file=L[w].file,logmode=0,codeMode=0,stage=false,table=false,libquery='',libfilter=0,find='',picked=-1,qi=1,inputs={},clockEnd=0,secs=180,heroArt=$('#art').innerHTML;
function save(){state.wk=w;state.page=tab;try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch(e){saved=false}}
function current(){return L[w]}
function ok(i,q){return state.answers[i+'_'+q]===L[i].quiz[q][2]}
function passed(i){return ok(i,1)&&ok(i,2)}
const done=()=>L.slice(0,18).filter((_,i)=>passed(i)).length;
let timer;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('on');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('on'),2100)}
function download(t,n,bin=false){const blob=new Blob([bin?Uint8Array.from(atob(t),v=>v.charCodeAt(0)):t],{type:bin?'application/zip':'text/plain;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function copy(t,notice="代码已复制"){try{await navigator.clipboard.writeText(t);toast(notice)}catch{const a=document.createElement('textarea');a.value=t;($('#dialog').open?$('#dialog'):document.body).append(a);a.select();let v=false;try{v=document.execCommand('copy')}catch{}a.remove();toast(v?notice:'请选中代码后按 Ctrl + C')}}
function pop(title,html,big=false){const d=$('#dialog');d.className=big?'big':'';d.innerHTML=`<div class="modalhead"><h2>${title}</h2>${btn('dismiss',ic('close',21),'icon','','aria-label="关闭"')}</div><div class="modalbody">${html}</div>`;if(!d.open)d.showModal();d.scrollTop=0}
function clock(){const t=clockEnd?Math.max(0,Math.ceil((clockEnd-Date.now())/1000)):secs;return pad(Math.floor(t/60))+':'+pad(t%60)}
function timeControls(){return `<div class="timebar">${ic('time')}<b class="clock">${clock()}</b>${btn('toggleClock',clockEnd?'暂停':'开始','mini timerbtn')}${btn('clock',ic('reset',16),'icon','','aria-label="设置倒计时"')}</div>`}
setInterval(()=>{if(clockEnd){secs=Math.max(0,Math.ceil((clockEnd-Date.now())/1000));$$('.clock').forEach(e=>e.textContent=clock());if(!secs){clockEnd=0;$$('.timerbtn').forEach(e=>e.textContent='开始');toast('时间到，请分享你的判断')}}},400);
const bank={
clear:'清空内存中的当前数据。先保存自己的工作，再切换案例。',input:'定义变量顺序，随后逐行读数，直到 end。这里一行对应一个观察单位。',end:'结束当前输入段。input 和 end 之间的数据需要一起运行。',label:'设置变量或取值的中文含义，原始数字不变。',list:'把选中的记录列出来。if 限定条件，in 限定行号，noobs 隐去系统行号。',isid:'检查一列或几列能否唯一标识每一行。出现重复或缺失时会报错。',pwd:'查看当前工作目录。找不到课程文件时，先核对这里。',describe:'检查字段名、类型、显示格式和标签，确认变量是字符串还是数值。',gsort:'按指定字段重新排序。字段前的减号表示从大到小，后续字段用于同分排序。',sort:'按指定变量从小到大排序。排序后再用 in 读取指定行。',summarize:'只使用该变量的非缺失观测。依次找有效数、均值、标准差、最小和最大值。detail 还显示分位点。',display:'把文字、计算式或刚保存的结果显示出来。r(mean) 是最近一次相关统计的均值。',assert:'验证条件是否成立。失败会中止执行，请先查数据和样本口径。',clonevar:'保留原列，复制出一列用于练习。',count:'统计符合条件的行数。与 summarize 给出的逐列有效数区分开。',replace:'按条件修改已有变量。注意缺失、零值和异常值之间的区别。',gen:'生成新变量。等号右边给出计算规则，if 限制在哪些记录上生成。',misstable:'检查缺失值分布，先确认哪些记录没有回答。',tab:'统计各类别频数。row 给出行百分比，missing 会把缺失单列出来。',tabstat:'按指定分组计算统计量。结合 n 看均值所用的有效样本数。',graph:'绘图、组合或导出图形。检查坐标、范围和单位是否一致。',twoway:'把散点、直线等图层放在同一坐标系。通常先写纵轴变量，再写横轴变量。',local:'设置局部宏。定义和引用需要在同一次执行中运行，避免引用时已失效。',global:'设置当前 Stata 会话可用的全局宏，课程路径和来源标签都通过它传递。',scalar:'把一个数字保存起来，避免下一条统计命令覆盖。',preserve:'暂时保存内存中的数据状态，之后用 restore 复原。',restore:'取回 preserve 保留的数据，适合在生成临时汇总表后返回。',collapse:'将逐条记录变成分组汇总。会改变内存数据，常与 preserve 配合。',export:'将结果写入外部文件。replace 会替换同名输出。',pwcorr:'报告两两相关系数。obs 同时列出每一对变量的有效样本数。',correlate:'计算相关矩阵，读取非对角线的数。相关本身不能证明因果。',regress:'最小二乘回归。第一个变量是要解释的结果，其余为解释变量。先看户数和单位，再读系数和区间。',predict:'利用刚估计的模型生成拟合值、残差等，具体输出由逗号后的选项决定。',estimates:'保存、恢复或并排展示模型。对照时先确认样本与变量口径。',margins:'在约定条件下求平均预测值或边际变化。先核对变化单位是概率还是金额。',lincom:'计算系数的线性组合，并给出相应标准误和置信区间。乘 100 或 10000 常用于换单位。',test:'检验指定的系数限制。要先读清原假设检验的是哪个值。',putexcel:'把值写入 Excel 的指定单元格。运行前关闭同名工作簿。',putdocx:'将段落、图形或表格写入 Word 文档，最后用 save 保存。',tempfile:'建立临时文件引用。应在同一执行段内保存和使用。',merge:'按键匹配两个文件。1:1 表示两个文件中的键都应唯一，核对 _merge 再决定是否保留。',save:'将当前数据写入文件，replace 会覆盖。只保存允许分享的汇总结果。',use:'读入 Stata 数据文件。带 clear 时会替换内存中的数据。',tsset:'声明时间索引。之后 L. 表示上一期，D. 表示本期减上期，注意缺期。',tsline:'按时间顺序画折线，先检查索引连续性和纵轴单位。',set:'调整当前环境。set seed 固定随机种子，set obs 指定记录数。',matrix:'建立、读取或展示矩阵。两组数字可以按行组合成一张结果表。',xtile:'按分位数划组。nq(10) 按变量分布分为十组，边界可能出现并列。',logit:'估计二元结果的对数胜算。需要 margins 等命令才能直接比较预测概率。',marginsplot:'把上一条 margins 的预测和区间绘制出来。',dfuller:'检验单位根。没有拒绝原假设不代表已证明存在单位根。',estat:'对最近的估计做诊断。archlm 检查残差中是否存在 ARCH 效应。',arch:'拟合条件波动模型。估计结束后还要检查收敛、参数和残差。',wntestq:'对指定滞后阶数的序列相关性做联合检验。',do:'按顺序执行另一个 do 文件。$F36 是初始化脚本设置的课程目录。',log:'打开或关闭运行日志，便于复核计算步骤。',keep:'只保留选定变量或记录，注意筛选后样本数量。',drop:'移除列或行。在删除匹配标识前先看匹配是否成功。',return:'列出最近一次返回的结果，找到可在后续命令中使用的名字。',if:'条件为真时才执行后续程序块。花括号内的代码要一起选中。',version:'指定所用的 Stata 语法版本。',capture:'捕获错误码。常用于关闭可能未开启的日志，不能把被忽略的错误当作成功。',quietly:'执行命令但隐藏常规输出，不会改变其计算结果。'};
function keyword(s){let line=s.trim(),k=line.split(/\s+/)[0];return k==='quietly'?line.split(/\s+/)[1]:k}
function highlight(line){
 if(line.trim().startsWith('*'))return '<span class="com">'+esc(line)+'</span>';
 return line.split(/("[^"]*"|\/\/.*|[A-Za-z_$][A-Za-z_\d$]*|\b\d+(?:\.\d+)?\b)/g).filter(Boolean).map(t=>{let cl=t.startsWith('"')?'str':t.startsWith('//')?'com':Object.hasOwn(bank,t)?'kw':/^(\d|\$)/.test(t)?'num':/^(by|stat|n|if|in|using|missing|double|byte|mean|robust|vce|detail|noobs|sort|level)$/.test(t)?'opt':'';return cl?'<span class="'+cl+'">'+esc(t)+'</span>':esc(t)}).join('')
}
