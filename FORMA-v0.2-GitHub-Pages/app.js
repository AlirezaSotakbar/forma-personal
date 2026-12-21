/* FORMA Personal Fitness PWA — local-first prototype */
'use strict';

const STORE_KEY = 'forma-private-v1';
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
};
const uid = () => (crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
const safeNum = (v, fallback=0) => Number.isFinite(Number(v)) ? Number(v) : fallback;

const EXERCISES = [
  {id:'squat',group:'legs',equipment:'body',level:'beginner',fa:'اسکوات وزن بدن',en:'Bodyweight Squat',muscleFa:'چهارسر، سرینی',muscleEn:'Quads, glutes',faDesc:'پاها تقریباً به عرض شانه. لگن را عقب و پایین ببَر؛ زانوها هم‌جهت پنجه‌ها بمانند. تا دامنه‌ای برو که ستون فقرات خنثی و کنترل حفظ شود.',enDesc:'Stand about shoulder-width. Sit hips down and back; track knees in line with toes. Use a range you can control while keeping a neutral trunk.',image:'squat.webp'},
  {id:'goblet_squat',group:'legs',equipment:'dumbbell',level:'beginner',fa:'اسکوات جام',en:'Goblet Squat',muscleFa:'چهارسر، سرینی، میان‌تنه',muscleEn:'Quads, glutes, core',faDesc:'دمبل را نزدیک سینه نگه دار. آرنج‌ها رو به پایین؛ با کنترل بنشین و از تمام کف پا بلند شو.',enDesc:'Hold one dumbbell close to your chest. Keep elbows down, descend under control, and stand through the whole foot.',image:'goblet_squat.webp'},
  {id:'dumbbell_bench_press',group:'push',equipment:'dumbbell',level:'beginner',fa:'پرس سینه دمبل',en:'Dumbbell Bench Press',muscleFa:'سینه، پشت بازو، سرشانه جلو',muscleEn:'Chest, triceps, front delts',faDesc:'کتف‌ها را روی نیمکت پایدار کن. دمبل‌ها را با مچ خنثی پایین بیاور و بدون ضربه به بالا پرس کن.',enDesc:'Set your shoulder blades against the bench. Lower dumbbells with neutral wrists, then press smoothly without bouncing.',image:'dumbbell_bench_press.webp'},
  {id:'lat_pulldown',group:'pull',equipment:'machine',level:'beginner',fa:'لت پول‌داون',en:'Lat Pulldown',muscleFa:'زیربغل، جلو بازو',muscleEn:'Lats, biceps',faDesc:'سینه را بالا نگه دار. آرنج‌ها را به سمت پهلو و پایین هدایت کن؛ میله را پشت گردن نکش.',enDesc:'Keep your chest lifted. Drive elbows down toward your sides; do not pull the bar behind your neck.',image:'lat_pulldown.webp'},
  {id:'seated_row',group:'pull',equipment:'machine',level:'beginner',fa:'قایقی سیم‌کش',en:'Seated Cable Row',muscleFa:'میانی پشت، زیربغل، جلو بازو',muscleEn:'Mid-back, lats, biceps',faDesc:'ستون فقرات خنثی. دسته را به سمت پایین سینه بکش و بدون تاب دادن تنه، کتف‌ها را جمع کن.',enDesc:'Keep a neutral spine. Pull the handle toward your lower chest and squeeze shoulder blades without rocking your torso.',image:'seated_row.webp'},
  {id:'romanian_deadlift',group:'legs',equipment:'dumbbell',level:'intermediate',fa:'ددلیفت رومانیایی دمبل',en:'Dumbbell Romanian Deadlift',muscleFa:'همسترینگ، سرینی، راست‌کننده‌های ستون فقرات',muscleEn:'Hamstrings, glutes, spinal erectors',faDesc:'زانو کمی خم. لگن را عقب بده و دمبل‌ها را نزدیک ران و ساق پایین ببر؛ با کشش همسترینگ برگرد.',enDesc:'Keep a soft knee bend. Push hips back and keep dumbbells close to legs; return when you feel a controlled hamstring stretch.',image:'romanian_deadlift.webp'},
  {id:'reverse_lunge',group:'legs',equipment:'body',level:'beginner',fa:'لانج معکوس',en:'Reverse Lunge',muscleFa:'چهارسر، سرینی، تعادل',muscleEn:'Quads, glutes, balance',faDesc:'یک پا را به عقب بگذار. تنه را پایدار نگه دار و با کنترل پایین برو؛ از پای جلو به حالت شروع برگرد.',enDesc:'Step one foot backward. Keep your torso steady, lower with control, and push through the front foot to return.',image:'reverse_lunge.webp'},
  {id:'shoulder_press',group:'push',equipment:'dumbbell',level:'beginner',fa:'پرس سرشانه دمبل',en:'Dumbbell Shoulder Press',muscleFa:'سرشانه، پشت بازو',muscleEn:'Shoulders, triceps',faDesc:'دمبل‌ها کنار شانه. شکم را منقبض نگه دار و بدون گودکردن کمر، وزنه‌ها را بالای سر ببر.',enDesc:'Start with dumbbells by shoulders. Brace your trunk and press overhead without arching your lower back.',image:'shoulder_press.webp'},
  {id:'biceps_curl',group:'arms',equipment:'dumbbell',level:'beginner',fa:'جلو بازو دمبل',en:'Dumbbell Biceps Curl',muscleFa:'جلو بازو',muscleEn:'Biceps',faDesc:'آرنج‌ها کنار بدن ثابت. دمبل‌ها را بالا بیاور و آرام پایین ببر؛ از تاب دادن تنه پرهیز کن.',enDesc:'Keep elbows near your sides. Curl up and lower slowly; avoid swinging your torso.',image:'biceps_curl.webp'},
  {id:'triceps_pushdown',group:'arms',equipment:'machine',level:'beginner',fa:'پشت بازو سیم‌کش',en:'Cable Triceps Pushdown',muscleFa:'پشت بازو',muscleEn:'Triceps',faDesc:'آرنج‌ها نزدیک پهلو ثابت. دسته را پایین ببر و در انتها پشت بازو را منقبض کن؛ شانه را جلو نیاور.',enDesc:'Pin elbows near your sides. Press the handle down and contract triceps at the bottom without rolling shoulders forward.',image:'triceps_pushdown.webp'},
  {id:'plank',group:'core',equipment:'body',level:'beginner',fa:'پلانک ساعد',en:'Forearm Plank',muscleFa:'میان‌تنه، شانه',muscleEn:'Core, shoulders',faDesc:'آرنج زیر شانه. بدن را در یک خط نگه دار؛ شکم و باسن را منقبض کن و نفس را حبس نکن.',enDesc:'Place elbows under shoulders. Keep a straight line, brace abs and glutes, and continue breathing.',image:'plank.webp'},
  {id:'treadmill_walk',group:'cardio',equipment:'machine',level:'beginner',fa:'پیاده‌روی روی تردمیل',en:'Treadmill Walk',muscleFa:'قلبی‌تنفسی، پاها',muscleEn:'Cardiorespiratory, legs',faDesc:'سرعتی انتخاب کن که بتوانی جمله کامل بگویی اما ضربان و تنفس بالا برود. در صورت نیاز از شیب کم استفاده کن.',enDesc:'Choose a pace where you can speak in full sentences while breathing harder. Add a small incline only if comfortable.',image:'treadmill_walk.webp'},
  {id:'pushup',group:'push',equipment:'body',level:'beginner',fa:'شنا سوئدی',en:'Push-up',muscleFa:'سینه، پشت بازو، میان‌تنه',muscleEn:'Chest, triceps, core',faDesc:'دست‌ها کمی بازتر از شانه. بدن از سر تا پاشنه در یک خط بماند؛ سینه را کنترل‌شده پایین ببر و زمین را از خود دور کن.',enDesc:'Hands just wider than shoulders. Keep a straight line from head to heels; lower chest under control and press the floor away.',image:'pushup.webp'},
  {id:'one_arm_dumbbell_row',group:'pull',equipment:'dumbbell',level:'beginner',fa:'زیربغل دمبل تک‌دست',en:'One-Arm Dumbbell Row',muscleFa:'زیربغل، میانی پشت، جلو بازو',muscleEn:'Lats, mid-back, biceps',faDesc:'با یک دست روی نیمکت تکیه بده. ستون فقرات خنثی و آرنج نزدیک بدن؛ دمبل را به سمت لگن بکش.',enDesc:'Support yourself with one hand on a bench. Keep a neutral spine and elbow close; row the dumbbell toward your hip.',image:'one_arm_dumbbell_row.webp'},
  {id:'prone_y_raise',group:'pull',equipment:'body',level:'beginner',fa:'بالابردن دست به شکل Y روی شکم',en:'Prone Y Raise',muscleFa:'پشت شانه، عضلات تثبیت‌کننده کتف',muscleEn:'Rear shoulders, scapular stabilisers',faDesc:'روی شکم دراز بکش. شست‌ها رو به بالا و دست‌ها به شکل Y؛ با دامنه کوتاه و کنترل‌شده بالا بیاور. این حرکت جایگزین کامل حرکات کششی سنگین نیست.',enDesc:'Lie face down. Point thumbs up and lift arms into a Y using a small, controlled range. This is not a full replacement for loaded pulling exercises.',image:'prone_y_raise.webp'},
  {id:'pike_pushup',group:'push',equipment:'body',level:'intermediate',fa:'پایک پوش‌آپ',en:'Pike Push-up',muscleFa:'سرشانه، پشت بازو',muscleEn:'Shoulders, triceps',faDesc:'لگن را بالا ببر تا بدن شبیه V وارونه شود. آرنج‌ها را کنترل‌شده خم کن و سر را بین دست‌ها پایین ببر؛ در صورت ناراحتی شانه دامنه را کم کن.',enDesc:'Lift hips into an inverted V. Bend elbows with control and lower head between hands; reduce range if shoulders feel uncomfortable.',image:'pike_pushup.webp'},
  {id:'glute_bridge',group:'legs',equipment:'body',level:'beginner',fa:'پل باسن',en:'Glute Bridge',muscleFa:'سرینی، همسترینگ',muscleEn:'Glutes, hamstrings',faDesc:'به پشت بخواب، زانوها خم و کف پا روی زمین. لگن را بالا بیاور تا تنه و ران تقریباً در یک خط قرار گیرند؛ کمر را بیش از حد گود نکن.',enDesc:'Lie on your back with knees bent and feet planted. Raise hips until torso and thighs are nearly aligned; avoid over-arching the lower back.',image:'glute_bridge.webp'},
  {id:'overhead_triceps_extension',group:'arms',equipment:'dumbbell',level:'beginner',fa:'پشت بازو دمبل بالای سر',en:'Overhead Dumbbell Triceps Extension',muscleFa:'پشت بازو',muscleEn:'Triceps',faDesc:'یک دمبل را با دو دست بالای سر نگه دار. آرنج‌ها رو به جلو و نزدیک سر؛ دمبل را پشت سر پایین ببر و بالا بیاور.',enDesc:'Hold one dumbbell overhead with both hands. Keep elbows pointing forward and close to your head; lower behind your head and extend.',image:'overhead_triceps_extension.webp'},
];


// Paired photo + anatomy panels are available for these nine core movements.
// The remaining library items keep their movement reference and receive a generated target-muscle map.
const PAIRED_VISUALS = {
  squat:'squat_photo_anatomy.webp',
  goblet_squat:'goblet_squat_photo_anatomy.webp',
  dumbbell_bench_press:'dumbbell_bench_press_photo_anatomy.webp',
  lat_pulldown:'lat_pulldown_photo_anatomy.webp',
  seated_row:'seated_row_photo_anatomy.webp',
  romanian_deadlift:'romanian_deadlift_photo_anatomy.webp',
  reverse_lunge:'reverse_lunge_photo_anatomy.webp',
  shoulder_press:'shoulder_press_photo_anatomy.webp',
  biceps_curl:'biceps_curl_photo_anatomy.webp',
};

function anatomyMapSvg(ex){
  const g=ex.group;
  const active={
    chest:g==='push', shoulders:g==='push'||g==='pull', arms:g==='push'||g==='pull'||g==='arms',
    back:g==='pull', core:g==='core'||g==='push'||g==='pull', legs:g==='legs'||g==='cardio',
    glutes:g==='legs', calves:g==='legs'||g==='cardio'
  };
  const c=(key)=>active[key]?'#ff765f':'#73818d';
  return `<svg class="anatomy-svg" viewBox="0 0 240 150" role="img" aria-label="${esc(tr('نقشه شماتیک عضلات هدف','Schematic target-muscle map'))}">
    <defs><linearGradient id="bodyShade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#aab4bd"/><stop offset="1" stop-color="#586773"/></linearGradient></defs>
    <g stroke="#c5cdd3" stroke-width="1.2" stroke-linejoin="round">
      <!-- Front view -->
      <g transform="translate(28 5)">
        <circle cx="34" cy="11" r="9" fill="url(#bodyShade)"/><rect x="29" y="20" width="10" height="8" rx="3" fill="#84929d"/>
        <path d="M17 29 Q34 23 51 29 L57 54 Q51 66 49 78 L19 78 Q17 66 11 54 Z" fill="url(#bodyShade)"/>
        <path d="M17 31 Q5 34 3 49 L0 75 Q1 81 7 80 L14 54 L23 42 Z" fill="url(#bodyShade)"/><path d="M51 31 Q63 34 65 49 L68 75 Q67 81 61 80 L54 54 L45 42 Z" fill="url(#bodyShade)"/>
        <path d="M20 76 L48 76 L51 111 L43 142 Q39 146 35 140 L31 111 L26 142 Q22 146 18 140 L17 111 Z" fill="url(#bodyShade)"/>
        <ellipse cx="34" cy="43" rx="13" ry="9" fill="${c('chest')}" stroke="none"/><ellipse cx="34" cy="59" rx="8" ry="9" fill="${c('core')}" stroke="none"/>
        <ellipse cx="14" cy="38" rx="6" ry="8" fill="${c('shoulders')}" stroke="none"/><ellipse cx="54" cy="38" rx="6" ry="8" fill="${c('shoulders')}" stroke="none"/>
        <ellipse cx="5" cy="57" rx="4" ry="12" fill="${c('arms')}" stroke="none"/><ellipse cx="63" cy="57" rx="4" ry="12" fill="${c('arms')}" stroke="none"/>
        <path d="M19 83 Q25 80 31 84 L29 111 L23 135 Q19 138 18 132 L18 107 Z" fill="${c('legs')}" stroke="none"/><path d="M37 84 Q43 80 49 83 L50 107 L50 132 Q47 138 43 135 L37 111 Z" fill="${c('legs')}" stroke="none"/>
        <text x="34" y="149" font-size="6" fill="#9eabb5" stroke="none" text-anchor="middle">FRONT</text>
      </g>
      <!-- Back view -->
      <g transform="translate(145 5)">
        <circle cx="34" cy="11" r="9" fill="url(#bodyShade)"/><rect x="29" y="20" width="10" height="8" rx="3" fill="#84929d"/>
        <path d="M17 29 Q34 23 51 29 L57 54 Q51 66 49 78 L19 78 Q17 66 11 54 Z" fill="url(#bodyShade)"/>
        <path d="M17 31 Q5 34 3 49 L0 75 Q1 81 7 80 L14 54 L23 42 Z" fill="url(#bodyShade)"/><path d="M51 31 Q63 34 65 49 L68 75 Q67 81 61 80 L54 54 L45 42 Z" fill="url(#bodyShade)"/>
        <path d="M20 76 L48 76 L51 111 L43 142 Q39 146 35 140 L31 111 L26 142 Q22 146 18 140 L17 111 Z" fill="url(#bodyShade)"/>
        <path d="M34 31 L18 37 L22 59 L34 68 L46 59 L50 37 Z" fill="${c('back')}" stroke="none"/><path d="M20 63 Q34 68 48 63 L48 78 L20 78 Z" fill="${c('glutes')}" stroke="none"/>
        <ellipse cx="14" cy="38" rx="6" ry="8" fill="${c('shoulders')}" stroke="none"/><ellipse cx="54" cy="38" rx="6" ry="8" fill="${c('shoulders')}" stroke="none"/>
        <ellipse cx="5" cy="57" rx="4" ry="12" fill="${c('arms')}" stroke="none"/><ellipse cx="63" cy="57" rx="4" ry="12" fill="${c('arms')}" stroke="none"/>
        <path d="M19 83 Q25 80 31 84 L29 111 L23 135 Q19 138 18 132 L18 107 Z" fill="${c('legs')}" stroke="none"/><path d="M37 84 Q43 80 49 83 L50 107 L50 132 Q47 138 43 135 L37 111 Z" fill="${c('legs')}" stroke="none"/>
        <text x="34" y="149" font-size="6" fill="#9eabb5" stroke="none" text-anchor="middle">BACK</text>
      </g>
    </g>
  </svg>`;
}

function exerciseVisualMarkup(ex, compact=false){
  const paired=PAIRED_VISUALS[ex.id];
  if(paired){
    return `<div class="exercise-paired-media ${compact?'compact':''}"><img src="assets/exercises/paired/${paired}" alt="${esc(tr(ex.fa,ex.en))} — ${esc(t('movementIllustration'))}" loading="lazy"><div class="media-tags"><span>${tr('عکس اجرای حرکت','Exercise photo')}</span><span>${tr('آناتومی عضلات','Muscle anatomy')}</span></div></div>`;
  }
  return `<div class="exercise-dual-media ${compact?'compact':''}">
    <figure class="exercise-media"><img src="assets/exercises/${ex.image}" alt="${esc(tr(ex.fa,ex.en))} — ${esc(tr('راهنمای حرکت','Movement reference'))}" loading="lazy"><figcaption>${tr('راهنمای اجرای حرکت','Movement reference')}</figcaption></figure>
    <figure class="anatomy-media">${anatomyMapSvg(ex)}<figcaption>${tr('نقشه شماتیک عضلات هدف','Schematic target muscles')}</figcaption></figure>
  </div>`;
}

const FOOD_PRESETS = [
  {id:'chicken',fa:'سینه مرغ پخته',en:'Cooked chicken breast',kcal:165,p:31,c:0,f:3.6,unit:100},
  {id:'egg',fa:'تخم‌مرغ کامل',en:'Whole egg',kcal:143,p:12.6,c:.7,f:9.5,unit:100},
  {id:'greek_yogurt',fa:'ماست یونانی ساده',en:'Plain Greek yogurt',kcal:97,p:9,c:3.9,f:5,unit:100},
  {id:'potato',fa:'سیب‌زمینی آب‌پز',en:'Boiled potato',kcal:87,p:1.9,c:20.1,f:.1,unit:100},
  {id:'quinoa',fa:'کینوا پخته',en:'Cooked quinoa',kcal:120,p:4.4,c:21.3,f:1.9,unit:100},
  {id:'lentils',fa:'عدس پخته',en:'Cooked lentils',kcal:116,p:9,c:20.1,f:.4,unit:100},
  {id:'tuna',fa:'تن ماهی آبکش‌شده',en:'Drained canned tuna',kcal:116,p:25.5,c:0,f:.8,unit:100},
  {id:'milk',fa:'شیر بدون لاکتوز',en:'Lactose-free milk',kcal:50,p:3.4,c:4.8,f:1.8,unit:100},
  {id:'olive_oil',fa:'روغن زیتون',en:'Olive oil',kcal:884,p:0,c:0,f:100,unit:100},
  {id:'banana',fa:'موز',en:'Banana',kcal:89,p:1.1,c:22.8,f:.3,unit:100},
  {id:'apple',fa:'سیب',en:'Apple',kcal:52,p:.3,c:13.8,f:.2,unit:100},
  {id:'oats',fa:'جو دوسر خشک',en:'Dry oats',kcal:389,p:16.9,c:66.3,f:6.9,unit:100},
  {id:'vegetables',fa:'سبزیجات مخلوط',en:'Mixed vegetables',kcal:40,p:2,c:8,f:.3,unit:100},
];

const I18N = {
fa:{brandCaption:'مربی شخصی تناسب اندام',navHome:'خانه',navTraining:'تمرین',navFood:'تغذیه',navJournal:'روزنگار',navProgress:'پیشرفت',navCoach:'مربی AI',homeTitle:'سلام، به FORMA خوش آمدی',homeSub:'پیشرفت واقعی از ثبت‌های کوچک و پیوسته ساخته می‌شود.',today:'امروز',profileNeeded:'برای شخصی‌سازی واقعی، پروفایل پایه‌ات را کامل کن.',completeProfile:'تکمیل پروفایل',editProfile:'ویرایش پروفایل',todayFocus:'تمرکز امروز',quickTraining:'ثبت تمرین',quickFood:'ثبت غذا',quickJournal:'ثبت وضعیت روزانه',quickProgress:'ثبت اندازه‌ها',weight:'وزن',calories:'کالری',protein:'پروتئین',steps:'قدم‌ها',notSet:'ثبت نشده',noTarget:'هدف هنوز محاسبه نشده',todayWorkout:'تمرین امروز',noWorkout:'هنوز تمرینی ثبت نشده است.',startWorkout:'شروع تمرین',openTraining:'رفتن به تمرین‌ها',foodToday:'تغذیه امروز',journalToday:'رفتار امروز',progressTitle:'پیشرفت بدن',weeklyReview:'مرور هفتگی',trainingTitle:'تمرین و بانک حرکات',trainingSub:'برای هر حرکت، راهنمای تصویری اجرا و نقشه عضلات هدف را ببین.',exerciseLibrary:'بانک حرکات',activeWorkout:'جلسه در حال ثبت',noActiveWorkout:'هنوز جلسه‌ای شروع نکرده‌ای.',addExercise:'افزودن به جلسه',viewExercise:'جزئیات حرکت',all:'همه',legs:'پا',push:'فشاری',pull:'کششی',arms:'بازو',core:'میان‌تنه',cardio:'هوازی',sets:'ست',reps:'تکرار',load:'وزنه (kg)',rpe:'RPE',addSet:'افزودن ست',remove:'حذف',saveWorkout:'ذخیره جلسه',cancelWorkout:'لغو جلسه',workoutName:'نام جلسه',exercise:'حرکت',equipment:'تجهیزات',level:'سطح',muscles:'عضلات هدف',howTo:'نکات اجرای صحیح',movementIllustration:'راهنمای تصویری حرکت و آناتومی',beginner:'مبتدی',intermediate:'متوسط',body:'وزن بدن',dumbbell:'دمبل',machine:'دستگاه / سیم‌کش',foodTitle:'تغذیه و ثبت غذا',foodSub:'ثبت غذاها، محاسبه درشت‌مغذی‌ها و مقایسه با هدف تخمینی.',addFood:'ثبت غذا',foodName:'نام غذا',meal:'وعده',breakfast:'صبحانه',lunch:'ناهار',dinner:'شام',snack:'میان‌وعده',amount:'مقدار (گرم)',kcal:'کالری (kcal)',carbs:'کربوهیدرات (g)',fat:'چربی (g)',searchPreset:'انتخاب غذای نمونه',foodLog:'ثبت‌های امروز',noFood:'هنوز غذایی ثبت نشده است.',estimatedTarget:'هدف تخمینی روزانه',estimateNote:'تخمین اولیه است؛ پس از ۲ تا ۳ هفته ثبت منظم و بررسی روند وزن باید بازبینی شود.',journalTitle:'روزنگار رفتار و ریکاوری',journalSub:'خواب، انرژی، استرس، گرسنگی و میزان پایبندی را ثبت کن.',sleep:'مدت خواب (ساعت)',sleepQuality:'کیفیت خواب',energy:'انرژی',stress:'استرس',hunger:'گرسنگی',soreness:'کوفتگی عضلات',water:'آب (لیتر)',adherence:'پایبندی به برنامه',notes:'یادداشت روزانه',low:'کم',medium:'متوسط',high:'زیاد',saveJournal:'ذخیره روزنگار',stepsManual:'ثبت دستی قدم‌ها',stepsSession:'شروع شمارش آزمایشی',stopSteps:'توقف شمارش',stepsDisclaimer:'شمارش حسگری فقط وقتی این صفحه باز و فعال است کار می‌کند؛ برای کل روز، عدد قدم‌ها را از آیفون وارد کن.',stepsPermission:'برای شمارش آزمایشی، اجازه دسترسی به حرکت دستگاه را بده.',progressSub:'روند وزن و اندازه‌های بدن را در طول زمان دنبال کن.',addMeasurement:'ثبت اندازه جدید',measurementHistory:'تاریخچه اندازه‌گیری',waist:'دور کمر (cm)',abdomen:'دور شکم (cm)',hip:'دور باسن (cm)',date:'تاریخ',noMeasurements:'هنوز اندازه‌ای ثبت نشده است.',weightTrend:'روند وزن',coachTitle:'مربی هوشمند شخصی',coachSub:'خلاصه داده‌هایت را به گفت‌وگوی ChatGPT منتقل کن تا پاسخ بر اساس سابقه خودت باشد.',coachHow:'روش کار',coachHowText:'این نسخه بدون API پولی کار می‌کند. گزارش شخصی را می‌سازد، آن را کپی می‌کنی و در ChatGPT ادامه می‌دهی. پاسخ را می‌توانی در یادداشت مربی ذخیره کنی.',yourQuestion:'سؤالت از مربی',questionPlaceholder:'مثلاً چرا عملکرد تمرینم افت کرده؟',generatePrompt:'ساخت گزارش و کپی برای ChatGPT',openChatGPT:'باز کردن ChatGPT',coachNotes:'پاسخ یا یادداشت مربی',saveCoachNote:'ذخیره یادداشت',settings:'تنظیمات',profile:'پروفایل',language:'زبان برنامه',backup:'پشتیبان‌گیری',exportData:'خروجی گرفتن از اطلاعات',importData:'بازیابی پشتیبان',privacy:'حریم خصوصی',privacyText:'اطلاعات این نسخه روی همین دستگاه ذخیره می‌شود و به سرور ارسال نمی‌شود. برای ایمنی، مرتب خروجی پشتیبان بگیر.',clearData:'پاک‌کردن همه اطلاعات',saved:'ذخیره شد',deleted:'حذف شد',copied:'گزارش کپی شد',backupDone:'فایل پشتیبان آماده شد',restoreDone:'پشتیبان بازیابی شد',confirmClear:'مطمئنی می‌خواهی همه اطلاعات این برنامه را پاک کنی؟',noProfile:'پروفایل هنوز تکمیل نشده',age:'سن',height:'قد (cm)',currentWeight:'وزن فعلی (kg)',targetWeight:'وزن هدف (kg)',sex:'جنس زیستی برای تخمین انرژی',male:'مرد',female:'زن',unspecified:'ترجیح می‌دهم وارد نکنم',goal:'هدف اصلی',fatLoss:'کاهش چربی',recomp:'کاهش چربی و حفظ / افزایش عضله',muscleGain:'افزایش عضله',maintenance:'حفظ وزن',trainingDays:'روز تمرین در هفته',sessionLength:'مدت هر جلسه (دقیقه)',experience:'سطح تجربه',activity:'فعالیت روزمره خارج از باشگاه',sedentary:'کم‌تحرک',light:'سبک',moderate:'متوسط',active:'زیاد',limitations:'محدودیت‌ها یا حرکاتی که باید از آن‌ها پرهیز کنم',dietPrefs:'ترجیحات / محدودیت‌های غذایی',saveProfile:'ذخیره پروفایل',profileSaved:'پروفایل ذخیره شد',profileSummary:'پروفایل برای محاسبه تخمینی انرژی استفاده می‌شود؛ جایگزین ارزیابی پزشکی نیست.',displayName:'نام دلخواه (اختیاری)',equipmentAccess:'تجهیزات در دسترس',fullGym:'باشگاه کامل',homeDumbbells:'دمبل در خانه',bodyweightOnly:'وزن بدن',trainingTime:'زمان ترجیحی تمرین',morning:'صبح',afternoon:'بعدازظهر',evening:'عصر',weeklyPlan:'برنامه هفتگی پیشنهادی',generatePlan:'ساخت برنامه تمرینی',regeneratePlan:'بازسازی برنامه',planNote:'این برنامه نقطه شروع قابل ویرایش است و پس از ثبت عملکرد و ریکاوری باید تنظیم شود. برای حرکات چندمفصلی حدود ۹۰ تا ۱۸۰ ثانیه و برای حرکات تک‌مفصلی حدود ۶۰ تا ۹۰ ثانیه استراحت کن. وقتی همه ست‌ها به سقف تکرار با فرم خوب رسید، افزایش کوچک وزنه را بررسی کن. در حالت وزن بدن، حرکت Y جایگزین کامل کشش مقاومتی نیست.',day:'روز',focus:'تمرکز',startPlanDay:'شروع این جلسه',setsReps:'ست × تکرار',planCreated:'برنامه تمرین ساخته شد',equipmentNote:'برنامه بر اساس تجهیزات انتخاب‌شده ساخته می‌شود.',needFields:'برای محاسبه تخمین کالری، سن، قد، وزن و جنس زیستی لازم است.',bmr:'سوخت‌وساز پایه تخمینی',tdee:'مصرف انرژی روزانه تخمینی',targetKcal:'هدف کالری روزانه',targetProtein:'هدف پروتئین',homeEmpty:'با تکمیل پروفایل، برنامه متناسب‌تر می‌شود.',notMedical:'این ابزار آموزشی است و تشخیص یا درمان پزشکی انجام نمی‌دهد. در صورت بیماری، درد، بارداری یا محدودیت پزشکی با متخصص واجد صلاحیت مشورت کن.',workoutSaved:'جلسه تمرین ذخیره شد',workoutCancelled:'جلسه لغو شد',noExercise:'برای ذخیره، حداقل یک حرکت اضافه کن.',todaySteps:'قدم‌های امروز',foodAdded:'غذا ثبت شد',journalSaved:'روزنگار ذخیره شد',measurementSaved:'اندازه‌ها ثبت شد',noteSaved:'یادداشت ذخیره شد',stepUnsupported:'حسگر حرکت در این مرورگر در دسترس نیست؛ قدم‌ها را دستی وارد کن.',stepDenied:'دسترسی حسگر داده نشد؛ قدم‌ها را دستی وارد کن.',stepRunning:'شمارش آزمایشی در حال اجراست',setNo:'ست',noData:'هنوز داده‌ای ثبت نشده',chooseDate:'تاریخ',dataLocal:'ذخیره محلی',offline:'آفلاین آماده',languageChanged:'زبان تغییر کرد',add:'افزودن',close:'بستن',yes:'بله',no:'خیر',calculated:'محاسبه شده',dailyTotals:'جمع امروز',remaining:'باقی‌مانده',weightUnit:'کیلوگرم',minutes:'دقیقه',last7:'۷ روز اخیر',appVersion:'نسخه آزمایشی ۰٫۲',sampleMenuTitle:'منوی پیشنهادی روز نمونه',sampleMenuIntro:'این منوی آغازین بر اساس هدف کالریِ محاسبه‌شده مقیاس می‌گیرد. مقدارها را می‌توانی تغییر بدهی.',sampleMenuNote:'این منو نمونه و قابل ویرایش است؛ ارزش غذایی به برند و روش پخت بستگی دارد. پیش از استفاده، آلرژی‌ها و محدودیت‌های غذایی‌ات را بررسی کن. پس از چند هفته ثبت وزن و تغذیه، منو باید بازبینی شود.',addSuggestedMenu:'افزودن همه وعده‌ها به ثبت امروز',menuAdded:'وعده‌های پیشنهادی به ثبت امروز اضافه شدند',foodEstimateWarning:'اعداد بانک غذا نمونه‌اند و به برند، روش پخت و وزن واقعی وابسته‌اند. برای دقت بیشتر، برچسب محصول یا منبع معتبر را بررسی کن.'},
en:{brandCaption:'Personal fitness companion',navHome:'Home',navTraining:'Train',navFood:'Food',navJournal:'Journal',navProgress:'Progress',navCoach:'AI Coach',homeTitle:'Welcome to FORMA',homeSub:'Real progress is built from small, consistent check-ins.',today:'Today',profileNeeded:'Complete your baseline profile to personalise the plan.',completeProfile:'Complete profile',editProfile:'Edit profile',todayFocus:'Today’s focus',quickTraining:'Log workout',quickFood:'Log food',quickJournal:'Daily check-in',quickProgress:'Log measurements',weight:'Weight',calories:'Calories',protein:'Protein',steps:'Steps',notSet:'Not set',noTarget:'Target not calculated',todayWorkout:'Today’s workout',noWorkout:'No workout logged yet.',startWorkout:'Start workout',openTraining:'Open exercises',foodToday:'Today’s nutrition',journalToday:'Daily behaviour',progressTitle:'Body progress',weeklyReview:'Weekly review',trainingTitle:'Training & exercise library',trainingSub:'Explore movement references, target-muscle anatomy and practical coaching cues.',exerciseLibrary:'Exercise library',activeWorkout:'Workout in progress',noActiveWorkout:'No workout has been started.',addExercise:'Add to workout',viewExercise:'Exercise details',all:'All',legs:'Legs',push:'Push',pull:'Pull',arms:'Arms',core:'Core',cardio:'Cardio',sets:'Sets',reps:'Reps',load:'Load (kg)',rpe:'RPE',addSet:'Add set',remove:'Remove',saveWorkout:'Save workout',cancelWorkout:'Cancel workout',workoutName:'Workout name',exercise:'Exercise',equipment:'Equipment',level:'Level',muscles:'Target muscles',howTo:'Technique cues',movementIllustration:'Movement & muscle anatomy guide',beginner:'Beginner',intermediate:'Intermediate',body:'Bodyweight',dumbbell:'Dumbbell',machine:'Machine / cable',foodTitle:'Nutrition & food log',foodSub:'Log meals, track macros and compare them with your estimated target.',addFood:'Log food',foodName:'Food name',meal:'Meal',breakfast:'Breakfast',lunch:'Lunch',dinner:'Dinner',snack:'Snack',amount:'Amount (g)',kcal:'Calories (kcal)',carbs:'Carbs (g)',fat:'Fat (g)',searchPreset:'Choose a sample food',foodLog:'Today’s food log',noFood:'No food logged yet.',estimatedTarget:'Estimated daily target',estimateNote:'This is a starting estimate. Review it after 2–3 weeks of consistent logging and weight-trend checks.',journalTitle:'Behaviour & recovery journal',journalSub:'Track sleep, energy, stress, hunger and adherence.',sleep:'Sleep duration (hours)',sleepQuality:'Sleep quality',energy:'Energy',stress:'Stress',hunger:'Hunger',soreness:'Muscle soreness',water:'Water (litres)',adherence:'Plan adherence',notes:'Daily notes',low:'Low',medium:'Moderate',high:'High',saveJournal:'Save journal',stepsManual:'Enter steps manually',stepsSession:'Start experimental counter',stopSteps:'Stop counter',stepsDisclaimer:'Motion counting works only while this page is open and active. Enter your iPhone’s daily step total for full-day tracking.',stepsPermission:'Allow access to device motion to try the experimental counter.',progressSub:'Track weight and body measurements over time.',addMeasurement:'Add measurement',measurementHistory:'Measurement history',waist:'Waist (cm)',abdomen:'Abdomen (cm)',hip:'Hips (cm)',date:'Date',noMeasurements:'No measurements recorded yet.',weightTrend:'Weight trend',coachTitle:'Personal AI coach',coachSub:'Send your data summary into a ChatGPT conversation so guidance can use your history.',coachHow:'How it works',coachHowText:'This version does not use a paid API. It builds your personal report; copy it into ChatGPT and continue there. You can save the response as a coach note.',yourQuestion:'Your question',questionPlaceholder:'For example: why has my training performance dropped?',generatePrompt:'Build report & copy for ChatGPT',openChatGPT:'Open ChatGPT',coachNotes:'Coach response or note',saveCoachNote:'Save note',settings:'Settings',profile:'Profile',language:'App language',backup:'Backup',exportData:'Export my data',importData:'Restore backup',privacy:'Privacy',privacyText:'This version stores data on this device and does not send it to a server. Export backups regularly.',clearData:'Delete all app data',saved:'Saved',deleted:'Deleted',copied:'Report copied',backupDone:'Backup file is ready',restoreDone:'Backup restored',confirmClear:'Are you sure you want to delete all app data?',noProfile:'Profile not completed',age:'Age',height:'Height (cm)',currentWeight:'Current weight (kg)',targetWeight:'Target weight (kg)',sex:'Biological sex for energy estimate',male:'Male',female:'Female',unspecified:'Prefer not to say',goal:'Primary goal',fatLoss:'Fat loss',recomp:'Fat loss & muscle retention/gain',muscleGain:'Muscle gain',maintenance:'Weight maintenance',trainingDays:'Training days per week',sessionLength:'Session length (minutes)',experience:'Training experience',activity:'Daily activity outside the gym',sedentary:'Sedentary',light:'Light',moderate:'Moderate',active:'High',limitations:'Limitations or movements to avoid',dietPrefs:'Food preferences / restrictions',saveProfile:'Save profile',profileSaved:'Profile saved',profileSummary:'Your profile informs an estimated energy calculation; it is not a medical assessment.',displayName:'Preferred name (optional)',equipmentAccess:'Available equipment',fullGym:'Full gym',homeDumbbells:'Home dumbbells',bodyweightOnly:'Bodyweight only',trainingTime:'Preferred training time',morning:'Morning',afternoon:'Afternoon',evening:'Evening',weeklyPlan:'Suggested weekly plan',generatePlan:'Build training plan',regeneratePlan:'Rebuild plan',planNote:'This is an editable starting point. Adjust it using your logged performance and recovery. Rest about 90–180 seconds for compound lifts and 60–90 seconds for isolation work. When all sets reach the top of the rep range with good form, consider a small load increase. With bodyweight-only equipment, Y raises do not fully replace loaded pulling work.',day:'Day',focus:'Focus',startPlanDay:'Start this session',setsReps:'Sets × reps',planCreated:'Training plan created',equipmentNote:'The plan is built around your selected equipment.',needFields:'Age, height, weight and biological sex are needed for a calorie estimate.',bmr:'Estimated basal metabolic rate',tdee:'Estimated daily energy expenditure',targetKcal:'Daily calorie target',targetProtein:'Protein target',homeEmpty:'Complete your profile to make guidance more specific.',notMedical:'This is an educational tool, not medical diagnosis or treatment. Consult a qualified professional for medical conditions, pain, pregnancy or medical restrictions.',workoutSaved:'Workout saved',workoutCancelled:'Workout cancelled',noExercise:'Add at least one exercise before saving.',todaySteps:'Today’s steps',foodAdded:'Food logged',journalSaved:'Journal saved',measurementSaved:'Measurements saved',noteSaved:'Note saved',stepUnsupported:'Motion sensing is unavailable in this browser; enter steps manually.',stepDenied:'Motion permission was not granted; enter steps manually.',stepRunning:'Experimental counter is running',setNo:'Set',noData:'No data recorded yet',chooseDate:'Date',dataLocal:'Local storage',offline:'Offline ready',languageChanged:'Language changed',add:'Add',close:'Close',yes:'Yes',no:'No',calculated:'Calculated',dailyTotals:'Today’s total',remaining:'Remaining',weightUnit:'kg',minutes:'min',last7:'Last 7 days',appVersion:'Prototype v0.2',sampleMenuTitle:'Suggested sample day',sampleMenuIntro:'This starter menu scales its portions using your estimated calorie target. You can edit every amount.',sampleMenuNote:'This is an editable example, not a medical diet. Nutrition varies by brand and cooking method. Check allergies and dietary restrictions before using it, and review it after several weeks of weight and food logging.',addSuggestedMenu:'Add all meals to today’s log',menuAdded:'Suggested meals added to today’s log',foodEstimateWarning:'Food database values are examples and vary by brand, preparation and actual weight. Check product labels or a trusted source for accuracy.'}
};

const DEFAULT_STATE = {
  lang:'fa', page:'home',
  profile:{name:'',age:'',sex:'',height:'',weight:'',targetWeight:'',waist:'',goal:'fatLoss',trainingDays:'4',sessionLength:'60',experience:'beginner',activity:'light',equipment:'gym',trainingTime:'morning',limitations:'',dietPrefs:''},
  workouts:[], foods:[], journals:[], measurements:[], coachNotes:[], activeWorkout:null, trainingPlan:null, stepSession:{running:false,steps:0},
};
let state = loadState();
let toastTimer = null;
let motionHandler = null;
let lastStepAt = 0;
let motionBaseline = 9.8;
let selectedFoodPreset = null;
let exerciseFilter = 'all';

function cloneDefault(){return JSON.parse(JSON.stringify(DEFAULT_STATE));}
function normalizeState(parsed){
  const base=cloneDefault();
  const merged={...base,...parsed,profile:{...base.profile,...(parsed.profile||{})}};
  for(const key of ['workouts','foods','journals','measurements','coachNotes']){
    if(!Array.isArray(merged[key])) merged[key]=[];
  }
  if(!['fa','en'].includes(merged.lang)) merged.lang='fa';
  if(!['home','training','food','journal','progress','coach'].includes(merged.page)) merged.page='home';
  if(!merged.stepSession || typeof merged.stepSession!=='object') merged.stepSession={running:false,steps:0,date:todayISO()};
  merged.stepSession.running=false;
  merged.stepSession.steps=Math.max(0,safeNum(merged.stepSession.steps));
  return merged;
}
function loadState(){
  try { const raw=localStorage.getItem(STORE_KEY); if(!raw) return cloneDefault(); return normalizeState(JSON.parse(raw)); }
  catch(e){ return cloneDefault(); }
}
function saveState(){
  try { localStorage.setItem(STORE_KEY,JSON.stringify(state)); return true; }
  catch(e){ showToast(tr('ذخیره‌سازی در دسترس نیست؛ از اطلاعاتت خروجی پشتیبان بگیر.','Storage is unavailable; export a backup of your data.')); return false; }
}
function t(key){ return (I18N[state.lang]&&I18N[state.lang][key]) || I18N.fa[key] || key; }
function tr(fa,en){return state.lang==='fa'?fa:en;}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function fmt(v,d=0){return Number(v||0).toLocaleString(state.lang==='fa'?'fa-IR':'en-US',{maximumFractionDigits:d,minimumFractionDigits:0});}
function dateLabel(iso=todayISO()){const d=new Date(`${iso}T12:00:00`);return d.toLocaleDateString(state.lang==='fa'?'fa-IR':'en-US',{weekday:'short',month:'short',day:'numeric'});}
function todayItems(arr){return arr.filter(x=>x.date===todayISO());}
function latestMeasurement(){return [...state.measurements].sort((a,b)=>a.date.localeCompare(b.date)).at(-1)||null;}
function profileComplete(){const p=state.profile; return !!(p.age&&p.height&&p.weight);}
function calcTargets(){
  const p=state.profile, age=safeNum(p.age), h=safeNum(p.height), w=safeNum(p.weight);
  if(!age||!h||!w||!p.sex||p.sex==='unspecified') return null;
  const bmr=10*w+6.25*h-5*age+(p.sex==='male'?5:-161);
  const factors={sedentary:1.2,light:1.375,moderate:1.55,active:1.725};
  const tdee=bmr*(factors[p.activity]||1.375);
  let target=tdee;
  if(p.goal==='fatLoss') target=tdee-350;
  if(p.goal==='recomp') target=tdee-150;
  if(p.goal==='muscleGain') target=tdee+150;
  const proteinBase=safeNum(p.targetWeight)||w;
  const protein=Math.round(proteinBase*1.6);
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),target:Math.max(Math.round(bmr),Math.round(target)),protein};
}
function todayFoodTotals(){return todayItems(state.foods).reduce((a,x)=>({kcal:a.kcal+safeNum(x.kcal),p:a.p+safeNum(x.p),c:a.c+safeNum(x.c),f:a.f+safeNum(x.f)}),{kcal:0,p:0,c:0,f:0});}
function buildSuggestedMenu(){
  const target=calcTargets();
  if(!target)return null;
  const template=[
    {meal:'breakfast',items:[['greek_yogurt',200],['oats',40],['banana',100]]},
    {meal:'lunch',items:[['chicken',150],['quinoa',150],['vegetables',150],['olive_oil',5]]},
    {meal:'snack',items:[['egg',100],['milk',200],['apple',150]]},
    {meal:'dinner',items:[['tuna',140],['potato',250],['vegetables',150],['olive_oil',5]]}
  ];
  const baseKcal=1775.4;
  const scale=Math.max(.8,Math.min(1.35,target.target/baseKcal));
  const meals=template.map(group=>({meal:group.meal,items:group.items.map(([id,baseAmount])=>{
    const food=FOOD_PRESETS.find(x=>x.id===id);
    const amount=Math.max(1,Math.round((baseAmount*scale)/5)*5);
    const ratio=amount/100;
    return {id,meal:group.meal,name:tr(food.fa,food.en),amount,kcal:food.kcal*ratio,p:food.p*ratio,c:food.c*ratio,f:food.f*ratio};
  })}));
  const totals=meals.flatMap(x=>x.items).reduce((a,x)=>({kcal:a.kcal+x.kcal,p:a.p+x.p,c:a.c+x.c,f:a.f+x.f}),{kcal:0,p:0,c:0,f:0});
  return {target,scale,meals,totals};
}
function todayWorkout(){return todayItems(state.workouts);}
function setLanguage(){document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='fa'?'rtl':'ltr'; document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key);});document.getElementById('languageToggle').textContent=state.lang==='fa'?'EN':'فا';}
function showToast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100);}
function pageHead(title,sub,eyebrow){return `<div class="page-head"><div><div class="eyebrow">${esc(eyebrow||'FORMA / PERSONAL')}</div><h1>${title}</h1><p>${sub}</p></div><div class="date-chip">${dateLabel()}</div></div>`;}
function emptyState(icon,title,desc){return `<div class="empty-state"><div class="empty-icon">${icon}</div><strong>${title}</strong><p>${desc}</p></div>`;}

