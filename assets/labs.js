'use strict';
const teal='#128780',gold='#f3a54f',blue='#5779be',smallRows=[[2,2,2],[3,3,3],[4,2,2],[5,4,3],[6,5,4],[7,4,2],[8,7,5],[9,5,3]],inc=smallRows.map(x=>x[0]),sp=smallRows.map(x=>x[1]),popn=smallRows.map(x=>x[2]),families=inc.map((_,i)=>(i+1)+' 号'),mean=a=>a.reduce((s,v)=>s+v,0)/a.length,sum=a=>a.reduce((s,v)=>s+v,0);
const fmt=(x,n=2)=>x==null?'未答':Number(x).toLocaleString('zh-CN',{maximumFractionDigits:n}),fx=(x,n=2)=>Number(x).toFixed(n),cov=(a,b)=>mean(a.map((v,i)=>(v-mean(a))*(b[i]-mean(b)))),corr=(a,b)=>cov(a,b)/Math.sqrt(cov(a,a)*cov(b,b));
const srcH='CHFS 2021 · 未加权样本',src8='课堂模拟 · 8 户',srcM='课程宏观包 · 2019—2022',srcC='CMES 2015 · 未加权样本';
function chart(d,asTable=false){
 let {labels,data,names,unit,style,precision=2}=d;
 if(asTable)return `<div class="tabwrap"><table class="raw"><thead><tr><th>${d.axis||'分组'}</th>${names.map(n=>'<th>'+n+' ('+unit+')</th>').join('')}${d.pop?'<th>人口 (人)</th>':''}</tr></thead><tbody>${labels.map((l,i)=>`<tr><td>${l}</td>${data.map(r=>'<td>'+fmt(r[i],precision)+'</td>').join('')}${d.pop?'<td>'+popn[i]+'</td>':''}</tr>`).join('')}</tbody></table></div>`;
 if(d.interval)return spotlight(d);
 const narrow=innerWidth<600,W=narrow?384:640,H=narrow?276:252,top=17,h=H-52,left=narrow?43:54,len=W-left-12,N=labels.length,line=style==='line',colors=[teal,gold,blue],flat=data.flat().filter(v=>v!=null),rawLo=Math.min(0,...flat),rawHi=Math.max(0,...flat)||1,step0=(rawHi-rawLo)/5,pow=10**Math.floor(Math.log10(step0)),step=[1,1.5,2,2.5,3,4,5,6,8,10].find(v=>v>=step0/pow)*pow,lo=Math.floor(rawLo/step)*step,hi=Math.ceil(rawHi/step)*step,sy=v=>top+(hi-v)*h/(hi-lo),slot=len/N,X=i=>left+slot*(i+.5),S=narrow?12:13;
 let g=`<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(d.title+'，单位'+d.unit+'。可切换到数据表查看精确值。')}">`;
 for(let j=0;j<=Math.round((hi-lo)/step);j++){
 let v=lo+j*step,y=sy(v);
 g+=`<path d="M${left} ${y}h${len}" stroke="${Math.abs(v)<1e-9?'#ccdada':'#d8e3e7'}" stroke-dasharray="${Math.abs(v)<1e-9?'0':'4,4'}"/><text x="${left-10}" y="${y+4}" text-anchor="end" font-size="${S}">${fmt(+v.toPrecision(8),4)}</text>`}
 if(line) data.forEach((a,j)=>{if(d.scatter&&j===0)return;g+=`<polyline points="${a.map((v,i)=>X(i)+','+sy(v)).join(' ')}" stroke="${colors[j]}" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="2.7"/>`});
 labels.forEach((l,i)=>{
 let x=X(i),wid=Math.min(42,slot*.65/data.length),t=l+'　'+names.map((n,j)=>n+' '+fmt(data[j][i],precision)+' '+unit).join(' · ');
 g+=`<g class="col" data-tip="${esc(t)}" tabindex="0" role="img" aria-label="${esc(t)}"><rect x="${x-slot/2}" y="0" height="${h+top+5}" width="${slot}" rx="6" fill="${d.mark===i?'rgba(119,203,184,.23)':'transparent'}"/>`
 if(d.scatter&&d.mark===i)g+=`<path d="M${x} ${sy(data[0][i])}V${sy(data[1][i])}" stroke="#a64f42" stroke-width="3.5" stroke-dasharray="4 2"/>`;
 data.forEach((a,j)=>{let v=a[i];if(v==null)return;
 if(line){g+=`<circle cx="${x}" cy="${sy(v)}" r="${N>20?1.7:4}" stroke="#fff" stroke-width="${N>20?0:1.5}" fill="${colors[j]}"/>`;return}
 let x0=x-data.length*wid/2+j*wid+1.6,y=Math.min(sy(0),sy(v)),bh=Math.max(.1,Math.abs(sy(0)-sy(v))),rw=Math.max(wid-3.2,1),r=Math.min(4,rw/2,bh/2);
 g+=`<path d="M${x0} ${y+bh}V${y+r}q0 -${r} ${r} -${r}h${rw-r*2}q${r} 0 ${r} ${r}V${y+bh}Z" fill="${colors[j]}"/>`;
 if((N*data.length<=(narrow?8:16)&&Math.abs(v)<10)||N*data.length<=4)g+=`<text class="v" x="${x0+rw/2}" y="${y-6}" text-anchor="middle" font-size="${S-1}">${fmt(v,precision)}</text>`;
 });
 if(i%Math.ceil(N/(narrow?8:12))===0)g+=`<text x="${x}" y="${top+h+23}" text-anchor="middle" font-size="${S}">${esc(narrow?l.replace(' 号','').replace('第',''):l)}</text>`;g+='</g>'});
 return `<div class="plotwrap">${g}</svg><div class="tip"></div></div>`
}
function lab(i,interactive){
 const s=interactive?(inputs[i]??={}):{},opt=[],choose=(tag,a,start=0)=>{const key=opt.length,v=s[key]??start;opt.push(`<div class="choice"><b>${tag}</b><div class="segment">${a.map((l,j)=>btn('choose',l,j===v?'active':'',key+'_'+j)).join('')}</div></div>`);return v},
 range=(tag,min,max,def,unit='',step=1)=>{const key=opt.length,v=s[key]??def;opt.push(`<label class="slider"><span>${tag}<b>${fmt(v,3)} ${unit}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-range="${key}" aria-label="${tag}"><small>${min}<span>${max}</span></small></label>`);return v};
 let d={},answer='',how='',code=cue[i];
 function draw(title,source,unit,labels,names,data,style='bar',precision=2){d={title,source,unit,labels,names,data,style,precision}}
 function eight(a,b){draw('八户家庭的收入与消费',src8,'万元',families,['年收入','年消费'],[a,b]);d.pop=true;d.axis='户号'}
 function detail(a,h,c){answer=a;how=h;if(c)code=c}
 const models=[1121.76,3751.82,4259.54],windows=['全样本','P1–P99','P5–P95'],b10=[5.68,4.01,4.63,5.69,6.08,7.31,7.89,9.28,10.97,17.64];
 switch(i){
 case 0:{
 const j=range('选择家庭',1,8,8,'号')-1,b=sp.slice(),v=range('调整年消费',0,12,b[j],'万元');b[j]=v;eight(inc,b);
 const best=b.map((x,k)=>x===Math.max(...b)?(k+1)+' 号':'').filter(Boolean);
 detail('最高消费户为 '+best.join('、'),'户均消费为 '+fmt(mean(b),3)+' 万元，相比原账本'+(mean(b)===mean(sp)?'不变':(mean(b)>mean(sp)?'增加':'减少')+fmt(Math.abs(mean(b)-mean(sp))*10000,0)+' 元')+'。只改了一户，总额变化要除以 8。',`replace spend=${v} if id==${j+1}\ngsort -spend id\nlist id spend in 1/3\nsummarize spend`);if(interactive)d.mark=j;break}
 case 1:{
 let j=range('哪户未回答',1,8,8,'号')-1,x=inc.filter((_,k)=>k!==j);
 draw('漏报一户后，均值怎样变化',src8,'万元',['完整八户','只算回答者','误填为零'],['户均收入'],[[mean(inc),mean(x),sum(x)/8]],'bar',3);
 detail('有效分母是 7 户','把未答填为零会把回答者均值压低 '+fmt(mean(x)-sum(x)/8,3)+' 万元。改动仅用于模拟缺失。',`replace reported=inc\nreplace reported=. if id==${j+1}\nsummarize reported`);break}
 case 2:{
 const v=range('第 8 户收入',9,900,90,'万元'),m=(35+v)/8;
 draw('改动一户前后的收入统计',src8,'万元',['原始账本','改动后'],['平均数','中位数'],[[5.5,m],[5.5,5.5]],'bar',3);
 detail('均值变为 '+fmt(m,3)+' 万元','中位数仍为 5.5 万元。第 8 户一直排在最后，中间两户的收入没变。',`replace shock=${v} if id==8\ntabstat inc shock, stat(mean p50)`);break}
 case 3:{
 const k=choose('收入门槛',['5 万元','8 万元']),t=k?8:5,a=k?[5.76703,12.10357,14556,7471]:[5.225611,10.658881,11119,10908];
 draw('两组家庭的平均消费',srcH,'万元',['低于 '+t+' 万元',t+' 万元及以上'],['户均消费'],[[a[0],a[1]]]);
 detail('高组多 '+fx(a[1]-a[0])+' 万元','低组 '+fmt(a[2])+' 户，高组 '+fmt(a[3])+' 户。切换界线后有些家庭换组，组差也会改变。',`local cut=${t}\ngen byte high=inc>=\`cut' if !missing(inc)\ntabstat spend, by(high) stat(n mean)`);break}
 case 4:{
 let k=choose('收入窗口',['4 至 6 万元','6 至 8 万元']),a=k?[6.344316,7.474053,778,506]:[5.494365,6.791602,884,600];
 draw('相近收入家庭的消费均值',srcH+' · '+(k?'6–8':'4–6')+' 万元','万元',['两人户','三人户'],['户均消费'],[[a[0],a[1]]]);
 detail('两组相差 '+fx(a[1]-a[0])+' 万元','两人户 '+a[2]+' 户，三人户 '+a[3]+' 户。即使收入相近，也不能排除年龄或住房状况的差异。',`tabstat spend if inrange(inc,${4+2*k},${6+2*k}) & inlist(n,2,3), by(n) stat(n mean)`);break}
 case 5:{
 const k=range('选择家庭',1,8,5,'号')-1,a=inc.map(v=>(6+4*v)/7),r=sp[k]-a[k];
 draw('实际消费与直线拟合值',src8,'万元',inc.map(x=>x+'万'),['实际消费','拟合消费'],[sp,a],'line');d.axis='家庭收入';d.mark=k;d.scatter=true;
 detail('第 '+(k+1)+' 户残差为 '+fx(r,3)+' 万元','收入 '+inc[k]+' 万元，实际消费 '+sp[k]+' 万元，拟合值 '+fx(a[k],3)+' 万元。该户位于直线'+(r>0?'上方。':r<0?'下方。':'上。'),`regress spend inc\npredict double yhat, xb\nlist id spend yhat if id==${k+1}`);break}
 case 6:{
 let n=range('家庭人口',2,5,3,'人'),v=range('选择收入',2,9,6,'万元'),b=inc.map(t=>-.9+.364705882*t+.964705882*n);
 draw('拟合消费随收入的变化',src8,'万元',inc.map(x=>x+'万'),['仅用收入','控制人口 · '+n+' 人'],[inc.map(t=>(6+4*t)/7),b],'line');d.mark=v-2;d.axis='家庭收入';
 detail('拟合消费 '+fx(b[v-2])+' 万元','把人数固定为 '+n+' 人后，收入每高 1 万元，拟合消费约高 3,647 元。调整人口会移动直线，斜率保持不变。',`regress spend inc n\nmargins, at(inc=${v} n=${n})`);break}
 case 7:{
 const j=range('漏报人口的家庭',1,8,7,'号')-1,[x,y,n]=[inc,sp,popn].map(a=>a.filter((_,k)=>k!==j)),b=cov(x,y)/cov(x,x),c=(cov(x,y)*cov(n,n)-cov(x,n)*cov(y,n))/(cov(x,x)*cov(n,n)-cov(x,n)**2);
 draw('三次回归的收入系数',src8,'万元 / 万元',['A 全部简式','B 同户简式','C 同户多元'],['收入系数'],[[4/7,b,c]],'bar',4);
 detail('B 到 C 变化 '+fx(c-b,4),'A 到 B 仅换样本，变化 '+fx(b-4/7,4)+'。B 和 C 用相同七户，只有这一步加入了人口。',`replace persons=n\nreplace persons=. if id==${j+1}\nregress spend inc persons\ngen byte common=e(sample)\nregress spend inc if common`);break}
 case 8:case 9:{
 let is9=i===8,v=is9?range('关注的差额',0,2200,1500,'元',50):0,k=is9?1:choose('标准误',['常规','异方差稳健'],1),a=k?[716.55,1121.76,1526.96]:[1074.26,1121.76,1169.26];
 draw('每万元收入对应的拟合消费差',srcH,'元',['95% 下限','点估计','95% 上限'],['拟合差额'],[a]);d.mark=1;d.interval=true;d.ref=is9?v:null;
 if(is9)detail(fmt(v)+' 元'+(v>=a[0]&&v<=a[2]?'在区间内':'在区间外'),'区间为 '+a[0]+' 到 '+a[2]+' 元。检验时把你关心的金额先换成万元。',`regress spend inc n, vce(robust)\nlincom 10000*inc\ntest inc=${fx(v/10000,3)}`);
 else detail('区间宽度约 '+fx(a[2]-a[0])+' 元','标准误约 '+(k?'206.73':'24.23')+' 元。对照两种算法，点估计始终是 1,121.76 元。区间按独立观测计算，未调整复杂抽样。',`regress spend inc n${k?', vce(robust)':''}\nlincom 10000*inc`);break}
 case 10:{
 const k=choose('比较指标',['有股票账户','报告持股'],1),a=k?[169/11024,857/10605]:[237/11077,1209/10874];
 draw(k?'按收入组比较持股比例':'按收入组比较开户比例',srcH,'%',['低于 5 万元','5 万元及以上'],[k?'持股':'开户'],[a.map(x=>x*100)]);
 detail('相差 '+fx(100*(a[1]-a[0]),3)+' 个百分点','有效分母为 '+(k?'21,629':'21,951')+' 户。比较两种指标时，不仅定义不同，分母也变了。',`tab hi ${k?'held':'acct'}, row\nregress ${k?'held':'acct'} hi, vce(robust)`);break}
 case 11:{
 let k=choose('被拒组与谁比',['未申请','正在申请']),g=k?'正在申请':'未申请',a=75/230,b=k?97/207:220/579;
 draw('不同融资状态下的研发创新比例',srcC,'%',[g,'申请被拒'],['报告研发创新'],[[100*b,100*a]]);
 detail('被拒组低 '+fx(100*(b-a),3)+' 个百分点','被拒组 230 家中 75 家报告创新，'+g+'组 '+(k?'207 家中 97':'579 家中 220')+' 家报告创新。研发活动可能早于申请。',`gen byte group2=e1015==3 if eligible & inlist(e1015,${k?4:2},3)\ntab group2 innov, row`);break}
 case 12:{
 const v=range('2022 年月份',1,12,12,'月'),k=choose('图形指标',['M2 余额','同比增速'],1),arr=D.mon.slice(-12),a=D.mon[35+v],b=D.mon[34+v],change=a[2]-b[2];
 draw('2022 年 M2 '+(k?'同比增速':'余额'),srcM,k?'%':'万亿元',arr.map((_,i)=>i+1+'月'),[k?'同比':'余额'],[arr.map(x=>k?x[2]:x[1]/10000)],'line');d.mark=v-1;
 detail('余额较上月变化 '+fx((a[1]-b[1])/10000,3)+' 万亿元','同比增速由 '+b[2]+'% 变为 '+a[2]+'%，变化 '+fx(change,1)+' 个百分点。两条变化的方向'+(((a[1]-b[1])*change<0)?'相反。':'可对照检查。'),`list date balance m2_yoy db dg if tm==ym(2022,${v})`);break}
 case 13:{
 let k=choose('指标',['余额','同比']),j=choose('时间窗口',['四年','前两年','后两年']),a=D.mon.slice(j===2?24:0,j===1?24:48),x=a.map(t=>t[k+1]),y=a.map(t=>t[k+3]);
 draw('全国 M0 和 M2 的'+(k?'同比':'余额指数'),srcM,k?'%':'首月 = 100',a.map(t=>t[0].slice(2).replace('-','/')),['M0','M2'],[y,x].map(t=>k?t:t.map(v=>v/t[0]*100)),'line');
 detail('相关系数 '+fx(corr(x,y),4),a.length+' 个月。'+(k?'同比增速的相邻窗口存在重叠。':'两条线各自按窗口首月归一为 100。')+'相关不能识别政策效果。',`correlate ${k?'m0_yoy m2_yoy':'m0 m2'}${['',' if yr<=2020',' if yr>=2021'][j]}`);break}
 case 14:{
 const k=choose('纳入范围',['全部完整户','至少 2 人']),a=[1121.76,1178.04];
 draw('同一模型的两种纳入范围',srcH,'元 / 万元',['全部完整户','至少 2 人'],['拟合差额'],[a]);d.mark=k;
 detail('报告样本 '+(k?'19,889':'22,027')+' 户','本例控制家庭人口，收入高 1 万元，拟合消费相差 '+fmt(a[k])+' 元。'+(k?'此时题目也要说明排除了单人户。':'这是未加权样本内的比较。'),`regress spend inc n${k?' if n>=2 & !missing(n)':''}, vce(robust)\nlincom 10000*inc`);break}
 case 15:{
 let k=choose('模拟复核',['一致','漏换单位','误用常规 SE','少一户']),a=[1121.76,.112176,1121.76,1121.76],e=[206.73,206.73,24.23,206.73];
 draw('同伴核对表','课堂演示 · 基准来自 CHFS','元',['基准表','复算表'],['差额','标准误'],[[1121.76,a[k]],[206.73,e[k]]]);
 detail(k?'核对未通过':'核对通过',['两次均为 22,027 户。实际复核还要确认版本一致。','系数相差一万倍。检查消费一列是元还是万元。','系数一致，但标准误不同。检查是否遗漏了 vce(robust)。','模拟户数为 22,026，基准为 22,027。即使图中数字相同，仍要先查样本。'][k],`* 课堂排错。构造待复核的摘要，只报告差异，不中断后面的操作。\nscalar checkN=e(N)${k===3?'-1':''}\nscalar checkB=_b[inc]${k===1?'':'*10000'}\n${k===2?'quietly regress spend inc n\n':''}scalar checkSE=_se[inc]*10000\ndisplay "户数差 " checkN-calcN\ndisplay "金额差 " checkB-calcB\ndisplay "标准误差值 " checkSE-calcSE\ndisplay "全部一致为1 " (checkN==calcN & abs(checkB-calcB)<.0001 & abs(checkSE-calcSE)<.0001)`);break}
 case 16:{
 const k=choose('收入范围',windows,1);
 draw('收入窗口与拟合消费差额',srcH,'元 / 万元',windows,['拟合差额'],[models]);d.mark=k;
 detail('每万元对应 '+fmt(models[k])+' 元','与全样本相比变化 '+fx(models[k]-models[0])+' 元。收窄窗口后方向一致，但量级很敏感。',k?`quietly summarize inc if base, detail\ngen byte chosen=base & inrange(inc,r(p${k===1?1:5}),r(p${k===1?99:95}))\nregress spend inc n if chosen, vce(robust)`:'regress spend inc n, vce(robust)');break}
 case 17:{
 const k=choose('展示证据',['分组均值','控制人口']);
 if(k)draw('控制家庭人口后的拟合差',srcH,'元 / 万元',windows.slice(0,2),['拟合差额'],[models.slice(0,2)]);
 else draw('收入十分位组的户均消费',srcH,'万元',b10.map((_,i)=>i+1+'组'),['户均消费'],[b10],'line');
 detail(k?'表中比较人口相同的家庭':'图中每一点代表一组家庭',k?'同一组控制变量，不同的收入窗口，量级变化很大。':'这张图没有控制人数。用 30 秒讲对象、60 秒讲结果、60 秒讲口径变化、30 秒讲限制。',k?'regress spend inc n, vce(robust)\nlincom 10000*inc\ngen byte base=e(sample)\nquietly summarize inc if base, detail\ngen byte mid=base & inrange(inc,r(p1),r(p99))\nregress spend inc n if mid, vce(robust)\nlincom 10000*inc':'xtile band=inc, nq(10)\ncollapse (mean) spend, by(band)\nlist, noobs');break}
 case 18:{
 let k=choose('家庭规模',['不超过 3 人','4 人及以上']),a=k?[1.6,6.7]:[2.3,14.1];
 draw('按规模比较预测开户概率',srcH+' · 四舍五入','%',['低收入组','高收入组'],['不超过 3 人','4 人及以上'],[[2.3,14.1],[1.6,6.7]]);
 detail('约差 '+fx(a[1]-a[0],1)+' 个百分点','这里的概率来自交互模型，和单独控制连续人口变量的模型口径不同。',`logit account i.high##i.big if used, vce(robust)\nmargins high, at(big=${k})`);break}
 case 19:{
 let v=range('测试月份',1,12,4,'月'),r=D.fc[v-1];
 draw('2022 年 M2 同比一步预测','宏观包 · 固定训练期','%',D.fc.map((_,i)=>i+1+'月'),['实际','AR(1)','上月值'],[0,1,2].map(j=>D.fc.map(x=>x[j])),'line');d.mark=v-1;
 detail('当月更接近实际值的是'+(r[3]<r[4]?' AR(1)':'上月值'),'绝对误差分别为 '+fx(r[3],3)+' 和 '+fx(r[4],3)+' 个百分点。全年的平均绝对误差约为 0.479 和 0.500。',`list date m2_yoy ar prev ae_ar ae_last if tm==ym(2022,${v})`);break}
 case 20:{
 const y=range('报价年份',2018,2024,2024,'年'),a=D.sh.slice(1).map(([date,v],i)=>[date,100*(v-D.sh[i][1])]).filter(t=>+t[0].slice(0,4)===y),arr=Array.from({length:12},(_,m)=>a.filter(t=>+t[0].slice(5,7)===m+1).map(t=>t[1]));
 draw(y+' 年相邻报价的月内波动','7 天期 Shibor · 报价日','基点',arr.map((_,i)=>i+1+'月'),['最大上行','最大下行幅度'],[arr.map(t=>Math.max(0,...t)),arr.map(t=>-Math.min(0,...t))]);
 let b=a.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0];
 detail('最大绝对变化为 '+fmt(Math.abs(b[1]))+' 个基点',b[0]+' 较上一报价'+(b[1]<0?'下行':'上行')+'。这是历史变化幅度，不能替代条件波动率。',`gen double size=abs(bp)\nquietly summarize size if year(day)==${y}, meanonly\nlist day bp if year(day)==${y} & size==r(max), noobs`);break}
 case 21:{
 let j=range('查看年末',2020,2025,2025,'年')-2020,k=choose('选择指标',['住户占比','存贷余额']),a=D.local[j];
 draw('西藏金融机构人民币'+(k?'存贷款':'存款结构'),'西藏自治区年度统计公报',k?'亿元':'%',D.local.map(t=>t[0]+''),k?['存款余额','贷款余额']:['住户存款占比'],k?[1,3].map(b=>D.local.map(t=>t[b])):[D.local.map(t=>100*t[2]/t[1])],'line');d.mark=j;
 detail(a[0]+' 年住户占比 '+fx(a[2]*100/a[1])+'%','住户存款 '+fmt(a[2])+' 亿元，其他存款 '+fmt(a[1]-a[2])+' 亿元。地区存款构成不能直接反映储蓄意愿。',`list year dep hhdep share other if year==${a[0]}`);break}
 }
 return {d,answer,how,code,controls:opt.join('')}
}
