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
  {id:'prone_y_raise',group:'pull',equipment:'body',level:'beginner',corrective:true,focus:['scapula'],fa:'بالابردن دست به شکل Y روی شکم',en:'Prone Y Raise',muscleFa:'پشت شانه، عضلات تثبیت‌کننده کتف',muscleEn:'Rear shoulders, scapular stabilisers',faDesc:'روی شکم دراز بکش. شست‌ها رو به بالا و دست‌ها به شکل Y؛ با دامنه کوتاه و کنترل‌شده بالا بیاور. این حرکت جایگزین کامل حرکات کششی سنگین نیست.',enDesc:'Lie face down. Point thumbs up and lift arms into a Y using a small, controlled range. This is not a full replacement for loaded pulling exercises.',image:'prone_y_raise.webp'},
  {id:'pike_pushup',group:'push',equipment:'body',level:'intermediate',fa:'پایک پوش‌آپ',en:'Pike Push-up',muscleFa:'سرشانه، پشت بازو',muscleEn:'Shoulders, triceps',faDesc:'لگن را بالا ببر تا بدن شبیه V وارونه شود. آرنج‌ها را کنترل‌شده خم کن و سر را بین دست‌ها پایین ببر؛ در صورت ناراحتی شانه دامنه را کم کن.',enDesc:'Lift hips into an inverted V. Bend elbows with control and lower head between hands; reduce range if shoulders feel uncomfortable.',image:'pike_pushup.webp'},
  {id:'glute_bridge',group:'legs',equipment:'body',level:'beginner',corrective:true,focus:['pelvis'],fa:'پل باسن',en:'Glute Bridge',muscleFa:'سرینی، همسترینگ',muscleEn:'Glutes, hamstrings',faDesc:'به پشت بخواب، زانوها خم و کف پا روی زمین. لگن را بالا بیاور تا تنه و ران تقریباً در یک خط قرار گیرند؛ کمر را بیش از حد گود نکن.',enDesc:'Lie on your back with knees bent and feet planted. Raise hips until torso and thighs are nearly aligned; avoid over-arching the lower back.',image:'glute_bridge.webp'},
  {id:'overhead_triceps_extension',group:'arms',equipment:'dumbbell',level:'beginner',fa:'پشت بازو دمبل بالای سر',en:'Overhead Dumbbell Triceps Extension',muscleFa:'پشت بازو',muscleEn:'Triceps',faDesc:'یک دمبل را با دو دست بالای سر نگه دار. آرنج‌ها رو به جلو و نزدیک سر؛ دمبل را پشت سر پایین ببر و بالا بیاور.',enDesc:'Hold one dumbbell overhead with both hands. Keep elbows pointing forward and close to your head; lower behind your head and extend.',image:'overhead_triceps_extension.webp'},
];