function render(){
  setLanguage();
  const view=document.getElementById('view');
  const renderers={home:renderHome,training:renderTraining,food:renderFood,journal:renderJournal,progress:renderProgress,coach:renderCoach};
  view.innerHTML=(renderers[state.page]||renderHome)();
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===state.page));
  if(state.page==='progress') requestAnimationFrame(drawWeightChart);
}

function renderHome(){
  const target=calcTargets(), food=todayFoodTotals(), latest=latestMeasurement(), w=latest?.weight||state.profile.weight;
  const todaysJ=todayItems(state.journals)[0];
  const workout=todayWorkout();
  const proteinGoal=target?.protein||0, kcalGoal=target?.target||0;
  return `${pageHead(t('homeTitle'),t('homeSub'),'YOUR DAILY SYSTEM')}
    <section class="hero-card"><div class="eyebrow">${t('todayFocus')}</div><div class="hero-title">${state.profile.name?esc(state.profile.name)+'، ':''}${tr('امروز فقط یک قدم بهتر از دیروز','One step better than yesterday')}</div><p class="hero-copy">${profileComplete()?tr('برنامه با اطلاعات ثبت‌شده تو پیش می‌رود. داده‌های امروز را کامل کن تا پیشنهادها دقیق‌تر شوند.','Your plan uses the information you have logged. Complete today’s check-in for better guidance.'):t('profileNeeded')}</p><div class="hero-actions"><button class="btn" data-action="profile">${profileComplete()?t('editProfile'):t('completeProfile')}</button><button class="btn secondary" data-page="training">${t('startWorkout')}</button></div></section>
    ${!profileComplete()?`<div class="notice">${t('homeEmpty')} <button class="btn small" data-action="profile">${t('completeProfile')}</button></div>`:''}
    <div class="grid-2">
      <div class="stat-card"><span class="stat-icon">◉</span><div class="stat-label">${t('weight')}</div><div class="stat-value">${w?fmt(w,1):'—'} <small class="tiny">kg</small></div><div class="stat-foot">${latest?dateLabel(latest.date):t('notSet')}</div></div>
      <div class="stat-card"><span class="stat-icon">◌</span><div class="stat-label">${t('calories')}</div><div class="stat-value">${fmt(food.kcal)}</div><div class="stat-foot">${kcalGoal?`${t('remaining')}: ${fmt(Math.max(0,kcalGoal-food.kcal))}`:t('noTarget')}</div><div class="progress-track"><div class="progress-fill" style="width:${kcalGoal?Math.min(100,food.kcal/kcalGoal*100):0}%"></div></div></div>
      <div class="stat-card"><span class="stat-icon">✧</span><div class="stat-label">${t('protein')}</div><div class="stat-value">${fmt(food.p)} <small class="tiny">g</small></div><div class="stat-foot">${proteinGoal?`${t('targetProtein')}: ${fmt(proteinGoal)} g`:t('noTarget')}</div><div class="progress-track"><div class="progress-fill" style="width:${proteinGoal?Math.min(100,food.p/proteinGoal*100):0}%"></div></div></div>
      <div class="stat-card"><span class="stat-icon">↟</span><div class="stat-label">${t('todaySteps')}</div><div class="stat-value">${fmt(todaysJ?.steps||0)}</div><div class="stat-foot">${t('stepsManual')}</div></div>
    </div>
    <div class="section-title">${t('todayWorkout')} <small>${workout.length?fmt(workout.length):'0'} ${tr('جلسه','sessions')}</small></div>
    ${workout.length?`<div class="card">${workout.map(x=>`<div class="log-row"><div><strong>${esc(x.name||tr('تمرین','Workout'))}</strong><small>${fmt(x.items?.length||0)} ${tr('حرکت','exercises')} · ${dateLabel(x.date)}</small></div><span class="pill">${t('saved')}</span></div>`).join('')}</div>`:emptyState('✦',t('noWorkout'),t('homeEmpty'))}
    <div class="section-title">${t('todayFocus')} <small>${dateLabel()}</small></div>
    <div class="quick-list">
      <button class="quick-row" data-page="training"><span class="quick-icon">✦</span><div><strong>${t('quickTraining')}</strong><span>${tr('حرکات را انتخاب کن و ست‌ها را ثبت کن','Choose exercises and log your sets')}</span></div><span class="push">›</span></button>
      <button class="quick-row" data-page="food"><span class="quick-icon">◒</span><div><strong>${t('quickFood')}</strong><span>${tr('وعده‌ها و درشت‌مغذی‌ها','Meals and macronutrients')}</span></div><span class="push">›</span></button>
      <button class="quick-row" data-page="journal"><span class="quick-icon">▤</span><div><strong>${t('quickJournal')}</strong><span>${todaysJ?tr('امروز ثبت شده','Today’s check-in is saved'):tr('خواب، انرژی، استرس و قدم‌ها','Sleep, energy, stress and steps')}</span></div><span class="push">›</span></button>
      <button class="quick-row" data-page="progress"><span class="quick-icon">⌁</span><div><strong>${t('quickProgress')}</strong><span>${tr('وزن، کمر و اندازه‌های بدن','Weight, waist and body measurements')}</span></div><span class="push">›</span></button>
    </div>
    <div class="notice info">${t('notMedical')}</div>`;
}

