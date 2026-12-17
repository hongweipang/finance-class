'use strict';
const blackboard={};
function chalkStart(){
 const [q]=D.chalk[w];
 return `<div class="chalkentry"><strong>${esc(q)}</strong>${btn('chalk',ic('pen',16)+'三步板书','primary')}</div>`
}
function chalkShow(){
 const [q,a,b,c,error,repair,out]=D.chalk[w],s=blackboard[w]??={step:1,corrected:false};
 pop(labTitle(w)+' · 三步板书',`<div class="chalkshow"><h2>${esc(q)}</h2>${[a,b,c].slice(0,s.step).map((x,j)=>`<div class="chalkstep"><strong>${pad(j+1)}</strong><p>${esc(x)}</p></div>`).join('')}${s.step===3?`<div class="fallacy"><small>请找出这句话的问题</small><b>“${esc(error)}”</b>${s.corrected?'<p>'+esc(repair)+'</p><div class="delivery">'+esc(out)+'</div>':btn('repair','看如何改正','outline')}</div>`:''}
 <div class="footnav">${btn('chalkBack',ic('left',15)+'上一步','outline','',s.step<=1?'disabled':'')}<small>${s.step} / 3</small>${s.step===3?btn('chalkReset','从头演示','outline'):btn('chalkNext','揭晓下一步 '+ic('arrow',15),'primary')}</div></div>`,true)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-a]')?.dataset.a;
 if(!['chalk','chalkBack','chalkNext','chalkReset','repair'].includes(a))return;
 const s=blackboard[w]??={step:1,corrected:false};
 if(a==='chalkBack'){s.step=Math.max(1,s.step-1);s.corrected=false}
 if(a==='chalkNext')s.step=Math.min(3,s.step+1);
 if(a==='repair')s.corrected=true;
 if(a==='chalkReset'||a==='chalk'){s.step=1;s.corrected=false}
 chalkShow()
})