// Expanded movement library: resistance training, indoor conditioning and posture/mobility drills.
// Corrective items are general movement options, not a diagnosis-specific treatment prescription.
const EXERCISE_ADDITIONS = [
  // CHEST / PUSH
  {id:'barbell_bench_press',group:'chest',equipment:'barbell',level:'intermediate',fa:'پرس سینه هالتر',en:'Barbell Bench Press',muscleFa:'سینه، پشت بازو، سرشانه جلو',muscleEn:'Chest, triceps, anterior delts',regions:['chest','arms','shoulders'],faDesc:'چشم‌ها زیر میله. کتف‌ها را روی نیمکت پایدار کن، پاها روی زمین و مچ‌ها بالای آرنج. میله را کنترل‌شده تا بخش میانی سینه پایین بیاور و بدون ضربه پرس کن. در صورت تمرین سنگین از یار کمکی استفاده کن.',enDesc:'Set eyes under the bar, shoulder blades stable, feet planted and wrists over elbows. Lower under control to mid-chest and press smoothly. Use a spotter for heavy sets.',image:'dumbbell_bench_press.webp'},
  {id:'incline_dumbbell_press',group:'chest',equipment:'dumbbell',level:'beginner',fa:'پرس سینه بالاسینه دمبل',en:'Incline Dumbbell Press',muscleFa:'بخش بالایی سینه، سرشانه جلو، پشت بازو',muscleEn:'Upper chest, front delts, triceps',regions:['chest','shoulders','arms'],faDesc:'نیمکت را با شیب کم تا متوسط تنظیم کن. دمبل‌ها را کنار بالای سینه پایین بیاور؛ شانه‌ها را بالا نکش و دامنه بدون درد را حفظ کن.',enDesc:'Set the bench to a low-to-moderate incline. Lower dumbbells beside the upper chest; avoid shrugging and use a comfortable range.',image:'dumbbell_bench_press.webp'},
  {id:'cable_chest_fly',group:'chest',equipment:'machine',level:'beginner',fa:'فلای سینه سیم‌کش',en:'Cable Chest Fly',muscleFa:'عضلات سینه',muscleEn:'Pectorals',regions:['chest'],faDesc:'قرقره‌ها را هم‌سطح سینه تنظیم کن. آرنج کمی خم و ثابت؛ دست‌ها را روبه‌روی سینه جمع کن و اجازه نده شانه‌ها جلو بیفتند.',enDesc:'Set pulleys around chest height. Keep a soft, consistent elbow bend; bring hands together without letting shoulders roll forward.',image:'dumbbell_bench_press.webp'},
  {id:'pec_deck',group:'chest',equipment:'machine',level:'beginner',fa:'پک‌دک / فلای دستگاه',en:'Pec Deck',muscleFa:'عضلات سینه',muscleEn:'Pectorals',regions:['chest'],faDesc:'پشت و سر را به پشتی تکیه بده. دسته‌ها را با کنترل به هم نزدیک کن؛ در انتهای دامنه شانه را به جلو هل نده.',enDesc:'Keep your back and head supported. Bring the handles together smoothly; do not force the shoulders forward at the end range.',image:'dumbbell_bench_press.webp'},
  {id:'machine_chest_press',group:'chest',equipment:'machine',level:'beginner',fa:'پرس سینه دستگاه',en:'Machine Chest Press',muscleFa:'سینه، پشت بازو، سرشانه جلو',muscleEn:'Chest, triceps, anterior delts',regions:['chest','arms','shoulders'],faDesc:'دسته‌ها تقریباً در ارتفاع میانه سینه باشند. کتف‌ها روی پشتی، مچ خنثی و پرس نرم؛ آرنج را با فشار به عقب قفل نکن.',enDesc:'Set handles around mid-chest height. Keep shoulder blades supported and wrists neutral; press smoothly without forcefully locking elbows.',image:'dumbbell_bench_press.webp'},
  {id:'assisted_dip',group:'chest',equipment:'machine',level:'intermediate',fa:'دیپ دستگاه کمکی',en:'Assisted Dip',muscleFa:'سینه پایین، پشت بازو، سرشانه',muscleEn:'Lower chest, triceps, shoulders',regions:['chest','arms','shoulders'],faDesc:'با کمک دستگاه، تنه را پایدار نگه دار. فقط تا دامنه راحت پایین برو؛ در صورت کشش یا درد جلوی شانه، دامنه را کم کن یا حرکت را حذف کن.',enDesc:'Use enough assistance to stay controlled. Descend only through a comfortable range; reduce depth or skip if the front of the shoulder hurts.',image:'pushup.webp'},
  // BACK / PULL
  {id:'chest_supported_row',group:'back',equipment:'dumbbell',level:'beginner',fa:'زیربغل دمبل تکیه‌دار',en:'Chest-Supported Dumbbell Row',muscleFa:'میانی پشت، زیربغل، پشت شانه',muscleEn:'Mid-back, lats, rear delts',regions:['back','shoulders','arms'],faDesc:'سینه روی نیمکت شیب‌دار بماند. دمبل‌ها را به سمت دنده‌ها بکش؛ گردن خنثی و تنه بدون تاب‌دادن.',enDesc:'Keep your chest supported on an incline bench. Row toward the ribs with a neutral neck and no torso swinging.',image:'seated_row.webp'},
  {id:'close_grip_lat_pulldown',group:'back',equipment:'machine',level:'beginner',fa:'لت دست جمع',en:'Close-Grip Lat Pulldown',muscleFa:'زیربغل، جلو بازو، میانی پشت',muscleEn:'Lats, biceps, mid-back',regions:['back','arms'],faDesc:'دسته را جلوی بدن به سمت بالای سینه بکش. تنه فقط اندکی عقب باشد؛ میله را پشت گردن نبر.',enDesc:'Pull the handle in front toward the upper chest with only a slight torso lean. Never pull behind the neck.',image:'lat_pulldown.webp'},
  {id:'straight_arm_pulldown',group:'back',equipment:'machine',level:'beginner',fa:'پول‌داون دست صاف',en:'Straight-Arm Pulldown',muscleFa:'زیربغل، عضلات اطراف کتف',muscleEn:'Lats, scapular muscles',regions:['back','shoulders'],faDesc:'آرنج‌ها کمی خم و ثابت. دسته را با حرکت شانه به سمت ران پایین بیاور؛ کمر را برای تکمیل حرکت گود نکن.',enDesc:'Keep elbows softly bent and fixed. Drive the bar toward the thighs through the shoulders; do not arch the lower back.',image:'lat_pulldown.webp'},
  {id:'face_pull',group:'back',equipment:'machine',level:'beginner',fa:'فیس پول سیم‌کش',en:'Cable Face Pull',muscleFa:'پشت شانه، ذوزنقه میانی، چرخاننده‌های خارجی شانه',muscleEn:'Rear delts, mid traps, external rotators',regions:['back','shoulders'],faDesc:'طناب در ارتفاع صورت. آرنج‌ها را باز کن و طناب را به سمت پیشانی بکش؛ گردن را جلو نبر و کمر را قوس نده.',enDesc:'Set the rope at face height. Pull toward the forehead with elbows out; keep the neck neutral and avoid lumbar arching.',image:'prone_y_raise.webp'},
  {id:'single_arm_cable_row',group:'back',equipment:'machine',level:'beginner',fa:'قایقی سیم‌کش تک‌دست',en:'Single-Arm Cable Row',muscleFa:'زیربغل، میانی پشت، جلو بازو',muscleEn:'Lats, mid-back, biceps',regions:['back','arms'],faDesc:'تنه را ثابت نگه دار و دسته را به سمت لگن بکش. از چرخاندن تنه برای جابه‌جایی وزنه استفاده نکن.',enDesc:'Keep the trunk steady and pull toward the hip. Do not rotate your torso to move the load.',image:'one_arm_dumbbell_row.webp'},
  {id:'neutral_grip_pulldown',group:'back',equipment:'machine',level:'beginner',fa:'لت دست موازی',en:'Neutral-Grip Lat Pulldown',muscleFa:'زیربغل، جلو بازو',muscleEn:'Lats, biceps',regions:['back','arms'],faDesc:'دسته‌های موازی را تا بالای سینه پایین بیاور. شانه‌ها از گوش دور و دامنه بدون درد باشد.',enDesc:'Pull the parallel handles toward the upper chest. Keep shoulders away from ears and use a pain-free range.',image:'lat_pulldown.webp'},
  // SHOULDERS
  {id:'dumbbell_lateral_raise',group:'shoulders',equipment:'dumbbell',level:'beginner',fa:'نشر جانب دمبل',en:'Dumbbell Lateral Raise',muscleFa:'بخش میانی سرشانه',muscleEn:'Lateral deltoids',regions:['shoulders'],faDesc:'دمبل‌ها کنار ران. آرنج اندکی خم؛ دست‌ها را تا حدود ارتفاع شانه بالا ببر، بدون تاب‌دادن بدن یا بالاانداختن شانه.',enDesc:'Start with dumbbells by the thighs and elbows softly bent. Raise to around shoulder height without swinging or shrugging.',image:'shoulder_press.webp'},
  {id:'reverse_pec_deck',group:'shoulders',equipment:'machine',level:'beginner',fa:'نشر خم دستگاه',en:'Reverse Pec Deck',muscleFa:'پشت سرشانه، میانی پشت',muscleEn:'Rear delts, mid-back',regions:['shoulders','back'],faDesc:'سینه به پشتی تکیه داشته باشد. دستگیره‌ها را تا خط بدن باز کن؛ حرکت را با پشت شانه انجام بده نه با جهش تنه.',enDesc:'Keep chest supported. Open the handles to the line of your body, leading with the rear shoulders without jerking.',image:'prone_y_raise.webp'},
  {id:'cable_external_rotation',group:'shoulders',equipment:'machine',level:'beginner',fa:'چرخش خارجی شانه با کابل',en:'Cable Shoulder External Rotation',muscleFa:'روتاتورکاف، به‌ویژه اینفرااسپیناتوس',muscleEn:'Rotator cuff, especially infraspinatus',regions:['shoulders'],faDesc:'آرنج را کنار پهلو و با حوله کوچک ثابت کن. ساعد را به بیرون بچرخان؛ وزنه بسیار سبک و دامنه راحت انتخاب کن.',enDesc:'Keep elbow pinned to your side, optionally with a small towel. Rotate the forearm outward using a very light load and comfortable range.',image:'prone_y_raise.webp'},
  {id:'machine_shoulder_press',group:'shoulders',equipment:'machine',level:'beginner',fa:'پرس سرشانه دستگاه',en:'Machine Shoulder Press',muscleFa:'سرشانه، پشت بازو',muscleEn:'Deltoids, triceps',regions:['shoulders','arms'],faDesc:'دسته‌ها در حدود ارتفاع گوش تا شانه. شکم را فعال نگه دار و بدون قوس‌دادن کمر پرس کن؛ اگر درد داری دامنه را تنظیم کن.',enDesc:'Set handles around ear-to-shoulder height. Brace gently and press without arching the back; adjust range if uncomfortable.',image:'shoulder_press.webp'},
  // ARMS
  {id:'hammer_curl',group:'arms',equipment:'dumbbell',level:'beginner',fa:'جلو بازو چکشی',en:'Hammer Curl',muscleFa:'براکیالیس، براکیورادیالیس، جلو بازو',muscleEn:'Brachialis, brachioradialis, biceps',regions:['arms'],faDesc:'کف دست‌ها رو به هم. آرنج‌ها کنار بدن؛ دمبل را بدون تاب‌دادن تنه بالا و پایین ببر.',enDesc:'Keep palms facing each other and elbows by your sides. Curl without swinging the torso.',image:'biceps_curl.webp'},
  {id:'incline_dumbbell_curl',group:'arms',equipment:'dumbbell',level:'intermediate',fa:'جلو بازو دمبل روی میز شیب‌دار',en:'Incline Dumbbell Curl',muscleFa:'جلو بازو',muscleEn:'Biceps',regions:['arms'],faDesc:'پشت را به نیمکت تکیه بده و بازوها را آزاد اما کنترل‌شده نگه دار. با وزنه سبک شروع کن و آرنج را جلو نیاور.',enDesc:'Rest your back on an incline bench and let the arms hang under control. Start light and avoid drifting the elbows forward.',image:'biceps_curl.webp'},
  {id:'preacher_curl',group:'arms',equipment:'machine',level:'beginner',fa:'جلو بازو لاری',en:'Preacher Curl',muscleFa:'جلو بازو',muscleEn:'Biceps',regions:['arms'],faDesc:'بازوها روی تکیه‌گاه بمانند. آرنج را در انتهای پایین قفل نکن؛ وزنه را با کنترل بالا و پایین ببر.',enDesc:'Keep upper arms supported. Avoid forcefully locking the elbows at the bottom; lift and lower smoothly.',image:'biceps_curl.webp'},
  {id:'rope_overhead_extension',group:'arms',equipment:'machine',level:'beginner',fa:'پشت بازو بالای سر با طناب',en:'Overhead Rope Triceps Extension',muscleFa:'سر بلند پشت بازو',muscleEn:'Triceps long head',regions:['arms','shoulders'],faDesc:'طناب را بالای سر نگه دار، دنده‌ها را پایین و تنه را ثابت نگه دار. آرنج‌ها خم و باز شوند؛ کمر را گود نکن.',enDesc:'Hold the rope overhead with ribs stacked and trunk steady. Flex and extend elbows without arching the lower back.',image:'overhead_triceps_extension.webp'},
  {id:'close_grip_pushup',group:'arms',equipment:'body',level:'intermediate',fa:'شنا دست جمع',en:'Close-Grip Push-up',muscleFa:'پشت بازو، سینه، میان‌تنه',muscleEn:'Triceps, chest, core',regions:['arms','chest','core'],faDesc:'دست‌ها کمی داخل‌تر از عرض شانه. آرنج‌ها نزدیک تنه و بدن در یک خط؛ در صورت سختی دست‌ها را روی سطح بلند بگذار.',enDesc:'Place hands slightly inside shoulder width. Keep elbows near the torso and body aligned; elevate hands to scale the movement.',image:'pushup.webp'},
  // LEGS / GLUTES
  {id:'leg_press',group:'legs',equipment:'machine',level:'beginner',fa:'پرس پا دستگاه',en:'Leg Press',muscleFa:'چهارسر، سرینی',muscleEn:'Quads, glutes',regions:['legs','glutes'],faDesc:'کمر و لگن روی پشتی بمانند. زانوها را در امتداد پنجه حرکت بده و فقط تا جایی پایین بیا که لگن از پشتی جدا نشود.',enDesc:'Keep pelvis and back against the pad. Track knees over toes and descend only as far as the pelvis stays supported.',image:'goblet_squat.webp'},
  {id:'leg_extension',group:'legs',equipment:'machine',level:'beginner',fa:'جلو پا دستگاه',en:'Leg Extension',muscleFa:'چهارسر ران',muscleEn:'Quadriceps',regions:['legs'],faDesc:'محور دستگاه با زانو هم‌راستا باشد. ساق را بالا بیاور و با کنترل پایین بده؛ از ضربه و قفل‌کردن شدید زانو پرهیز کن.',enDesc:'Align the machine pivot with the knee. Extend and lower smoothly; avoid kicking or forcefully locking the knee.',image:'reverse_lunge.webp'},
  {id:'seated_leg_curl',group:'legs',equipment:'machine',level:'beginner',fa:'پشت پا نشسته',en:'Seated Leg Curl',muscleFa:'همسترینگ',muscleEn:'Hamstrings',regions:['legs'],faDesc:'محور زانو با دستگاه تنظیم شود. پاشنه را به زیر صندلی بکش و برگشت را آهسته انجام بده؛ لگن ثابت.',enDesc:'Align the knee with the machine pivot. Curl heels under the seat and return slowly with hips steady.',image:'romanian_deadlift.webp'},
  {id:'lying_leg_curl',group:'legs',equipment:'machine',level:'beginner',fa:'پشت پا خوابیده',en:'Lying Leg Curl',muscleFa:'همسترینگ',muscleEn:'Hamstrings',regions:['legs'],faDesc:'لگن روی پد بماند. زانو را خم کن و پاشنه را به سمت باسن بیاور؛ کمر را برای کمک گود نکن.',enDesc:'Keep hips against the pad. Flex the knees to bring heels toward the glutes without arching the lower back.',image:'romanian_deadlift.webp'},
  {id:'hip_thrust',group:'glutes',equipment:'machine',level:'beginner',fa:'هیپ تراست',en:'Hip Thrust',muscleFa:'سرینی بزرگ، همسترینگ',muscleEn:'Gluteus maximus, hamstrings',regions:['glutes','legs','core'],corrective:true,focus:['pelvis'],faDesc:'لبه نیمکت زیر کتف‌ها. چانه کمی جمع، دنده‌ها پایین؛ لگن را بالا بیاور تا تنه تقریباً افقی شود و با انقباض باسن تمام کن، نه با گودکردن کمر.',enDesc:'Bench edge under shoulder blades. Keep chin gently tucked and ribs down; lift until torso is nearly horizontal, finishing with glutes rather than lumbar arching.',image:'glute_bridge.webp'},
  {id:'bulgarian_split_squat',group:'legs',equipment:'dumbbell',level:'intermediate',fa:'اسپلیت اسکوات بلغاری',en:'Bulgarian Split Squat',muscleFa:'چهارسر، سرینی، تعادل',muscleEn:'Quads, glutes, balance',regions:['legs','glutes'],faDesc:'پای عقب روی نیمکت کم‌ارتفاع. لگن رو به جلو و زانوی جلو هم‌جهت پنجه؛ با دامنه قابل‌کنترل پایین برو.',enDesc:'Place rear foot on a low bench. Keep pelvis facing forward and front knee tracking over toes; use a controlled range.',image:'reverse_lunge.webp'},
  {id:'step_up',group:'legs',equipment:'body',level:'beginner',fa:'استپ‌آپ روی سکو',en:'Step-up',muscleFa:'چهارسر، سرینی',muscleEn:'Quads, glutes',regions:['legs','glutes'],faDesc:'سکوی کوتاه و محکم انتخاب کن. کل کف پای جلو روی سکو باشد و با همان پا بالا برو؛ از جهش پای عقب استفاده نکن.',enDesc:'Choose a low, stable step. Place the whole lead foot on it and drive up with that leg, avoiding a push-off from the trailing foot.',image:'reverse_lunge.webp'},
  {id:'standing_calf_raise',group:'legs',equipment:'body',level:'beginner',fa:'ساق پا ایستاده',en:'Standing Calf Raise',muscleFa:'دوقلو و نعلی ساق',muscleEn:'Gastrocnemius and soleus',regions:['calves','legs'],faDesc:'با تکیه سبک برای تعادل، پاشنه را بالا بیاور و مکث کوتاه کن؛ پایین‌رفتن آهسته و بدون جهش.',enDesc:'Use light support for balance. Rise onto the balls of the feet, pause briefly, then lower slowly without bouncing.',image:'reverse_lunge.webp'},
  {id:'seated_calf_raise',group:'legs',equipment:'machine',level:'beginner',fa:'ساق پا نشسته',en:'Seated Calf Raise',muscleFa:'عضله نعلی ساق',muscleEn:'Soleus',regions:['calves','legs'],faDesc:'پد روی پایین ران قرار گیرد. پاشنه را تا دامنه راحت پایین و سپس بالا ببر؛ از حرکت سریع پرهیز کن.',enDesc:'Place the pad over the lower thighs. Lower and raise heels through a comfortable range with controlled tempo.',image:'reverse_lunge.webp'},
  // CORE
  {id:'dead_bug',group:'core',equipment:'body',level:'beginner',fa:'ددباگ',en:'Dead Bug',muscleFa:'میان‌تنه عمقی، کنترل لگن',muscleEn:'Deep core, pelvic control',regions:['core'],corrective:true,focus:['pelvis'],faDesc:'به پشت بخواب و دست‌ها بالا، ران‌ها و زانوها حدود ۹۰ درجه. دست و پای مخالف را آهسته دور کن؛ دامنه را کوتاه کن اگر کمر از وضعیت کنترل‌شده خارج شد.',enDesc:'Lie on your back with arms up and hips/knees near 90 degrees. Slowly reach opposite arm and leg; shorten the range if you lose controlled trunk position.',image:'plank.webp'},
  {id:'bird_dog',group:'core',equipment:'body',level:'beginner',fa:'برد داگ',en:'Bird Dog',muscleFa:'میان‌تنه، سرینی، عضلات تثبیت‌کننده ستون فقرات',muscleEn:'Core, glutes, spinal stabilisers',regions:['core','glutes','back'],corrective:true,focus:['pelvis'],faDesc:'چهاردست‌وپا؛ دست و پای مخالف را در امتداد تنه دراز کن. لگن نچرخد و کمر بیش از حد گود نشود؛ مکث کوتاه و تعویض سمت.',enDesc:'Start on hands and knees. Reach opposite arm and leg in line with the trunk; keep pelvis level and avoid lumbar sag. Pause briefly and switch.',image:'prone_y_raise.webp'},
  {id:'side_plank',group:'core',equipment:'body',level:'beginner',fa:'پلانک بغل',en:'Side Plank',muscleFa:'عضلات مایل شکم، سرینی میانی، شانه',muscleEn:'Obliques, glute medius, shoulder stabilisers',regions:['core','glutes','shoulders'],faDesc:'آرنج زیر شانه. لگن را بالا بیاور و بدن را در خط مستقیم نگه دار؛ از نسخه زانوخم شروع کن.',enDesc:'Place elbow under shoulder. Lift hips and keep a straight line; start with the knees bent if needed.',image:'plank.webp'},
  {id:'pallof_press',group:'core',equipment:'machine',level:'beginner',fa:'پالوف پرس',en:'Pallof Press',muscleFa:'میان‌تنه و عضلات ضدچرخش',muscleEn:'Core anti-rotation muscles',regions:['core'],faDesc:'کنار کابل بایست و دسته را جلوی سینه نگه دار. دست‌ها را جلو ببر بدون اینکه تنه به سمت کابل بچرخد؛ هر دو سمت را انجام بده.',enDesc:'Stand side-on to the cable with handle at chest. Press forward without rotating toward the cable; train both sides.',image:'one_arm_dumbbell_row.webp'},
  {id:'cable_crunch',group:'core',equipment:'machine',level:'intermediate',fa:'کرانچ سیم‌کش',en:'Cable Crunch',muscleFa:'راست شکمی',muscleEn:'Rectus abdominis',regions:['core'],faDesc:'زانو بزن و طناب کنار سر. دنده‌ها را به سمت لگن نزدیک کن؛ حرکت از تنه باشد نه کشیدن دست‌ها یا خم‌کردن گردن.',enDesc:'Kneel with rope by the head. Bring ribs toward pelvis through trunk flexion; do not pull with the arms or crank the neck.',image:'plank.webp'},
  {id:'reverse_crunch',group:'core',equipment:'body',level:'beginner',fa:'کرانچ معکوس',en:'Reverse Crunch',muscleFa:'راست شکمی، کنترل لگن',muscleEn:'Rectus abdominis, pelvic control',regions:['core'],corrective:true,focus:['pelvis'],faDesc:'به پشت بخواب و زانوها خم. با بازدم لگن را اندکی از زمین جمع کن؛ از تاب‌دادن پاها و پرتاب حرکت پرهیز کن.',enDesc:'Lie on your back with knees bent. Exhale and gently curl pelvis off the floor; avoid swinging or throwing the legs.',image:'glute_bridge.webp'},
  // INDOOR CARDIO
  {id:'stationary_bike',group:'cardio',equipment:'machine',level:'beginner',fa:'دوچرخه ثابت',en:'Stationary Bike',muscleFa:'قلبی‌تنفسی، چهارسر، سرینی',muscleEn:'Cardiorespiratory, quads, glutes',regions:['legs','glutes'],faDesc:'ارتفاع زین را طوری تنظیم کن که زانو در پایین‌ترین نقطه کمی خم بماند. با شدت قابل‌کنترل شروع کن و شانه‌ها را رها نگه دار.',enDesc:'Set saddle height so the knee remains slightly bent at the bottom of the pedal stroke. Start at a manageable effort and relax the shoulders.',image:'treadmill_walk.webp'},
  {id:'elliptical',group:'cardio',equipment:'machine',level:'beginner',fa:'الپتیکال',en:'Elliptical Trainer',muscleFa:'قلبی‌تنفسی، پاها و باسن',muscleEn:'Cardiorespiratory, legs and glutes',regions:['legs','glutes'],faDesc:'تنه صاف و دست‌ها روی دسته‌ها. با مقاومت کم آغاز کن و شدت را تدریجی بالا ببر؛ به دسته‌ها آویزان نشو.',enDesc:'Keep torso upright and hands lightly on the handles. Begin with low resistance and increase gradually; do not hang on the rails.',image:'treadmill_walk.webp'},
  {id:'indoor_rower',group:'cardio',equipment:'machine',level:'beginner',fa:'ارگومتر قایقی',en:'Indoor Rowing Ergometer',muscleFa:'قلبی‌تنفسی، پا، پشت و بازو',muscleEn:'Cardiorespiratory, legs, back and arms',regions:['legs','back','arms'],faDesc:'ترتیب حرکت: فشار پا، بازشدن لگن، سپس کشیدن دست. هنگام برگشت ابتدا دست‌ها، بعد تنه و در پایان زانوها؛ کمر خنثی.',enDesc:'Sequence the drive: legs, then hips, then arms. Recover arms first, then torso, then knees; keep a neutral spine.',image:'seated_row.webp'},
  {id:'stair_climber',group:'cardio',equipment:'machine',level:'beginner',fa:'استپ‌میل / پله‌نورد',en:'Stair Climber',muscleFa:'قلبی‌تنفسی، چهارسر و سرینی',muscleEn:'Cardiorespiratory, quads and glutes',regions:['legs','glutes'],faDesc:'سرعت پایین برای شروع. تمام کف پا را تا حد امکان روی پله قرار بده و وزن را روی دسته‌ها نینداز.',enDesc:'Start at a low speed. Place as much of the foot on each step as possible and avoid leaning your bodyweight on the rails.',image:'treadmill_walk.webp'},
  {id:'incline_treadmill_walk',group:'cardio',equipment:'machine',level:'beginner',fa:'پیاده‌روی شیب‌دار تردمیل',en:'Incline Treadmill Walk',muscleFa:'قلبی‌تنفسی، ساق و سرینی',muscleEn:'Cardiorespiratory, calves and glutes',regions:['legs','glutes','calves'],faDesc:'شیب و سرعت را طوری انتخاب کن که فرم راه‌رفتن طبیعی بماند و مجبور نشوی به دسته‌ها تکیه کنی.',enDesc:'Choose incline and speed that allow a natural walking pattern without leaning on the rails.',image:'treadmill_walk.webp'},
  // POSTURE / MOBILITY: pelvis, neck and shoulder-girdle control
  {id:'pelvic_tilt',group:'corrective',equipment:'body',level:'beginner',fa:'تیلت لگن خوابیده',en:'Supine Pelvic Tilt',muscleFa:'کنترل لگن، عضلات شکم',muscleEn:'Pelvic control, abdominal muscles',regions:['core','glutes'],corrective:true,focus:['pelvis'],faDesc:'به پشت بخواب، زانوها خم. با بازدم لگن را آرام بچرخان تا گودی کمر کمتر شود؛ سپس به وضعیت میانی برگرد. دامنه کوچک و تنفس پیوسته باشد.',enDesc:'Lie on your back with knees bent. Exhale and gently roll the pelvis so the low-back arch softens, then return to neutral. Use a small range and keep breathing.',image:'glute_bridge.webp',pairedImage:'pelvic_tilt_photo_anatomy.webp',doseFa:'۱ تا ۲ ست، ۸ تا ۱۲ تکرار آرام',doseEn:'1–2 sets of 8–12 slow reps',cautionFa:'حرکت باید راحت و بدون درد تیز باشد؛ کمر را با فشار به زمین نکوب.',cautionEn:'Keep it comfortable; do not forcefully press the back into the floor.'},
  {id:'hip_flexor_stretch',group:'corrective',equipment:'body',level:'beginner',fa:'کشش فلکسور ران نیم‌زانو',en:'Half-Kneeling Hip Flexor Stretch',muscleFa:'فلکسورهای ران، به‌ویژه ایلیوپسواس',muscleEn:'Hip flexors, especially iliopsoas',regions:['legs','glutes'],corrective:true,focus:['pelvis'],faDesc:'یک زانو روی زمین و پای دیگر جلو. باسن را کمی منقبض و لگن را ملایم به عقب بچرخان؛ تنه را صاف نگه دار و فقط تا کشش ملایم جلوی ران جلو برو.',enDesc:'Kneel on one knee with the other foot forward. Gently squeeze the rear-side glute and tuck the pelvis; keep the trunk upright and move only to a mild front-hip stretch.',image:'reverse_lunge.webp',pairedImage:'hip_flexor_stretch_photo_anatomy.webp',doseFa:'۲ نوبت ۲۰ تا ۳۰ ثانیه هر سمت',doseEn:'2 holds of 20–30 seconds per side',cautionFa:'برای ایجاد کشش، کمر را گود نکن و به جلو فشار شدید وارد نکن.',cautionEn:'Do not arch the low back or forcefully lunge forward to create the stretch.'},
  {id:'cat_cow',group:'corrective',equipment:'body',level:'beginner',fa:'حرکت گربه–گاو',en:'Cat-Cow',muscleFa:'تحرک ستون فقرات، میان‌تنه',muscleEn:'Spinal mobility, trunk muscles',regions:['back','core'],corrective:true,focus:['pelvis','scapula'],faDesc:'چهاردست‌وپا. با بازدم پشت را آرام گرد کن؛ با دم به وضعیت میانی و سپس قوس ملایم برگرد. حرکت را بین دو انتهای راحت انجام بده، نه با فشار به گردن.',enDesc:'Start on hands and knees. Exhale to gently round the back; inhale back through neutral into a small comfortable arch. Do not force the neck or end ranges.',image:'prone_y_raise.webp',doseFa:'۱ تا ۲ ست، ۶ تا ۱۰ چرخه آرام',doseEn:'1–2 sets of 6–10 slow cycles',cautionFa:'اگر حرکت گردن یا کمر علائم را تشدید کرد، دامنه را کم یا حرکت را متوقف کن.',cautionEn:'Reduce range or stop if it aggravates neck or back symptoms.'},
  {id:'chin_tuck',group:'corrective',equipment:'body',level:'beginner',fa:'جمع‌کردن چانه (چین‌تاک)',en:'Chin Tuck',muscleFa:'فلکسورهای عمقی گردن',muscleEn:'Deep neck flexors',regions:['neck'],corrective:true,focus:['neck'],faDesc:'نشسته یا ایستاده، نگاه رو به جلو. سر را بدون خم‌کردن به پایین، آرام به عقب ببر؛ مثل ایجاد غبغب کوچک. شانه‌ها ثابت بمانند.',enDesc:'Sit or stand looking forward. Glide the head gently straight backward without nodding down, as if making a small double chin. Keep shoulders still.',image:'prone_y_raise.webp',pairedImage:'chin_tuck_photo_anatomy.webp',doseFa:'۱ تا ۲ ست، ۶ تا ۱۰ تکرار با مکث ۳ تا ۵ ثانیه',doseEn:'1–2 sets of 6–10 reps, holding 3–5 seconds',cautionFa:'فشار دست وارد نکن. در صورت سرگیجه، سردرد غیرمعمول، درد تیرکشنده یا گزگز متوقف کن.',cautionEn:'Do not push with your hands. Stop for dizziness, unusual headache, radiating pain or tingling.'},
  {id:'cervical_rotation',group:'corrective',equipment:'body',level:'beginner',fa:'چرخش آرام گردن',en:'Gentle Neck Rotation',muscleFa:'عضلات و مفاصل گردن',muscleEn:'Neck muscles and joints',regions:['neck'],corrective:true,focus:['neck'],faDesc:'صاف بنشین و سر را آرام به یک سمت بچرخان؛ فقط تا دامنه راحت. به مرکز برگرد و سمت دیگر را انجام بده. سر را دورانی نچرخان.',enDesc:'Sit tall and slowly turn your head to one side within a comfortable range. Return to centre and repeat to the other side. Do not circle the head.',image:'prone_y_raise.webp',doseFa:'۵ تا ۸ تکرار آرام هر سمت',doseEn:'5–8 gentle reps per side',cautionFa:'با درد، سرگیجه یا علائم عصبی متوقف کن.',cautionEn:'Stop if pain, dizziness or neurological symptoms occur.'},
  {id:'upper_trap_stretch',group:'corrective',equipment:'body',level:'beginner',fa:'کشش ملایم عضله ذوزنقه فوقانی',en:'Upper Trapezius Stretch',muscleFa:'ذوزنقه فوقانی و عضلات کناری گردن',muscleEn:'Upper trapezius and lateral neck muscles',regions:['neck','shoulders'],corrective:true,focus:['neck','scapula'],faDesc:'روی صندلی بنشین، یک دست زیر ران یا کنار بدن. گوش را آرام به سمت شانه مخالف متمایل کن؛ شانه پایین بماند و با دست سر را نکش.',enDesc:'Sit with one hand under the thigh or by your side. Gently tilt the ear toward the opposite shoulder; keep shoulder relaxed and do not pull the head.',image:'prone_y_raise.webp',doseFa:'۲ نوبت ۱۵ تا ۲۰ ثانیه هر سمت',doseEn:'2 holds of 15–20 seconds per side',cautionFa:'کشش باید ملایم باشد؛ از فشار دست و کشش شدید پرهیز کن.',cautionEn:'The stretch should be mild; avoid pulling or forcing the neck.'},
  {id:'wall_slide',group:'corrective',equipment:'body',level:'beginner',fa:'وال‌اسلاید / سر دادن دست روی دیوار',en:'Wall Slide',muscleFa:'سراتوس قدامی، چرخاننده‌های کتف، ذوزنقه',muscleEn:'Serratus anterior, scapular rotators, trapezius',regions:['shoulders','back'],corrective:true,focus:['scapula'],faDesc:'ساعدها روی دیوار و دنده‌ها آرام پایین. دست‌ها را فقط در دامنه‌ای بالا ببر که شانه به گوش نزدیک نشود؛ آرام پایین بیاور.',enDesc:'Place forearms on the wall with ribs relaxed. Slide arms up only as far as you can without shrugging, then lower slowly.',image:'prone_y_raise.webp',pairedImage:'wall_slide_photo_anatomy.webp',doseFa:'۱ تا ۲ ست، ۸ تا ۱۰ تکرار کنترل‌شده',doseEn:'1–2 sets of 8–10 controlled reps',cautionFa:'در صورت گیرکردن یا درد شانه، دامنه را کم کن یا حرکت را متوقف کن.',cautionEn:'Reduce range or stop if the shoulder pinches or hurts.'},
  {id:'band_pull_apart',group:'corrective',equipment:'dumbbell',level:'beginner',fa:'بازکردن کش روبه‌روی سینه',en:'Resistance Band Pull-Apart',muscleFa:'پشت شانه، عضلات بین کتف‌ها',muscleEn:'Rear delts, scapular retractors',regions:['shoulders','back'],corrective:true,focus:['scapula'],faDesc:'کش را روبه‌روی سینه با آرنج نرم نگه دار. دست‌ها را از هم باز کن و کتف‌ها را بدون بالاانداختن شانه حرکت بده؛ آهسته برگرد.',enDesc:'Hold a band at chest height with soft elbows. Pull hands apart while moving shoulder blades without shrugging; return slowly.',image:'prone_y_raise.webp',doseFa:'۱ تا ۲ ست، ۱۰ تا ۱۵ تکرار',doseEn:'1–2 sets of 10–15 reps',cautionFa:'مقاومت سبک انتخاب کن و دنده‌ها را جلو نده.',cautionEn:'Use light resistance and avoid flaring the ribs.'},
  {id:'band_external_rotation',group:'corrective',equipment:'dumbbell',level:'beginner',fa:'چرخش خارجی شانه با کش',en:'Band External Rotation',muscleFa:'روتاتورکاف',muscleEn:'Rotator cuff',regions:['shoulders'],corrective:true,focus:['scapula'],faDesc:'آرنج‌ها کنار پهلو و حدود ۹۰ درجه خم. ساعدها را به بیرون باز کن، بدون جداشدن آرنج از تنه.',enDesc:'Keep elbows at your sides, bent around 90 degrees. Rotate forearms outward without letting elbows leave the trunk.',image:'prone_y_raise.webp',doseFa:'۱ تا ۲ ست، ۸ تا ۱۲ تکرار هر سمت',doseEn:'1–2 sets of 8–12 reps per side',cautionFa:'کش سبک و دامنه بدون درد؛ شانه را بالا نبر.',cautionEn:'Use a light band and pain-free range; do not shrug.'},
  {id:'doorway_pec_stretch',group:'corrective',equipment:'body',level:'beginner',fa:'کشش سینه کنار چارچوب در',en:'Doorway Chest Stretch',muscleFa:'سینه‌ای بزرگ و کوچک',muscleEn:'Pectoralis major and minor',regions:['chest','shoulders'],corrective:true,focus:['scapula'],faDesc:'ساعد را روی چارچوب و آرنج حدود ارتفاع شانه قرار بده. یک قدم کوچک جلو برو تا کشش ملایم جلوی سینه حس شود؛ کمر را گود نکن.',enDesc:'Place forearm on a doorway with elbow around shoulder height. Take a small step forward to feel a gentle chest stretch; do not arch the back.',image:'prone_y_raise.webp',doseFa:'۲ نوبت ۱۵ تا ۲۰ ثانیه',doseEn:'2 holds of 15–20 seconds',cautionFa:'اگر جلوی شانه درد گرفت، زاویه دست را تغییر بده یا قطع کن.',cautionEn:'Change arm angle or stop if the front of the shoulder hurts.'},
  {id:'thoracic_extension',group:'corrective',equipment:'body',level:'beginner',fa:'بازکردن ستون پشتی روی فوم‌رولر',en:'Thoracic Extension over Foam Roller',muscleFa:'تحرک ستون فقرات سینه‌ای',muscleEn:'Thoracic spine mobility',regions:['back','shoulders'],corrective:true,focus:['scapula'],faDesc:'فوم‌رولر زیر بخش میانی پشت، دست‌ها روی سینه. به‌آرامی از بخش سینه‌ای باز شو؛ گردن را به عقب پرتاب نکن و کمر را بیش از حد گود نکن.',enDesc:'Place a foam roller under the mid-back with arms crossed. Gently extend through the thoracic spine; do not throw the neck back or over-arch the low back.',image:'prone_y_raise.webp',doseFa:'۶ تا ۸ تکرار ملایم',doseEn:'6–8 gentle reps',cautionFa:'فشار روی گردن یا کمر ایجاد نکن؛ روی مهره‌های کمری غلت نزن.',cautionEn:'Avoid pressure on the neck or low back; do not roll over the lumbar spine.'},
  {id:'scapular_pushup',group:'corrective',equipment:'body',level:'beginner',fa:'شنا کتف',en:'Scapular Push-up',muscleFa:'سراتوس قدامی و کنترل کتف',muscleEn:'Serratus anterior, scapular control',regions:['shoulders','back','core'],corrective:true,focus:['scapula'],faDesc:'در حالت پلانک دست صاف یا روی دیوار. آرنج‌ها صاف بمانند؛ قفسه سینه را آرام بین شانه‌ها پایین ببر و سپس زمین را از خود دور کن.',enDesc:'Use a high plank or wall position. Keep elbows straight; let the chest sink gently between shoulders, then push the surface away.',image:'pushup.webp',doseFa:'۱ تا ۲ ست، ۸ تا ۱۲ تکرار',doseEn:'1–2 sets of 8–12 reps',cautionFa:'از قفل‌کردن شدید آرنج و بالاانداختن شانه پرهیز کن.',cautionEn:'Avoid forceful elbow locking and shrugging.'},
  {id:'prone_t_raise',group:'corrective',equipment:'body',level:'beginner',fa:'بالابردن دست به شکل T روی شکم',en:'Prone T Raise',muscleFa:'پشت شانه، ذوزنقه میانی',muscleEn:'Rear delts, middle trapezius',regions:['shoulders','back'],corrective:true,focus:['scapula'],faDesc:'روی شکم و پیشانی روی حوله. دست‌ها به شکل T و شست‌ها رو به سقف؛ بازوها را کمی بالا بیاور و کتف‌ها را آرام به هم نزدیک کن.',enDesc:'Lie face down with forehead supported. Form a T with thumbs up; lift arms slightly and gently draw shoulder blades together.',image:'prone_y_raise.webp',doseFa:'۱ تا ۲ ست، ۸ تا ۱۰ تکرار',doseEn:'1–2 sets of 8–10 reps',cautionFa:'وزنه لازم نیست؛ شانه‌ها را به سمت گوش نکش.',cautionEn:'No weight is needed; keep shoulders away from ears.'},
  {id:'supine_march',group:'corrective',equipment:'body',level:'beginner',fa:'مارش خوابیده با کنترل لگن',en:'Supine March',muscleFa:'میان‌تنه عمقی، خم‌کننده ران',muscleEn:'Deep core, hip flexors',regions:['core'],corrective:true,focus:['pelvis'],faDesc:'به پشت و زانوها خم. شکم را ملایم فعال نگه دار و یک پا را چند سانتی‌متر بلند کن؛ لگن ثابت بماند و کمر را به زور صاف نکن.',enDesc:'Lie on your back with knees bent. Gently brace and lift one foot a few centimetres while keeping the pelvis steady; do not force the back flat.',image:'glute_bridge.webp',doseFa:'۱ تا ۲ ست، ۶ تا ۱۰ تکرار هر پا',doseEn:'1–2 sets of 6–10 reps per leg',cautionFa:'اگر لگن می‌چرخد یا کمر درد می‌گیرد، دامنه را کم کن.',cautionEn:'Reduce range if the pelvis rotates or the back becomes painful.'},
];
EXERCISES.push(...EXERCISE_ADDITIONS);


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
  pelvic_tilt:'pelvic_tilt_photo_anatomy.webp', dead_bug:'dead_bug_photo_anatomy.webp',
  glute_bridge:'glute_bridge_corrective_photo_anatomy.webp', hip_flexor_stretch:'hip_flexor_stretch_photo_anatomy.webp',
  chin_tuck:'chin_tuck_photo_anatomy.webp', wall_slide:'wall_slide_photo_anatomy.webp',
};