function renderTraining(){
  const filters=['all','legs','push','pull','arms','core','cardio'];
  const list=EXERCISES.filter(x=>exerciseFilter==='all'||x.group===exerciseFilter);
  const active=state.activeWorkout;
  const plan=state.trainingPlan;
  const planHtml=plan?`<section class="card"><div class="section-title" style="margin-top:0">${t('weeklyPlan')} <span class="pill">${plan.days.length} ${tr('روز','days')}</span></div>${plan.days.map((d,i)=>`<div class="plan-day"><div class="plan-day-head"><div><strong>${t('day')} ${fmt(i+1)} · ${esc(tr(d.nameFa,d.nameEn))}</strong><small>${esc(tr(d.focusFa,d.focusEn))}${d.cardioMinutes?` · ${d.cardioMinutes} ${t('minutes')}`:''}</small></div><button class="btn small" data-action="start-plan-day" data-day-index="${i}">${t('startPlanDay')}</button></div><div class="plan-ex-list">${d.items.map(it=>{const ex=EXERCISES.find(e=>e.id===it.exerciseId);return ex?`<div class="plan-ex-row"><img src="assets/exercises/${ex.image}" alt="${esc(tr(ex.fa,ex.en))}"><span><b>${esc(tr(ex.fa,ex.en))}</b><small>${it.sets} × ${it.reps}</small></span></div>`:'';}).join('')}</div></div>`).join('')}<button class="btn ghost small" style="margin-top:10px" data-action="generate-plan">${t('regeneratePlan')}</button><p class="tiny">${t('planNote')} ${t('equipmentNote')}</p></section>`:`<section class="card"><div class="section-title" style="margin-top:0">${t('weeklyPlan')}</div><p class="muted" style="font-size:11px;line-height:1.8">${tr('پس از تکمیل پروفایل، یک برنامه آغازین بر اساس روزهای تمرین، سطح و تجهیزاتت می‌سازیم.','Once your profile is complete, build a starter plan based on your training days, experience and equipment.')}</p><button class="btn" data-action="generate-plan">${t('generatePlan')}</button></section>`;
  return `${pageHead(t('trainingTitle'),t('trainingSub'),'STRENGTH / CONDITIONING')}
    ${planHtml}
    ${active?`<section class="card"><div class="section-title" style="margin-top:0">${t('activeWorkout')} <span class="pill">${fmt(active.items.length)} ${tr('حرکت','exercises')}</span></div><div class="field"><label>${t('workoutName')}</label><input id="workoutName" value="${esc(active.name)}" /></div>${active.cardioMinutes?`<div class="field"><label>${tr('هوازی تکمیلی (دقیقه)','Additional cardio (minutes)')}</label><input id="workoutCardio" type="number" min="0" value="${safeNum(active.cardioMinutes)}"></div>`:''}${active.items.map((it,i)=>{
      const ex=EXERCISES.find(e=>e.id===it.exerciseId); if(!ex)return '';
      return `<div class="log-row"><div style="display:flex;align-items:center;gap:8px;min-width:0"><img src="assets/exercises/${ex.image}" alt="${esc(tr(ex.fa,ex.en))}" style="width:58px;height:42px;object-fit:cover;border-radius:8px"><div><strong>${esc(tr(ex.fa,ex.en))}</strong><small>${esc(tr(ex.muscleFa,ex.muscleEn))}</small></div></div><button class="btn danger small" data-action="remove-exercise" data-index="${i}">${t('remove')}</button></div>
        <div class="set-row" style="color:var(--muted)"><span>#</span><span>${t('reps')}</span><span>${t('load')}</span><span>${t('rpe')}</span><span></span></div>
        ${it.sets.map((s,j)=>`<div class="set-row"><span>${fmt(j+1)}</span><input aria-label="reps" data-item="${i}" data-set="${j}" data-field="reps" type="number" min="1" value="${safeNum(s.reps,10)}"><input aria-label="load" data-item="${i}" data-set="${j}" data-field="weight" type="number" min="0" step="0.5" value="${safeNum(s.weight)}"><input aria-label="RPE" data-item="${i}" data-set="${j}" data-field="rpe" type="number" min="1" max="10" step="0.5" value="${safeNum(s.rpe,7)}"><button class="icon-mini" data-action="remove-set" data-item="${i}" data-set="${j}">×</button></div>`).join('')}
        <button class="btn ghost small" data-action="add-set" data-index="${i}">＋ ${t('addSet')}</button>`;
    }).join('<hr class="divider">')}
    <div class="inline-actions"><button class="btn" data-action="save-workout">${t('saveWorkout')}</button><button class="btn danger" data-action="cancel-workout">${t('cancelWorkout')}</button></div></section>`:`<div class="card"><div class="section-title" style="margin-top:0">${t('activeWorkout')}</div><p class="muted" style="font-size:11px">${t('noActiveWorkout')}</p><button class="btn" data-action="start-workout">${t('startWorkout')}</button></div>`}
    <div class="section-title">${t('exerciseLibrary')} <small>${fmt(EXERCISES.length)} ${tr('حرکت','movements')}</small></div>
    <div class="filter-row">${filters.map(f=>`<button class="filter-chip ${exerciseFilter===f?'active':''}" data-filter="${f}">${t(f)}</button>`).join('')}</div>
    <div class="exercise-grid">${list.map(ex=>`<article class="exercise-card"><div class="exercise-card-visual">${exerciseVisualMarkup(ex,true)}</div><div class="exercise-body"><h3>${esc(tr(ex.fa,ex.en))}</h3><div class="exercise-meta"><span>${esc(tr(ex.muscleFa,ex.muscleEn))}</span><span>·</span><span>${t(ex.level)}</span></div><div class="exercise-actions"><button class="btn secondary" data-action="view-exercise" data-id="${ex.id}">${t('viewExercise')}</button><button class="btn" data-action="add-exercise" data-id="${ex.id}">＋ ${t('add')}</button></div></div></article>`).join('')}</div>
    <div class="notice">${tr('در ۹ حرکت اصلی از عکس اجرای واقعی‌نما همراه با آناتومی استفاده شده است؛ سایر حرکات فعلاً با مرجع تصویری و نقشه شماتیک عضلات نمایش داده می‌شوند. تصاویر راهنمای آموزشی‌اند و جایگزین بازبینی فرم توسط مربی نیستند.','Nine core movements use paired photo-style demonstrations and anatomy. Other movements currently use an illustrated movement reference with a schematic muscle map. Visuals are educational aids, not a substitute for technique review by a qualified coach.')}</div>`;
}

