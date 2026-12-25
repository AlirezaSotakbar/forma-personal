
const out={};
out.total=EXERCISES.length;
out.ids=new Set(EXERCISES.map(x=>x.id)).size;
const modes=['gym','homeDumbbells','bodyweight'];
out.altFail={};modes.forEach(m=>{let bad=[];EXERCISES.forEach(x=>{if(!exerciseAvailable(x,m))return;const a=F99_alternatives(x,8,m);if(a.length<2)bad.push(x.id+':'+a.length);});out.altFail[m]=bad.slice(0,15).concat(['n='+bad.length]);});
// jalali check
let jbad=0;for(let i=0;i<400;i++){const d=new Date(2024,0,1+i*7,12);const [jy,jm,jd]=F99_toJalali(d.getFullYear(),d.getMonth()+1,d.getDate());const s=d.toLocaleDateString('en-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});const [m,dd,y]=s.split('/').map(Number);if(m!==jm||dd!==jd||y!==jy)jbad++;const [gy,gm,gd]=F99_fromJalali(jy,jm,jd);if(gy!==d.getFullYear()||gm!==d.getMonth()+1||gd!==d.getDate())jbad+=1000;}
out.jalaliMismatch=jbad;out.today=dateLabel('2026-12-25');
// plans
const base={name:'t',age:'30',sex:'male',height:'175',weight:'80',targetWeight:'75',goal:'muscleGain',trainingDays:'4',sessionLength:'60',experience:'intermediate',trainingSplit:'auto',volumePreference:'moderate',equipment:'gym',activity:'light',postureGoals:[],postureSafety:'clear'};
function run(over,label,n=3){Object.assign(state.profile,base,over);state.trainingPlan=null;const res=[];for(let i=0;i<n;i++){F99_build({});res.push(state.trainingPlan);}
 const sig=p=>p.days.map(d=>d.items.map(i=>i.exerciseId).join(',')).join('|');
 out[label]={days:res[0].days.length,distinct:new Set(res.map(sig)).size,changed:res.map(r=>r.changed+'/'+r.total),mins:res[0].days.map(d=>d.estMin),first:res[0].days[0].items.map(i=>i.exerciseId+' '+i.sets+'x'+i.reps).join('; '),why:res[0].why.length};return res;}
run({},'gym4');run({equipment:'bodyweight',trainingDays:'3',experience:'beginner',job:'desk',correctiveOn:'home'},'home3desk');
run({equipment:'homeDumbbells',trainingDays:'5',sport:'football',limitations:'زانو درد',sessionLength:'90'},'dumb5knee');
run({equipment:'gym',trainingDays:'6',sessionLength:'180',goal:'fatLoss',experience:'advanced',volumePreference:'high',focusAreas:['arms','glutes']},'gym6long');
run({trainingDays:'2',sessionLength:'20',experience:'beginner'},'short');
// profile-change effect
Object.assign(state.profile,base);state.trainingPlan=null;F99_build({});const a=JSON.stringify(state.trainingPlan.days);state.profile.goal='fatLoss';state.profile.sport='swimming';F99_build({});out.profileChangeDiffers=a!==JSON.stringify(state.trainingPlan.days);
// startPlanDay & pages
state.activeWorkout=null;startPlanDay(0);out.activeItems=state.activeWorkout?.items.length;
['home','training','food','journal','progress','coach'].forEach(p=>{state.page=p;try{render();}catch(e){out['render_'+p]=String(e.stack).slice(0,300);}});
try{out.trainingHtml=renderTraining().length;out.suppLen=F99_suppHtml().length;out.wiz=F99_wizHtml?(F99_wizInit(),F99_wizHtml().length):0;out.cal=F99_calendarHtml().length;}catch(e){out.err=String(e.stack).slice(0,500);}
out.libraryNoStartBtn=!renderTraining().includes('data-action="start-workout"');
console.log(JSON.stringify(out,null,1));