function anatomyMapSvg(ex){
  const g=ex.group;
  const fallback={
    chest:g==='push'||g==='chest', shoulders:g==='push'||g==='pull'||g==='shoulders', arms:g==='push'||g==='pull'||g==='arms',
    back:g==='pull'||g==='back', core:g==='core'||g==='push'||g==='pull'||g==='corrective', legs:g==='legs'||g==='cardio',
    glutes:g==='legs'||g==='glutes', calves:g==='legs'||g==='cardio', neck:false
  };
  const active=ex.regions?.length ? Object.fromEntries(Object.keys(fallback).map(k=>[k,ex.regions.includes(k)])) : fallback;
  const c=(key)=>active[key]?'#ff765f':'#73818d';
  return `<svg class="anatomy-svg" viewBox="0 0 240 150" role="img" aria-label="${esc(tr('نقشه شماتیک عضلات هدف','Schematic target-muscle map'))}">
    <defs><linearGradient id="bodyShade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#aab4bd"/><stop offset="1" stop-color="#586773"/></linearGradient></defs>
    <g stroke="#c5cdd3" stroke-width="1.2" stroke-linejoin="round">
      <!-- Front view -->
      <g transform="translate(28 5)">
        <circle cx="34" cy="11" r="9" fill="url(#bodyShade)"/><rect x="29" y="20" width="10" height="8" rx="3" fill="${c('neck')}"/>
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
        <circle cx="34" cy="11" r="9" fill="url(#bodyShade)"/><rect x="29" y="20" width="10" height="8" rx="3" fill="${c('neck')}"/>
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
  {id:'chicken',fa:'سینه مرغ پخته',en:'Cooked chicken breast',kcal:165,p:31,c:0,f:3.6,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate'},
  {id:'egg',fa:'تخم‌مرغ کامل خام',en:'Whole egg, raw',kcal:143,p:12.6,c:.7,f:9.5,unit:100,fiber:0,state:'raw',source:'Generic food-composition estimate'},
  {id:'greek_yogurt',fa:'ماست یونانی ساده',en:'Plain Greek yogurt',kcal:97,p:9,c:3.9,f:5,unit:100,fiber:0},
  {id:'potato',fa:'سیب‌زمینی آب‌پز',en:'Boiled potato',kcal:87,p:1.9,c:20.1,f:.1,unit:100,fiber:1.8,state:'cooked',source:'Generic food-composition estimate'},
  {id:'quinoa',fa:'کینوا پخته',en:'Cooked quinoa',kcal:120,p:4.4,c:21.3,f:1.9,unit:100,fiber:2.8,state:'cooked',source:'Generic food-composition estimate'},
  {id:'lentils',fa:'عدس پخته',en:'Cooked lentils',kcal:116,p:9,c:20.1,f:.4,unit:100,fiber:7.9,state:'cooked',source:'Generic food-composition estimate'},
  {id:'tuna',fa:'تن ماهی آبکش‌شده',en:'Drained canned tuna',kcal:116,p:25.5,c:0,f:.8,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate'},
  {id:'milk',fa:'شیر بدون لاکتوز',en:'Lactose-free milk',kcal:50,p:3.4,c:4.8,f:1.8,unit:100,fiber:0},
  {id:'olive_oil',fa:'روغن زیتون',en:'Olive oil',kcal:884,p:0,c:0,f:100,unit:100,fiber:0},
  {id:'banana',fa:'موز',en:'Banana',kcal:89,p:1.1,c:22.8,f:.3,unit:100,fiber:2.6},
  {id:'apple',fa:'سیب',en:'Apple',kcal:52,p:.3,c:13.8,f:.2,unit:100,fiber:2.4},
  {id:'oats',fa:'جو دوسر خشک',en:'Dry oats',kcal:389,p:16.9,c:66.3,f:6.9,unit:100,fiber:10.6},
  {id:'vegetables',fa:'سبزیجات مخلوط',en:'Mixed vegetables',kcal:40,p:2,c:8,f:.3,unit:100,fiber:2.5},
  {id:'rice',fa:'برنج سفید پخته',en:'Cooked white rice',kcal:130,p:2.7,c:28.2,f:.3,unit:100,fiber:.4,state:'cooked',source:'Generic food-composition estimate'},
  {id:'barbari',fa:'نان بربری',en:'Barbari bread',kcal:270,p:9,c:53,f:2.5,unit:100,fiber:2.5},
  {id:'sangak',fa:'نان سنگک',en:'Sangak bread',kcal:260,p:9,c:52,f:1.5,unit:100,fiber:3.5},
  {id:'lavash',fa:'نان لواش',en:'Lavash bread',kcal:290,p:9,c:58,f:1.5,unit:100,fiber:2.2},
  {id:'beans',fa:'لوبیا چیتی پخته',en:'Cooked pinto beans',kcal:143,p:9,c:26.2,f:.7,unit:100,fiber:9,state:'cooked',source:'Generic food-composition estimate'},
  {id:'chickpeas',fa:'نخود پخته',en:'Cooked chickpeas',kcal:164,p:8.9,c:27.4,f:2.6,unit:100,fiber:7.6,state:'cooked',source:'Generic food-composition estimate'},
  {id:'walnuts',fa:'گردو',en:'Walnuts',kcal:654,p:15.2,c:13.7,f:65.2,unit:100,fiber:6.7},
  {id:'dates',fa:'خرما',en:'Dates',kcal:282,p:2.5,c:75,f:.4,unit:100,fiber:8},
  {id:'tomato',fa:'گوجه‌فرنگی',en:'Tomato',kcal:18,p:.9,c:3.9,f:.2,unit:100,fiber:1.2},
  {id:'cucumber',fa:'خیار',en:'Cucumber',kcal:15,p:.7,c:3.6,f:.1,unit:100,fiber:.5},
  {id:'cottage_cheese',fa:'پنیر کم‌چرب',en:'Low-fat cheese',kcal:174,p:11,c:3.4,f:12,unit:100,fiber:0},
];

// Additional reference entries: typical values per 100 g edible portion.
// Values are estimates from generic food-composition references; product labels take precedence.
FOOD_PRESETS.push(
  {id:'egg_boiled',fa:'تخم‌مرغ آب‌پز',en:'Hard-boiled egg',kcal:155,p:12.6,c:1.1,f:10.6,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:124,potassium:126,calcium:50,iron:1.2,magnesium:10,zinc:1.1,b12:1.1,folate:44,vitd:2.2}},
  {id:'chicken_raw',fa:'سینه مرغ خام بدون پوست',en:'Raw skinless chicken breast',kcal:120,p:22.5,c:0,f:2.6,unit:100,fiber:0,state:'raw',source:'Generic food-composition estimate',micros:{sodium:45,potassium:330,calcium:5,iron:.37,magnesium:29,zinc:.68,b12:.2,folate:4}},
  {id:'chicken_cooked',fa:'سینه مرغ پخته',en:'Cooked chicken breast',kcal:165,p:31,c:0,f:3.6,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:74,potassium:256,calcium:15,iron:1,magnesium:29,zinc:1,b12:.3,folate:4}},
  {id:'rice_dry',fa:'برنج سفید خشک (خام)',en:'White rice, dry',kcal:365,p:7.1,c:80,f:.7,unit:100,fiber:1.3,state:'raw',source:'Generic food-composition estimate',micros:{sodium:5,potassium:115,calcium:28,iron:.8,magnesium:25,zinc:1.1,b12:0,folate:8}},
  {id:'rice_cooked',fa:'برنج سفید پخته',en:'White rice, cooked',kcal:130,p:2.7,c:28.2,f:.3,unit:100,fiber:.4,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:1,potassium:35,calcium:10,iron:.2,magnesium:12,zinc:.5,b12:0,folate:3}},
  {id:'potato_raw',fa:'سیب‌زمینی خام',en:'Potato, raw',kcal:77,p:2,c:17.5,f:.1,unit:100,fiber:2.2,state:'raw',source:'Generic food-composition estimate',micros:{sodium:6,potassium:425,calcium:12,iron:1.1,magnesium:23,zinc:.3,b12:0,folate:15,vitc:19.7}},
  {id:'potato_baked',fa:'سیب‌زمینی تنوری با پوست',en:'Baked potato with skin',kcal:93,p:2.5,c:21.2,f:.1,unit:100,fiber:2.2,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:10,potassium:535,calcium:15,iron:1.1,magnesium:28,zinc:.3,b12:0,folate:26,vitc:9.6}},
  {id:'salmon',fa:'ماهی سالمون پخته',en:'Cooked salmon',kcal:206,p:22,c:0,f:12.4,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:59,potassium:384,calcium:15,iron:.3,magnesium:30,zinc:.6,b12:3.2,folate:25,vitd:10}},
  {id:'spinach',fa:'اسفناج خام',en:'Spinach, raw',kcal:23,p:2.9,c:3.6,f:.4,unit:100,fiber:2.2,state:'raw',source:'Generic food-composition estimate',micros:{sodium:79,potassium:558,calcium:99,iron:2.7,magnesium:79,zinc:.5,b12:0,folate:194,vitc:28}},
  {id:'broccoli',fa:'بروکلی بخارپز',en:'Broccoli, steamed',kcal:35,p:2.4,c:7.2,f:.4,unit:100,fiber:3.3,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:41,potassium:293,calcium:40,iron:.7,magnesium:21,zinc:.4,b12:0,folate:108,vitc:64.9}},
  {id:'orange',fa:'پرتقال',en:'Orange',kcal:47,p:.9,c:11.8,f:.1,unit:100,fiber:2.4,state:'raw',source:'Generic food-composition estimate',micros:{sodium:0,potassium:181,calcium:40,iron:.1,magnesium:10,zinc:.1,b12:0,folate:30,vitc:53.2}},
  {id:'almonds',fa:'بادام خام',en:'Almonds, raw',kcal:579,p:21.2,c:21.6,f:49.9,unit:100,fiber:12.5,state:'raw',source:'Generic food-composition estimate',micros:{sodium:1,potassium:733,calcium:269,iron:3.7,magnesium:270,zinc:3.1,b12:0,folate:44,vitE:25.6}},
  {id:'lentils_dry',fa:'عدس خشک (خام)',en:'Lentils, dry',kcal:352,p:24.6,c:63.4,f:1.1,unit:100,fiber:10.7,state:'raw',source:'Generic food-composition estimate',micros:{sodium:6,potassium:677,calcium:35,iron:6.5,magnesium:47,zinc:3.3,b12:0,folate:479}},
  {id:'beef_lean',fa:'گوشت گوساله کم‌چرب پخته',en:'Cooked lean beef',kcal:217,p:26,c:0,f:12,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:55,potassium:330,calcium:18,iron:2.6,magnesium:22,zinc:6.2,b12:2.5}},
  {id:'turkey',fa:'سینه بوقلمون پخته',en:'Cooked turkey breast',kcal:135,p:29,c:0,f:1.6,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:50,potassium:290,calcium:14,iron:1.1,magnesium:32,zinc:1.7,b12:.4}},
  {id:'egg_white',fa:'سفیده تخم‌مرغ پخته',en:'Cooked egg white',kcal:52,p:11,c:.7,f:.2,unit:100,fiber:0,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:166,potassium:163,calcium:7,iron:.1,magnesium:11,zinc:.03,b12:.1}},
  {id:'yogurt_plain',fa:'ماست ساده کم‌چرب',en:'Plain low-fat yogurt',kcal:63,p:5.3,c:7,f:1.6,unit:100,fiber:0,state:'ready',source:'Generic food-composition estimate',micros:{sodium:70,potassium:234,calcium:183,iron:.1,magnesium:17,zinc:.9,b12:.6}},
  {id:'milk_lowfat',fa:'شیر کم‌چرب',en:'Low-fat milk',kcal:42,p:3.4,c:5,f:1,unit:100,fiber:0,state:'ready',source:'Generic food-composition estimate',micros:{sodium:44,potassium:150,calcium:125,iron:0,magnesium:11,zinc:.4,b12:.5}},
  {id:'whole_wheat_bread',fa:'نان سبوس‌دار',en:'Whole-wheat bread',kcal:247,p:13,c:41,f:4.2,unit:100,fiber:7,state:'ready',source:'Generic food-composition estimate',micros:{sodium:450,potassium:230,calcium:107,iron:2.5,magnesium:82,zinc:1.8,folate:40}},
  {id:'pasta_cooked',fa:'ماکارونی پخته',en:'Cooked pasta',kcal:158,p:5.8,c:30.9,f:.9,unit:100,fiber:1.8,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:1,potassium:44,calcium:7,iron:1.3,magnesium:18,zinc:.5,folate:73}},
  {id:'sweet_potato',fa:'سیب‌زمینی شیرین پخته',en:'Cooked sweet potato',kcal:90,p:2,c:20.7,f:.2,unit:100,fiber:3.3,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:36,potassium:475,calcium:38,iron:.7,magnesium:27,zinc:.3,folate:6,vitc:19.6}},
  {id:'carrot',fa:'هویج خام',en:'Raw carrot',kcal:41,p:.9,c:9.6,f:.2,unit:100,fiber:2.8,state:'raw',source:'Generic food-composition estimate',micros:{sodium:69,potassium:320,calcium:33,iron:.3,magnesium:12,zinc:.2,folate:19,vitc:5.9}},
  {id:'bell_pepper',fa:'فلفل دلمه‌ای قرمز خام',en:'Raw red bell pepper',kcal:31,p:1,c:6,f:.3,unit:100,fiber:2.1,state:'raw',source:'Generic food-composition estimate',micros:{sodium:4,potassium:211,calcium:7,iron:.4,magnesium:12,zinc:.3,folate:46,vitc:127.7}},
  {id:'lettuce',fa:'کاهو',en:'Lettuce',kcal:15,p:1.4,c:2.9,f:.2,unit:100,fiber:1.3,state:'raw',source:'Generic food-composition estimate',micros:{sodium:28,potassium:194,calcium:36,iron:.9,magnesium:13,zinc:.2,folate:38,vitc:9.2}},
  {id:'peas',fa:'نخودفرنگی پخته',en:'Cooked green peas',kcal:84,p:5.4,c:15.6,f:.2,unit:100,fiber:5.5,state:'cooked',source:'Generic food-composition estimate',micros:{sodium:3,potassium:271,calcium:27,iron:1.5,magnesium:39,zinc:1.2,folate:65,vitc:14.2}},
  {id:'peanut_butter',fa:'کره بادام‌زمینی',en:'Peanut butter',kcal:588,p:25,c:20,f:50,unit:100,fiber:6,state:'ready',source:'Generic food-composition estimate',micros:{sodium:17,potassium:649,calcium:43,iron:1.9,magnesium:154,zinc:2.8,folate:87,vitE:9.1}},
  {id:'tahini',fa:'ارده کنجد',en:'Tahini',kcal:595,p:17,c:21.2,f:53.8,unit:100,fiber:9.3,state:'ready',source:'Generic food-composition estimate',micros:{sodium:115,potassium:414,calcium:426,iron:8.9,magnesium:95,zinc:4.6,folate:98}},
);



const I18N = {
fa:{brandCaption:'مربی شخصی تناسب اندام',navHome:'خانه',navTraining:'تمرین',navFood:'تغذیه',navJournal:'روزنگار',navProgress:'پیشرفت',navCoach:'مربی AI',homeTitle:'سلام، به FORMA خوش آمدی',homeSub:'پیشرفت واقعی از ثبت‌های کوچک و پیوسته ساخته می‌شود.',today:'امروز',profileNeeded:'برای شخصی‌سازی واقعی، پروفایل پایه‌ات را کامل کن.',completeProfile:'تکمیل پروفایل',editProfile:'ویرایش پروفایل',todayFocus:'تمرکز امروز',quickTraining:'ثبت تمرین',quickFood:'ثبت غذا',quickJournal:'ثبت وضعیت روزانه',quickProgress:'ثبت اندازه‌ها',weight:'وزن',calories:'کالری',protein:'پروتئین',steps:'قدم‌ها',notSet:'ثبت نشده',noTarget:'هدف هنوز محاسبه نشده',todayWorkout:'تمرین امروز',noWorkout:'هنوز تمرینی ثبت نشده است.',startWorkout:'شروع تمرین',openTraining:'رفتن به تمرین‌ها',foodToday:'تغذیه امروز',journalToday:'رفتار امروز',progressTitle:'پیشرفت بدن',weeklyReview:'مرور هفتگی',trainingTitle:'تمرین و بانک حرکات',trainingSub:'برای هر حرکت، راهنمای تصویری اجرا و نقشه عضلات هدف را ببین.',exerciseLibrary:'بانک حرکات',activeWorkout:'جلسه در حال ثبت',noActiveWorkout:'هنوز جلسه‌ای شروع نکرده‌ای.',addExercise:'افزودن به جلسه',viewExercise:'جزئیات حرکت',all:'همه',legs:'پا',push:'فشاری',pull:'کششی',arms:'بازو',core:'میان‌تنه',cardio:'هوازی',sets:'ست',reps:'تکرار',load:'وزنه (kg)',rpe:'RPE',addSet:'افزودن ست',remove:'حذف',saveWorkout:'ذخیره جلسه',cancelWorkout:'لغو جلسه',workoutName:'نام جلسه',exercise:'حرکت',equipment:'تجهیزات',level:'سطح',muscles:'عضلات هدف',howTo:'نکات اجرای صحیح',movementIllustration:'راهنمای تصویری حرکت و آناتومی',beginner:'مبتدی',intermediate:'متوسط',body:'وزن بدن',dumbbell:'دمبل',machine:'دستگاه / سیم‌کش',foodTitle:'تغذیه و ثبت غذا',foodSub:'ثبت غذاها، محاسبه درشت‌مغذی‌ها و مقایسه با هدف تخمینی.',addFood:'ثبت غذا',foodName:'نام غذا',meal:'وعده',breakfast:'صبحانه',lunch:'ناهار',dinner:'شام',snack:'میان‌وعده',amount:'مقدار (گرم)',kcal:'کالری (kcal)',carbs:'کربوهیدرات (g)',fat:'چربی (g)',searchPreset:'انتخاب غذای نمونه',foodLog:'ثبت‌های امروز',noFood:'هنوز غذایی ثبت نشده است.',estimatedTarget:'هدف تخمینی روزانه',estimateNote:'تخمین اولیه است؛ پس از ۲ تا ۳ هفته ثبت منظم و بررسی روند وزن باید بازبینی شود.',journalTitle:'روزنگار رفتار و ریکاوری',journalSub:'خواب، انرژی، استرس، گرسنگی و میزان پایبندی را ثبت کن.',sleep:'مدت خواب (ساعت)',sleepQuality:'کیفیت خواب',energy:'انرژی',stress:'استرس',hunger:'گرسنگی',soreness:'کوفتگی عضلات',water:'آب (لیتر)',adherence:'پایبندی به برنامه',notes:'یادداشت روزانه',low:'کم',medium:'متوسط',high:'زیاد',saveJournal:'ذخیره روزنگار',stepsManual:'ثبت دستی قدم‌ها',stepsSession:'شروع شمارش آزمایشی',stopSteps:'توقف شمارش',stepsDisclaimer:'شمارش حسگری فقط وقتی این صفحه باز و فعال است کار می‌کند؛ برای کل روز، عدد قدم‌ها را از آیفون وارد کن.',stepsPermission:'برای شمارش آزمایشی، اجازه دسترسی به حرکت دستگاه را بده.',progressSub:'روند وزن و اندازه‌های بدن را در طول زمان دنبال کن.',addMeasurement:'ثبت اندازه جدید',measurementHistory:'تاریخچه اندازه‌گیری',waist:'دور کمر (cm)',abdomen:'دور شکم (cm)',hip:'دور باسن (cm)',date:'تاریخ',noMeasurements:'هنوز اندازه‌ای ثبت نشده است.',weightTrend:'روند وزن',coachTitle:'مربی هوشمند شخصی',coachSub:'خلاصه داده‌هایت را به گفت‌وگوی ChatGPT منتقل کن تا پاسخ بر اساس سابقه خودت باشد.',coachHow:'روش کار',coachHowText:'این نسخه بدون API پولی کار می‌کند. گزارش شخصی را می‌سازد، آن را کپی می‌کنی و در ChatGPT ادامه می‌دهی. پاسخ را می‌توانی در یادداشت مربی ذخیره کنی.',yourQuestion:'سؤالت از مربی',questionPlaceholder:'مثلاً چرا عملکرد تمرینم افت کرده؟',generatePrompt:'ساخت گزارش و کپی برای ChatGPT',openChatGPT:'باز کردن ChatGPT',coachNotes:'پاسخ یا یادداشت مربی',saveCoachNote:'ذخیره یادداشت',settings:'تنظیمات',profile:'پروفایل',language:'زبان برنامه',backup:'پشتیبان‌گیری',exportData:'خروجی گرفتن از اطلاعات',importData:'بازیابی پشتیبان',privacy:'حریم خصوصی',privacyText:'اطلاعات این نسخه روی همین دستگاه ذخیره می‌شود و به سرور ارسال نمی‌شود. برای ایمنی، مرتب خروجی پشتیبان بگیر.',clearData:'پاک‌کردن همه اطلاعات',saved:'ذخیره شد',deleted:'حذف شد',copied:'گزارش کپی شد',backupDone:'فایل پشتیبان آماده شد',restoreDone:'پشتیبان بازیابی شد',confirmClear:'مطمئنی می‌خواهی همه اطلاعات این برنامه را پاک کنی؟',noProfile:'پروفایل هنوز تکمیل نشده',age:'سن',height:'قد (cm)',currentWeight:'وزن فعلی (kg)',targetWeight:'وزن هدف (kg)',sex:'جنس زیستی برای تخمین انرژی',male:'مرد',female:'زن',unspecified:'ترجیح می‌دهم وارد نکنم',goal:'هدف اصلی',fatLoss:'کاهش چربی',recomp:'کاهش چربی و حفظ / افزایش عضله',muscleGain:'افزایش عضله',maintenance:'حفظ وزن',trainingDays:'روز تمرین در هفته',sessionLength:'مدت هر جلسه (دقیقه)',experience:'سطح تجربه',activity:'فعالیت روزمره خارج از باشگاه',sedentary:'کم‌تحرک',light:'سبک',moderate:'متوسط',active:'زیاد',limitations:'محدودیت‌ها یا حرکاتی که باید از آن‌ها پرهیز کنم',dietPrefs:'ترجیحات / محدودیت‌های غذایی',saveProfile:'ذخیره پروفایل',profileSaved:'پروفایل ذخیره شد',profileSummary:'پروفایل برای محاسبه تخمینی انرژی استفاده می‌شود؛ جایگزین ارزیابی پزشکی نیست.',displayName:'نام دلخواه (اختیاری)',equipmentAccess:'تجهیزات در دسترس',fullGym:'باشگاه کامل',homeDumbbells:'دمبل در خانه',bodyweightOnly:'وزن بدن',trainingTime:'زمان ترجیحی تمرین',morning:'صبح',afternoon:'بعدازظهر',evening:'عصر',weeklyPlan:'برنامه هفتگی پیشنهادی',generatePlan:'ساخت برنامه تمرینی',regeneratePlan:'بازسازی برنامه',planNote:'این برنامه نقطه شروع قابل ویرایش است و پس از ثبت عملکرد و ریکاوری باید تنظیم شود. برای حرکات چندمفصلی حدود ۹۰ تا ۱۸۰ ثانیه و برای حرکات تک‌مفصلی حدود ۶۰ تا ۹۰ ثانیه استراحت کن. وقتی همه ست‌ها به سقف تکرار با فرم خوب رسید، افزایش کوچک وزنه را بررسی کن. در حالت وزن بدن، حرکت Y جایگزین کامل کشش مقاومتی نیست.',day:'روز',focus:'تمرکز',startPlanDay:'شروع این جلسه',setsReps:'ست × تکرار',planCreated:'برنامه تمرین ساخته شد',equipmentNote:'برنامه بر اساس تجهیزات انتخاب‌شده ساخته می‌شود.',needFields:'برای محاسبه تخمین کالری، سن، قد، وزن و جنس زیستی لازم است.',bmr:'سوخت‌وساز پایه تخمینی',tdee:'مصرف انرژی روزانه تخمینی',targetKcal:'هدف کالری روزانه',targetProtein:'هدف پروتئین',homeEmpty:'با تکمیل پروفایل، برنامه متناسب‌تر می‌شود.',notMedical:'این ابزار آموزشی است و تشخیص یا درمان پزشکی انجام نمی‌دهد. در صورت بیماری، درد، بارداری یا محدودیت پزشکی با متخصص واجد صلاحیت مشورت کن.',workoutSaved:'جلسه تمرین ذخیره شد',workoutCancelled:'جلسه لغو شد',noExercise:'برای ذخیره، حداقل یک حرکت اضافه کن.',todaySteps:'قدم‌های امروز',foodAdded:'غذا ثبت شد',journalSaved:'روزنگار ذخیره شد',measurementSaved:'اندازه‌ها ثبت شد',noteSaved:'یادداشت ذخیره شد',stepUnsupported:'حسگر حرکت در این مرورگر در دسترس نیست؛ قدم‌ها را دستی وارد کن.',stepDenied:'دسترسی حسگر داده نشد؛ قدم‌ها را دستی وارد کن.',stepRunning:'شمارش آزمایشی در حال اجراست',setNo:'ست',noData:'هنوز داده‌ای ثبت نشده',chooseDate:'تاریخ',dataLocal:'ذخیره محلی',offline:'آفلاین آماده',languageChanged:'زبان تغییر کرد',add:'افزودن',close:'بستن',yes:'بله',no:'خیر',calculated:'محاسبه شده',dailyTotals:'جمع امروز',remaining:'باقی‌مانده',weightUnit:'کیلوگرم',minutes:'دقیقه',last7:'۷ روز اخیر',appVersion:'نسخه آزمایشی ۰٫۸',sampleMenuTitle:'منوی پیشنهادی روز نمونه',sampleMenuIntro:'این منوی آغازین بر اساس هدف کالریِ محاسبه‌شده مقیاس می‌گیرد. مقدارها را می‌توانی تغییر بدهی.',sampleMenuNote:'این منو نمونه و قابل ویرایش است؛ ارزش غذایی به برند و روش پخت بستگی دارد. پیش از استفاده، آلرژی‌ها و محدودیت‌های غذایی‌ات را بررسی کن. پس از چند هفته ثبت وزن و تغذیه، منو باید بازبینی شود.',addSuggestedMenu:'افزودن همه وعده‌ها به ثبت امروز',menuAdded:'وعده‌های پیشنهادی به ثبت امروز اضافه شدند',foodEstimateWarning:'اعداد بانک غذا نمونه‌اند و به برند، روش پخت و وزن واقعی وابسته‌اند. برای دقت بیشتر، برچسب محصول یا منبع معتبر را بررسی کن.'},
en:{brandCaption:'Personal fitness companion',navHome:'Home',navTraining:'Train',navFood:'Food',navJournal:'Journal',navProgress:'Progress',navCoach:'AI Coach',homeTitle:'Welcome to FORMA',homeSub:'Real progress is built from small, consistent check-ins.',today:'Today',profileNeeded:'Complete your baseline profile to personalise the plan.',completeProfile:'Complete profile',editProfile:'Edit profile',todayFocus:'Today’s focus',quickTraining:'Log workout',quickFood:'Log food',quickJournal:'Daily check-in',quickProgress:'Log measurements',weight:'Weight',calories:'Calories',protein:'Protein',steps:'Steps',notSet:'Not set',noTarget:'Target not calculated',todayWorkout:'Today’s workout',noWorkout:'No workout logged yet.',startWorkout:'Start workout',openTraining:'Open exercises',foodToday:'Today’s nutrition',journalToday:'Daily behaviour',progressTitle:'Body progress',weeklyReview:'Weekly review',trainingTitle:'Training & exercise library',trainingSub:'Explore movement references, target-muscle anatomy and practical coaching cues.',exerciseLibrary:'Exercise library',activeWorkout:'Workout in progress',noActiveWorkout:'No workout has been started.',addExercise:'Add to workout',viewExercise:'Exercise details',all:'All',legs:'Legs',push:'Push',pull:'Pull',arms:'Arms',core:'Core',cardio:'Cardio',sets:'Sets',reps:'Reps',load:'Load (kg)',rpe:'RPE',addSet:'Add set',remove:'Remove',saveWorkout:'Save workout',cancelWorkout:'Cancel workout',workoutName:'Workout name',exercise:'Exercise',equipment:'Equipment',level:'Level',muscles:'Target muscles',howTo:'Technique cues',movementIllustration:'Movement & muscle anatomy guide',beginner:'Beginner',intermediate:'Intermediate',body:'Bodyweight',dumbbell:'Dumbbell',machine:'Machine / cable',foodTitle:'Nutrition & food log',foodSub:'Log meals, track macros and compare them with your estimated target.',addFood:'Log food',foodName:'Food name',meal:'Meal',breakfast:'Breakfast',lunch:'Lunch',dinner:'Dinner',snack:'Snack',amount:'Amount (g)',kcal:'Calories (kcal)',carbs:'Carbs (g)',fat:'Fat (g)',searchPreset:'Choose a sample food',foodLog:'Today’s food log',noFood:'No food logged yet.',estimatedTarget:'Estimated daily target',estimateNote:'This is a starting estimate. Review it after 2–3 weeks of consistent logging and weight-trend checks.',journalTitle:'Behaviour & recovery journal',journalSub:'Track sleep, energy, stress, hunger and adherence.',sleep:'Sleep duration (hours)',sleepQuality:'Sleep quality',energy:'Energy',stress:'Stress',hunger:'Hunger',soreness:'Muscle soreness',water:'Water (litres)',adherence:'Plan adherence',notes:'Daily notes',low:'Low',medium:'Moderate',high:'High',saveJournal:'Save journal',stepsManual:'Enter steps manually',stepsSession:'Start experimental counter',stopSteps:'Stop counter',stepsDisclaimer:'Motion counting works only while this page is open and active. Enter your iPhone’s daily step total for full-day tracking.',stepsPermission:'Allow access to device motion to try the experimental counter.',progressSub:'Track weight and body measurements over time.',addMeasurement:'Add measurement',measurementHistory:'Measurement history',waist:'Waist (cm)',abdomen:'Abdomen (cm)',hip:'Hips (cm)',date:'Date',noMeasurements:'No measurements recorded yet.',weightTrend:'Weight trend',coachTitle:'Personal AI coach',coachSub:'Send your data summary into a ChatGPT conversation so guidance can use your history.',coachHow:'How it works',coachHowText:'This version does not use a paid API. It builds your personal report; copy it into ChatGPT and continue there. You can save the response as a coach note.',yourQuestion:'Your question',questionPlaceholder:'For example: why has my training performance dropped?',generatePrompt:'Build report & copy for ChatGPT',openChatGPT:'Open ChatGPT',coachNotes:'Coach response or note',saveCoachNote:'Save note',settings:'Settings',profile:'Profile',language:'App language',backup:'Backup',exportData:'Export my data',importData:'Restore backup',privacy:'Privacy',privacyText:'This version stores data on this device and does not send it to a server. Export backups regularly.',clearData:'Delete all app data',saved:'Saved',deleted:'Deleted',copied:'Report copied',backupDone:'Backup file is ready',restoreDone:'Backup restored',confirmClear:'Are you sure you want to delete all app data?',noProfile:'Profile not completed',age:'Age',height:'Height (cm)',currentWeight:'Current weight (kg)',targetWeight:'Target weight (kg)',sex:'Biological sex for energy estimate',male:'Male',female:'Female',unspecified:'Prefer not to say',goal:'Primary goal',fatLoss:'Fat loss',recomp:'Fat loss & muscle retention/gain',muscleGain:'Muscle gain',maintenance:'Weight maintenance',trainingDays:'Training days per week',sessionLength:'Session length (minutes)',experience:'Training experience',activity:'Daily activity outside the gym',sedentary:'Sedentary',light:'Light',moderate:'Moderate',active:'High',limitations:'Limitations or movements to avoid',dietPrefs:'Food preferences / restrictions',saveProfile:'Save profile',profileSaved:'Profile saved',profileSummary:'Your profile informs an estimated energy calculation; it is not a medical assessment.',displayName:'Preferred name (optional)',equipmentAccess:'Available equipment',fullGym:'Full gym',homeDumbbells:'Home dumbbells',bodyweightOnly:'Bodyweight only',trainingTime:'Preferred training time',morning:'Morning',afternoon:'Afternoon',evening:'Evening',weeklyPlan:'Suggested weekly plan',generatePlan:'Build training plan',regeneratePlan:'Rebuild plan',planNote:'This is an editable starting point. Adjust it using your logged performance and recovery. Rest about 90–180 seconds for compound lifts and 60–90 seconds for isolation work. When all sets reach the top of the rep range with good form, consider a small load increase. With bodyweight-only equipment, Y raises do not fully replace loaded pulling work.',day:'Day',focus:'Focus',startPlanDay:'Start this session',setsReps:'Sets × reps',planCreated:'Training plan created',equipmentNote:'The plan is built around your selected equipment.',needFields:'Age, height, weight and biological sex are needed for a calorie estimate.',bmr:'Estimated basal metabolic rate',tdee:'Estimated daily energy expenditure',targetKcal:'Daily calorie target',targetProtein:'Protein target',homeEmpty:'Complete your profile to make guidance more specific.',notMedical:'This is an educational tool, not medical diagnosis or treatment. Consult a qualified professional for medical conditions, pain, pregnancy or medical restrictions.',workoutSaved:'Workout saved',workoutCancelled:'Workout cancelled',noExercise:'Add at least one exercise before saving.',todaySteps:'Today’s steps',foodAdded:'Food logged',journalSaved:'Journal saved',measurementSaved:'Measurements saved',noteSaved:'Note saved',stepUnsupported:'Motion sensing is unavailable in this browser; enter steps manually.',stepDenied:'Motion permission was not granted; enter steps manually.',stepRunning:'Experimental counter is running',setNo:'Set',noData:'No data recorded yet',chooseDate:'Date',dataLocal:'Local storage',offline:'Offline ready',languageChanged:'Language changed',add:'Add',close:'Close',yes:'Yes',no:'No',calculated:'Calculated',dailyTotals:'Today’s total',remaining:'Remaining',weightUnit:'kg',minutes:'min',last7:'Last 7 days',appVersion:'Development v0.8',sampleMenuTitle:'Suggested sample day',sampleMenuIntro:'This starter menu scales its portions using your estimated calorie target. You can edit every amount.',sampleMenuNote:'This is an editable example, not a medical diet. Nutrition varies by brand and cooking method. Check allergies and dietary restrictions before using it, and review it after several weeks of weight and food logging.',addSuggestedMenu:'Add all meals to today’s log',menuAdded:'Suggested meals added to today’s log',foodEstimateWarning:'Food database values are examples and vary by brand, preparation and actual weight. Check product labels or a trusted source for accuracy.'}
};


const EXTRA_I18N = {
  fa:{
    chest:'سینه',back:'پشت و زیربغل',shoulders:'سرشانه',glutes:'باسن',corrective:'اصلاحی و کنترل حرکتی',pelvis:'لگن و کمر',neck:'گردن',scapula:'کتف و شانه',
    postureFocus:'تمرکز اصلاحی و حرکتی',postureDesc:'مواردی را که می‌خواهی در برنامه کمکی لحاظ شوند انتخاب کن. این انتخاب‌ها تشخیص پزشکی نیستند.',
    pelvisGoal:'کنترل لگن و قوس کمر',shoulderGoal:'کنترل کتف و شانه‌های رو به جلو/افتاده',neckGoal:'وضعیت سر و گردن',
    postureSymptoms:'توضیح اختیاری درباره درد یا محدودیت',postureSymptomCheck:'آیا اکنون درد، گزگز، بی‌حسی، انتشار درد، ضعف یا سرگیجه داری؟',postureNoSymptoms:'خیر، هیچ‌کدام را ندارم',postureHasSymptoms:'بله یا مطمئن نیستم',postureHoldNote:'برای افزودن خودکار تمرین‌های کمکی، ابتدا وضعیت علائم را در پروفایل مشخص کن. اگر درد، گزگز، بی‌حسی، ضعف، انتشار درد یا سرگیجه داری/مطمئن نیستی، ابتدا با فیزیوتراپیست یا پزشک مشورت کن؛ حرکات کتابخانه را به‌عنوان نسخه درمانی اجرا نکن.',postureBlockIncluded:'یک بلوک کم‌حجم از تمرین‌های کمکی بر اساس اولویت‌های انتخاب‌شده اضافه شده است.',postureCaution:'این حرکات تمرین‌های عمومی تحرک و کنترل عضلانی‌اند؛ گودی کمر یا وضعیت سر و شانه را بدون ارزیابی نمی‌توان تشخیص‌گذاری یا درمان کرد.',
    dose:'دوز آغازین پیشنهادی',safety:'نکته ایمنی',correctiveBadge:'تمرین کمکی',
    correctiveLibraryNote:'برای گردن، کتف و لگن یک مجموعه مستقل از تمرین‌های ملایم اضافه شده است. از دامنه راحت شروع کن؛ تمرین نباید درد تیز، انتشار درد، بی‌حسی یا سرگیجه ایجاد کند. اگر این علائم را داری یا وضعیتت تشخیص پزشکی دارد، قبل از اجرای برنامه از فیزیوتراپیست یا پزشک راهنمایی بگیر.',
    movementCount:'تعداد حرکات',postureAdded:'تمرین‌های کمکی وضعیت بدنی به برنامه اضافه شدند.'
  },
  en:{
    chest:'Chest',back:'Back & lats',shoulders:'Shoulders',glutes:'Glutes',corrective:'Corrective & motor control',pelvis:'Pelvis & low back',neck:'Neck',scapula:'Scapula & shoulder',
    postureFocus:'Posture and movement-control focus',postureDesc:'Select the areas you want considered for accessory work. These selections are not a medical diagnosis.',
    pelvisGoal:'Pelvic control and low-back arch',shoulderGoal:'Scapular control and forward/drooped shoulders',neckGoal:'Head and neck position',
    postureSymptoms:'Optional notes about pain or limitations',postureSymptomCheck:'Do you currently have pain, tingling, numbness, radiating pain, weakness or dizziness?',postureNoSymptoms:'No, none of these',postureHasSymptoms:'Yes or not sure',postureHoldNote:'Before automatic accessory drills are added, complete the symptom check in your profile. If you have pain, tingling, numbness, weakness, radiating pain or dizziness—or are unsure—consult a clinician or physiotherapist first; do not treat the library as a treatment prescription.',postureBlockIncluded:'A low-volume accessory block has been added based on your selected priorities.',postureCaution:'These are general mobility and muscle-control exercises. Lordosis or head/shoulder posture cannot be diagnosed or treated from an app without an assessment.',
    dose:'Suggested starting dose',safety:'Safety note',correctiveBadge:'Accessory drill',
    correctiveLibraryNote:'A separate collection of gentle neck, scapular and pelvic-control drills is included. Start in a comfortable range; exercise should not cause sharp pain, radiating symptoms, numbness or dizziness. Seek guidance from a clinician or physiotherapist first if these symptoms occur or you have a diagnosed condition.',
    movementCount:'Movements',postureAdded:'Posture accessory drills were added to the plan.'
  }
};

const DEFAULT_STATE = {
  lang:'fa', page:'home', theme:'midnight',
  profile:{name:'',age:'',sex:'',height:'',weight:'',targetWeight:'',waist:'',goal:'fatLoss',trainingDays:'4',sessionLength:'60',experience:'beginner',activity:'light',equipment:'gym',trainingTime:'morning',limitations:'',dietPrefs:'',postureGoals:['pelvis','scapula','neck'],postureSafety:'not_checked',postureSymptoms:''},
  workouts:[], foods:[], journals:[], measurements:[], coachNotes:[], pantry:[], customFoods:[], generatedMealPlan:null, weeklyMealPlan:null, coachMessages:[], activeWorkout:null, trainingPlan:null, stepSession:{running:false,steps:0},
};
let state = loadState();
let restTimerHandle=null, restEndsAt=0;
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
  if(!Array.isArray(merged.profile.postureGoals)) merged.profile.postureGoals=[];
  if(typeof merged.profile.postureSymptoms!=='string') merged.profile.postureSymptoms='';
  if(!['not_checked','clear','symptoms'].includes(merged.profile.postureSafety)) merged.profile.postureSafety='not_checked';
  for(const key of ['workouts','foods','journals','measurements','coachNotes','pantry','customFoods','coachMessages']){
    if(!Array.isArray(merged[key])) merged[key]=[];
  }
  if(!merged.generatedMealPlan || !Array.isArray(merged.generatedMealPlan.meals)) merged.generatedMealPlan=null;
  if(!merged.weeklyMealPlan || !Array.isArray(merged.weeklyMealPlan.days) || merged.weeklyMealPlan.days.some(d=>!Array.isArray(d.meals))) merged.weeklyMealPlan=null;
  if(!['fa','en'].includes(merged.lang)) merged.lang='fa';
  if(!['midnight','forest','ocean','light'].includes(merged.theme)) merged.theme='midnight';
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
function t(key){ return (EXTRA_I18N[state.lang]&&EXTRA_I18N[state.lang][key]) || EXTRA_I18N.fa[key] || (I18N[state.lang]&&I18N[state.lang][key]) || I18N.fa[key] || key; }
function tr(fa,en){return state.lang==='fa'?fa:en;}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function fmt(v,d=0){return Number(v||0).toLocaleString(state.lang==='fa'?'fa-IR':'en-US',{maximumFractionDigits:d,minimumFractionDigits:0});}
function dateLabel(iso=todayISO()){const d=new Date(`${iso}T12:00:00`);return d.toLocaleDateString(state.lang==='fa'?'fa-IR':'en-US',{weekday:'short',month:'short',day:'numeric'});}
function todayItems(arr){return arr.filter(x=>x.date===todayISO());}
function latestMeasurement(){return [...state.measurements].sort((a,b)=>a.date.localeCompare(b.date)).at(-1)||null;}
function profileComplete(){const p=state.profile; return !!(p.age&&p.height&&p.weight);}
function weightTrendCalibration(){
  const rows=state.measurements.filter(x=>safeNum(x.weight)>0&&x.date).sort((a,b)=>a.date.localeCompare(b.date));
  if(rows.length<6)return null;
  const first=rows[0],last=rows[rows.length-1],span=(new Date(last.date+'T12:00:00')-new Date(first.date+'T12:00:00'))/86400000;
  if(span<21)return null;
  const rate=((safeNum(last.weight)-safeNum(first.weight))/safeNum(first.weight))*100/(span/7);
  return {weeklyPct:rate,days:Math.round(span),from:first.weight,to:last.weight};
}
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
  // Protein target: 1.6–2.2 g/kg of goal/current body mass for active adults
  // pursuing fat loss or recomposition; 1.6 g/kg is a practical default.
  const proteinBase=safeNum(p.targetWeight)||w;
  const proteinFactor=(p.goal==='fatLoss'||p.goal==='recomp')?1.8:1.6;
  const protein=Math.round(proteinBase*proteinFactor);
  // Fat is set to a practical floor; carbohydrate receives remaining energy.
  const fat=Math.round(proteinBase*0.8);
  const calorieTarget=Math.max(0,Math.round(target));
  const carbs=Math.max(0,Math.round((calorieTarget-protein*4-fat*9)/4));
  const trend=weightTrendCalibration();
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),target:calorieTarget,protein,fat,carbs,proteinFactor,fiber:Math.round(calorieTarget*14/1000),trend};
}
function todayFoodTotals(){return todayItems(state.foods).reduce((a,x)=>({kcal:a.kcal+safeNum(x.kcal),p:a.p+safeNum(x.p),c:a.c+safeNum(x.c),f:a.f+safeNum(x.f),fiber:a.fiber+safeNum(x.fiber)}),{kcal:0,p:0,c:0,f:0,fiber:0});}
function todayMicroTotals(){const keys=['sodium','potassium','calcium','iron','magnesium','zinc','b12','folate','vitc','vitd','vitE'];return todayItems(state.foods).reduce((a,x)=>{keys.forEach(k=>a[k]+=safeNum(x.micros?.[k]));return a;},Object.fromEntries(keys.map(k=>[k,0])));}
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
    return {id,meal:group.meal,name:tr(food.fa,food.en),amount,kcal:food.kcal*ratio,p:food.p*ratio,c:food.c*ratio,f:food.f*ratio,fiber:safeNum(food.fiber)*ratio};
  })}));
  const totals=meals.flatMap(x=>x.items).reduce((a,x)=>({kcal:a.kcal+x.kcal,p:a.p+x.p,c:a.c+x.c,f:a.f+x.f,fiber:a.fiber+safeNum(x.fiber)}),{kcal:0,p:0,c:0,f:0,fiber:0});
  return {target,scale,meals,totals};
}
function todayWorkout(){return todayItems(state.workouts);}
function setLanguage(){document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='fa'?'rtl':'ltr'; document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key);});document.getElementById('languageToggle').textContent=state.lang==='fa'?'EN':'فا';}
function showToast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100);}
function pageHead(title,sub,eyebrow){return `<div class="page-head"><div><div class="eyebrow">${esc(eyebrow||'FORMA / PERSONAL')}</div><h1>${title}</h1><p>${sub}</p></div><div class="date-chip">${dateLabel()}</div></div>`;}
function emptyState(icon,title,desc){return `<div class="empty-state"><div class="empty-icon">${icon}</div><strong>${title}</strong><p>${desc}</p></div>`;}

function applyTheme(){const theme=['midnight','forest','ocean','light'].includes(state.theme)?state.theme:'midnight';document.documentElement.dataset.theme=theme;const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='light'?'#f2f5f4':theme==='forest'?'#101712':theme==='ocean'?'#0b1420':'#0b1117';}
function render(){
  applyTheme();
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

function exerciseAvailable(ex, equipment){
  if(!ex) return false;
  if(equipment==='gym') return true;
  if(equipment==='homeDumbbells') return ['body','dumbbell'].includes(ex.equipment);
  if(equipment==='bodyweightOnly') return ex.equipment==='body';
  // Older profiles may store the legacy value "bodyweightOnly" or "bodyweight".
  if(equipment==='bodyweight') return ex.equipment==='body';
  return true;
}
function progressionHint(exerciseId, repRange){
  const [minRep,maxRep]=String(repRange||'8-12').split('-').map(Number);
  const history=state.workouts.filter(w=>(w.items||[]).some(it=>it.exerciseId===exerciseId)).sort((a,b)=>b.date.localeCompare(a.date));
  const item=history[0]?.items?.find(it=>it.exerciseId===exerciseId);
  if(!item?.sets?.length)return tr('جلسه اول: وزنه‌ای انتخاب کن که ۲ تا ۳ تکرار ذخیره داشته باشی.','First exposure: choose a load that leaves 2–3 reps in reserve.');
  const valid=item.sets.filter(x=>safeNum(x.reps)>0);
  if(valid.length&&valid.every(x=>safeNum(x.reps)>=maxRep && x.rir!=null && safeNum(x.rir)>=2))return tr('پیشنهاد جلسه بعد: افزایش کوچک وزنه (حدود ۲ تا ۵٪) و حفظ فرم.','Next session: try a small load increase (~2–5%) while maintaining technique.');
  if(valid.length&&valid.every(x=>safeNum(x.rir,2)<=0))return tr('وزنه را فعلاً ثابت نگه دار یا کمی کاهش بده؛ کیفیت اجرا و ریکاوری را بررسی کن.','Keep or slightly reduce the load; review technique and recovery.');
  return tr(`هدف بعدی: به‌تدریج به ${maxRep} تکرار با ۱ تا ۳ RIR برس.`,`Next target: gradually reach ${maxRep} reps with 1–3 RIR.`);
}
function weeklyMuscleVolume(){
  const since=new Date(); since.setDate(since.getDate()-6); since.setHours(0,0,0,0);
  const totals={chest:0,back:0,shoulders:0,legs:0,glutes:0,arms:0,core:0};
  const map={chest:['chest','push'],back:['back','pull'],shoulders:['shoulders'],legs:['legs'],glutes:['glutes'],arms:['arms'],core:['core']};
  for(const w of state.workouts){
    if(!w.date || new Date(`${w.date}T00:00:00`) < since) continue;
    for(const item of (w.items||[])){
      const ex=EXERCISES.find(x=>x.id===item.exerciseId); if(!ex) continue;
      const regions=Array.isArray(ex.regions)?ex.regions:[ex.group];
      const sets=ex.corrective?0:(item.sets||[]).filter(set=>safeNum(set.reps)>0).length;
      for(const [muscle,keys] of Object.entries(map)) if(regions.some(r=>keys.includes(r))) totals[muscle]+=sets;
    }
  }
  return totals;
}
function weeklyVolumeMarkup(){
  const v=weeklyMuscleVolume(); const labels={chest:tr('سینه','Chest'),back:tr('پشت','Back'),shoulders:tr('سرشانه','Shoulders'),legs:tr('پا','Legs'),glutes:tr('سرینی','Glutes'),arms:tr('بازو','Arms'),core:tr('میان‌تنه','Core')};
  const max=Math.max(1,...Object.values(v));
  return `<section class="card"><div class="section-title" style="margin-top:0">${tr('حجم تمرین ۷ روز اخیر','Training volume · last 7 days')}</div><p class="tiny">${tr('تعداد ست‌های ثبت‌شده برای عضلات هدف؛ یک ست ممکن است در بیش از یک گروه عضلانی شمرده شود. این شاخص تقریبی است و جایگزین ارزیابی کیفیت ست‌ها نیست.','Logged sets for target muscle groups. A set may count toward more than one group; this is an estimate, not a measure of set quality.')}</p>${Object.entries(v).map(([k,n])=>`<div class="volume-row"><div class="volume-label"><span>${labels[k]}</span><b>${fmt(n)} ${tr('ست','sets')}</b></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round(n/max*100)}%"></div></div></div>`).join('')}</section>`;
}


function recoveryAssessment(){
  const entries=[...state.journals].filter(x=>x.date).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,7);
  const cutoff=Date.now()-7*86400000;
  const recentWorkouts=state.workouts.filter(x=>x.date&&new Date(x.date+'T23:59:59').getTime()>=cutoff);
  if(entries.length<3)return {level:'unknown',score:null,reasons:[tr('برای برآورد قابل‌اتکاتر، دست‌کم سه روز روزنگار در هفته اخیر ثبت کن.','Log at least three check-ins in the last week for a more useful estimate.')],entries:entries.length,workouts:recentWorkouts.length};
  const avg=k=>{const a=entries.filter(x=>x[k]!==''&&x[k]!=null);return a.length?a.reduce((v,x)=>v+safeNum(x[k]),0)/a.length:null};
  const energy=avg('energy'),stress=avg('stress'),soreness=avg('soreness'),sleep=avg('sleep');
  let flags=0,reasons=[];
  if(energy!==null&&energy<=3.5){flags++;reasons.push(tr('میانگین انرژی پایین','Low average energy'));}
  if(stress!==null&&stress>=7){flags++;reasons.push(tr('استرس بالا','High stress'));}
  if(soreness!==null&&soreness>=7){flags++;reasons.push(tr('کوفتگی بالا','High soreness'));}
  if(sleep!==null&&sleep<6.5){flags++;reasons.push(tr('خواب کمتر از ۶٫۵ ساعت','Sleep below 6.5 hours'));}
  if(recentWorkouts.length>=6){flags++;reasons.push(tr('۶ جلسه یا بیشتر در ۷ روز','Six or more sessions in 7 days'));}
  const level=flags>=3?'low':flags>=1?'watch':'good';
  return {level,score:flags,reasons,entries:entries.length,workouts:recentWorkouts.length,energy,stress,soreness,sleep};
}
function recentExercisePerformance(exerciseId){
  const rows=state.workouts.filter(w=>(w.items||[]).some(i=>i.exerciseId===exerciseId)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
  return rows.map(w=>{const it=w.items.find(i=>i.exerciseId===exerciseId);const sets=it?.sets||[];return {date:w.date,avgRir:sets.length?sets.reduce((s,x)=>s+safeNum(x.rir,2),0)/sets.length:null,avgReps:sets.length?sets.reduce((s,x)=>s+safeNum(x.reps),0)/sets.length:null};});
}
function adaptiveSetCount(exerciseId,base){
  const recovery=recoveryAssessment();let count=base;const history=recentExercisePerformance(exerciseId);
  if(recovery.level==='low')count=Math.max(1,count-1);
  else if(history.length>=2){
    const last=history[0],prev=history[1];
    if(last.avgRir!==null&&last.avgRir<=0)count=Math.max(1,count-1);
    else if(last.avgReps!==null&&prev.avgReps!==null&&last.avgReps<=prev.avgReps-2)count=Math.max(1,count-1);
  }
  return count;
}

function recoveryMarkup(){
  const r=recoveryAssessment();
  if(r.level==='unknown')return `<div class="notice info"><b>${tr('پایش ریکاوری','Recovery check')}</b><br>${r.reasons[0]}</div>`;
  const heading=r.level==='low'?tr('ریکاوری پایین؛ کاهش فشار را بررسی کن','Recovery may be low; consider reducing load'):r.level==='watch'?tr('ریکاوری نیازمند توجه','Recovery needs attention'):tr('شاخص‌های ثبت‌شده فعلاً مناسب‌اند','Recorded recovery indicators look reasonable');
  return `<div class="notice ${r.level==='low'?'':'info'}"><b>${heading}</b><br>${r.reasons.length?r.reasons.join(' · '):tr('علامت هشدار برجسته‌ای در داده‌های ثبت‌شده دیده نشد.','No prominent warning signal in the logged data.') }<div class="tiny">${tr('برآورد ساده بر اساس روزنگار و تعداد جلسات است؛ تشخیص پزشکی یا اندازه‌گیری بار فیزیولوژیک نیست.','A simple estimate from check-ins and session count; not a medical diagnosis or physiological load measurement.')}</div></div>`;
}
function periodReport(days){
  const cutoff=new Date();cutoff.setDate(cutoff.getDate()-(days-1));cutoff.setHours(0,0,0,0);
  const start=`${cutoff.getFullYear()}-${String(cutoff.getMonth()+1).padStart(2,'0')}-${String(cutoff.getDate()).padStart(2,'0')}`;
  const workouts=state.workouts.filter(x=>x.date>=start), journals=state.journals.filter(x=>x.date>=start), foods=state.foods.filter(x=>x.date>=start);
  const avg=(arr,key)=>{const a=arr.filter(x=>x[key]!==''&&x[key]!=null);return a.length?a.reduce((s,x)=>s+safeNum(x[key]),0)/a.length:null};
  const dates=new Set(foods.map(x=>x.date));
  const kcal=dates.size?foods.reduce((s,x)=>s+safeNum(x.kcal),0)/dates.size:null;
  const protein=dates.size?foods.reduce((s,x)=>s+safeNum(x.p),0)/dates.size:null;
  const measurements=state.measurements.filter(x=>x.date>=start&&safeNum(x.weight)>0).sort((a,b)=>a.date.localeCompare(b.date));
  return {days,start,workouts:workouts.length,checkins:journals.length,avgSleep:avg(journals,'sleep'),avgEnergy:avg(journals,'energy'),avgStress:avg(journals,'stress'),avgKcal:kcal,avgProtein:protein,weightChange:measurements.length>=2?safeNum(measurements.at(-1).weight)-safeNum(measurements[0].weight):null};
}
function reportMarkup(days){
 const r=periodReport(days),n=v=>v==null?'—':fmt(v,1);
 return `<section class="card"><div class="section-title" style="margin-top:0">${days===7?tr('گزارش ۷ روز اخیر','Last 7 days'):tr('گزارش ۳۰ روز اخیر','Last 30 days')}</div><div class="grid-3"><div class="macro-item"><b>${fmt(r.workouts)}</b><span>${tr('جلسه تمرین','Workouts')}</span></div><div class="macro-item"><b>${fmt(r.checkins)}</b><span>${tr('روزنگار','Check-ins')}</span></div><div class="macro-item"><b>${n(r.avgSleep)}</b><span>${tr('میانگین خواب، ساعت','Avg sleep, h')}</span></div></div><div class="food-row"><span>${tr('میانگین انرژی','Average energy')}</span><b>${n(r.avgEnergy)} / 10</b></div><div class="food-row"><span>${tr('میانگین استرس','Average stress')}</span><b>${n(r.avgStress)} / 10</b></div><div class="food-row"><span>${tr('کالری روزانه ثبت‌شده','Logged daily calories')}</span><b>${n(r.avgKcal)} kcal</b></div><div class="food-row"><span>${tr('پروتئین روزانه ثبت‌شده','Logged daily protein')}</span><b>${n(r.avgProtein)} g</b></div><div class="food-row"><span>${tr('تغییر وزن ثبت‌شده','Recorded weight change')}</span><b>${r.weightChange==null?'—':`${r.weightChange>0?'+':''}${fmt(r.weightChange,1)} kg`}</b></div><p class="tiny">${tr('این گزارش فقط بر اساس داده‌های ثبت‌شده است؛ روزهای بدون ثبت، صفر فرض نمی‌شوند. میانگین تغذیه از روزهایی محاسبه می‌شود که حداقل یک قلم غذا ثبت شده باشد.','This report uses logged data only. Missing days are not treated as zero; nutrition averages use days with at least one food entry.')}</p></section>`;
}


function movementPattern(ex){
  const patterns={
    squat:['squat','goblet_squat','barbell_squat','leg_press','leg_extension'],
    lunge:['reverse_lunge','bulgarian_split_squat'],
    hinge:['romanian_deadlift','deadlift','hip_thrust','glute_bridge'],
    horizontal_push:['barbell_bench_press','dumbbell_bench_press','incline_dumbbell_press','machine_chest_press','pushup'],
    vertical_push:['shoulder_press','machine_shoulder_press','pike_pushup'],
    horizontal_pull:['seated_row','chest_supported_row','one_arm_dumbbell_row','single_arm_cable_row'],
    vertical_pull:['lat_pulldown','chinup'],
    biceps:['biceps_curl'],triceps:['triceps_pushdown','overhead_triceps_extension'],
    core:['plank','dead_bug','supine_march'],corrective:['chin_tuck','cervical_rotation','upper_trap_stretch','wall_slide','band_pull_apart','band_external_rotation','doorway_pec_stretch','thoracic_extension','scapular_pushup','prone_y_raise','prone_t_raise','glute_bridge','pelvic_tilt','hip_flexor_stretch']
  };
  for(const [key,ids] of Object.entries(patterns))if(ids.includes(ex.id))return key;
  return ex.group||'other';
}
function movementAlternatives(ex){
  if(!ex)return [];
  const eq=state.profile.equipment||'gym',pattern=movementPattern(ex);
  return EXERCISES.filter(x=>x.id!==ex.id&&movementPattern(x)===pattern&&Boolean(x.corrective)===Boolean(ex.corrective)&&exerciseAvailable(x,eq))
    .sort((a,b)=>(a.level==='beginner'?0:1)-(b.level==='beginner'?0:1)).slice(0,8);
}
function openExerciseSwap(oldId,dayIndex=null){
  const old=EXERCISES.find(x=>x.id===oldId);if(!old)return;
  const options=movementAlternatives(old);
  openModal(tr('جایگزینی حرکت','Replace exercise'),`<p class="tiny">${tr('فقط حرکات هم‌گروه و سازگار با تجهیزات پروفایلت نمایش داده می‌شوند. در صورت درد، حرکت جایگزین را بدون ارزیابی متخصص انتخاب نکن.','Only same-pattern movements compatible with your equipment are shown. Do not self-select replacements for painful movements.')}</p>${options.map(x=>`<div class="log-row"><div><strong>${esc(tr(x.fa,x.en))}</strong><small>${esc(tr(x.muscleFa,x.muscleEn))}</small></div><button class="btn small" data-action="replace-exercise" data-old="${oldId}" data-new="${x.id}" data-day="${dayIndex===null?'':dayIndex}">${tr('انتخاب','Select')}</button></div>`).join('')||`<div class="tiny">${tr('جایگزین سازگار دیگری پیدا نشد.','No compatible alternative found.')}</div>`}`);
}

function renderTraining(){
  const filters=['all','chest','back','shoulders','legs','glutes','arms','core','cardio','corrective','pelvis','neck','scapula'];
  const list=EXERCISES.filter(x=>{
    if(exerciseFilter==='all') return true;
    if(exerciseFilter==='corrective') return !!x.corrective || x.group==='corrective';
    if(['pelvis','neck','scapula'].includes(exerciseFilter)) return !!x.focus?.includes(exerciseFilter);
    if(exerciseFilter==='chest') return x.group==='chest'||x.group==='push';
    if(exerciseFilter==='back') return x.group==='back'||x.group==='pull';
    if(exerciseFilter==='legs') return x.group==='legs';
    return x.group===exerciseFilter;
  });
  const active=state.activeWorkout;
  const plan=state.trainingPlan;
  const planHtml=plan?`<section class="card"><div class="section-title" style="margin-top:0">${t('weeklyPlan')} <span class="pill">${plan.days.length} ${tr('روز','days')}</span></div>${plan.days.map((d,i)=>`<div class="plan-day"><div class="plan-day-head"><div><strong>${t('day')} ${fmt(i+1)} · ${esc(tr(d.nameFa,d.nameEn))}</strong><small>${esc(tr(d.focusFa,d.focusEn))}${d.cardioMinutes?` · ${d.cardioMinutes} ${t('minutes')}`:''}</small></div><button class="btn small" data-action="start-plan-day" data-day-index="${i}">${t('startPlanDay')}</button></div><div class="plan-ex-list">${d.items.map(it=>{const ex=EXERCISES.find(e=>e.id===it.exerciseId);return ex?`<div class="plan-ex-row"><img src="assets/exercises/${ex.image}" alt="${esc(tr(ex.fa,ex.en))}"><span><b>${esc(tr(ex.fa,ex.en))}</b><small>${it.sets} × ${it.reps}</small></span><button class="icon-mini" title="${tr('جایگزینی','Replace')}" data-action="swap-plan-exercise" data-day="${i}" data-id="${it.exerciseId}">⇄</button></div>`:'';}).join('')}</div></div>`).join('')}<button class="btn ghost small" style="margin-top:10px" data-action="generate-plan">${t('regeneratePlan')}</button><p class="tiny">${t('planNote')} ${t('equipmentNote')}</p>${plan.setsAdjusted?`<div class="notice info">${tr('بر اساس نشانه‌های ریکاوری یا عملکرد ثبت‌شده، تعداد ست بعضی حرکات محافظه‌کارانه تنظیم شده است. اگر خستگی ادامه دارد، استراحت و بررسی علت را در اولویت بگذار.','Some exercise sets were conservatively adjusted using recovery or recent-performance signals. If fatigue persists, prioritize rest and investigating the cause.')}</div>`:''}${plan.postureBlockEnabled?`<div class="notice info">${t('postureBlockIncluded')}</div>`:(state.profile.postureGoals?.length?`<div class="notice">${t('postureHoldNote')}</div>`:'')}</section>`:`<section class="card"><div class="section-title" style="margin-top:0">${t('weeklyPlan')}</div><p class="muted" style="font-size:11px;line-height:1.8">${tr('پس از تکمیل پروفایل، یک برنامه آغازین بر اساس روزهای تمرین، سطح و تجهیزاتت می‌سازیم.','Once your profile is complete, build a starter plan based on your training days, experience and equipment.')}</p><button class="btn" data-action="generate-plan">${t('generatePlan')}</button></section>`;
  return `${pageHead(t('trainingTitle'),t('trainingSub'),'STRENGTH / CONDITIONING')}
    ${planHtml}
    ${recoveryMarkup()}
    ${weeklyVolumeMarkup()}
    <div class="notice info">${tr('راهنمای شدت: بیشتر ست‌های کاری را با حدود ۱ تا ۳ تکرار ذخیره (RIR) تمام کن. وقتی تمام ست‌ها به سقف بازه تکرار با فرم مناسب و RIR حداقل ۲ رسیدند، جلسه بعد افزایش کوچک وزنه را امتحان کن.','Effort guide: finish most working sets with about 1–3 reps in reserve (RIR). When all sets reach the top of the rep range with sound technique and at least 2 RIR, try a small load increase next session.')}</div>
    ${active?`<section class="card"><div class="section-title" style="margin-top:0">${t('activeWorkout')} <span class="pill">${fmt(active.items.length)} ${tr('حرکت','exercises')}</span></div><div class="field"><label>${t('workoutName')}</label><input id="workoutName" value="${esc(active.name)}" /></div>${active.cardioMinutes?`<div class="field"><label>${tr('هوازی تکمیلی (دقیقه)','Additional cardio (minutes)')}</label><input id="workoutCardio" type="number" min="0" value="${safeNum(active.cardioMinutes)}"></div>`:''}${active.items.map((it,i)=>{
      const ex=EXERCISES.find(e=>e.id===it.exerciseId); if(!ex)return '';
      return `<div class="log-row"><div style="display:flex;align-items:center;gap:8px;min-width:0"><img src="assets/exercises/${ex.image}" alt="${esc(tr(ex.fa,ex.en))}" style="width:58px;height:42px;object-fit:cover;border-radius:8px"><div><strong>${esc(tr(ex.fa,ex.en))}</strong><small>${esc(tr(ex.muscleFa,ex.muscleEn))}</small><small class="progression-hint">${esc(progressionHint(it.exerciseId,it.repRange||'8-12'))}</small></div></div><button class="btn danger small" data-action="remove-exercise" data-index="${i}">${t('remove')}</button></div>
        <div class="set-row" style="color:var(--muted)"><span>#</span><span>${t('reps')}</span><span>${t('load')}</span><span>${t('rpe')}</span><span>RIR</span><span></span></div>
        ${it.sets.map((s,j)=>`<div class="set-row"><span>${fmt(j+1)}</span><input aria-label="reps" data-item="${i}" data-set="${j}" data-field="reps" type="number" min="1" value="${safeNum(s.reps,10)}"><input aria-label="load" data-item="${i}" data-set="${j}" data-field="weight" type="number" min="0" step="0.5" value="${safeNum(s.weight)}"><input aria-label="RPE" data-item="${i}" data-set="${j}" data-field="rpe" type="number" min="1" max="10" step="0.5" value="${safeNum(s.rpe,7)}"><input aria-label="RIR" data-item="${i}" data-set="${j}" data-field="rir" type="number" min="0" max="10" step="1" value="${s.rir==null?'2':safeNum(s.rir,2)}"><button class="icon-mini" data-action="remove-set" data-item="${i}" data-set="${j}">×</button></div>`).join('')}
        <div class="inline-actions rest-controls"><button class="btn ghost small" data-action="rest-60">${tr('استراحت ۶۰ ثانیه','Rest 60s')}</button><button class="btn ghost small" data-action="rest-90">${tr('استراحت ۹۰ ثانیه','Rest 90s')}</button><button class="btn ghost small" data-action="rest-120">${tr('استراحت ۱۲۰ ثانیه','Rest 120s')}</button><button class="btn ghost small" data-action="rest-180">${tr('استراحت ۱۸۰ ثانیه','Rest 180s')}</button><button class="btn ghost small" data-action="stop-rest">${tr('توقف','Stop')}</button></div><div id="restTimerDisplay-${i}" class="rest-timer" aria-live="polite">${tr('آماده استراحت','Rest timer ready')}</div><button class="btn ghost small" data-action="add-set" data-index="${i}">＋ ${t('addSet')}</button>`;
    }).join('<hr class="divider">')}
    <div class="inline-actions"><button class="btn" data-action="save-workout">${t('saveWorkout')}</button><button class="btn danger" data-action="cancel-workout">${t('cancelWorkout')}</button></div></section>`:`<div class="card"><div class="section-title" style="margin-top:0">${t('activeWorkout')}</div><p class="muted" style="font-size:11px">${t('noActiveWorkout')}</p><button class="btn" data-action="start-workout">${t('startWorkout')}</button></div>`}
    <div class="section-title">${t('exerciseLibrary')} <small>${fmt(EXERCISES.length)} ${tr('حرکت','movements')}</small></div>
    <div class="field exercise-search"><input id="exerciseSearch" type="search" placeholder="${tr('جست‌وجوی حرکت، عضله یا نام انگلیسی','Search exercise, muscle or English name')}" autocomplete="off"></div>
    <div class="filter-row">${filters.map(f=>`<button class="filter-chip ${exerciseFilter===f?'active':''}" data-filter="${f}">${t(f)}</button>`).join('')}</div>
    <div class="exercise-grid">${list.map(ex=>`<article class="exercise-card" data-search="${esc([ex.fa,ex.en,ex.muscleFa,ex.muscleEn].join(' ').toLowerCase())}"><div class="exercise-card-visual">${exerciseVisualMarkup(ex,true)}</div><div class="exercise-body"><h3>${esc(tr(ex.fa,ex.en))}</h3><div class="exercise-meta"><span>${esc(tr(ex.muscleFa,ex.muscleEn))}</span><span>·</span><span>${t(ex.level)}</span>${ex.corrective?`<span class="pill">${t('correctiveBadge')}</span>`:''}</div><div class="exercise-actions"><button class="btn secondary" data-action="view-exercise" data-id="${ex.id}">${t('viewExercise')}</button><button class="btn ghost" data-action="swap-exercise" data-id="${ex.id}">${tr('جایگزین','Swap')}</button><button class="btn" data-action="add-exercise" data-id="${ex.id}">＋ ${t('add')}</button></div></div></article>`).join('')}</div>
    <div class="notice info">${t('correctiveLibraryNote')}</div>`;
}


function allFoods(){return [...FOOD_PRESETS,...(state.customFoods||[])];}
function pantryFood(id){return allFoods().find(x=>x.id===id);}
function buildPantryMenu(seed=0){
  const target=calcTargets();
  const available=(state.pantry||[]).filter(x=>x.available!==false).map(x=>pantryFood(x.foodId)).filter(f=>f && !['chicken_raw','rice_dry','potato_raw','lentils_dry','egg'].includes(f.id));
  if(!target||available.length<3)return null;
  const proteins=available.filter(x=>x.p>=8&&x.kcal<500);
  const carbs=available.filter(x=>x.c>=15);
  const vegetables=available.filter(x=>x.fiber>=1.5&&x.kcal<=120);
  const fruits=available.filter(x=>x.c>=10&&x.fiber>=1);
  const fats=available.filter(x=>x.f>=8&&x.p<15);
  if(!proteins.length||!carbs.length)return null;
  const pick=(arr,i)=>arr[(i+seed)%arr.length];
  const base=[
    {meal:'breakfast',parts:[[pick(proteins,0),100],[pick(carbs,0),65],...(fruits.length?[[pick(fruits,0),100]]:[])]},
    {meal:'lunch',parts:[[pick(proteins,1),150],[pick(carbs,1),180],...(vegetables.length?[[pick(vegetables,0),150]]:[]),...(fats.length?[[pick(fats,0),8]]:[])]},
    {meal:'snack',parts:[[pick(proteins,2),120],...(fruits.length?[[pick(fruits,1),150]]:[[pick(carbs,0),35]])]},
    {meal:'dinner',parts:[[pick(proteins,3),140],[pick(carbs,2),170],...(vegetables.length?[[pick(vegetables,1),180]]:[])]}
  ];
  const raw=base.flatMap(m=>m.parts).reduce((s,[f,g])=>s+f.kcal*g/100,0);
  const factor=Math.max(.75,Math.min(1.25,target.target/Math.max(1,raw)));
  const meals=base.map(m=>({meal:m.meal,items:m.parts.map(([food,g])=>{const amount=Math.max(5,Math.round(g*factor/5)*5),r=amount/100;return {id:food.id,name:tr(food.fa,food.en),amount,kcal:food.kcal*r,p:food.p*r,c:food.c*r,f:food.f*r,fiber:safeNum(food.fiber)*r,state:food.state||'unspecified',source:food.source||'Generic estimate',micros:Object.fromEntries(Object.entries(food.micros||{}).map(([k,v])=>[k,v*r]))};})}));
  const totals=meals.flatMap(m=>m.items).reduce((a,x)=>({kcal:a.kcal+x.kcal,p:a.p+x.p,c:a.c+x.c,f:a.f+x.f,fiber:a.fiber+x.fiber}),{kcal:0,p:0,c:0,f:0,fiber:0});
  return {meals,totals,target,generatedAt:new Date().toISOString(),source:'pantry',portionScale:factor};
}
function buildWeeklyMealPlan(){
  const days=[];
  for(let i=0;i<7;i++){
    const daily=buildPantryMenu(i);
    if(!daily)return null;
    days.push({dayIndex:i,meals:daily.meals,totals:daily.totals});
  }
  return {days,createdAt:new Date().toISOString(),source:'pantry-weekly',target:calcTargets()};
}
function recalcMealItem(item){
  const food=pantryFood(item.id);if(!food)return item;
  const ratio=safeNum(item.amount,100)/100;
  return {...item,kcal:food.kcal*ratio,p:food.p*ratio,c:food.c*ratio,f:food.f*ratio,fiber:safeNum(food.fiber)*ratio,micros:Object.fromEntries(Object.entries(food.micros||{}).map(([k,v])=>[k,v*ratio]))};
}
function weeklyDayTotals(day){return day.meals.flatMap(m=>m.items).reduce((a,x)=>({kcal:a.kcal+safeNum(x.kcal),p:a.p+safeNum(x.p),c:a.c+safeNum(x.c),f:a.f+safeNum(x.f),fiber:a.fiber+safeNum(x.fiber)}),{kcal:0,p:0,c:0,f:0,fiber:0});}

function addPantryFood(form){
  const fd=new FormData(form),id=String(fd.get('foodId')||'');
  if(!pantryFood(id)){showToast(tr('یک ماده غذایی معتبر انتخاب کن','Choose a valid ingredient'));return;}
  if(state.pantry.some(x=>x.foodId===id)){showToast(tr('این ماده در فهرستت هست','Already in your pantry'));return;}
  state.pantry.push({id:uid(),foodId:id,available:true,createdAt:new Date().toISOString()});
  state.generatedMealPlan=null;state.weeklyMealPlan=null;saveState();render();showToast(tr('به مواد اولیه اضافه شد','Added to your ingredients'));
}
function addCustomFood(form){
  const fd=new FormData(form),name=String(fd.get('name')||'').trim();
  if(!name)return;
  const food={id:'custom_'+uid(),fa:name,en:name,kcal:safeNum(fd.get('kcal')),p:safeNum(fd.get('p')),c:safeNum(fd.get('c')),f:safeNum(fd.get('f')),fiber:safeNum(fd.get('fiber')),unit:100,custom:true,state:'unspecified',source:'User-entered package label'};
  if(food.kcal<0||food.p<0||food.c<0||food.f<0||food.fiber<0)return;
  state.customFoods.push(food);state.pantry.push({id:uid(),foodId:food.id,available:true,createdAt:new Date().toISOString()});state.generatedMealPlan=null;state.weeklyMealPlan=null;saveState();render();showToast(tr('ماده غذایی ذخیره و به مواد اولیه اضافه شد','Custom food saved to your ingredients'));
}
function fatigueAdvisory(){
  const recent=state.journals.filter(x=>(Date.now()-new Date(x.date+'T12:00:00').getTime())/86400000<=4).slice(-3);
  if(recent.length<3)return '';
  const avg=k=>recent.reduce((s,x)=>s+safeNum(x[k],5),0)/recent.length;
  if((avg('energy')<=3.5&&avg('soreness')>=6)||(avg('energy')<=3.5&&avg('stress')>=7)||(avg('soreness')>=7&&avg('stress')>=7))
    return `<div class="notice info"><b>${tr('نشانه‌های احتمالی خستگی تجمعی','Possible accumulated fatigue')}</b><br>${tr('در ثبت‌های اخیر نشانه‌هایی از انرژی پایین و/یا کوفتگی و استرس بالا دیده می‌شود. جلسه بعدی را سبک‌تر کن یا استراحت را در نظر بگیر؛ این هشدار تشخیص پزشکی یا دستور خودکار برای Deload نیست.','Recent check-ins suggest low energy and/or elevated soreness or stress. Consider an easier session or rest; this is not a diagnosis or automatic deload prescription.')}</div>`;
  return '';
}

function renderFood(){
  selectedFoodPreset=null;
  const totals=todayFoodTotals(), target=calcTargets(), items=todayItems(state.foods);
  return `${pageHead(t('foodTitle'),t('foodSub'),'NUTRITION / MACROS')}
    <section class="card"><div class="section-title" style="margin-top:0">${t('dailyTotals')}</div><div class="stat-value">${fmt(totals.kcal)} <small class="tiny">kcal</small></div><div class="macro-bar"><div class="macro-item"><b>${fmt(totals.p)}g</b><span>${t('protein')}</span></div><div class="macro-item"><b>${fmt(totals.c)}g</b><span>${t('carbs')}</span></div><div class="macro-item"><b>${fmt(totals.f)}g</b><span>${t('fat')}</span></div><div class="macro-item"><b>${fmt(totals.fiber,1)}g</b><span>${tr('فیبر','Fiber')}</span></div></div>${target?`<div class="progress-track"><div class="progress-fill" style="width:${Math.min(100,totals.kcal/target.target*100)}%"></div></div><div class="tiny">${t('targetKcal')}: ${fmt(target.target)} · ${t('targetProtein')}: ${fmt(target.protein)}g · ${tr('چربی','Fat')}: ${fmt(target.fat)}g · ${tr('کربوهیدرات','Carbs')}: ${fmt(target.carbs)}g · ${tr('فیبر','Fiber')}: ${fmt(target.fiber)}g</div>${target.trend?`<div class="notice info">${tr('روند وزن','Weight trend')}: ${fmt(target.trend.weeklyPct,2)}٪ در هفته طی ${target.trend.days} روز. ${tr('این روند برای بازبینی هدف کالری است، نه تغییر خودکار آن.','Use this trend to review the calorie target; it does not change it automatically.')}</div>`:''}`:`<div class="notice">${t('needFields')} <button class="btn small" data-action="profile">${t('editProfile')}</button></div>`}</section>
    ${(()=>{const micro=todayMicroTotals(),names={sodium:tr('سدیم','Sodium'),potassium:tr('پتاسیم','Potassium'),calcium:tr('کلسیم','Calcium'),iron:tr('آهن','Iron'),magnesium:tr('منیزیم','Magnesium'),zinc:tr('روی','Zinc'),b12:'B12',folate:tr('فولات','Folate'),vitc:'Vitamin C',vitd:'Vitamin D',vitE:'Vitamin E'};const any=Object.values(micro).some(v=>v>0);return `<details class="micro-details"><summary>${tr('ریز‌مغذی‌های ثبت‌شده امروز','Micronutrients logged today')}</summary>${any?Object.entries(micro).filter(([k,v])=>v>0).map(([k,v])=>`<div class="food-row"><span>${names[k]}</span><b>${fmt(v,2)} ${['b12','folate','vitd'].includes(k)?'µg':'mg'}</b></div>`).join(''):`<p class="tiny">${tr('برای این اقلام هنوز داده ریزمغذی ثبت نشده است. اعداد فقط از موارد دارای داده جمع می‌شوند.','No micronutrient data has been logged yet. Only foods with available values contribute.')}</p>`}</details>`})()}
    ${(()=>{const menu=buildSuggestedMenu();return menu?`<div class="section-title">${t('sampleMenuTitle')} <small>${fmt(menu.totals.kcal)} kcal</small></div><section class="card"><p class="tiny">${t('sampleMenuIntro')}</p>${menu.meals.map(m=>`<div class="section-title" style="font-size:11px;margin:12px 0 4px">${t(m.meal)}</div>${m.items.map(x=>`<div class="food-row"><div><strong>${esc(x.name)}</strong><small>${fmt(x.amount)} g · P ${fmt(x.p,1)} g · C ${fmt(x.c,1)} g · F ${fmt(x.f,1)} g · Fib ${fmt(x.fiber,1)} g</small></div><b class="food-kcal">${fmt(x.kcal)} kcal</b></div>`).join('')}`).join('')}<div class="macro-bar"><div class="macro-item"><b>${fmt(menu.totals.p,1)} g</b><span>${t('protein')}</span></div><div class="macro-item"><b>${fmt(menu.totals.c,1)} g</b><span>${t('carbs')}</span></div><div class="macro-item"><b>${fmt(menu.totals.f,1)} g</b><span>${t('fat')}</span></div><div class="macro-item"><b>${fmt(menu.totals.fiber,1)} g</b><span>${tr('فیبر','Fiber')}</span></div></div><div class="notice info">${t('sampleMenuNote')}</div><button class="btn block" data-action="add-suggested-menu">${t('addSuggestedMenu')}</button></section>`:`<div class="notice info">${t('needFields')} <button class="btn small" data-action="profile">${t('editProfile')}</button></div>`})()}
    <div class="section-title">${tr('مواد اولیه در دسترس من','My available ingredients')}</div>
    <section class="card"><p class="tiny">${tr('مواد غذایی‌ای را که معمولاً می‌توانی تهیه کنی اضافه کن. پیشنهاد غذایی فقط از همین فهرست انتخاب می‌کند؛ مقدارها تخمینی‌اند و باید با برچسب محصول و نیاز واقعی تنظیم شوند.','Add foods you can usually buy. The meal suggestion uses this list; portions are estimates and should be checked against package labels and your needs.')}</p>
      <form id="pantryForm"><div class="field"><label>${tr('انتخاب ماده غذایی','Choose ingredient')}</label><select name="foodId" required><option value="">—</option>${allFoods().map(f=>`<option value="${f.id}">${esc(tr(f.fa,f.en))}</option>`).join('')}</select></div><button class="btn secondary block" type="submit">＋ ${tr('افزودن به فهرست مواد اولیه','Add ingredient')}</button></form>
      <details style="margin-top:12px"><summary class="tiny">${tr('ماده غذایی جدید با اطلاعات برچسب محصول','Add a custom food using its nutrition label')}</summary><form id="customIngredientForm" style="margin-top:10px"><div class="field"><label>${tr('نام ماده غذایی','Food name')}</label><input name="name" required maxlength="60"></div><div class="form-grid"><div class="field"><label>kcal / 100g</label><input name="kcal" type="number" min="0" step=".1" required></div><div class="field"><label>P / 100g</label><input name="p" type="number" min="0" step=".1" required></div><div class="field"><label>C / 100g</label><input name="c" type="number" min="0" step=".1" required></div><div class="field"><label>F / 100g</label><input name="f" type="number" min="0" step=".1" required></div><div class="field"><label>Fiber / 100g</label><input name="fiber" type="number" min="0" step=".1" value="0"></div></div><button class="btn block" type="submit">${tr('ذخیره ماده غذایی','Save custom food')}</button></form></details>
      ${state.pantry?.length?`<div class="pantry-chips">${state.pantry.map(x=>{const f=pantryFood(x.foodId);return f?`<span class="pill">${esc(tr(f.fa,f.en))}<button type="button" class="chip-x" data-action="remove-pantry" data-id="${x.id}" aria-label="${tr('حذف','Remove')}">×</button></span>`:''}).join('')}</div>`:`<div class="tiny">${tr('هنوز ماده‌ای انتخاب نکرده‌ای.','No ingredients added yet.')}</div>`}
      <button class="btn block" style="margin-top:12px" data-action="generate-pantry-menu" ${state.pantry?.length<3?'disabled':''}>${tr('ساخت برنامه غذایی با مواد من','Build my meal plan')}</button>
    </section>
    ${state.generatedMealPlan?.source==='pantry'?`<div class="section-title">${tr('برنامه پیشنهادی بر اساس مواد اولیه','Meal plan from my ingredients')}</div><section class="card"><div class="tiny">${tr('این پیشنهاد اولیه است؛ ترکیب و مقدار غذاها را با اشتها، دسترسی و اطلاعات برچسب محصول تنظیم کن.','This is a starting suggestion; adjust food combinations and portions to appetite, availability and package labels.')}</div>${state.generatedMealPlan.meals.map(m=>`<div class="section-title" style="font-size:12px">${t(m.meal)}</div>${m.items.map(x=>`<div class="food-row"><div><strong>${esc(x.name)}</strong><small>${fmt(x.amount)} g · P ${fmt(x.p,1)} · C ${fmt(x.c,1)} · F ${fmt(x.f,1)}</small></div><b>${fmt(x.kcal)} kcal</b></div>`).join('')}`).join('')}<div class="macro-bar"><div class="macro-item"><b>${fmt(state.generatedMealPlan.totals.kcal)}</b><span>kcal</span></div><div class="macro-item"><b>${fmt(state.generatedMealPlan.totals.p,1)}g</b><span>${t('protein')}</span></div><div class="macro-item"><b>${fmt(state.generatedMealPlan.totals.c,1)}g</b><span>${t('carbs')}</span></div><div class="macro-item"><b>${fmt(state.generatedMealPlan.totals.f,1)}g</b><span>${t('fat')}</span></div></div><button class="btn block" data-action="log-pantry-menu">${tr('ثبت این برنامه در تغذیه امروز','Log this plan today')}</button><button class="btn ghost block" data-action="generate-pantry-menu">${tr('ساخت پیشنهاد دیگر','Generate another suggestion')}</button></section>`:''}
    <div class="section-title">${tr('منوی هفتگی قابل تنظیم','Customisable weekly menu')}</div>
    <section class="card"><p class="tiny">${tr('منوی هفتگی از مواد انتخاب‌شده ساخته می‌شود. مقدار هر قلم را می‌توانی تغییر بدهی؛ محاسبات با تغییر مقدار به‌روزرسانی می‌شوند. این پیشنهاد جایگزین برنامه درمانی یا رژیم تخصصی نیست.','A seven-day menu is generated from your selected ingredients. Edit gram amounts and nutrition totals update. This is not a therapeutic diet.')}</p><button class="btn block" data-action="generate-weekly-menu" ${state.pantry?.length<3?'disabled':''}>${tr('ساخت منوی ۷ روزه','Generate 7-day menu')}</button>
    ${state.weeklyMealPlan?.days?state.weeklyMealPlan.days.map((d,di)=>`<details class="weekly-day" ${di===0||state.weeklyMealPlan.openDay===di?'open':''}><summary>${tr('روز','Day')} ${fmt(di+1)} · ${fmt(weeklyDayTotals(d).kcal)} kcal · P ${fmt(weeklyDayTotals(d).p,1)}g</summary>${d.meals.map((m,mi)=>`<div class="section-title" style="font-size:12px">${t(m.meal)}</div>${m.items.map((x,xi)=>`<div class="food-row"><div style="flex:1"><strong>${esc(x.name)}</strong><small>${fmt(x.kcal)} kcal · P ${fmt(x.p,1)}g · Fib ${fmt(x.fiber,1)}g${x.micros?.potassium?` · K ${fmt(x.micros.potassium)}mg`:''}</small></div><label class="weekly-amount"><input type="number" min="0" step="5" value="${safeNum(x.amount)}" data-week-amount data-day="${di}" data-meal="${mi}" data-item="${xi}"> g</label></div>`).join('')}`).join('')}<div class="macro-bar"><div class="macro-item"><b>${fmt(weeklyDayTotals(d).kcal)}</b><span>kcal</span></div><div class="macro-item"><b>${fmt(weeklyDayTotals(d).p,1)}g</b><span>P</span></div><div class="macro-item"><b>${fmt(weeklyDayTotals(d).c,1)}g</b><span>C</span></div><div class="macro-item"><b>${fmt(weeklyDayTotals(d).fiber,1)}g</b><span>Fib</span></div></div><button class="btn secondary block" data-action="log-weekly-day" data-day="${di}">${tr('ثبت این روز در تغذیه امروز','Log this day to today')}</button></details>`).join(''):''}</section>
    <div class="section-title">${t('addFood')}</div><section class="card"><form id="foodForm"><div class="field"><label>${t('searchPreset')}</label><select id="foodPreset"><option value="">—</option>${allFoods().map(f=>`<option value="${f.id}">${esc(tr(f.fa,f.en))}</option>`).join('')}</select></div><div class="form-grid"><div class="field"><label>${t('foodName')}</label><input name="name" id="foodName" required placeholder="${t('foodName')}"></div><div class="field"><label>${t('meal')}</label><select name="meal"><option value="breakfast">${t('breakfast')}</option><option value="lunch">${t('lunch')}</option><option value="dinner">${t('dinner')}</option><option value="snack">${t('snack')}</option></select></div><div class="field"><label>${t('amount')}</label><input name="amount" id="foodAmount" type="number" min="1" value="100"></div><div class="field"><label>${t('kcal')}</label><input name="kcal" id="foodKcal" type="number" min="0" step="0.1" required></div><div class="field"><label>${t('protein')} (g)</label><input name="p" id="foodP" type="number" min="0" step="0.1" value="0"></div><div class="field"><label>${t('carbs')} (g)</label><input name="c" id="foodC" type="number" min="0" step="0.1" value="0"></div><div class="field"><label>${t('fat')} (g)</label><input name="f" id="foodF" type="number" min="0" step="0.1" value="0"></div><div class="field"><label>${tr('فیبر (g)','Fiber (g)')}</label><input name="fiber" id="foodFiber" type="number" min="0" step="0.1" value="0"></div><div class="field"><label>${tr('وضعیت وزن','Weighing state')}</label><select name="foodState" id="foodState"><option value="unspecified">${tr('نامشخص','Unspecified')}</option><option value="raw">${tr('خام','Raw')}</option><option value="cooked">${tr('پخته','Cooked')}</option></select></div><input type="hidden" name="foodSource" id="foodSource" value="Manual entry"></div><details class="micro-details"><summary>${tr('ریز‌مغذی‌ها (در صورت داشتن منبع)','Micronutrients (if known)')}</summary><div class="form-grid">${[['sodium','سدیم mg','Sodium mg'],['potassium','پتاسیم mg','Potassium mg'],['calcium','کلسیم mg','Calcium mg'],['iron','آهن mg','Iron mg'],['magnesium','منیزیم mg','Magnesium mg'],['zinc','روی mg','Zinc mg'],['b12','B12 µg','B12 µg'],['folate','فولات µg','Folate µg'],['vitc','ویتامین C mg','Vitamin C mg'],['vitd','ویتامین D µg','Vitamin D µg'],['vitE','ویتامین E mg','Vitamin E mg']].map(([k,fa,en])=>`<div class="field"><label>${tr(fa,en)}</label><input id="micro_${k}" name="${k}" type="number" min="0" step="0.01" value="0"></div>`).join('')}</div></details><button class="btn block" type="submit">＋ ${t('addFood')}</button></form></section>
    <div class="section-title">${t('foodLog')} <small>${fmt(items.length)} ${tr('مورد','items')}</small></div>
    ${items.length?`<section class="card">${items.map(x=>`<div class="food-row"><div><strong>${esc(x.name)}</strong><small>${t(x.meal)} · ${fmt(x.amount)}g · ${x.foodState==='raw'?tr('خام','raw'):x.foodState==='cooked'?tr('پخته','cooked'):''} · P ${fmt(x.p,1)}g · C ${fmt(x.c,1)}g · F ${fmt(x.f,1)}g · Fib ${fmt(x.fiber,1)}g${x.micros?.potassium?` · K ${fmt(x.micros.potassium)}mg`:''}</small></div><div style="display:flex;align-items:center;gap:8px"><b class="food-kcal">${fmt(x.kcal)}</b><button class="icon-mini" data-action="delete-food" data-id="${x.id}">×</button></div></div>`).join('')}</section>`:emptyState('◒',t('noFood'),t('foodSub'))}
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
    <div class="section-title">${tr('عملکرد تمرینی','Training performance')}</div>
    ${(()=>{const vol=weeklyMuscleVolume();const labels={chest:tr('سینه','Chest'),back:tr('پشت','Back'),shoulders:tr('سرشانه','Shoulders'),legs:tr('پا','Legs'),glutes:tr('باسن','Glutes'),arms:tr('بازو','Arms'),core:tr('میان‌تنه','Core')};const max=Math.max(1,...Object.values(vol));const prs=[];for(const w of [...state.workouts].sort((a,b)=>b.date.localeCompare(a.date))){for(const it of w.items||[]){const ex=EXERCISES.find(x=>x.id===it.exerciseId);const top=Math.max(0,...(it.sets||[]).map(s=>safeNum(s.weight)));if(ex&&top>0&&!prs.some(p=>p.id===it.exerciseId))prs.push({id:it.exerciseId,name:tr(ex.fa,ex.en),weight:top});}}return `<section class="card"><div class="tiny">${tr('ست‌های ثبت‌شده در ۷ روز اخیر؛ ست‌های چندمفصلی ممکن است در بیش از یک گروه شمرده شوند.','Logged sets in the last 7 days; compound sets may count toward more than one muscle group.')}</div>${Object.entries(vol).map(([k,v])=>`<div class="volume-row"><span>${labels[k]}</span><div class="volume-track"><i style="width:${Math.round(v/max*100)}%"></i></div><b>${v}</b></div>`).join('')}<div class="section-title">${tr('بیشترین وزنه ثبت‌شده اخیر','Recent top logged loads')}</div>${prs.slice(0,6).map(p=>`<div class="food-row"><span>${esc(p.name)}</span><b>${fmt(p.weight,1)} kg</b></div>`).join('')||`<div class="tiny">${tr('پس از ثبت چند جلسه تمرین، این بخش تکمیل می‌شود.','This section fills in after you log a few workouts.')}</div>`}</section>`})()}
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
  const profile={age:p.age||null,sex:p.sex||null,height_cm:p.height||null,current_weight_kg:p.weight||null,target_weight_kg:p.targetWeight||null,goal:p.goal||null,training_days_per_week:p.trainingDays||null,session_length_min:p.sessionLength||null,experience:p.experience||null,activity:p.activity||null,limitations:p.limitations||null,diet_preferences:p.dietPrefs||null,posture_focus:p.postureGoals||[],posture_safety_screen:p.postureSafety||'not_checked',posture_symptoms:p.postureSymptoms||null};
  const totals=todayFoodTotals();
  return `${state.lang==='fa'?'تو مربی ورزشی و تغذیه مبتنی بر شواهد هستی. بر اساس داده‌های زیر پاسخ شخصی، محتاطانه و عملی بده. اطلاعات ثبت‌نشده را حدس نزن. در مورد درد، بیماری یا علائم هشدار تشخیص نده و در صورت نیاز ارجاع بده. نگرانی‌های لگن، قوس کمر، گردن و کتف را فقط به‌عنوان گزارش کاربر در نظر بگیر؛ درمان یا اصلاح ساختاری وعده نده، دامنه بدون درد پیشنهاد کن و در صورت درد تیرکشنده، بی‌حسی، گزگز، ضعف یا سرگیجه ارزیابی متخصص را توصیه کن. هر تغییر برنامه را با دلیل توضیح بده.':'You are an evidence-informed fitness and nutrition coach. Give cautious, practical, personalised guidance based on the data below. Do not invent missing information. Do not diagnose pain, disease or warning symptoms; recommend qualified care when appropriate. Treat pelvic, lumbar-arch, neck and scapular concerns as user-reported goals, not diagnoses; never promise structural correction, use comfortable ranges, and recommend assessment for radiating pain, numbness, tingling, weakness or dizziness. Explain the reason for any plan change.'}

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

function localCoachReply(question){
  const q=String(question||'').toLowerCase(),r=recoveryAssessment(),target=calcTargets(),week=periodReport(7),trend=weightTrendCalibration();
  const fa=state.lang==='fa';
  if(/درد|بی.?حس|گزگز|سرگیجه|ضعف|گردن|شانه|لگن|pain|numb|tingl|dizz|weak|neck|shoulder|hip/.test(q))return fa?'برای درد یا علائم عصبی نمی‌توانم تشخیص یا نسخه درمانی بدهم. فعلاً حرکت دردزا را متوقف کن و دامنه بدون درد را تحمیل نکن. اگر درد تیرکشنده، بی‌حسی، گزگز، ضعف یا سرگیجه داری، ارزیابی پزشک یا فیزیوتراپیست لازم است.':'I cannot diagnose or prescribe treatment for pain or neurological symptoms. Stop painful movements and do not force range. Radiating pain, numbness, tingling, weakness or dizziness warrants clinician/physio assessment.';
  if(/خست|ریکاور|کوفت|استرس|خواب|fatigue|recover|soreness|stress|sleep/.test(q))return fa?`وضعیت ثبت‌شده ریکاوری: ${r.level==='low'?'پایین':r.level==='watch'?'نیازمند توجه':r.level==='good'?'نسبتاً مناسب':'داده ناکافی'}. میانگین خواب ${r.sleep==null?'ثبت نشده':r.sleep.toFixed(1)+' ساعت'}، انرژی ${r.energy==null?'—':r.energy.toFixed(1)}/10 و کوفتگی ${r.soreness==null?'—':r.soreness.toFixed(1)}/10 است. ${r.level==='low'?'جلسه بعدی را سبک‌تر کن یا استراحت کن؛ اگر خستگی ماندگار است علت را بررسی کن.':'شدت را بر اساس فرم، RIR و روند چند جلسه تنظیم کن؛ یک روز به‌تنهایی مبنای تغییر بزرگ نیست.'}`:`Logged recovery: ${r.level}. Sleep ${r.sleep?.toFixed(1)??'n/a'} h, energy ${r.energy?.toFixed(1)??'n/a'}/10, soreness ${r.soreness?.toFixed(1)??'n/a'}/10. ${r.level==='low'?'Consider an easier session or rest; investigate persistent fatigue.':'Adjust effort using technique, RIR and multi-session trends.'}`;
  if(/وزن|کالری|چربی|لاغر|کاهش|weight|calorie|fat loss|lose/.test(q))return fa?`هدف انرژی فعلی فقط یک تخمین آغازین است: ${target?fmt(target.target)+' کیلوکالری':'هنوز قابل محاسبه نیست'}. ${trend?`روند وزن ${fmt(trend.weeklyPct,2)}٪ در هفته طی ${trend.days} روز است.`:'برای تحلیل روند، وزن را در شرایط مشابه و چند نوبت در هفته ثبت کن.'} کالری را بر اساس یک وزن روزانه تغییر نده؛ میانگین چند هفته و دور کمر را هم ببین.`:`Your starting energy estimate is ${target?fmt(target.target)+' kcal':'not available'}. ${trend?`Weight trend: ${fmt(trend.weeklyPct,2)}%/week over ${trend.days} days.`:'Log weight consistently several times weekly.'} Do not change calories from a single weigh-in; review multi-week averages and waist too.`;
  if(/پروتئین|غذا|رژیم|فیبر|تغذ|protein|food|diet|fibre|fiber|nutrition/.test(q))return fa?`هدف تخمینی پروتئین ${target?fmt(target.protein)+' گرم در روز':'پس از تکمیل پروفایل محاسبه می‌شود'} و هدف فیبر حدود ${target?fmt(target.fiber)+' گرم':'—'} است. میانگین کالری ثبت‌شده ۷ روز اخیر ${week.avgKcal==null?'داده کافی ندارد':fmt(week.avgKcal)+' کیلوکالری'} است. ثبت وزن خام/پخته و استفاده از برچسب محصول دقت را بهتر می‌کند.`:`Estimated protein target: ${target?fmt(target.protein)+' g/day':'complete profile first'}; fibre guide: ${target?fmt(target.fiber)+' g':'—'}. Logged 7-day calorie average: ${week.avgKcal==null?'insufficient data':fmt(week.avgKcal)+' kcal'}. Track raw/cooked state and use package labels.`;
  if(/تمرین|برنامه|وزنه|ست|قدرت|train|workout|program|weight|set|strength/.test(q))return fa?`در ۷ روز اخیر ${week.workouts} جلسه تمرین ثبت شده است. حجم ست هفتگی عضلات در صفحه پیشرفت قابل مشاهده است. بیشتر ست‌ها را با ۱ تا ۳ تکرار ذخیره تمام کن؛ اگر در دو نوبت متوالی افت تکرار یا RIR صفر ثبت شد، افزایش وزنه را متوقف و حجم/ریکاوری را بازبینی کن.`:`You logged ${week.workouts} workouts in 7 days. Weekly set volume is on Progress. Keep most sets around 1–3 RIR; if reps drop or RIR reaches zero across repeated exposures, pause load increases and review recovery/volume.`;
  return fa?'من می‌توانم داده‌های ثبت‌شده درباره تمرین، ریکاوری، وزن و تغذیه را خلاصه کنم. سؤال را مشخص‌تر بپرس؛ مثلاً «چرا ریکاوری‌ام پایین است؟» یا «پروتئین روزانه‌ام چقدر است؟». این مربی محلی و قانون‌محور است، نه مدل زبانی متصل به سرور.':'I can summarise logged training, recovery, weight and nutrition data. Ask a specific question such as “Why is my recovery low?” or “What is my protein target?”. This is a local rules-based coach, not a server-connected language model.';
}
function handleCoachChat(form){const fd=new FormData(form),q=String(fd.get('question')||'').trim();if(!q)return;const answer=localCoachReply(q);state.coachMessages.push({id:uid(),date:todayISO(),question:q,answer});state.coachMessages=state.coachMessages.slice(-30);saveState();render();}

function renderCoach(){
  const notes=[...state.coachNotes].reverse().slice(0,6);
  const localSummary=last7Summary();
  return `${pageHead(t('coachTitle'),t('coachSub'),'AI / PERSONAL CONTEXT')}
    ${recoveryMarkup()}
    ${reportMarkup(7)}
    ${reportMarkup(30)}
    <section class="coach-panel"><div class="eyebrow">FORMA × CHATGPT</div><h2 style="font-size:17px;margin:6px 0 8px">${tr('مربی باید تاریخچه تو را بشناسد','Your coach should know your history')}</h2><p style="font-size:11px;line-height:1.9;color:#bfd0d4">${t('coachHowText')}</p><div class="grid-3" style="margin-top:12px"><div class="macro-item"><b>${fmt(localSummary.workouts.length)}</b><span>${tr('جلسه در ۷ روز','Sessions / 7d')}</span></div><div class="macro-item"><b>${fmt(localSummary.journals.length)}</b><span>${tr('روزنگار','Check-ins')}</span></div><div class="macro-item"><b>${fmt(localSummary.foods.length)}</b><span>${tr('ثبت غذا','Food logs')}</span></div></div></section>
    <div class="section-title">${tr('گفت‌وگو با مربی محلی','Chat with local coach')}</div><section class="card"><p class="tiny">${tr('پاسخ‌ها با قواعد شفاف و داده‌های ذخیره‌شده همین دستگاه تولید می‌شوند؛ برای مدل زبانی واقعی به سرویس پشتیبان امن نیاز است و کلید API نباید داخل مرورگر قرار بگیرد.','Replies use transparent rules and locally stored data. A true language model requires a secure backend; never place an API key in browser code.')}</p><div class="coach-chat">${(state.coachMessages||[]).slice(-8).map(m=>`<div class="chat-user"><b>${tr('تو','You')}</b><p>${esc(m.question)}</p></div><div class="chat-assistant"><b>FORMA</b><p>${esc(m.answer)}</p></div>`).join('')}</div><form id="coachChatForm"><textarea class="coach-input" name="question" placeholder="${t('questionPlaceholder')}" required></textarea><button class="btn block" type="submit">${tr('ارسال سؤال','Send question')}</button></form></section><div class="section-title">${t('yourQuestion')}</div><textarea class="coach-input" id="coachQuestion" placeholder="${t('questionPlaceholder')}"></textarea><div class="inline-actions" style="margin-top:10px"><button class="btn" data-action="copy-coach">${t('generatePrompt')}</button><button class="btn secondary" data-action="open-chatgpt">${t('openChatGPT')}</button></div>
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
  const recovery=recoveryAssessment();
  const sets=(beginner?2:3);
  const adjustedSets=recovery.level==='low'?Math.max(1,sets-1):sets;
  // Controlled exercise variation: each rebuild rotates among compatible movements,
  // while keeping the same movement pattern and training intent.
  const variantCycle=(safeNum(state.trainingPlan?.variantCycle)+1)%4;
  const chooseVariant=(ids)=>{const valid=ids.filter(id=>{const ex=EXERCISES.find(x=>x.id===id);return exerciseAvailable(ex,equipment);});return valid.length?valid[variantCycle%valid.length]:null;};
  const canMachine=equipment==='gym';
  const canDumbbell=equipment==='gym'||equipment==='homeDumbbells';
  const press=chooseVariant(canMachine?['barbell_bench_press','dumbbell_bench_press','incline_dumbbell_press','machine_chest_press']:canDumbbell?['dumbbell_bench_press','incline_dumbbell_press','pushup']:['pushup']);
  const row=chooseVariant(canMachine?['chest_supported_row','seated_row','single_arm_cable_row']:canDumbbell?['one_arm_dumbbell_row','prone_y_raise']:['prone_y_raise']);
  const squat=chooseVariant(canDumbbell?['goblet_squat','bulgarian_split_squat','squat']:['squat','reverse_lunge']);
  const pull=chooseVariant(canMachine?['lat_pulldown','seated_row','single_arm_cable_row']:canDumbbell?['one_arm_dumbbell_row','prone_y_raise']:['prone_y_raise']);
  const shoulderPress=chooseVariant(canMachine?['machine_shoulder_press','shoulder_press']:canDumbbell?['shoulder_press','pike_pushup']:['pike_pushup']);
  const hipHinge=chooseVariant(canDumbbell?['romanian_deadlift','hip_thrust','glute_bridge']:['glute_bridge','reverse_lunge']);
  const chestAccessory=chooseVariant(canMachine?['cable_chest_fly','pec_deck','pushup']:['pushup','dumbbell_bench_press']);
  const backAccessory=chooseVariant(canMachine?['face_pull','reverse_pec_deck','prone_y_raise']:['prone_y_raise']);
  const legAccessory=chooseVariant(canMachine?['leg_press','leg_extension','bulgarian_split_squat']:canDumbbell?['bulgarian_split_squat','reverse_lunge']:['reverse_lunge']);
  const curl=canDumbbell?'biceps_curl':'prone_y_raise';
  const triceps=canMachine?'triceps_pushdown':(canDumbbell?'overhead_triceps_extension':'pushup');
  const fullA=[['squat',adjustedSets,8,12], [press,adjustedSets,8,12], [pull,adjustedSets,8,12], [hipHinge,adjustedSets,8,12], ['plank',2,20,40]];
  const fullB=[['reverse_lunge',adjustedSets,8,12], [shoulderPress,adjustedSets,8,12], [row,adjustedSets,8,12], [squat,2,10,12], [curl,2,10,15]];
  const upperA=[[press,adjustedSets,8,12],[pull,adjustedSets,8,12],[shoulderPress,2,8,12],[row,2,10,12],[chestAccessory,2,10,15],[backAccessory,2,12,15],[curl,2,10,15],[triceps,2,10,15]];
  const upperB=[[press,2,10,12],[row,adjustedSets,8,12],[shoulderPress,2,10,12],[pull,2,10,12],[backAccessory,2,12,15],[chestAccessory,2,10,12],[curl,2,10,15],[triceps,2,10,15]];
  const lowerA=[[squat,adjustedSets,8,12],[hipHinge,adjustedSets,8,12],[legAccessory,2,10,12],['seated_leg_curl',2,10,12],['plank',2,20,40]];
  const lowerB=[[squat,adjustedSets,10,12],[hipHinge,adjustedSets,8,12],[legAccessory,2,10,12],['standing_calf_raise',2,12,15],['dead_bug',2,8,10]];
  const day=(nameFa,nameEn,focusFa,focusEn,arr,cardioMinutes=0)=>({nameFa,nameEn,focusFa,focusEn,cardioMinutes,items:arr.map(([id,n,min,max])=>({exerciseId:id,sets:adaptiveSetCount(id,n),reps:`${min}-${max}`}))});
  let list=[];
  if(days===2) list=[day('تمام بدن A','Full body A','تمام بدن','Full body',fullA),day('تمام بدن B','Full body B','تمام بدن','Full body',fullB)];
  if(days===3) list=[day('تمام بدن A','Full body A','تمام بدن','Full body',fullA),day('تمام بدن B','Full body B','تمام بدن','Full body',fullB),day('تمام بدن C','Full body C','تمام بدن','Full body',[...fullA.slice(0,3),['reverse_lunge',2,8,12],['plank',2,20,40]])];
  if(days===4) list=[day('بالاتنه A','Upper A','بالاتنه','Upper body',upperA),day('پایین‌تنه A','Lower A','پایین‌تنه','Lower body',lowerA),day('بالاتنه B','Upper B','بالاتنه','Upper body',upperB),day('پایین‌تنه B','Lower B','پایین‌تنه','Lower body',lowerB)];
  if(days===5) list=[day('بالاتنه A','Upper A','بالاتنه','Upper body',upperA),day('پایین‌تنه A','Lower A','پایین‌تنه','Lower body',lowerA),day('هوازی و میان‌تنه','Cardio & core','هوازی متوسط داخل سالن و میان‌تنه','Moderate indoor cardio & core',[['plank',2,20,40]],25),day('بالاتنه B','Upper B','بالاتنه','Upper body',upperB),day('پایین‌تنه B','Lower B','پایین‌تنه','Lower body',lowerB)];
  // Add a small, low-load accessory block only for the posture goals selected in the profile.
  const goals=Array.isArray(state.profile.postureGoals)?state.profile.postureGoals:[];
  const postureBlockEnabled=goals.length>0 && state.profile.postureSafety==='clear';
  if(postureBlockEnabled) list.forEach((d,i)=>{
    const extras=[];
    if(goals.includes('pelvis') && i%2===0) extras.push(['pelvic_tilt',1,8,10]);
    if(goals.includes('scapula') && i%2===1) extras.push(['wall_slide',1,8,10]);
    if(goals.includes('neck') && i%2===0) extras.push(['chin_tuck',1,6,8]);
    d.items.push(...extras.map(([id,n,min,max])=>({exerciseId:id,sets:n,reps:`${min}-${max}`})));
  });
  // Validate every generated exercise against the library and selected equipment.
  const exerciseById=new Map(EXERCISES.map(ex=>[ex.id,ex]));
  list=list.map(d=>({...d,items:d.items.filter(it=>it.exerciseId&&exerciseAvailable(exerciseById.get(it.exerciseId),equipment))})).filter(d=>d.items.length>0);
  if(!list.length){showToast(tr('برای تجهیزات انتخاب‌شده حرکت معتبری پیدا نشد. تجهیزات پروفایل را بررسی کن.','No compatible exercises found. Check your equipment profile.'));return;}
  state.trainingPlan={days:list,variantCycle,generatedAt:new Date().toISOString(),equipment,experience:state.profile.experience,daysPerWeek:list.length,postureBlockEnabled,recoveryAtGeneration:recovery.level,setsAdjusted:recovery.level==='low'||list.some(d=>d.items.some(it=>!exerciseById.get(it.exerciseId)?.corrective&&it.sets<(beginner?2:3))),adaptationNote:recovery.level==='low'?'recovery': 'recent-performance'};
  saveState();render();showToast(t('planCreated'));
}
function startPlanDay(index){
  const day=state.trainingPlan?.days?.[index];if(!day)return;
  if(state.activeWorkout&&!confirm(tr('جلسه فعلی ذخیره نشده است. آن را کنار بگذاریم و جلسه جدید را شروع کنیم؟','The current workout is not saved. Discard it and start this session?')))return;
  state.activeWorkout={id:uid(),date:todayISO(),name:tr(day.nameFa,day.nameEn),cardioMinutes:day.cardioMinutes||0,items:day.items.filter(it=>exerciseAvailable(EXERCISES.find(ex=>ex.id===it.exerciseId),state.profile.equipment||'gym')).map(it=>({exerciseId:it.exerciseId,repRange:it.reps,sets:Array.from({length:it.sets},()=>({reps:Number(String(it.reps).split('-')[0])||10,weight:0,rpe:7,rir:2}))})),startedAt:new Date().toISOString()};
  saveState();render();showToast(t('startWorkout'));
}
function syncWorkoutInputs(){
  if(!state.activeWorkout)return;
  state.activeWorkout.items.forEach((it,i)=>it.sets.forEach((s,j)=>{['reps','weight','rpe','rir'].forEach(field=>{const el=document.querySelector(`[data-item="${i}"][data-set="${j}"][data-field="${field}"]`);if(el)s[field]=safeNum(el.value,s[field]);});}));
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
    <div class="field full posture-settings">
      <div class="section-title" style="margin-top:8px">${t('postureFocus')}</div><p class="tiny">${t('postureDesc')}</p>
      <label class="checkline"><input type="checkbox" name="postureGoals" value="pelvis" ${(p.postureGoals||[]).includes('pelvis')?'checked':''}> ${t('pelvisGoal')}</label>
      <label class="checkline"><input type="checkbox" name="postureGoals" value="scapula" ${(p.postureGoals||[]).includes('scapula')?'checked':''}> ${t('shoulderGoal')}</label>
      <label class="checkline"><input type="checkbox" name="postureGoals" value="neck" ${(p.postureGoals||[]).includes('neck')?'checked':''}> ${t('neckGoal')}</label>
      <div class="notice info">${t('postureCaution')}</div>
      <div class="field"><label>${t('postureSymptomCheck')}</label><select name="postureSafety"><option value="not_checked" ${p.postureSafety==='not_checked'?'selected':''}>—</option><option value="clear" ${p.postureSafety==='clear'?'selected':''}>${t('postureNoSymptoms')}</option><option value="symptoms" ${p.postureSafety==='symptoms'?'selected':''}>${t('postureHasSymptoms')}</option></select></div>
      <div class="field"><label>${t('postureSymptoms')}</label><textarea name="postureSymptoms" placeholder="">${esc(p.postureSymptoms||'')}</textarea></div>
    </div>
    <div class="field full"><label>${t('limitations')}</label><textarea name="limitations">${esc(p.limitations)}</textarea></div>
    <div class="field full"><label>${t('dietPrefs')}</label><textarea name="dietPrefs">${esc(p.dietPrefs)}</textarea></div>
  </div><div class="notice info">${t('profileSummary')}</div><div class="notice">${t('notMedical')}</div><button class="btn block" type="submit">${t('saveProfile')}</button></form>`;
}
function openModal(title,body){document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop" data-action="backdrop-close"><div class="modal" role="dialog" aria-modal="true"><div class="modal-head"><h2>${title}</h2><button class="close-btn" data-action="close-modal">×</button></div>${body}</div></div>`;}
function closeModal(){document.getElementById('modalRoot').innerHTML='';}
function openProfile(){openModal(t('profile'),profileFormHtml());}
function openSettings(){
  const themes=[['midnight',tr('شب تیره','Midnight')],['forest',tr('جنگلی','Forest')],['ocean',tr('اقیانوسی','Ocean')],['light',tr('روشن','Light')]];
  openModal(t('settings'),`<div class="settings-list"><section class="card theme-picker"><div class="section-title" style="margin-top:0">${tr('تم ظاهری','Appearance theme')}</div><p class="tiny">${tr('رنگ‌بندی را هر زمان خواستی تغییر بده؛ انتخابت روی همین دستگاه ذخیره می‌شود.','Change the visual palette any time; your choice is saved on this device.')}</p><div class="theme-options">${themes.map(([id,label])=>`<button class="theme-option ${state.theme===id?'selected':''}" data-action="set-theme" data-theme="${id}"><span class="theme-swatch ${id}"></span><b>${label}</b>${state.theme===id?'<span class="theme-check">✓</span>':''}</button>`).join('')}</div></section><button class="settings-item" data-action="profile"><span><strong>${t('profile')}</strong><small>${t('profileSummary')}</small></span><b>›</b></button><div class="settings-item"><span><strong>${t('language')}</strong><small>${state.lang==='fa'?'فارسی':'English'}</small></span><button class="btn small secondary" data-action="toggle-language">${state.lang==='fa'?'English':'فارسی'}</button></div><div class="settings-item"><span><strong>${t('backup')}</strong><small>${t('privacyText')}</small></span><button class="btn small" data-action="export">${t('exportData')}</button></div><button class="settings-item" data-action="import"><span><strong>${t('importData')}</strong><small>JSON backup</small></span><b>›</b></button><button class="settings-item" data-action="clear-data"><span><strong style="color:var(--red)">${t('clearData')}</strong><small>${t('privacy')}</small></span><b>×</b></button></div><div class="notice info" style="margin-top:12px">${t('privacyText')}</div><div class="tiny">${t('appVersion')} · ${t('dataLocal')} · ${t('offline')}</div><input id="restoreFile" type="file" accept="application/json,.json" hidden>`);
}
function openExercise(ex){
  openModal(esc(tr(ex.fa,ex.en)),`${exerciseVisualMarkup(ex,false)}<div class="pill">${t(ex.level)} · ${t(ex.equipment)}${ex.corrective?` · ${t('correctiveBadge')}`:''}</div><div class="section-title">${t('muscles')}</div><p style="font-size:12px;color:var(--muted)">${esc(tr(ex.muscleFa,ex.muscleEn))}</p><div class="section-title">${t('howTo')}</div><p style="font-size:12px;line-height:2;color:#c5d4d8">${esc(tr(ex.faDesc,ex.enDesc))}</p>${ex.doseFa?`<div class="section-title">${t('dose')}</div><p style="font-size:12px;color:var(--mint)">${esc(tr(ex.doseFa,ex.doseEn))}</p>`:''}${ex.cautionFa?`<div class="notice">${t('safety')}: ${esc(tr(ex.cautionFa,ex.cautionEn))}</div>`:''}${ex.corrective?`<div class="notice info">${t('postureCaution')}</div>`:''}<div class="notice info">${tr('نقشه عضلات، نمایش شماتیک نواحی هدف است و جزئیات آناتومیک پزشکی محسوب نمی‌شود.','The muscle map is a schematic guide to target regions, not a medical anatomical reference.')}</div><button class="btn block" style="margin-top:14px" data-action="add-exercise" data-id="${ex.id}">${t('addExercise')}</button>`);
}