function renderFood(){
  selectedFoodPreset=null;
  const totals=todayFoodTotals(), target=calcTargets(), items=todayItems(state.foods);
  return `${pageHead(t('foodTitle'),t('foodSub'),'NUTRITION / MACROS')}
    <section class="card"><div class="section-title" style="margin-top:0">${t('dailyTotals')}</div><div class="stat-value">${fmt(totals.kcal)} <small class="tiny">kcal</small></div><div class="macro-bar"><div class="macro-item"><b>${fmt(totals.p)}g</b><span>${t('protein')}</span></div><div class="macro-item"><b>${fmt(totals.c)}g</b><span>${t('carbs')}</span></div><div class="macro-item"><b>${fmt(totals.f)}g</b><span>${t('fat')}</span></div></div>${target?`<div class="progress-track"><div class="progress-fill" style="width:${Math.min(100,totals.kcal/target.target*100)}%"></div></div><div class="tiny">${t('targetKcal')}: ${fmt(target.target)} · ${t('targetProtein')}: ${fmt(target.protein)}g</div>`:`<div class="notice">${t('needFields')} <button class="btn small" data-action="profile">${t('editProfile')}</button></div>`}</section>
    ${(()=>{const menu=buildSuggestedMenu();return menu?`<div class="section-title">${t('sampleMenuTitle')} <small>${fmt(menu.totals.kcal)} kcal</small></div><section class="card"><p class="tiny">${t('sampleMenuIntro')}</p>${menu.meals.map(m=>`<div class="section-title" style="font-size:11px;margin:12px 0 4px">${t(m.meal)}</div>${m.items.map(x=>`<div class="food-row"><div><strong>${esc(x.name)}</strong><small>${fmt(x.amount)} g · P ${fmt(x.p,1)} g · C ${fmt(x.c,1)} g · F ${fmt(x.f,1)} g</small></div><b class="food-kcal">${fmt(x.kcal)} kcal</b></div>`).join('')}`).join('')}<div class="macro-bar"><div class="macro-item"><b>${fmt(menu.totals.p,1)} g</b><span>${t('protein')}</span></div><div class="macro-item"><b>${fmt(menu.totals.c,1)} g</b><span>${t('carbs')}</span></div><div class="macro-item"><b>${fmt(menu.totals.f,1)} g</b><span>${t('fat')}</span></div></div><div class="notice info">${t('sampleMenuNote')}</div><button class="btn block" data-action="add-suggested-menu">${t('addSuggestedMenu')}</button></section>`:`<div class="notice info">${t('needFields')} <button class="btn small" data-action="profile">${t('editProfile')}</button></div>`})()}
    <div class="section-title">${t('addFood')}</div><section class="card"><form id="foodForm"><div class="field"><label>${t('searchPreset')}</label><select id="foodPreset"><option value="">—</option>${FOOD_PRESETS.map(f=>`<option value="${f.id}">${esc(tr(f.fa,f.en))}</option>`).join('')}</select></div><div class="form-grid"><div class="field"><label>${t('foodName')}</label><input name="name" id="foodName" required placeholder="${t('foodName')}"></div><div class="field"><label>${t('meal')}</label><select name="meal"><option value="breakfast">${t('breakfast')}</option><option value="lunch">${t('lunch')}</option><option value="dinner">${t('dinner')}</option><option value="snack">${t('snack')}</option></select></div><div class="field"><label>${t('amount')}</label><input name="amount" id="foodAmount" type="number" min="1" value="100"></div><div class="field"><label>${t('kcal')}</label><input name="kcal" id="foodKcal" type="number" min="0" step="0.1" required></div><div class="field"><label>${t('protein')} (g)</label><input name="p" id="foodP" type="number" min="0" step="0.1" value="0"></div><div class="field"><label>${t('carbs')} (g)</label><input name="c" id="foodC" type="number" min="0" step="0.1" value="0"></div><div class="field"><label>${t('fat')} (g)</label><input name="f" id="foodF" type="number" min="0" step="0.1" value="0"></div></div><button class="btn block" type="submit">＋ ${t('addFood')}</button></form></section>
    <div class="section-title">${t('foodLog')} <small>${fmt(items.length)} ${tr('مورد','items')}</small></div>
    ${items.length?`<section class="card">${items.map(x=>`<div class="food-row"><div><strong>${esc(x.name)}</strong><small>${t(x.meal)} · ${fmt(x.amount)}g · P ${fmt(x.p,1)}g · C ${fmt(x.c,1)}g · F ${fmt(x.f,1)}g</small></div><div style="display:flex;align-items:center;gap:8px"><b class="food-kcal">${fmt(x.kcal)}</b><button class="icon-mini" data-action="delete-food" data-id="${x.id}">×</button></div></div>`).join('')}</section>`:emptyState('◒',t('noFood'),t('foodSub'))}
    <div class="notice">${t('foodEstimateWarning')}</div><div class="notice info">${t('estimateNote')}</div>`;
}

