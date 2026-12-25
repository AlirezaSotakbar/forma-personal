/* FORMA v0.99 UI layer: patterns from Strong/Hevy-style trackers (big targets, set check-off, auto rest, today card, weekly progress). */
'use strict';
function UI_weekCount(){const d=new Date();const back=(d.getDay()+1)%7;const start=new Date(d.getFullYear(),d.getMonth(),d.getDate()-back,12);const iso=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;const s0=iso(start);return new Set(state.workouts.filter(w=>w.date>=s0).map(w=>w.date)).size;}
function UI_daysSince(){const last=[...state.workouts].map(w=>w.date).sort().pop();if(!last)return null;return Math.round((new Date(todayISO()+'T12:00:00')-new Date(last+'T12:00:00'))/86400000);}
function UI_homeCards(){
  const pl=state.trainingPlan,plan=Math.max(1,safeNum(state.profile.trainingDays,3)),done=UI_weekCount(),pct=Math.min(100,Math.round(done/plan*100)),ds=UI_daysSince();
  let next='';
  if(state.activeWorkout){next=`<section class="card ui-next"><div class="ui-next-top"><span class="pill">${tr('در حال انجام','In progress')}</span><strong data-session-elapsed>00:00:00</strong></div><h3>${esc(state.activeWorkout.name)}</h3><button class="btn block" data-action="start-next-day">${tr('ادامه جلسه','Continue session')}</button></section>`;}
  else if(pl){const i=F99_nextDayIndex();const d=pl.days[i<0?0:i];if(d){const names=d.items.slice(0,3).map(it=>{const ex=EXERCISES.find(e=>e.id===it.exerciseId);return ex?tr(ex.fa,ex.en):'';}).filter(Boolean).join(' · ');next=`<section class="card ui-next"><div class="ui-next-top"><span class="pill">${tr('تمرین بعدی','Up next')}</span><small>${fmt(d.estMin||0)} ${t('minutes')} · ${fmt(d.items.length)} ${tr('حرکت','exercises')}</small></div><h3>${esc(tr(d.nameFa,d.nameEn))}</h3><p class="tiny">${esc(names)}</p><button class="btn block" data-action="start-next-day">${tr('شروع','Start')}</button></section>`;}}
  else next=`<section class="card ui-next"><h3>${tr('برنامه‌ات را بساز','Build your plan')}</h3><p class="tiny">${tr('چند سؤال کوتاه، یک برنامه شخصی.','A few short questions, one personal plan.')}</p><button class="btn block" data-action="open-wizard">${tr('شروع ویزارد','Start wizard')}</button></section>`;
  const week=`<section class="card ui-week"><div class="ui-next-top"><strong>${tr('پیشرفت این هفته','This week')}</strong><small>${fmt(done)} / ${fmt(plan)} ${tr('جلسه','sessions')}</small></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><p class="tiny">${ds===null?tr('اولین جلسه‌ات را ثبت کن.','Log your first session.'):(ds===0?tr('امروز تمرین کرده‌ای.','You trained today.'):tr(`${ds} روز از آخرین جلسه گذشته.`,`${ds} days since your last session.`))}</p></section>`;
  return next+week;
}
function UI_post(){
  const view=document.getElementById('view');if(!view)return;
  if(state.page==='home'){const hero=view.querySelector('.hero-card');if(hero&&!view.querySelector('.ui-next'))hero.insertAdjacentHTML('afterend',UI_homeCards());}
  if(state.page==='training'){
    view.querySelectorAll('.plan-ex-list').forEach(l=>{if(l.parentElement&&l.parentElement.tagName==='DETAILS')return;const n=l.children.length;const d=document.createElement('details');d.className='ui-ex-fold';d.innerHTML=`<summary>${tr('مشاهده حرکات','Show exercises')} (${fmt(n)})</summary>`;l.parentNode.insertBefore(d,l);d.appendChild(l);});
    const a=state.activeWorkout;
    if(a)view.querySelectorAll('.set-row').forEach(row=>{const inp=row.querySelector('input[data-item]');if(!inp||row.querySelector('.ui-done'))return;const i=Number(inp.dataset.item),j=Number(inp.dataset.set);const done=!!a.items[i]?.sets[j]?.done;row.classList.toggle('is-done',done);row.insertAdjacentHTML('beforeend',`<button class="ui-done ${done?'on':''}" data-action="set-done" data-item="${i}" data-set="${j}" aria-label="${tr('ثبت ست','Complete set')}">✓</button>`);});
  }
  document.querySelectorAll('input[type=number]').forEach(x=>{if(!x.inputMode)x.inputMode=x.step&&x.step!=='1'?'decimal':'numeric';});
  let pill=document.getElementById('uiPill');
  if(state.activeWorkout&&state.page!=='training'){if(!pill){pill=document.createElement('button');pill.id='uiPill';pill.className='ui-pill';pill.dataset.action='start-next-day';document.body.appendChild(pill);}pill.innerHTML=`● ${tr('جلسه فعال','Active session')} <b data-session-elapsed>00:00:00</b>`;pill.hidden=false;if(typeof startSessionClock==='function')startSessionClock();}
  else if(pill)pill.hidden=true;
}
const _UI_fx=formaExtraAction;
formaExtraAction=function(action,btn,e){
  if(action==='set-done'){
    syncWorkoutInputs();const a=state.activeWorkout;const i=Number(btn.dataset.item),j=Number(btn.dataset.set);const st=a?.items[i]?.sets[j];if(!st)return true;
    st.done=!st.done;saveState();btn.classList.toggle('on',st.done);btn.closest('.set-row')?.classList.toggle('is-done',st.done);
    if(st.done){const lo=Number(String(a.items[i].repRange||'8-12').split('-')[0])||10;startRestTimer(lo<=6?150:(lo<=10?90:60));try{navigator.vibrate&&navigator.vibrate(25);}catch(_){}}
    return true;}
  return _UI_fx(action,btn,e);
};
const _UI_start=startPlanDay;
startPlanDay=function(i){_UI_start(i);const a=state.activeWorkout;if(!a||a._prefilled)return;a._prefilled=true;
  a.items.forEach(it=>{const last=[...state.workouts].reverse().find(w=>(w.items||[]).some(x=>x.exerciseId===it.exerciseId));const prev=last&&last.items.find(x=>x.exerciseId===it.exerciseId);
    if(prev&&prev.sets&&prev.sets.length)it.sets.forEach((s,k)=>{const p=prev.sets[Math.min(k,prev.sets.length-1)];if(p){s.weight=safeNum(p.weight);s.reps=safeNum(p.reps,s.reps);}});});
  saveState();render();window.scrollTo(0,0);};
const _UI_render=render;
render=function(){_UI_render();UI_post();};
render();
if(state.activeWorkout)startSessionClock();