function startRestTimer(seconds){
  if(restTimerHandle)clearInterval(restTimerHandle);
  restEndsAt=Date.now()+seconds*1000;
  const update=()=>{const left=Math.max(0,Math.ceil((restEndsAt-Date.now())/1000));const els=document.querySelectorAll('[id^="restTimerDisplay-"]');els.forEach(el=>el.textContent=`${tr('زمان استراحت','Rest')}: ${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`);if(left<=0){clearInterval(restTimerHandle);restTimerHandle=null;showToast(tr('زمان استراحت تمام شد','Rest period complete'));}};
  update();restTimerHandle=setInterval(update,250);
}
function stopRestTimer(){if(restTimerHandle)clearInterval(restTimerHandle);restTimerHandle=null;restEndsAt=0;const els=document.querySelectorAll('[id^="restTimerDisplay-"]');els.forEach(el=>el.textContent=tr('تایمر متوقف شد','Timer stopped'));}
function startWorkout(){state.activeWorkout={id:uid(),date:todayISO(),name:tr('جلسه تمرین','Workout session'),items:[],startedAt:new Date().toISOString()};saveState();render();}
function addExercise(id){if(!state.activeWorkout) startWorkout();if(state.activeWorkout.items.some(x=>x.exerciseId===id)){showToast(tr('این حرکت در جلسه هست','Exercise already in this workout'));closeModal();return;}state.activeWorkout.items.push({exerciseId:id,repRange:'8-12',sets:[{reps:10,weight:0,rpe:7,rir:2},{reps:10,weight:0,rpe:7,rir:2},{reps:10,weight:0,rpe:7,rir:2}]});saveState();closeModal();state.page='training';render();showToast(t('saved'));}
function saveWorkout(){
  if(!state.activeWorkout||!state.activeWorkout.items.length){showToast(t('noExercise'));return;}
  const name=document.getElementById('workoutName')?.value||state.activeWorkout.name;
  const items=state.activeWorkout.items.map((it,i)=>({exerciseId:it.exerciseId,repRange:it.repRange||'8-12',sets:it.sets.map((s,j)=>{const find=(field)=>document.querySelector(`[data-item="${i}"][data-set="${j}"][data-field="${field}"]`);return {reps:safeNum(find('reps')?.value,s.reps),weight:safeNum(find('weight')?.value,s.weight),rpe:safeNum(find('rpe')?.value,s.rpe),rir:safeNum(find('rir')?.value,s.rir??2)};})}));
  state.workouts.push({id:uid(),date:todayISO(),name,items,cardioMinutes:safeNum(document.getElementById('workoutCardio')?.value,state.activeWorkout.cardioMinutes||0),durationMin:safeNum(state.profile.sessionLength)});state.activeWorkout=null;saveState();render();showToast(t('workoutSaved'));
}