function renderJournal(){
  const j=todayItems(state.journals)[0]||{};
  const steps=safeNum(j.steps)||safeNum(state.stepSession.steps);
  const range=(name,value)=>`<div class="field"><label>${t(name)}: <b class="ltr-num" id="${name}Value">${fmt(value||5)}</b>/10</label><input type="range" name="${name}" min="1" max="10" value="${safeNum(value,5)}" oninput="document.getElementById('${name}Value').textContent=this.value" style="accent-color:var(--mint)"></div>`;
  return `${pageHead(t('journalTitle'),t('journalSub'),'DAILY CHECK-IN')}
    <form id="journalForm"><section class="card"><div class="form-grid"><div class="field"><label>${t('sleep')}</label><input name="sleep" type="number" min="0" max="24" step="0.25" value="${esc(j.sleep??'')}"></div><div class="field"><label>${t('sleepQuality')}</label><select name="sleepQuality"><option value="">—</option><option value="low" ${j.sleepQuality==='low'?'selected':''}>${t('low')}</option><option value="medium" ${j.sleepQuality==='medium'?'selected':''}>${t('medium')}</option><option value="high" ${j.sleepQuality==='high'?'selected':''}>${t('high')}</option></select></div></div>
      ${range('energy',j.energy||5)}${range('stress',j.stress||5)}${range('hunger',j.hunger||5)}${range('soreness',j.soreness||5)}
      <div class="form-grid"><div class="field"><label>${t('water')}</label><input name="water" type="number" step="0.1" min="0" value="${esc(j.water??'')}"></div><div class="field"><label>${t('adherence')}</label><select name="adherence"><option value="">—</option><option value="low" ${j.adherence==='low'?'selected':''}>${t('low')}</option><option value="medium" ${j.adherence==='medium'?'selected':''}>${t('medium')}</option><option value="high" ${j.adherence==='high'?'selected':''}>${t('high')}</option></select></div></div>
      <div class="field"><label>${t('notes')}</label><textarea name="notes" placeholder="${t('notes')}">${esc(j.notes||'')}</textarea></div>
      <div class="field"><label>${t('stepsManual')}</label><input name="steps" id="manualSteps" type="number" min="0" step="1" value="${safeNum(j.steps)}"></div>
      <div class="notice info">${t('stepsDisclaimer')}</div><div class="inline-actions"><button class="btn secondary" type="button" data-action="start-steps">${t('stepsSession')}</button><button class="btn ghost" type="button" data-action="stop-steps">${t('stopSteps')}</button><span class="pill">${t('todaySteps')}: <b id="stepCount">${fmt(steps)}</b></span></div>
      <div class="inline-actions" style="margin-top:14px"><button class="btn" type="submit">${t('saveJournal')}</button></div>
    </section></form>`;
}