function handleProfileSubmit(form){const fd=new FormData(form);const previous={trainingDays:state.profile.trainingDays,experience:state.profile.experience,equipment:state.profile.equipment,postureGoals:JSON.stringify(state.profile.postureGoals||[])};for(const [k,v] of fd.entries())if(k!=='postureGoals')state.profile[k]=String(v).trim();state.profile.postureGoals=fd.getAll('postureGoals').map(String);if(previous.trainingDays!==state.profile.trainingDays||previous.experience!==state.profile.experience||previous.equipment!==state.profile.equipment||previous.postureGoals!==JSON.stringify(state.profile.postureGoals))state.trainingPlan=null;state.weeklyMealPlan=null;state.generatedMealPlan=null;saveState();closeModal();render();showToast(t('profileSaved'));}
function handleFoodSubmit(form){const fd=new FormData(form);const item={id:uid(),date:todayISO(),name:String(fd.get('name')||''),meal:String(fd.get('meal')||'snack'),amount:safeNum(fd.get('amount'),100),kcal:safeNum(fd.get('kcal')),p:safeNum(fd.get('p')),c:safeNum(fd.get('c')),f:safeNum(fd.get('f')),fiber:safeNum(fd.get('fiber')),foodState:String(fd.get('foodState')||'unspecified'),foodSource:String(fd.get('foodSource')||'Manual entry'),micros:{sodium:safeNum(fd.get('sodium')),potassium:safeNum(fd.get('potassium')),calcium:safeNum(fd.get('calcium')),iron:safeNum(fd.get('iron')),magnesium:safeNum(fd.get('magnesium')),zinc:safeNum(fd.get('zinc')),b12:safeNum(fd.get('b12')),folate:safeNum(fd.get('folate')),vitc:safeNum(fd.get('vitc')),vitd:safeNum(fd.get('vitd')),vitE:safeNum(fd.get('vitE'))}};if(!item.name||item.kcal<0)return;state.foods.push(item);saveState();render();showToast(t('foodAdded'));}
function handleJournalSubmit(form){const fd=new FormData(form);const j={id:todayItems(state.journals)[0]?.id||uid(),date:todayISO()};for(const [k,v] of fd.entries())j[k]=v===''?'':safeNum(v,v);if(!j.steps)j.steps=safeNum(state.stepSession.steps);const idx=state.journals.findIndex(x=>x.date===todayISO());if(idx>=0)state.journals[idx]=j;else state.journals.push(j);saveState();render();showToast(t('journalSaved'));}
function handleMeasurementSubmit(form){const fd=new FormData(form);const m={id:uid()};for(const [k,v] of fd.entries())m[k]=v===''?'':(k==='date'?v:safeNum(v));if(!m.date)m.date=todayISO();if(!m.weight&&!m.waist&&!m.abdomen&&!m.hip){showToast(tr('حداقل یک اندازه وارد کن','Enter at least one measurement'));return;}state.measurements.push(m);if(m.weight)state.profile.weight=m.weight;if(m.waist)state.profile.waist=m.waist;saveState();render();showToast(t('measurementSaved'));}
function handleCoachNote(form){const text=String(new FormData(form).get('note')||'').trim();if(!text)return;state.coachNotes.push({id:uid(),date:todayISO(),text});saveState();render();showToast(t('noteSaved'));}

function applyFoodPreset(id){const f=pantryFood(id);if(!f){selectedFoodPreset=null;const st=document.getElementById('foodState'),src=document.getElementById('foodSource');if(st)st.value='unspecified';if(src)src.value='Manual entry';for(const key of ['sodium','potassium','calcium','iron','magnesium','zinc','b12','folate','vitc','vitd','vitE']){const el=document.getElementById('micro_'+key);if(el)el.value='0';}return;}selectedFoodPreset=f;const amount=safeNum(document.getElementById('foodAmount')?.value,100);document.getElementById('foodName').value=tr(f.fa,f.en);updateFoodPresetAmount(amount);}
function updateFoodPresetAmount(amount){if(!selectedFoodPreset)return;const ratio=safeNum(amount,100)/100;document.getElementById('foodKcal').value=(selectedFoodPreset.kcal*ratio).toFixed(1);document.getElementById('foodP').value=(selectedFoodPreset.p*ratio).toFixed(1);document.getElementById('foodC').value=(selectedFoodPreset.c*ratio).toFixed(1);document.getElementById('foodF').value=(selectedFoodPreset.f*ratio).toFixed(1);document.getElementById('foodFiber').value=(safeNum(selectedFoodPreset.fiber)*ratio).toFixed(1);const stateField=document.getElementById('foodState');if(stateField)stateField.value=selectedFoodPreset.state||'unspecified';const sourceField=document.getElementById('foodSource');if(sourceField)sourceField.value=selectedFoodPreset.source||'Generic estimate';const micro=selectedFoodPreset.micros||{};for(const key of ['sodium','potassium','calcium','iron','magnesium','zinc','b12','folate','vitc','vitd','vitE']){const el=document.getElementById('micro_'+key);if(el)el.value=(safeNum(micro[key])*ratio).toFixed(2);}}
function exportBackup(){const data={app:'FORMA',schema:2,exportedAt:new Date().toISOString(),state};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`forma-backup-${todayISO()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);showToast(t('backupDone'));}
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
  if(action==='rest-60'||action==='rest-90'||action==='rest-120'||action==='rest-180'){startRestTimer(Number(action.split('-')[1]));return;}
  if(action==='stop-rest'){stopRestTimer();return;}
  if(['add-set','remove-set','remove-exercise','start-plan-day','generate-plan'].includes(action))syncWorkoutInputs();
  if(action==='generate-plan'){generateTrainingPlan();return;}
  if(action==='swap-exercise'){openExerciseSwap(btn.dataset.id);return;}
  if(action==='swap-plan-exercise'){openExerciseSwap(btn.dataset.id,safeNum(btn.dataset.day));return;}
  if(action==='replace-exercise'){const oldId=btn.dataset.old,newId=btn.dataset.new,dayRaw=btn.dataset.day;if(dayRaw!==''){const day=state.trainingPlan?.days?.[safeNum(dayRaw)];day?.items.forEach(it=>{if(it.exerciseId===oldId)it.exerciseId=newId;});}else{if(state.activeWorkout?.items)state.activeWorkout.items.forEach(it=>{if(it.exerciseId===oldId)it.exerciseId=newId;});}saveState();closeModal();render();showToast(tr('حرکت جایگزین شد','Exercise replaced'));return;}
  if(action==='start-plan-day'){startPlanDay(safeNum(btn.dataset.dayIndex));return;}
  if(action==='profile'){closeModal();openProfile();return;}
  if(action==='settings'){openSettings();return;}
  if(action==='close-modal'){closeModal();return;}
  if(action==='backdrop-close'&&e.target===btn){closeModal();return;}
  if(action==='set-theme'){const theme=btn.dataset.theme;if(['midnight','forest','ocean','light'].includes(theme)){state.theme=theme;saveState();applyTheme();openSettings();}return;}
  if(action==='toggle-language'){state.lang=state.lang==='fa'?'en':'fa';saveState();closeModal();render();return;}
  if(action==='start-workout'){startWorkout();return;}
  if(action==='add-exercise'){const ex=EXERCISES.find(x=>x.id===btn.dataset.id);if(ex)addExercise(ex.id);return;}
  if(action==='view-exercise'){const ex=EXERCISES.find(x=>x.id===btn.dataset.id);if(ex)openExercise(ex);return;}
  if(action==='save-workout'){stopRestTimer();saveWorkout();return;}
  if(action==='cancel-workout'){stopRestTimer();state.activeWorkout=null;saveState();render();showToast(t('workoutCancelled'));return;}
  if(action==='remove-exercise'){state.activeWorkout?.items.splice(safeNum(btn.dataset.index),1);saveState();render();return;}
  if(action==='add-set'){const it=state.activeWorkout?.items[safeNum(btn.dataset.index)];if(it){it.sets.push({reps:10,weight:0,rpe:7,rir:2});saveState();render();}return;}
  if(action==='remove-set'){const it=state.activeWorkout?.items[safeNum(btn.dataset.item)];it?.sets.splice(safeNum(btn.dataset.set),1);if(it&&it.sets.length===0)it.sets.push({reps:10,weight:0,rpe:7,rir:2});saveState();render();return;}
  if(action==='add-suggested-menu'){
    const menu=buildSuggestedMenu();
    if(!menu){showToast(t('needFields'));openProfile();return;}
    menu.meals.forEach(group=>group.items.forEach(item=>state.foods.push({id:uid(),date:todayISO(),name:item.name,meal:item.meal,amount:item.amount,kcal:item.kcal,p:item.p,c:item.c,f:item.f,fiber:item.fiber})));
    saveState();render();showToast(t('menuAdded'));return;
  }
  if(action==='remove-pantry'){state.pantry=state.pantry.filter(x=>x.id!==btn.dataset.id);state.generatedMealPlan=null;state.weeklyMealPlan=null;saveState();render();return;}
  if(action==='generate-weekly-menu'){const plan=buildWeeklyMealPlan();if(!plan){showToast(tr('برای منوی هفتگی، پروفایل و مواد اولیه مناسب را کامل کن.','Complete your profile and pantry first.'));return;}state.weeklyMealPlan=plan;saveState();render();return;}
  if(action==='log-weekly-day'){const d=state.weeklyMealPlan?.days?.[safeNum(btn.dataset.day)];if(!d)return;d.meals.forEach(m=>m.items.forEach(x=>state.foods.push({id:uid(),date:todayISO(),name:x.name,meal:m.meal,amount:x.amount,kcal:x.kcal,p:x.p,c:x.c,f:x.f,fiber:x.fiber,foodState:pantryFood(x.id)?.state||'unspecified',foodSource:pantryFood(x.id)?.source||'Generic estimate',micros:x.micros||{}})));saveState();render();showToast(tr('روز منو در تغذیه امروز ثبت شد','Day logged to today'));return;}
  if(action==='generate-pantry-menu'){const plan=buildPantryMenu();if(!plan){showToast(tr('برای ساخت برنامه، پروفایل و دست‌کم سه ماده غذایی مناسب لازم است.','Complete your profile and add at least three suitable ingredients.'));return;}state.generatedMealPlan=plan;saveState();render();return;}
  if(action==='log-pantry-menu'){if(!state.generatedMealPlan?.meals){showToast(tr('ابتدا برنامه غذایی بساز','Generate a meal plan first'));return;}state.generatedMealPlan.meals.forEach(m=>m.items.forEach(x=>{state.foods.push({id:uid(),date:todayISO(),name:x.name,meal:m.meal,amount:x.amount,kcal:x.kcal,p:x.p,c:x.c,f:x.f,fiber:x.fiber||0,foodState:x.state||'unspecified',foodSource:x.source||'Generic estimate',micros:x.micros||{}});}));saveState();render();showToast(tr('برنامه در ثبت امروز اضافه شد','Meal plan logged for today'));return;}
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

function onSubmit(e){const form=e.target;if(!form.matches('form'))return;e.preventDefault();if(form.id==='profileForm')handleProfileSubmit(form);else if(form.id==='foodForm')handleFoodSubmit(form);else if(form.id==='pantryForm')addPantryFood(form);else if(form.id==='customIngredientForm')addCustomFood(form);else if(form.id==='journalForm')handleJournalSubmit(form);else if(form.id==='measurementForm')handleMeasurementSubmit(form);else if(form.id==='coachNoteForm')handleCoachNote(form);else if(form.id==='coachChatForm')handleCoachChat(form);}
function onChange(e){if(e.target.id==='foodPreset')applyFoodPreset(e.target.value);if(e.target.matches('[data-week-amount]')){const d=safeNum(e.target.dataset.day),m=safeNum(e.target.dataset.meal),i=safeNum(e.target.dataset.item),item=state.weeklyMealPlan?.days?.[d]?.meals?.[m]?.items?.[i];if(item){item.amount=Math.max(0,safeNum(e.target.value));Object.assign(item,recalcMealItem(item));if(state.weeklyMealPlan)state.weeklyMealPlan.openDay=d;saveState();render();}}if(e.target.id==='restoreFile'&&e.target.files?.[0])importBackup(e.target.files[0]);}
document.addEventListener('input',e=>{if(e.target.id==='foodAmount'&&selectedFoodPreset)updateFoodPresetAmount(e.target.value);if(e.target.id==='exerciseSearch'){const q=e.target.value.trim().toLowerCase();document.querySelectorAll('.exercise-card').forEach(card=>{card.hidden=!!q&&!card.dataset.search.includes(q);});}});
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