function renderProgress(){
  const ms=[...state.measurements].sort((a,b)=>b.date.localeCompare(a.date));
  const latest=ms[0];
  return `${pageHead(t('progressTitle'),t('progressSub'),'BODY METRICS')}
    <section class="card"><div class="section-title" style="margin-top:0">${t('addMeasurement')}</div><form id="measurementForm"><div class="form-grid"><div class="field"><label>${t('date')}</label><input name="date" type="date" value="${todayISO()}"></div><div class="field"><label>${t('weight')}</label><input name="weight" type="number" min="1" step="0.1" value="${latest?.weight||state.profile.weight||''}"></div><div class="field"><label>${t('waist')}</label><input name="waist" type="number" min="1" step="0.1" value="${latest?.waist||state.profile.waist||''}"></div><div class="field"><label>${t('abdomen')}</label><input name="abdomen" type="number" min="1" step="0.1" value="${latest?.abdomen||''}"></div><div class="field"><label>${t('hip')}</label><input name="hip" type="number" min="1" step="0.1" value="${latest?.hip||''}"></div></div><button class="btn block" type="submit">${t('addMeasurement')}</button></form></section>
    <div class="section-title">${t('weightTrend')} <small>${t('last7')}</small></div><div class="chart-wrap"><canvas id="weightChart" width="640" height="300" aria-label="Weight trend chart"></canvas></div>
    <div class="section-title">${t('measurementHistory')}</div>${ms.length?`<section class="card">${ms.map(m=>`<div class="log-row"><div><strong>${dateLabel(m.date)}</strong><small>${m.waist?`${t('waist')}: ${fmt(m.waist,1)} cm · `:''}${m.abdomen?`${t('abdomen')}: ${fmt(m.abdomen,1)} cm`:''}</small></div><div style="display:flex;align-items:center;gap:8px"><b class="food-kcal">${m.weight?fmt(m.weight,1)+' kg':'—'}</b><button class="icon-mini" data-action="delete-measurement" data-id="${m.id}">×</button></div></div>`).join('')}</section>`:emptyState('⌁',t('noMeasurements'),t('progressSub'))}`;
}

function last7Summary(){
  const since=new Date();since.setDate(since.getDate()-6);const start=`${since.getFullYear()}-${String(since.getMonth()+1).padStart(2,'0')}-${String(since.getDate()).padStart(2,'0')}`;
  const foods=state.foods.filter(x=>x.date>=start),workouts=state.workouts.filter(x=>x.date>=start),journals=state.journals.filter(x=>x.date>=start),measurements=state.measurements.filter(x=>x.date>=start);
  const avg=(arr,key)=>arr.length?arr.reduce((s,x)=>s+safeNum(x[key]),0)/arr.length:null;
  return {start,foods,workouts,journals,measurements,avgSleep:avg(journals,'sleep'),avgEnergy:avg(journals,'energy'),avgStress:avg(journals,'stress'),avgKcal:foods.length?foods.reduce((s,x)=>s+safeNum(x.kcal),0)/Math.max(1,new Set(foods.map(x=>x.date)).size):null};
}
function buildCoachPrompt(question=''){
  const p=state.profile, target=calcTargets(), todayFoods=todayItems(state.foods), todayJ=todayItems(state.journals)[0], latest=latestMeasurement(), week=last7Summary();
  const lang=state.lang==='fa'?'فارسی':'English';
  const profile={age:p.age||null,sex:p.sex||null,height_cm:p.height||null,current_weight_kg:p.weight||null,target_weight_kg:p.targetWeight||null,goal:p.goal||null,training_days_per_week:p.trainingDays||null,session_length_min:p.sessionLength||null,experience:p.experience||null,activity:p.activity||null,limitations:p.limitations||null,diet_preferences:p.dietPrefs||null};
  const totals=todayFoodTotals();
  return `${state.lang==='fa'?'تو مربی ورزشی و تغذیه مبتنی بر شواهد هستی. بر اساس داده‌های زیر پاسخ شخصی، محتاطانه و عملی بده. اطلاعات ثبت‌نشده را حدس نزن. در مورد درد، بیماری یا علائم هشدار تشخیص نده و در صورت نیاز ارجاع بده. هر تغییر برنامه را با دلیل توضیح بده.':'You are an evidence-informed fitness and nutrition coach. Give cautious, practical, personalised guidance based on the data below. Do not invent missing information. Do not diagnose pain, disease or warning symptoms; recommend qualified care when appropriate. Explain the reason for any plan change.'}

Preferred response language: ${lang}

PROFILE JSON:
${JSON.stringify(profile,null,2)}

CALCULATED STARTING ESTIMATES:
${JSON.stringify(target,null,2)}

LATEST BODY MEASUREMENT:
${JSON.stringify(latest||null,null,2)}

TODAY FOOD LOG:
${JSON.stringify(todayFoods,null,2)}
Today totals: ${JSON.stringify(totals)}

TODAY JOURNAL:
${JSON.stringify(todayJ||null,null,2)}

LAST 7 DAYS:
${JSON.stringify({workoutSessions:week.workouts.length,workouts:week.workouts,journalEntries:week.journals.length,averageSleepHours:week.avgSleep,averageEnergy:week.avgEnergy,averageStress:week.avgStress,foodEntries:week.foods.length,measurements:week.measurements},null,2)}

USER QUESTION:
${question||'(Please review my current progress and suggest priorities.)'}

Please separate facts from estimates. Avoid aggressive calorie deficits. Consider recovery, strength progression, sustainable habits and my recorded preferences. Ask only for essential missing data.`;
}
function renderCoach(){
  const notes=[...state.coachNotes].reverse().slice(0,6);
  const localSummary=last7Summary();
  return `${pageHead(t('coachTitle'),t('coachSub'),'AI / PERSONAL CONTEXT')}
    <section class="coach-panel"><div class="eyebrow">FORMA × CHATGPT</div><h2 style="font-size:17px;margin:6px 0 8px">${tr('مربی باید تاریخچه تو را بشناسد','Your coach should know your history')}</h2><p style="font-size:11px;line-height:1.9;color:#bfd0d4">${t('coachHowText')}</p><div class="grid-3" style="margin-top:12px"><div class="macro-item"><b>${fmt(localSummary.workouts.length)}</b><span>${tr('جلسه در ۷ روز','Sessions / 7d')}</span></div><div class="macro-item"><b>${fmt(localSummary.journals.length)}</b><span>${tr('روزنگار','Check-ins')}</span></div><div class="macro-item"><b>${fmt(localSummary.foods.length)}</b><span>${tr('ثبت غذا','Food logs')}</span></div></div></section>
    <div class="section-title">${t('yourQuestion')}</div><textarea class="coach-input" id="coachQuestion" placeholder="${t('questionPlaceholder')}"></textarea><div class="inline-actions" style="margin-top:10px"><button class="btn" data-action="copy-coach">${t('generatePrompt')}</button><button class="btn secondary" data-action="open-chatgpt">${t('openChatGPT')}</button></div>
    <div class="notice info">${tr('پس از کپی گزارش، ChatGPT را باز کن و متن را در گفت‌وگو قرار بده. این روش بدون واردکردن کلید API و بدون هزینه مصرف API است.','After copying the report, open ChatGPT and paste it into a conversation. This does not require an API key or API usage fees.')}</div>
    <div class="section-title">${t('coachNotes')}</div><form id="coachNoteForm"><textarea class="coach-input" name="note" placeholder="${tr('پاسخ یا پیشنهاد مربی را اینجا ذخیره کن','Save a coach response or recommendation here')}"></textarea><button class="btn block" style="margin-top:8px" type="submit">${t('saveCoachNote')}</button></form>
    ${notes.length?`<div class="section-title">${tr('یادداشت‌های قبلی','Previous notes')}</div><section class="card">${notes.map(n=>`<div class="log-row"><div><strong>${dateLabel(n.date)}</strong><small>${esc(n.text).slice(0,260)}</small></div><button class="icon-mini" data-action="delete-coach-note" data-id="${n.id}">×</button></div>`).join('')}</section>`:''}
    <div class="notice">${tr('گزارش فقط داده‌هایی را در بر می‌گیرد که خودت در برنامه ثبت کرده‌ای. قبل از ارسال، متن کپی‌شده را مرور کن و اطلاعاتی را که نمی‌خواهی به سرویس بیرونی بدهی حذف کن.','The report includes only information you logged. Review the copied text and remove anything you do not want to share with an external service.')}</div>`;
}


function generateTrainingPlan(){
  if(!profileComplete()){showToast(t('needFields'));openProfile();return;}
  const days=Math.max(2,Math.min(5,safeNum(state.profile.trainingDays,4)));
  const beginner=state.profile.experience!=='intermediate';
  const equipment=state.profile.equipment||'gym';
  const sets=beginner?2:3;
  const canMachine=equipment==='gym';
  const canDumbbell=equipment==='gym'||equipment==='homeDumbbells';
  const press=canDumbbell?'dumbbell_bench_press':'pushup';
  const row=canMachine?'seated_row':(canDumbbell?'one_arm_dumbbell_row':'prone_y_raise');
  const squat=canDumbbell?'goblet_squat':'squat';
  const pull=canMachine?'lat_pulldown':(canDumbbell?'one_arm_dumbbell_row':'prone_y_raise');
  const shoulderPress=canDumbbell?'shoulder_press':'pike_pushup';
  const hipHinge=canDumbbell?'romanian_deadlift':'glute_bridge';
  const curl=canDumbbell?'biceps_curl':'prone_y_raise';
  const triceps=canMachine?'triceps_pushdown':(canDumbbell?'overhead_triceps_extension':'pushup');
  const fullA=[['squat',sets,8,12], [press,sets,8,12], [pull,sets,8,12], [hipHinge,sets,8,12], ['plank',2,20,40]];
  const fullB=[['reverse_lunge',sets,8,12], [shoulderPress,sets,8,12], [row,sets,8,12], [squat,2,10,12], [curl,2,10,15]];
  const upperA=[[press,sets,8,12],[pull,sets,8,12],[shoulderPress,2,8,12],[row,2,10,12],['pushup',2,8,15],[curl,2,10,15],[triceps,2,10,15]];
  const upperB=[[press,2,10,12],[row,sets,8,12],[shoulderPress,2,10,12],[pull,2,10,12],['pushup',2,8,15],[curl,2,10,15],[triceps,2,10,15]];
  const lowerA=[[squat,sets,8,12],[hipHinge,sets,8,12],['reverse_lunge',2,8,10],['plank',2,20,40]];
  const lowerB=[[squat,sets,10,12],[hipHinge,sets,8,12],['reverse_lunge',2,10,12],['plank',2,20,40]];
  const day=(nameFa,nameEn,focusFa,focusEn,arr,cardioMinutes=0)=>({nameFa,nameEn,focusFa,focusEn,cardioMinutes,items:arr.map(([id,n,min,max])=>({exerciseId:id,sets:n,reps:`${min}-${max}`}))});
  let list=[];
  if(days===2) list=[day('تمام بدن A','Full body A','تمام بدن','Full body',fullA),day('تمام بدن B','Full body B','تمام بدن','Full body',fullB)];
  if(days===3) list=[day('تمام بدن A','Full body A','تمام بدن','Full body',fullA),day('تمام بدن B','Full body B','تمام بدن','Full body',fullB),day('تمام بدن C','Full body C','تمام بدن','Full body',[...fullA.slice(0,3),['reverse_lunge',2,8,12],['plank',2,20,40]])];
  if(days===4) list=[day('بالاتنه A','Upper A','بالاتنه','Upper body',upperA),day('پایین‌تنه A','Lower A','پایین‌تنه','Lower body',lowerA),day('بالاتنه B','Upper B','بالاتنه','Upper body',upperB),day('پایین‌تنه B','Lower B','پایین‌تنه','Lower body',lowerB)];
  if(days===5) list=[day('بالاتنه A','Upper A','بالاتنه','Upper body',upperA),day('پایین‌تنه A','Lower A','پایین‌تنه','Lower body',lowerA),day('هوازی و میان‌تنه','Cardio & core','هوازی متوسط داخل سالن و میان‌تنه','Moderate indoor cardio & core',[['plank',2,20,40]],25),day('بالاتنه B','Upper B','بالاتنه','Upper body',upperB),day('پایین‌تنه B','Lower B','پایین‌تنه','Lower body',lowerB)];
  state.trainingPlan={days:list,generatedAt:new Date().toISOString(),equipment,experience:state.profile.experience,daysPerWeek:days};
  saveState();render();showToast(t('planCreated'));
}
function startPlanDay(index){
  const day=state.trainingPlan?.days?.[index];if(!day)return;
  if(state.activeWorkout&&!confirm(tr('جلسه فعلی ذخیره نشده است. آن را کنار بگذاریم و جلسه جدید را شروع کنیم؟','The current workout is not saved. Discard it and start this session?')))return;
  state.activeWorkout={id:uid(),date:todayISO(),name:tr(day.nameFa,day.nameEn),cardioMinutes:day.cardioMinutes||0,items:day.items.map(it=>({exerciseId:it.exerciseId,sets:Array.from({length:it.sets},()=>({reps:Number(String(it.reps).split('-')[0])||10,weight:0,rpe:7}))})),startedAt:new Date().toISOString()};
  saveState();render();showToast(t('startWorkout'));
}
function syncWorkoutInputs(){
  if(!state.activeWorkout)return;
  state.activeWorkout.items.forEach((it,i)=>it.sets.forEach((s,j)=>{['reps','weight','rpe'].forEach(field=>{const el=document.querySelector(`[data-item="${i}"][data-set="${j}"][data-field="${field}"]`);if(el)s[field]=safeNum(el.value,s[field]);});}));
}

function profileFormHtml(){
  const p=state.profile;
  return `<form id="profileForm"><div class="form-grid">
    <div class="field full"><label>${t('displayName')}</label><input name="name" value="${esc(p.name)}"></div>
    <div class="field"><label>${t('age')}</label><input name="age" type="number" min="16" max="100" value="${esc(p.age)}"></div>
    <div class="field"><label>${t('sex')}</label><select name="sex"><option value="">—</option><option value="male" ${p.sex==='male'?'selected':''}>${t('male')}</option><option value="female" ${p.sex==='female'?'selected':''}>${t('female')}</option><option value="unspecified" ${p.sex==='unspecified'?'selected':''}>${t('unspecified')}</option></select></div>
    <div class="field"><label>${t('height')}</label><input name="height" type="number" min="100" max="230" step="0.1" value="${esc(p.height)}"></div>
    <div class="field"><label>${t('currentWeight')}</label><input name="weight" type="number" min="30" max="300" step="0.1" value="${esc(p.weight)}"></div>
    <div class="field"><label>${t('targetWeight')}</label><input name="targetWeight" type="number" min="30" max="300" step="0.1" value="${esc(p.targetWeight)}"></div>
    <div class="field"><label>${t('waist')}</label><input name="waist" type="number" min="30" max="200" step="0.1" value="${esc(p.waist)}"></div>
    <div class="field"><label>${t('goal')}</label><select name="goal"><option value="fatLoss" ${p.goal==='fatLoss'?'selected':''}>${t('fatLoss')}</option><option value="recomp" ${p.goal==='recomp'?'selected':''}>${t('recomp')}</option><option value="muscleGain" ${p.goal==='muscleGain'?'selected':''}>${t('muscleGain')}</option><option value="maintenance" ${p.goal==='maintenance'?'selected':''}>${t('maintenance')}</option></select></div>
    <div class="field"><label>${t('trainingDays')}</label><select name="trainingDays">${[2,3,4,5].map(n=>`<option value="${n}" ${String(p.trainingDays)===String(n)?'selected':''}>${n}</option>`).join('')}</select></div>
    <div class="field"><label>${t('sessionLength')}</label><select name="sessionLength">${[30,45,60,75,90].map(n=>`<option value="${n}" ${String(p.sessionLength)===String(n)?'selected':''}>${n}</option>`).join('')}</select></div>
    <div class="field"><label>${t('experience')}</label><select name="experience"><option value="beginner" ${p.experience==='beginner'?'selected':''}>${t('beginner')}</option><option value="intermediate" ${p.experience==='intermediate'?'selected':''}>${t('intermediate')}</option></select></div>
    <div class="field"><label>${t('equipmentAccess')}</label><select name="equipment"><option value="gym" ${p.equipment==='gym'?'selected':''}>${t('fullGym')}</option><option value="homeDumbbells" ${p.equipment==='homeDumbbells'?'selected':''}>${t('homeDumbbells')}</option><option value="bodyweight" ${p.equipment==='bodyweight'?'selected':''}>${t('bodyweightOnly')}</option></select></div>
    <div class="field"><label>${t('trainingTime')}</label><select name="trainingTime"><option value="morning" ${p.trainingTime==='morning'?'selected':''}>${t('morning')}</option><option value="afternoon" ${p.trainingTime==='afternoon'?'selected':''}>${t('afternoon')}</option><option value="evening" ${p.trainingTime==='evening'?'selected':''}>${t('evening')}</option></select></div>
    <div class="field"><label>${t('activity')}</label><select name="activity"><option value="sedentary" ${p.activity==='sedentary'?'selected':''}>${t('sedentary')}</option><option value="light" ${p.activity==='light'?'selected':''}>${t('light')}</option><option value="moderate" ${p.activity==='moderate'?'selected':''}>${t('moderate')}</option><option value="active" ${p.activity==='active'?'selected':''}>${t('active')}</option></select></div>
    <div class="field full"><label>${t('limitations')}</label><textarea name="limitations">${esc(p.limitations)}</textarea></div>
    <div class="field full"><label>${t('dietPrefs')}</label><textarea name="dietPrefs">${esc(p.dietPrefs)}</textarea></div>
  </div><div class="notice info">${t('profileSummary')}</div><div class="notice">${t('notMedical')}</div><button class="btn block" type="submit">${t('saveProfile')}</button></form>`;
}
function openModal(title,body){document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop" data-action="backdrop-close"><div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><h2>${title}</h2><button class="close-btn" data-action="close-modal">×</button></div>${body}</div></div>`;}
function closeModal(){document.getElementById('modalRoot').innerHTML='';}
function openProfile(){openModal(t('profile'),profileFormHtml());}
function openSettings(){
  openModal(t('settings'),`<div class="settings-list"><button class="settings-item" data-action="profile"><span><strong>${t('profile')}</strong><small>${t('profileSummary')}</small></span><b>›</b></button><div class="settings-item"><span><strong>${t('language')}</strong><small>${state.lang==='fa'?'فارسی':'English'}</small></span><button class="btn small secondary" data-action="toggle-language">${state.lang==='fa'?'English':'فارسی'}</button></div><div class="settings-item"><span><strong>${t('backup')}</strong><small>${t('privacyText')}</small></span><button class="btn small" data-action="export">${t('exportData')}</button></div><button class="settings-item" data-action="import"><span><strong>${t('importData')}</strong><small>JSON backup</small></span><b>›</b></button><button class="settings-item" data-action="clear-data"><span><strong style="color:var(--red)">${t('clearData')}</strong><small>${t('privacy')}</small></span><b>×</b></button></div><div class="notice info" style="margin-top:12px">${t('privacyText')}</div><div class="tiny">${t('appVersion')} · ${t('dataLocal')} · ${t('offline')}</div><input id="restoreFile" type="file" accept="application/json,.json" hidden>`);
}
function openExercise(ex){
  openModal(esc(tr(ex.fa,ex.en)),`${exerciseVisualMarkup(ex,false)}<div class="pill">${t(ex.level)} · ${t(ex.equipment)}</div><div class="section-title">${t('muscles')}</div><p style="font-size:12px;color:var(--muted)">${esc(tr(ex.muscleFa,ex.muscleEn))}</p><div class="section-title">${t('howTo')}</div><p style="font-size:12px;line-height:2;color:#c5d4d8">${esc(tr(ex.faDesc,ex.enDesc))}</p><div class="notice info">${tr('نقشه عضلات، نمایش شماتیک نواحی هدف است و جزئیات آناتومیک پزشکی محسوب نمی‌شود.','The muscle map is a schematic guide to target regions, not a medical anatomical reference.')}</div><button class="btn block" style="margin-top:14px" data-action="add-exercise" data-id="${ex.id}">${t('addExercise')}</button>`);
}

function startWorkout(){state.activeWorkout={id:uid(),date:todayISO(),name:tr('جلسه تمرین','Workout session'),items:[],startedAt:new Date().toISOString()};saveState();render();}
function addExercise(id){if(!state.activeWorkout) startWorkout();if(state.activeWorkout.items.some(x=>x.exerciseId===id)){showToast(tr('این حرکت در جلسه هست','Exercise already in this workout'));closeModal();return;}state.activeWorkout.items.push({exerciseId:id,sets:[{reps:10,weight:0,rpe:7},{reps:10,weight:0,rpe:7},{reps:10,weight:0,rpe:7}]});saveState();closeModal();state.page='training';render();showToast(t('saved'));}
function saveWorkout(){
  if(!state.activeWorkout||!state.activeWorkout.items.length){showToast(t('noExercise'));return;}
  const name=document.getElementById('workoutName')?.value||state.activeWorkout.name;
  const items=state.activeWorkout.items.map((it,i)=>({exerciseId:it.exerciseId,sets:it.sets.map((s,j)=>{const find=(field)=>document.querySelector(`[data-item="${i}"][data-set="${j}"][data-field="${field}"]`);return {reps:safeNum(find('reps')?.value,s.reps),weight:safeNum(find('weight')?.value,s.weight),rpe:safeNum(find('rpe')?.value,s.rpe)};})}));
  state.workouts.push({id:uid(),date:todayISO(),name,items,cardioMinutes:safeNum(document.getElementById('workoutCardio')?.value,state.activeWorkout.cardioMinutes||0),durationMin:safeNum(state.profile.sessionLength)});state.activeWorkout=null;saveState();render();showToast(t('workoutSaved'));
}

function handleProfileSubmit(form){const fd=new FormData(form);const previous={trainingDays:state.profile.trainingDays,experience:state.profile.experience,equipment:state.profile.equipment};for(const [k,v] of fd.entries())state.profile[k]=String(v).trim();if(previous.trainingDays!==state.profile.trainingDays||previous.experience!==state.profile.experience||previous.equipment!==state.profile.equipment)state.trainingPlan=null;saveState();closeModal();render();showToast(t('profileSaved'));}
function handleFoodSubmit(form){const fd=new FormData(form);const item={id:uid(),date:todayISO(),name:String(fd.get('name')||''),meal:String(fd.get('meal')||'snack'),amount:safeNum(fd.get('amount'),100),kcal:safeNum(fd.get('kcal')),p:safeNum(fd.get('p')),c:safeNum(fd.get('c')),f:safeNum(fd.get('f'))};if(!item.name||item.kcal<0)return;state.foods.push(item);saveState();render();showToast(t('foodAdded'));}
function handleJournalSubmit(form){const fd=new FormData(form);const j={id:todayItems(state.journals)[0]?.id||uid(),date:todayISO()};for(const [k,v] of fd.entries())j[k]=v===''?'':safeNum(v,v);if(!j.steps)j.steps=safeNum(state.stepSession.steps);const idx=state.journals.findIndex(x=>x.date===todayISO());if(idx>=0)state.journals[idx]=j;else state.journals.push(j);saveState();render();showToast(t('journalSaved'));}
function handleMeasurementSubmit(form){const fd=new FormData(form);const m={id:uid()};for(const [k,v] of fd.entries())m[k]=v===''?'':(k==='date'?v:safeNum(v));if(!m.date)m.date=todayISO();if(!m.weight&&!m.waist&&!m.abdomen&&!m.hip){showToast(tr('حداقل یک اندازه وارد کن','Enter at least one measurement'));return;}state.measurements.push(m);if(m.weight)state.profile.weight=m.weight;if(m.waist)state.profile.waist=m.waist;saveState();render();showToast(t('measurementSaved'));}
function handleCoachNote(form){const text=String(new FormData(form).get('note')||'').trim();if(!text)return;state.coachNotes.push({id:uid(),date:todayISO(),text});saveState();render();showToast(t('noteSaved'));}

function applyFoodPreset(id){const f=FOOD_PRESETS.find(x=>x.id===id);if(!f){selectedFoodPreset=null;return;}selectedFoodPreset=f;const amount=safeNum(document.getElementById('foodAmount')?.value,100);document.getElementById('foodName').value=tr(f.fa,f.en);updateFoodPresetAmount(amount);}
function updateFoodPresetAmount(amount){if(!selectedFoodPreset)return;const ratio=safeNum(amount,100)/100;document.getElementById('foodKcal').value=(selectedFoodPreset.kcal*ratio).toFixed(1);document.getElementById('foodP').value=(selectedFoodPreset.p*ratio).toFixed(1);document.getElementById('foodC').value=(selectedFoodPreset.c*ratio).toFixed(1);document.getElementById('foodF').value=(selectedFoodPreset.f*ratio).toFixed(1);}
function exportBackup(){const data={app:'FORMA',schema:1,exportedAt:new Date().toISOString(),state};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`forma-backup-${todayISO()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);showToast(t('backupDone'));}
function importBackup(file){const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);const incoming=data.state||data;if(!incoming||typeof incoming!=='object'||!incoming.profile||!Array.isArray(incoming.foods)||!Array.isArray(incoming.workouts))throw new Error('Invalid backup');state=normalizeState(incoming);if(saveState()){closeModal();render();showToast(t('restoreDone'));}}catch(e){showToast(tr('فایل پشتیبان معتبر نیست','Invalid backup file'));}};reader.readAsText(file);}

async function copyText(text){try{await navigator.clipboard.writeText(text);showToast(t('copied'));}catch(e){const area=document.createElement('textarea');area.value=text;document.body.appendChild(area);area.select();document.execCommand('copy');area.remove();showToast(t('copied'));}}

async function startStepCounter(){
  if(!('DeviceMotionEvent' in window)){showToast(t('stepUnsupported'));return;}
  try{
    if(typeof DeviceMotionEvent.requestPermission==='function'){
      const permission=await DeviceMotionEvent.requestPermission();if(permission!=='granted'){showToast(t('stepDenied'));return;}
    }
    state.stepSession={running:true,steps:(state.stepSession.date===todayISO()?safeNum(state.stepSession.steps):0),date:todayISO()};saveState();
    motionBaseline=9.8;lastStepAt=0;
    motionHandler=(event)=>{
      const a=event.accelerationIncludingGravity;if(!a||a.x==null)return;
      const mag=Math.sqrt(a.x*a.x+a.y*a.y+a.z*a.z);
      motionBaseline=motionBaseline*.92+mag*.08;
      const peak=Math.abs(mag-motionBaseline);
      const now=Date.now();
      if(peak>1.7 && now-lastStepAt>360){lastStepAt=now;state.stepSession.steps++;saveState();const el=document.getElementById('stepCount');if(el)el.textContent=fmt(safeNum(document.getElementById('manualSteps')?.value)||state.stepSession.steps);}
    };
    window.addEventListener('devicemotion',motionHandler);render();showToast(t('stepRunning'));
  }catch(e){showToast(t('stepDenied'));}
}
function stopStepCounter(){if(motionHandler){window.removeEventListener('devicemotion',motionHandler);motionHandler=null;}state.stepSession.running=false;saveState();render();}

function drawWeightChart(){
  const canvas=document.getElementById('weightChart');if(!canvas)return;const ctx=canvas.getContext('2d');const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
  const records=[...state.measurements].filter(x=>safeNum(x.weight)>0).sort((a,b)=>a.date.localeCompare(b.date)).slice(-10);
  const color=getComputedStyle(document.documentElement).getPropertyValue('--mint').trim()||'#86d7c2';
  ctx.strokeStyle='#2d414b';ctx.lineWidth=1;for(let i=0;i<4;i++){const y=30+i*75;ctx.beginPath();ctx.moveTo(42,y);ctx.lineTo(w-16,y);ctx.stroke();}
  if(!records.length){ctx.fillStyle='#91a5ad';ctx.font='20px sans-serif';ctx.textAlign='center';ctx.fillText(t('noData'),w/2,h/2);return;}
  const vals=records.map(x=>safeNum(x.weight));let min=Math.min(...vals)-1,max=Math.max(...vals)+1;if(max-min<2){min-=1;max+=1;}
  const xFor=i=>42+(records.length===1?((w-75)/2):i*(w-75)/(records.length-1));const yFor=v=>25+(max-v)*(h-70)/(max-min);
  ctx.strokeStyle=color;ctx.lineWidth=5;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();records.forEach((r,i)=>{const x=xFor(i),y=yFor(safeNum(r.weight));if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();
  records.forEach((r,i)=>{const x=xFor(i),y=yFor(safeNum(r.weight));ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.fill();ctx.fillStyle='#e7f2f1';ctx.font='16px sans-serif';ctx.textAlign='center';ctx.fillText(fmt(r.weight,1),x,y-13);});
  ctx.fillStyle='#91a5ad';ctx.font='12px sans-serif';ctx.textAlign='center';records.forEach((r,i)=>{if(records.length<=5||i===0||i===records.length-1||i%2===0){const d=new Date(r.date+'T12:00:00');ctx.fillText(d.toLocaleDateString(state.lang==='fa'?'fa-IR':'en-US',{month:'numeric',day:'numeric'}),xFor(i),h-12);}});
}

function onClick(e){
  const btn=e.target.closest('button,[data-page]');if(!btn)return;
  if(btn.dataset.page){if(state.page==='journal'&&btn.dataset.page!=='journal'&&motionHandler)stopStepCounter();state.page=btn.dataset.page;saveState();closeModal();render();return;}
  const action=btn.dataset.action;
  if(['add-set','remove-set','remove-exercise','start-plan-day','generate-plan'].includes(action))syncWorkoutInputs();
  if(action==='generate-plan'){generateTrainingPlan();return;}
  if(action==='start-plan-day'){startPlanDay(safeNum(btn.dataset.dayIndex));return;}
  if(action==='profile'){closeModal();openProfile();return;}
  if(action==='settings'){openSettings();return;}
  if(action==='close-modal'){closeModal();return;}
  if(action==='backdrop-close'&&e.target===btn){closeModal();return;}
  if(action==='toggle-language'){state.lang=state.lang==='fa'?'en':'fa';saveState();closeModal();render();return;}
  if(action==='start-workout'){startWorkout();return;}
  if(action==='add-exercise'){const ex=EXERCISES.find(x=>x.id===btn.dataset.id);if(ex)addExercise(ex.id);return;}
  if(action==='view-exercise'){const ex=EXERCISES.find(x=>x.id===btn.dataset.id);if(ex)openExercise(ex);return;}
  if(action==='save-workout'){saveWorkout();return;}
  if(action==='cancel-workout'){state.activeWorkout=null;saveState();render();showToast(t('workoutCancelled'));return;}
  if(action==='remove-exercise'){state.activeWorkout?.items.splice(safeNum(btn.dataset.index),1);saveState();render();return;}
  if(action==='add-set'){const it=state.activeWorkout?.items[safeNum(btn.dataset.index)];if(it){it.sets.push({reps:10,weight:0,rpe:7});saveState();render();}return;}
  if(action==='remove-set'){const it=state.activeWorkout?.items[safeNum(btn.dataset.item)];it?.sets.splice(safeNum(btn.dataset.set),1);if(it&&it.sets.length===0)it.sets.push({reps:10,weight:0,rpe:7});saveState();render();return;}
  if(action==='add-suggested-menu'){
    const menu=buildSuggestedMenu();
    if(!menu){showToast(t('needFields'));openProfile();return;}
    menu.meals.forEach(group=>group.items.forEach(item=>state.foods.push({id:uid(),date:todayISO(),name:item.name,meal:item.meal,amount:item.amount,kcal:item.kcal,p:item.p,c:item.c,f:item.f})));
    saveState();render();showToast(t('menuAdded'));return;
  }
  if(action==='delete-food'){state.foods=state.foods.filter(x=>x.id!==btn.dataset.id);saveState();render();showToast(t('deleted'));return;}
  if(action==='delete-measurement'){state.measurements=state.measurements.filter(x=>x.id!==btn.dataset.id);saveState();render();showToast(t('deleted'));return;}
  if(action==='delete-coach-note'){state.coachNotes=state.coachNotes.filter(x=>x.id!==btn.dataset.id);saveState();render();return;}
  if(action==='start-steps'){startStepCounter();return;}
  if(action==='stop-steps'){stopStepCounter();return;}
  if(action==='copy-coach'){const q=document.getElementById('coachQuestion')?.value||'';copyText(buildCoachPrompt(q));return;}
  if(action==='open-chatgpt'){window.open('https://chatgpt.com/','_blank','noopener,noreferrer');return;}
  if(action==='save-coach-note'){const form=document.getElementById('coachNoteForm');if(form)handleCoachNote(form);return;}
  if(action==='export'){exportBackup();return;}
  if(action==='import'){document.getElementById('restoreFile')?.click();return;}
  if(action==='clear-data'){if(confirm(t('confirmClear'))){localStorage.removeItem(STORE_KEY);state=cloneDefault();closeModal();render();showToast(t('deleted'));}return;}
}

function onSubmit(e){const form=e.target;if(!form.matches('form'))return;e.preventDefault();if(form.id==='profileForm')handleProfileSubmit(form);else if(form.id==='foodForm')handleFoodSubmit(form);else if(form.id==='journalForm')handleJournalSubmit(form);else if(form.id==='measurementForm')handleMeasurementSubmit(form);else if(form.id==='coachNoteForm')handleCoachNote(form);}
function onChange(e){if(e.target.id==='foodPreset')applyFoodPreset(e.target.value);if(e.target.id==='restoreFile'&&e.target.files?.[0])importBackup(e.target.files[0]);}
document.addEventListener('input',e=>{if(e.target.id==='foodAmount'&&selectedFoodPreset)updateFoodPresetAmount(e.target.value);});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&motionHandler)stopStepCounter();});

// Header and global event delegation
document.addEventListener('click',onClick);
document.addEventListener('submit',onSubmit);
document.addEventListener('change',onChange);
document.getElementById('languageToggle').addEventListener('click',()=>{state.lang=state.lang==='fa'?'en':'fa';saveState();render();showToast(t('languageChanged'));});
document.getElementById('settingsBtn').addEventListener('click',openSettings);

// Category filter buttons are regenerated on every render.
document.addEventListener('click',e=>{const f=e.target.closest('[data-filter]');if(f){exerciseFilter=f.dataset.filter;render();}});

// Preview-only route used to inspect the exercise-library layout before deployment.
if(new URLSearchParams(location.search).get('preview')==='training'){state.page='training';}

// Keep an active workout usable after refresh; motion counting is never resumed in the background.
if(state.stepSession?.running){state.stepSession.running=false;saveState();}
if(state.stepSession?.date!==todayISO()){state.stepSession={running:false,steps:0,date:todayISO()};saveState();}
render();

if('serviceWorker' in navigator && location.protocol!=='file:'){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
