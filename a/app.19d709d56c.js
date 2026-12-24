window.BUILD={"n": "3.6", "t": 1798128090301};window.VERSION=(b=>{const d=new Date(b.t),z=x=>String(x).padStart(2,'0');return b.n+', '+d.getDate()+' '+'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[d.getMonth()]+' '+z(d.getHours())+':'+z(d.getMinutes())})(window.BUILD);
window.FILES={"fig/figure.bin":"a/figure.46f0325c6b.bin","fig/mu-d.webp":"a/mu-d.2f40ba3ca7.webp","fig/mu-l.webp":"a/mu-l.4b493764bc.webp","fig/skin_c.webp":"a/skin_c.2bc60bd1c2.webp","fig/skin_id.png":"a/skin_id.2401645cb8.png","fig/skin_m.webp":"a/skin_m.ba2e00c3a5.webp","fig/skin_n.webp":"a/skin_n.e43adda31f.webp","fig/th-d.webp":"a/th-d.4e3b0f1d09.webp","fig/th-l.webp":"a/th-l.551aec893b.webp","fig/ex/assisted-pullup.bin":"a/assisted-pullup.292ba94fbd.bin","fig/ex/bb-bench.bin":"a/bb-bench.5f66cfde7e.bin","fig/ex/bb-curl.bin":"a/bb-curl.ad76d1a701.bin","fig/ex/bb-press.bin":"a/bb-press.34cd1f16e8.bin","fig/ex/bb-row.bin":"a/bb-row.5927dfa4e8.bin","fig/ex/cable-crunch.bin":"a/cable-crunch.a9337e1fd4.bin","fig/ex/cable-curl.bin":"a/cable-curl.8555389497.bin","fig/ex/cable-fly.bin":"a/cable-fly.eaf8bffcde.bin","fig/ex/cable-lateral.bin":"a/cable-lateral.53686efb54.bin","fig/ex/cable-row.bin":"a/cable-row.d6e7bcfb37.bin","fig/ex/calf-machine.bin":"a/calf-machine.b20cb27cdc.bin","fig/ex/calf-raise.bin":"a/calf-raise.14a2d7906f.bin","fig/ex/db-bench.bin":"a/db-bench.e94723189e.bin","fig/ex/db-lateral.bin":"a/db-lateral.940e7533fe.bin","fig/ex/db-overhead-ext.bin":"a/db-overhead-ext.7e774749d0.bin","fig/ex/db-press.bin":"a/db-press.16b0862175.bin","fig/ex/db-rdl.bin":"a/db-rdl.b8b39e5b8f.bin","fig/ex/db-row.bin":"a/db-row.2324bed7d9.bin","fig/ex/dip.bin":"a/dip.e48881894e.bin","fig/ex/face-pull.bin":"a/face-pull.e65489f068.bin","fig/ex/hammer-curl.bin":"a/hammer-curl.e9f4a65a63.bin","fig/ex/hip-thrust.bin":"a/hip-thrust.9048279439.bin","fig/ex/incline-bb.bin":"a/incline-bb.7aae9c21f3.bin","fig/ex/incline-curl.bin":"a/incline-curl.ee48fb09dc.bin","fig/ex/incline-db.bin":"a/incline-db.d4746b43c8.bin","fig/ex/lat-pulldown.bin":"a/lat-pulldown.7328e75dbe.bin","fig/ex/leg-curl.bin":"a/leg-curl.3f5012f316.bin","fig/ex/leg-extension.bin":"a/leg-extension.664f7a4aef.bin","fig/ex/leg-press.bin":"a/leg-press.d4445fafa9.bin","fig/ex/leg-raise.bin":"a/leg-raise.e996ac08f8.bin","fig/ex/machine-press.bin":"a/machine-press.2b0b6446d8.bin","fig/ex/machine-row.bin":"a/machine-row.1a992957a6.bin","fig/ex/machine-shoulder.bin":"a/machine-shoulder.f793f7ea35.bin","fig/ex/overhead-ext.bin":"a/overhead-ext.99d3cc6201.bin","fig/ex/pec-deck.bin":"a/pec-deck.c1d7e13ae8.bin","fig/ex/plank.bin":"a/plank.ba81b00f9a.bin","fig/ex/pull-up.bin":"a/pull-up.47b64ebdde.bin","fig/ex/push-up.bin":"a/push-up.2f581e9f53.bin","fig/ex/pushdown.bin":"a/pushdown.6481f662a6.bin","fig/ex/rdl.bin":"a/rdl.e9b154d402.bin","fig/ex/rear-fly.bin":"a/rear-fly.f2eb6efc28.bin","fig/ex/rest.bin":"a/rest.37ddb945af.bin","fig/ex/shrug.bin":"a/shrug.b07b7c1b8f.bin","fig/ex/split-squat.bin":"a/split-squat.aebde0e028.bin","fig/ex/squat.bin":"a/squat.67a7f26ba5.bin","lib/zx.js":"a/zx.1af3e82a6b.js","lib/zx.wasm":"a/zx.98354cd653.wasm"};
/* Exercise library. Own names, cues and ratings; no third-party text or media.
   m: muscle share per set (1 = direct, 0.5 = helps, as counted in the volume research)
   w: typical working weight (10 reps, 2 in reserve) as a share of body weight, about one year of training
   len: how much the target is loaded in its stretched position (0-1), stab: stability, jt: joints it stresses */
(function(root){
const E=[];
const x=(id,name,mo,v,eq,m,r,type,w,inc,len,stab,jt,cues,o)=>E.push(Object.assign({id,name,motion:mo,variant:v,eq,m,reps:r,type,w,inc,len,stab,jt,cues},o||{}));
const c='compound',i='isolation';
// chest
x('bb-bench','Barbell Bench Press','bench','bar',['barbell','bench'],{chest:1,triceps:.5,frontDelt:.5},[6,10],c,.68,2.5,.7,.7,['shoulder','wrist'],['Pull your shoulder blades back and down','Lower to the lower chest with control','Drive your feet into the floor']);
x('db-bench','Dumbbell Bench Press','bench','db',['dumbbell','bench'],{chest:1,triceps:.5,frontDelt:.5},[7,12],c,.255,2,.85,.6,['shoulder'],['Let the dumbbells sink beside your chest','Keep your wrists above your elbows','Press up and slightly together'],{hand:1});
x('incline-db','Incline Dumbbell Press','incline','db',['dumbbell','bench'],{chest:1,frontDelt:.5,triceps:.5},[7,12],c,.225,2,.85,.65,['shoulder'],['Set the bench to about 30 to 35 degrees','Elbows about 45 degrees from your body','Pause for a moment in the stretch'],{hand:1,upper:1});
x('incline-bb','Incline Barbell Press','incline','bar',['barbell','bench'],{chest:1,frontDelt:.5,triceps:.5},[6,10],c,.54,2.5,.7,.7,['shoulder','wrist'],['Lower to your upper chest','Keep your shoulder blades pinned','Do not bounce the bar'],{upper:1});
x('machine-press','Machine Chest Press','chestpress','machine',['machine'],{chest:1,triceps:.5,frontDelt:.5},[8,12],c,.62,5,.7,1,[],['Handles at mid chest height','Chest up, shoulders away from your ears','Slow on the way back']);
x('cable-fly','Cable Fly','fly','cable',['cable'],{chest:1,frontDelt:.25},[10,15],i,.15,1.25,.9,.6,['shoulder'],['Soft bend in the elbows, then lock it','Open wide until you feel the stretch','Bring your upper arms together, not just your hands'],{hand:1});
x('pec-deck','Pec Deck','pecdeck','machine',['machine'],{chest:1,frontDelt:.25},[10,15],i,.55,5,.9,1,['shoulder'],['Upper arms level with your chest','Open until you feel a stretch','Squeeze for a moment in front']);
x('dip','Chest Dip','dip','bw',['dipbar'],{chest:1,triceps:.5,frontDelt:.5},[6,12],c,1.0,2.5,.9,.6,['shoulder','elbow'],['Lean forward a little','Go down until your upper arms are level','Press up without swinging'],{bw:1});
x('push-up','Push-up','pushup','bw',['body'],{chest:1,triceps:.5,frontDelt:.5},[10,25],c,.65,2.5,.6,.7,['wrist'],['One straight line from head to heels','Elbows about 45 degrees out','Chest nearly touches the floor'],{bw:1,bwf:.65});
// back
x('lat-pulldown','Lat Pulldown','pulldown','cable',['cable'],{lats:1,upperBack:.5,biceps:.5,rearDelt:.25},[8,12],c,.62,2.5,.85,.95,[],['Start with a full stretch overhead','Pull your elbows down to your ribs','Chest tall, no swinging']);
x('pull-up','Pull-up','pullup','bw',['pullupbar'],{lats:1,upperBack:.5,biceps:.5,rearDelt:.25},[5,10],c,1.0,2.5,.85,.6,['shoulder','elbow'],['Start from a dead hang','Lead with your chest to the bar','Lower for two seconds'],{bw:1});
x('assisted-pullup','Assisted Pull-up','pullup','machine',['machine'],{lats:1,upperBack:.5,biceps:.5},[8,12],c,.70,5,.85,.9,[],['Kneel tall on the pad','Pull your elbows to your sides','Use less help as you get stronger']);
x('cable-row','Seated Cable Row','row','cable',['cable'],{upperBack:1,lats:.75,biceps:.5,rearDelt:.5},[8,12],c,.62,2.5,.8,.95,[],['Reach forward and let your shoulder blades open','Pull to your belly button','Finish with your chest up']);
x('machine-row','Chest Supported Row','machinerow','machine',['machine'],{upperBack:1,lats:.75,biceps:.5,rearDelt:.5},[8,12],c,.58,5,.8,1,[],['Keep your chest on the pad','Let your shoulders glide forward at the bottom','Pull your elbows behind you']);
x('bb-row','Barbell Row','bentrow','bar',['barbell'],{upperBack:1,lats:.75,biceps:.5,rearDelt:.5,lowerBack:.5},[6,10],c,.60,2.5,.7,.5,['lowback'],['Hinge until your back is almost level','Pull to your lower ribs','Keep your back angle the same on every rep'],{axial:1});
x('db-row','Dumbbell Row','bentrow','db',['dumbbell'],{upperBack:1,lats:.75,biceps:.5,rearDelt:.5},[8,12],c,.29,2,.75,.7,['lowback'],['Flat back, soft knees','Pull your elbow toward your hip','Full stretch at the bottom'],{hand:1});
x('face-pull','Face Pull','facepull','cable',['cable'],{rearDelt:1,upperBack:.5,traps:.5},[12,20],i,.24,1.25,.6,.8,[],['Rope at eye height','Pull apart toward your ears','Elbows stay high']);
x('rear-fly','Rear Delt Fly','reardelt','db',['dumbbell'],{rearDelt:1,upperBack:.5},[12,20],i,.075,1,.7,.5,[],['Hinge forward with a flat back','Move from the shoulder, soft elbows','Stop when your arms are level'],{hand:1});
x('shrug','Dumbbell Shrug','shrug','db',['dumbbell'],{traps:1,forearms:.5},[10,15],i,.32,2,.7,.8,[],['Let your shoulders drop fully','Lift straight up toward your ears','Hold the top for a second'],{hand:1});
// shoulders
x('db-press','Dumbbell Shoulder Press','press','db',['dumbbell','bench'],{frontDelt:1,sideDelt:.5,triceps:.5},[7,12],c,.20,2,.75,.7,['shoulder'],['Elbows slightly in front of your body','Press up and slightly in','Ribs down, no big arch'],{hand:1});
x('bb-press','Barbell Overhead Press','press','bar',['barbell'],{frontDelt:1,sideDelt:.5,triceps:.5},[5,9],c,.42,2.5,.7,.6,['shoulder','lowback','wrist'],['Squeeze your glutes','Bar path close to your face','Finish with your head through'],{axial:1});
x('machine-shoulder','Machine Shoulder Press','press','machine',['machine'],{frontDelt:1,sideDelt:.5,triceps:.5},[8,12],c,.44,5,.7,1,['shoulder'],['Seat so the handles start at ear height','Press without shrugging','Control the way down']);
x('db-lateral','Dumbbell Lateral Raise','lateral','db',['dumbbell'],{sideDelt:1},[12,20],i,.088,1,.5,.7,[],['Lean forward a touch','Lead with your elbows','Stop at shoulder height'],{hand:1});
x('cable-lateral','Cable Lateral Raise','lateral','cable',['cable'],{sideDelt:1},[12,20],i,.065,1.25,.85,.75,[],['Cable set at wrist height','Start with your arm across your body','Smooth, no swinging'],{hand:1});
// arms
x('bb-curl','Barbell Curl','curl','bar',['barbell'],{biceps:1,forearms:.5},[8,12],i,.33,2.5,.6,.8,['wrist'],['Elbows stay beside your ribs','Curl without leaning back','Lower all the way']);
x('cable-curl','Cable Curl','curl','cable',['cable'],{biceps:1,forearms:.5},[10,15],i,.30,1.25,.7,.85,[],['Stand one step back from the pulley','Elbows still, shoulders down','Tension stays on at the bottom']);
x('incline-curl','Incline Dumbbell Curl','inclinecurl','db',['dumbbell','bench'],{biceps:1,forearms:.25},[8,12],i,.125,1,1,.8,['shoulder'],['Let your arms hang behind your body','Palms up the whole time','Do not let your elbows drift forward'],{hand:1});
x('hammer-curl','Hammer Curl','hammer','db',['dumbbell'],{biceps:1,forearms:1},[8,12],i,.165,1,.6,.8,[],['Thumbs point up','Elbows stay still','Lower for two seconds'],{hand:1});
x('pushdown','Triceps Pushdown','pushdown','cable',['cable'],{triceps:1},[10,15],i,.32,1.25,.5,.9,['elbow'],['Elbows pinned to your sides','Straighten fully','Let the bar rise to chest height']);
x('overhead-ext','Overhead Cable Extension','overhead','cable',['cable'],{triceps:1},[10,15],i,.25,1.25,1,.75,['elbow','shoulder'],['Elbows point forward and up','Let your hands sink behind your head','Straighten without moving your upper arms']);
x('db-overhead-ext','Overhead Dumbbell Extension','overhead','db',['dumbbell'],{triceps:1},[10,15],i,.24,2,1,.7,['elbow','shoulder'],['Hold one dumbbell with both hands','Deep stretch behind your head','Upper arms stay upright']);
// legs
x('squat','Barbell Back Squat','squat','bar',['barbell'],{quads:1,glutes:1,hams:.25,lowerBack:.5},[5,9],c,.86,2.5,.95,.5,['knee','lowback','hip'],['Big breath, brace your belly','Knees follow your toes','As deep as you can with a flat back'],{axial:1});
x('leg-press','Leg Press','legpress','machine',['machine'],{quads:1,glutes:.75,hams:.25},[8,14],c,1.75,10,.9,1,['knee'],['Feet shoulder width in the middle','Lower until your knees come near your chest','Do not lock your knees hard']);
x('split-squat','Bulgarian Split Squat','split','db',['dumbbell','bench'],{quads:1,glutes:1},[8,12],c,.17,2,.95,.5,['knee','hip'],['Back foot on the bench','Drop straight down','Push through your whole front foot'],{hand:1,slow:1.45});
x('leg-extension','Leg Extension','legext','machine',['machine'],{quads:1},[10,15],i,.58,5,.6,1,['knee'],['Lean back a little for more stretch','Lift until your knees are straight','Lower for two seconds']);
x('rdl','Romanian Deadlift','rdl','bar',['barbell'],{hams:1,glutes:.75,lowerBack:.5,forearms:.25},[6,10],c,.82,2.5,1,.55,['lowback'],['Push your hips back','Bar slides along your legs','Stop when your hips stop moving'],{axial:1});
x('db-rdl','Dumbbell Romanian Deadlift','rdl','db',['dumbbell'],{hams:1,glutes:.75,lowerBack:.5,forearms:.25},[8,12],c,.32,2,1,.6,['lowback'],['Soft knees, long spine','Hips back until you feel your hamstrings','Stand up by squeezing your glutes'],{hand:1});
x('leg-curl','Seated Leg Curl','legcurl','machine',['machine'],{hams:1},[10,15],i,.48,5,1,1,[],['Pad just above your heels','Pull your heels under the seat','Let your legs straighten fully']);
x('hip-thrust','Barbell Hip Thrust','hipthrust','bar',['barbell','bench'],{glutes:1,hams:.5},[8,12],c,1.02,5,.4,.8,[],['Shoulder blades on the bench edge','Shins upright at the top','Tuck your chin']);
x('calf-raise','Standing Calf Raise','calf','db',['dumbbell'],{calves:1},[10,18],i,.27,2,.95,.8,[],['Drop your heels for a full stretch','Pause for a second at the bottom','Rise onto your big toe'],{hand:1});
x('calf-machine','Machine Calf Raise','calfm','machine',['machine'],{calves:1},[10,15],i,.95,5,.95,1,[],['Heels low, hold the stretch','Up as high as you can','No bouncing']);
// core
x('cable-crunch','Cable Crunch','crunch','cable',['cable'],{abs:1},[10,15],i,.42,2.5,.8,.85,[],['Hips stay still','Curl your ribs to your pelvis','Come up slowly']);
x('leg-raise','Hanging Leg Raise','legraise','bw',['pullupbar'],{abs:1,forearms:.25},[8,15],i,.40,1,.7,.5,['shoulder'],['Roll your pelvis up, not only your legs','No swinging','Lower slowly'],{bw:1,bwf:.4});
x('plank','Plank','plank','bw',['body'],{abs:1},[30,75],i,.6,1,.3,.9,[],['Squeeze your glutes','Elbows under your shoulders','Breathe calmly'],{bw:1,time:1,bwf:.6});
root.GYM={exercises:E,byId:Object.fromEntries(E.map(e=>[e.id,e])),
 muscles:{chest:'Chest',frontDelt:'Front delts',sideDelt:'Side delts',rearDelt:'Rear delts',lats:'Lats',upperBack:'Upper back',traps:'Traps',lowerBack:'Lower back',biceps:'Biceps',triceps:'Triceps',forearms:'Forearms',abs:'Abs',glutes:'Glutes',quads:'Quads',hams:'Hamstrings',calves:'Calves'},
 joints:{shoulder:'Shoulder',elbow:'Elbow',wrist:'Wrist',lowback:'Lower back',hip:'Hip',knee:'Knee'},
 equipment:{barbell:'Barbell and rack',dumbbell:'Dumbbells',bench:'Bench',cable:'Cables',machine:'Machines',pullupbar:'Pull-up bar',dipbar:'Dip bars'},
 studies:{
  volume:{t:'Weekly sets and growth',a:'Pelland et al., Sports Medicine 2025',n:'67 studies, 2,058 people',s:'More weekly sets build more muscle, with smaller gains from each extra set. About 4 sets a week already works.',u:'https://sportrxiv.org/index.php/server/preprint/view/460',q:'strong'},
  session:{t:'Sets per session',a:'Remmert et al., preprint 2025',n:'Meta-regression',s:'Past about 11 sets for one muscle in one session, extra growth can no longer be shown.',u:'https://sportrxiv.org/index.php/server/preprint/view/537',q:'medium'},
  acsm:{t:'Training guidelines',a:'American College of Sports Medicine, 2026',n:'Overview of reviews',s:'At least 10 weekly sets per muscle for size. Heavy loads for strength. Training to failure is not needed.',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823',q:'strong'},
  load:{t:'Heavy or light',a:'Lopez et al., 2021',n:'28 studies, 747 people',s:'Muscle grows about the same with light, medium and heavy weights when sets are hard. Strength prefers heavy.',u:'https://jyx.jyu.fi/jyx/Record/jyx_123456789_75929',q:'strong'},
  failure:{t:'How close to failure',a:'Robinson et al., Sports Medicine 2024',n:'Meta-regressions',s:'Growth rises as sets end closer to failure. Strength does not care much.',u:'https://rke.abertay.ac.uk/en/publications/exploring-the-dose-response-relationship-between-estimated-resist/',q:'medium'},
  refalo:{t:'Failure or 1 to 2 in reserve',a:'Refalo et al., 2024',n:'18 trained lifters, 8 weeks',s:'Stopping 1 to 2 reps early grew the thighs as much as failure, with less fatigue.',u:'https://openrepository.aut.ac.nz/items/dbe641c7-a606-4e00-94bc-bb2fbe253afa',q:'medium'},
  rest:{t:'Rest between sets',a:'Singer et al., Frontiers 2024',n:'9 studies',s:'Resting more than 60 seconds helps a little. Past 90 seconds no clear extra benefit was found.',u:'https://www.frontiersin.org/articles/10.3389/fspor.2024.1429789/full',q:'medium'},
  superset:{t:'Supersets',a:'Zhang et al., Sports Medicine 2025',n:'19 studies, 313 people',s:'Supersets save about 37% of the time at the same volume. Pairing opposite muscles works best.',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12011898/',q:'medium'},
  split:{t:'Split or full body',a:'Ramos-Campo et al., 2024',n:'14 studies, 392 people',s:'With the same weekly sets, the split makes no difference. Pick the one that fits your week.',u:'https://pubmed.ncbi.nlm.nih.gov/38595233/',q:'strong'},
  length:{t:'Training in the stretch',a:'Wolf et al., 2025',n:'8 studies, 120 people',s:'Loading a muscle while it is long probably builds more. The studies are small, so this only tips the scale.',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC12869050',q:'weak'},
  legcurl:{t:'Seated leg curl',a:'Maeo et al., 2021',n:'20 people, 12 weeks',s:'Hamstrings grew 14% seated and 9% lying down.',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7969179',q:'medium'},
  triceps:{t:'Overhead triceps work',a:'Maeo et al., 2022',n:'21 people, 12 weeks',s:'Triceps grew about 20% with arms overhead and 14% with arms down.',u:'https://informahealthcare.com/doi/full/10.1080/17461391.2022.2100279',q:'medium'},
  machines:{t:'Free weights or machines',a:'Haugen et al., 2023',n:'Meta-analysis',s:'Both build the same muscle. You get strongest at what you practise.',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10426227/',q:'medium'},
  variety:{t:'Changing exercises',a:'Kassiano et al., 2022',n:'8 studies, 241 people',s:'Planned variety helps. Random changes every week can slow you down.',u:'https://pubmed.ncbi.nlm.nih.gov/35438660/',q:'medium'},
  keepvolume:{t:'Adding sets every week',a:'Barsuhn et al., J Appl Physiol 2024',n:'29 trained men, 8 weeks',s:'Keeping weekly sets steady built as much thigh muscle as raising them by 30 or 60%. So sets only go up here when progress stalls.',u:'https://openrepository.aut.ac.nz/items/87b4d27e-50d0-4dd4-b652-1cf456281ded/full',q:'medium'},
  progress:{t:'More weight or more reps',a:'Plotkin et al., PeerJ 2022',n:'43 trained lifters, 8 weeks',s:'Adding reps and adding weight built the same muscle.',u:'https://peerj.com/articles/14142',q:'medium'},
  deload:{t:'Deload weeks',a:'Coleman et al., PeerJ 2024',n:'39 trained lifters, 9 weeks',s:'A full week off did not add growth and cost a little strength. So a deload here is lighter work, only when you need it.',u:'https://peerj.com/articles/16777',q:'medium'},
  deloadwhen:{t:'How lifters deload',a:'Rogerson et al., 2024',n:'246 athletes',s:'Most deload every 5 to 6 weeks for about 6 days, with fewer sets and lighter weights.',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10948666',q:'weak'},
  onerm:{t:'Estimating strength',a:'Fitbod data study, arXiv 2026',n:'303,494 sets, 14,966 people',s:'A formula that also looks at the weight is about 17% more consistent than the classic ones. The author works at Fitbod.',u:'https://arxiv.org/pdf/2603.17495',q:'medium'},
  rir:{t:'Judging reps in reserve',a:'Halperin et al., 2022',n:'12 studies, 414 people',s:'People usually have about one rep more left than they think.',u:'https://sportrxiv.org/index.php/server/preprint/view/67',q:'strong'},
  deficit:{t:'Muscle while losing fat',a:'Murphy and Koehler, 2022',n:'Meta-regression',s:'A deficit of about 500 kcal a day stops muscle gain. Strength still goes up. So the deficit stays small.',u:'https://portal.fis.tum.de/en/publications/energy-deficiency-impairs-resistance-training-gains-in-lean-mass-/',q:'strong'},
  protein:{t:'Protein',a:'Morton et al., 2018',n:'49 studies',s:'Gains level off near 1.6 g per kg a day, with a range up to 2.2 g.',u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5867436/',q:'strong'},
  spot:{t:'Losing belly fat',a:'Ramirez-Campillo et al., 2022',n:'13 studies, 1,158 people',s:'Training a body part does not burn the fat on top of it. Visible abs come from less body fat overall.',u:'https://hummov.awf.wroc.pl/A-proposed-model-to-test-the-hypothesis-of-exercise-induced-localized-fat-reduction,143162,0,2.html',q:'strong'},
  breaks:{t:'Taking a break',a:'Halonen et al., 2024',n:'42 people, 30 weeks',s:'What you lose in a 10 week break comes back fast.',u:'https://pubmed.ncbi.nlm.nih.gov/39364857/',q:'medium'}
 }};
})(typeof window!=='undefined'?window:globalThis);

;/* The plan engine. Pure functions, no screen code, so it can move to Swift one to one.
   Idea: every next set goes where the research curve says it adds the most growth per minute. */
(function(root){
const G=root.GYM, MUS=Object.keys(G.muscles);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), sum=a=>a.reduce((x,y)=>x+y,0);
// ---------- strength estimate (weight-aware formula, arXiv 2603.17495) ----------
const den=w=>-2.55+4.58*Math.log(Math.max(6.5,w)); // below 6.5 kg the formula turns over, so it is held there
const e1rm=(w,reps,rir=0)=>{const r=Math.max(1,reps+rir);return w<=0?0:w*(1+Math.pow(r-1,.85)/den(w))};
function weightFor(one,reps,rir=0){let lo=.1,hi=one;for(let i=0;i<40;i++){const m=(lo+hi)/2;e1rm(m,reps,rir)>one?hi=m:lo=m}return(lo+hi)/2}
const repsAt=(one,w,rir=0)=>{if(w>=one)return 0;return Math.pow((one/w-1)*den(w),1/.85)+1-rir};
const roundTo=(w,inc)=>Math.max(inc,Math.round(w/inc)*inc);
// ---------- profile ----------
const LEVEL={new:{k:.62,sets:8,label:'New to lifting'},mid:{k:1,sets:11,label:'6 months to 2 years'},adv:{k:1.28,sets:13,label:'More than 2 years'}};
const GOALS={muscle:{label:'Build muscle',kcal:.08,reps:0},recomp:{label:'Build muscle, get leaner',kcal:-.08,reps:0},strength:{label:'Get stronger',kcal:.05,reps:-3},lean:{label:'Lose fat, keep muscle',kcal:-.15,reps:0}};
const FOCUS={upper:['chest','lats','upperBack','sideDelt','rearDelt','frontDelt','biceps','triceps'],chest:['chest'],back:['lats','upperBack'],shoulders:['sideDelt','rearDelt'],arms:['biceps','triceps'],legs:['quads','hams','glutes'],glutes:['glutes'],abs:['abs'],calves:['calves']};
const DEFAULTS={goal:'recomp',level:'mid',sex:'m',age:25,height:180,weight:80,days:4,minutes:60,focus:[],avoid:[],equipment:Object.keys(G.equipment),supersets:true,known:{},excluded:[],pinned:[]};
// ---------- 1. weekly target per muscle ----------
function targets(p){
  const base=LEVEL[p.level].sets,f=new Set(p.focus.flatMap(k=>FOCUS[k]||[k])),many=f.size>6,t={},w={};
  const cap={new:12,mid:18,adv:22}[p.level], small={frontDelt:.45,traps:.4,forearms:.35,lowerBack:.3,glutes:.75,calves:.7,abs:.75,rearDelt:.75};
  for(const m of MUS){let s=base*(small[m]||1),k=1;
    if(f.has(m)){s*=many?1.2:1.45;k=many?1.45:1.8}else if(f.size){s*=.68;k=.62}
    if(p.goal==='lean')s*=.9;
    t[m]=clamp(Math.round(s),small[m]&&small[m]<.5?2:4,cap);w[m]=k*(small[m]||1)}
  return{t,w,focus:f}}
// growth curve: square root of weekly sets (Pelland 2025). Slope .24% per set near 12 sets.
const K=1.68, growth=s=>K*Math.sqrt(Math.max(0,s));
// one session: full value up to 8 sets for a muscle, then fading out at 11 (Remmert 2025)
const sess=s=>s<=8?s:8+3*(1-Math.exp(-(s-8)/3));
// ---------- 2. splits ----------
const PUSH=['chest','frontDelt','sideDelt','triceps'],PULL=['lats','upperBack','rearDelt','biceps','traps','forearms'],LEGS=['quads','hams','glutes','calves','lowerBack'],UP=[...PUSH,...PULL];
const D=(n,m)=>({name:n,m:new Set([...m,'abs'])});
const SPLITS={
 2:[['Full body twice',[D('Full Body A',[...UP,...LEGS]),D('Full Body B',[...UP,...LEGS])]],['Upper and lower',[D('Upper',UP),D('Lower',LEGS)]]],
 3:[['Full body',[D('Full Body A',[...UP,...LEGS]),D('Full Body B',[...UP,...LEGS]),D('Full Body C',[...UP,...LEGS])]],['Push, pull, legs',[D('Push',PUSH),D('Pull',PULL),D('Legs',LEGS)]],['Upper, lower, upper',[D('Upper A',UP),D('Lower',LEGS),D('Upper B',UP)]]],
 4:[['Upper and lower',[D('Upper A',UP),D('Lower A',LEGS),D('Upper B',UP),D('Lower B',LEGS)]],['Push, pull, legs, upper',[D('Push',PUSH),D('Pull',PULL),D('Legs',LEGS),D('Upper',UP)]],['Upper focus',[D('Upper A',UP),D('Legs',LEGS),D('Push',PUSH),D('Pull',PULL)]]],
 5:[['Push, pull, legs, upper, lower',[D('Push',PUSH),D('Pull',PULL),D('Legs',LEGS),D('Upper',UP),D('Lower',LEGS)]],['Upper focus',[D('Push',PUSH),D('Pull',PULL),D('Legs',LEGS),D('Upper',UP),D('Shoulders & Arms',['sideDelt','rearDelt','frontDelt','biceps','triceps','forearms'])]],['Upper and lower, upper heavy',[D('Upper A',UP),D('Lower A',LEGS),D('Upper B',UP),D('Lower B',LEGS),D('Upper C',UP)]]],
 6:[['Push, pull, legs twice',[D('Push A',PUSH),D('Pull A',PULL),D('Legs A',LEGS),D('Push B',PUSH),D('Pull B',PULL),D('Legs B',LEGS)]],['Upper focus',[D('Push A',PUSH),D('Pull A',PULL),D('Legs',LEGS),D('Push B',PUSH),D('Pull B',PULL),D('Shoulders & Arms',['sideDelt','rearDelt','biceps','triceps','forearms'])]]]};
// ---------- 3. exercises ----------
const usable=(e,p)=>!p.excluded.includes(e.id)&&e.eq.every(q=>q==='body'||p.equipment.includes(q))&&!(e.jt||[]).some(j=>p.avoid.includes(j));
const quality=e=>.62+.24*e.len+.14*e.stab;                 // stretch counts a bit, stability a bit
const secs=e=>({work:(e.time?45:(e.reps[0]+e.reps[1])/2*3.4+8)*(e.slow||1),rest:e.type==='compound'?120:80,setup:e.type==='compound'?(e.axial?150:95):60});
// time for one session, supersets share the rest
function minutes(items){let t=240;const done=new Set();items.forEach((it,i)=>{if(done.has(i))return;const s=secs(it.ex),j=it.pair;
    if(j!==undefined&&j>i&&items[j]){const o=items[j],q=secs(o.ex),n=Math.max(it.sets,o.sets);t+=s.setup+q.setup*.6+it.sets*s.work+o.sets*q.work+n*70+n*12;done.add(j)}
    else t+=s.setup+it.sets*s.work+(it.sets-1)*s.rest+20});return t/60}
const PAT={bench:'press',incline:'press',chestpress:'press',pushup:'press',dip:'press',press:'ohp',pulldown:'vpull',pullup:'vpull',row:'hpull',bentrow:'hpull',squat:'squat',legpress:'squat',split:'squat',rdl:'hinge',hipthrust:'hinge',fly:'fly',lateral:'lat',reardelt:'rear',facepull:'rear',curl:'curl',hammer:'curl',inclinecurl:'curl',overhead:'tri',pushdown:'tri',legext:'legext',legcurl:'legcurl',calf:'calf',calfm:'calf',pecdeck:'fly',machinerow:'hpull',crunch:'abs',legraise:'abs',plank:'abs',shrug:'shrug'};
const canPair=(a,b)=>{const ma=Object.keys(a.m).filter(k=>a.m[k]>=.5),mb=Object.keys(b.m).filter(k=>b.m[k]>=.5);
  if(ma.some(m=>mb.includes(m)))return 0;if(a.axial||b.axial)return 0;if(a.type==='compound'&&b.type==='compound'&&(a.eq.includes('barbell')||b.eq.includes('barbell')))return 0;
  let s=1;const opp=[['chest','upperBack'],['chest','lats'],['biceps','triceps'],['quads','hams'],['sideDelt','rearDelt'],['frontDelt','lats']];if(opp.some(([x,y])=>(a.m[x]===1&&b.m[y]===1)||(a.m[y]===1&&b.m[x]===1)))s+=1;
  if(a.eq.some(q=>q!=='bench'&&b.eq.includes(q)))s+=.4;if(a.type!==b.type)s-=.2;return s};
function pairUp(items){items.forEach(i=>delete i.pair);const free=items.map((_,i)=>i).filter(i=>i>0||items[0].ex.type==='isolation');const L=[];
  for(const i of free)for(const j of free)if(j>i){const s=canPair(items[i].ex,items[j].ex);if(s>0)L.push([s-Math.abs(items[i].sets-items[j].sets)*.3-(j-i)*.05,i,j])}
  L.sort((a,b)=>b[0]-a[0]);const u=new Set();for(const[,i,j]of L){if(u.has(i)||u.has(j))continue;items[i].pair=j;items[j].pair=i;u.add(i);u.add(j)}return items}
function arrange(items,T){ // heavy compounds first, focus muscles early, pairs side by side
  const pr=it=>{const e=it.ex,m=Object.keys(e.m).find(k=>e.m[k]===1);return(e.type==='compound'?100:0)+(e.axial?14:0)+(T.focus.has(m)?18:0)+(m==='abs'||m==='calves'?-40:0)+it.sets};
  items.sort((a,b)=>pr(b)-pr(a));return items}
function pairOrder(items,on){if(!on){items.forEach(i=>delete i.pair);return items}pairUp(items);const out=[],seen=new Set();items.forEach((it,i)=>{if(seen.has(i))return;seen.add(i);out.push(it);if(it.pair!==undefined&&!seen.has(it.pair)){seen.add(it.pair);out.push(items[it.pair])}});
  const ix=new Map(out.map((it,i)=>[it,i])),old=items.slice();const pr=out.map(it=>it.pair===undefined?undefined:ix.get(old[it.pair]));out.forEach((it,i)=>{if(pr[i]===undefined)delete it.pair;else it.pair=pr[i]});return out}
// ---------- build one candidate week ----------
function build(p,split,T){
  const days=split[1].map(d=>({name:d.name,m:d.m,items:[]})),wk={},dir={},dayS=days.map(()=>({}));MUS.forEach(m=>{wk[m]=0;dir[m]=0});
  const pool=G.exercises.filter(e=>usable(e,p));const used={};
  const value=(di,e,n)=>{let v=0;for(const m in e.m){const a=dayS[di][m]||0,add=e.m[m]*n,gain=sess(a+add)-sess(a),w=T.w[m];let g=growth(wk[m]+gain)-growth(wk[m]);
      const t=T.t[m];if(wk[m]<4)g*=1.5;if(e.m[m]===1&&dir[m]<Math.min(4,t*.4))g*=1.55;const w2=w;if(wk[m]>=t*1.35&&e.m[m]<1)g=-.05*add*Math.min(3,wk[m]/t);else if(wk[m]>=t)g*=Math.max(.05,1-(wk[m]-t+1)*.38);v+=g*w2*(days[di].m.has(m)?1:.35)}
    // an exercise whose own target muscle already has plenty is a poor way to reach the helpers
    const own=Object.keys(e.m).filter(m=>e.m[m]===1);if(v>0&&own.length&&own.every(m=>wk[m]>=T.t[m]*1.3))v*=.3;return v};
  const time=di=>minutes(pairOrder(arrange(days[di].items.map(x=>({...x})),T),p.supersets));
  const addSet=(di,it)=>{it.sets++;for(const m in it.ex.m){const a=dayS[di][m]||0,b=a+it.ex.m[m];dayS[di][m]=b;wk[m]+=sess(b)-sess(a);if(it.ex.m[m]===1)dir[m]++}};
  const lim=p.minutes*1.02;
  for(const id of p.pinned){const e=G.byId[id];if(!e||!usable(e,p))continue;let b=-1,bv=-1;days.forEach((d,di)=>{const v=value(di,e,3);const main=Object.keys(e.m).find(k=>e.m[k]===1);if(d.m.has(main)&&v>bv){bv=v;b=di}});if(b>=0){const it={ex:e,sets:0,pin:1};days[b].items.push(it);for(let i=0;i<3;i++)addSet(b,it);used[e.id]=(used[e.id]||0)+1}}
  for(let guard=0;guard<400;guard++){let best=null;
    days.forEach((d,di)=>{const t0=time(di);if(t0>=lim-1)return;
      for(const e of pool){const main=Object.keys(e.m).find(k=>e.m[k]===1);if(!d.m.has(main))continue;const has=d.items.find(i=>i.ex===e);let n,q=quality(e);
        if(has){if(has.sets>=(e.type==='compound'?4:4))continue;n=1}
        else{if(d.items.length>=(p.minutes>=75?8:p.minutes>=40?7:5))continue;const pat=PAT[e.motion],same=d.items.filter(i=>PAT[i.ex.motion]===pat).length;if(same>=((pat==='curl'||pat==='tri'||pat==='press')?2:1))continue;
          if(d.items.some(i=>i.ex.motion===e.motion))continue;const ax=d.items.filter(i=>i.ex.axial).length;if(e.axial&&ax>=1)continue;n=2;
          const u=used[e.id]||0;if(u>=2)continue;if(u)q*=.93;const mm=days.reduce((s,x)=>s+x.items.filter(i=>PAT[i.ex.motion]===pat&&i.ex!==e).length,0);if(mm&&!u)q*=1.03; // planned variety across the week
          if(p.level==='new'&&e.type==='compound'&&e.stab<.6)q*=.82;if(p.goal==='strength'&&e.eq.includes('barbell')&&e.type==='compound')q*=1.35;if(e.upper&&!days.some(x=>x.items.some(i=>i.ex.upper)))q*=1.14;if(e.id==='dip')q*=.9;if(e.id==='push-up'&&p.equipment.length>2)q*=.6;if(e.id==='plank'||e.id==='assisted-pullup')q*=.75;
          if(e.id==='pull-up'&&p.level==='new')q*=.4;if(e.id==='dip'&&p.level==='new')q*=.4}
        const it=has||{ex:e,sets:0};if(!has)d.items.push(it);it.sets+=n;const t1=time(di);it.sets-=n;if(!has)d.items.pop();
        if(t1>lim)continue;const dt=Math.max(.7,t1-t0),v=value(di,e,n)*q/Math.pow(dt,.75);if(!best||v>best.v)best={v,di,e,has,n}}});
    if(!best||best.v<.02)break;const d=days[best.di];let it=best.has;if(!it){it={ex:best.e,sets:0};d.items.push(it);used[best.e.id]=(used[best.e.id]||0)+1}for(let i=0;i<best.n;i++)addSet(best.di,it)}
  for(let i=days.length-1;i>=0;i--)if(!days[i].items.length)days.splice(i,1);
  days.forEach(d=>{d.items=pairOrder(arrange(d.items,T),p.supersets);d.minutes=Math.round(minutes(d.items))});
  let score=0;for(const m of MUS){score+=growth(Math.min(wk[m],T.t[m]*1.25))*T.w[m];if(wk[m]<4&&!['traps','forearms','lowerBack','frontDelt'].includes(m))score-=1.2*(4-wk[m])/4}
  T.focus.forEach(m=>{if(wk[m]<T.t[m])score-=(T.t[m]-wk[m])/T.t[m]*3}); // a focus muscle that misses its target counts against the split
  for(const m of MUS)if(wk[m]>T.t[m]*1.5&&wk[m]>8)score-=(wk[m]/T.t[m]-1.5)*.8;
  score-=days.filter(d=>d.items.length<3).length*3;if(!days.length)return{split:split[0],days,wk,score:-99};const tm=days.map(d=>d.minutes);score-=(Math.max(...tm)-Math.min(...tm))/p.minutes*2.2;
  return{split:split[0],days,wk,score}}
// ---------- 5. reps, reserve, rest ----------
const WEEKS=[{n:1,rir:3,t:'Find your weights'},{n:2,rir:2,t:'Build'},{n:3,rir:2,t:'Build'},{n:4,rir:1,t:'Push'},{n:5,rir:1,t:'Push'},{n:6,rir:1,t:'Peak or deload'}];
const rirFor=(e,week)=>{const r=WEEKS[clamp(week,1,6)-1].rir;return e.type==='isolation'?Math.max(0,r-1):r};
function repRange(e,p){let[a,b]=e.reps;if(p.goal==='strength'&&e.type==='compound'&&!e.bw){a=Math.max(3,a-3);b=Math.max(6,b-4)}return[a,b]}
const restFor=(e,p,paired)=>paired?60:e.type==='compound'?(p.goal==='strength'?180:120):90;
// ---------- 6. first weights ----------
const REF={'bb-bench':'press','db-bench':'press','incline-db':'press','incline-bb':'press','machine-press':'press','cable-fly':'press','pec-deck':'press','db-press':'press','bb-press':'press','machine-shoulder':'press','db-lateral':'press','cable-lateral':'press','pushdown':'press','overhead-ext':'press','db-overhead-ext':'press','dip':'press',squat:'legs','leg-press':'legs','split-squat':'legs','leg-extension':'legs',rdl:'legs','db-rdl':'legs','leg-curl':'legs','hip-thrust':'legs','calf-raise':'legs','calf-machine':'legs'};
function guess1RM(e,p){ // body weight, sex and training time; then scaled by lifts the person knows
  const lower=['quads','hams','glutes','calves'].some(m=>e.m[m]===1),sx=p.sex==='f'?(lower?.74:.58):p.sex==='x'?.8:1,ag=p.age>45?1-(p.age-45)*.006:1;
  const bwE=80*Math.pow(p.weight/80,.75);let w=e.w*bwE*LEVEL[p.level].k*sx*ag;const grp=REF[e.id]||'pull';let ks=[];
  for(const id in p.known){const k=p.known[id],o=G.byId[id];if(o&&k&&k.w){const own=e1rm(k.w,k.r||8,1),std=e1rm(o.w*bwE*LEVEL[p.level].k*sx*ag,10,2);const same=(REF[id]||'pull')===grp;ks.push([clamp(own/std,.5,2),id===e.id?50:same?3:1])}}
  let k=1;if(ks.length)k=Math.exp(sum(ks.map(([a,b])=>Math.log(a)*b))/sum(ks.map(a=>a[1])));
  return e1rm(w,10,2)*k}
// ---------- 7 + 8. next target from history ----------
/* hist: [{date,sets:[{w,r,rir,type}]}] newest last. Returns target for every set and the reason in words. */
function strengthOf(e,p,hist){if(!hist||!hist.length)return{one:guess1RM(e,p),known:false,trend:0};
  const bw=e.bw?p.weight*(e.bwf||1):0;let one=0;const pts=[];hist.forEach((h,i)=>{const b=Math.max(0,...h.sets.filter(s=>s.type!=='warm'&&s.r>0).map(s=>e1rm(s.w+bw,s.r,s.rir===undefined?1:s.rir)));if(!b)return;pts.push(b);one=one?one*(1-(pts.length<3?.65:.45))+b*(pts.length<3?.65:.45):b});
  const n=pts.length,k=pts.slice(-4),tr=k.length>=3?(k[k.length-1]-k[0])/k[0]/(k.length-1):n===2?(pts[1]-pts[0])/pts[0]:0;return{one,known:n>0,trend:tr,pts}}
function next(e,p,hist,week=1,opt={}){
  const S=strengthOf(e,p,hist),[lo,hi]=repRange(e,p),rir=opt.deload?4:rirFor(e,week)+(opt.tired?1:0),inc=e.inc,bw=e.bw?p.weight*(e.bwf||1):0;
  if(e.time){const l=hist&&hist.length?hist[hist.length-1].sets.filter(s=>s.type!=='warm').map(s=>s.r):[];const b=l.length?Math.max(...l):lo;return{w:0,reps:Math.min(hi,l.length?b+5:lo),range:[lo,hi],rir,one:0,known:S.known,why:l.length?`You held ${b} seconds last time. Add 5.`:'Start here and see how it feels.',kind:'reps'}}
  const mid=Math.round((lo+hi)/2);let w,r,why,kind='start';
  const last=hist&&hist.length?hist[hist.length-1]:null,ls=last?last.sets.filter(s=>s.type!=='warm'&&s.r>0):[];
  if(!ls.length){w=weightFor(S.one*.92,mid,rir)-bw;w=e.bw?Math.max(0,Math.round(w/inc)*inc):roundTo(w,inc);r=mid;if(e.bw){r=clamp(Math.floor(repsAt(S.one*(e.id==='push-up'?1.5:1.0),bw+w,rir)),3,hi)}
    why=Object.keys(p.known||{}).length?'Worked out from the lifts you gave, set a little light on purpose. After your first set I correct it.':'A careful first guess from your body weight and training time. After your first set I correct it.'}
  else{const top=Math.max(...ls.map(s=>s.w)),at=ls.filter(s=>s.w===top),minR=Math.min(...at.map(s=>s.r)),maxR=Math.max(...at.map(s=>s.r)),lr=ls.filter(s=>s.rir!==undefined),avgR=lr.length?sum(lr.map(s=>s.rir))/lr.length:1;
    if(opt.deload){w=roundTo(top*.9,inc);r=lo+1;kind='deload';why='Lighter week: about 10% less weight, half the sets, far from failure.'}
    else if(S.trend<-.03&&hist.length>=3){w=Math.max(e.bw?0:inc,roundTo(top*.94,inc));r=clamp(Math.floor(repsAt(S.one,w+bw,rir)),lo,hi);kind='back';why='Your last sessions went down. A small step back, then build up again.'}
    else{ // try the next weight step; take it once the estimate says you stay inside the range
      const up=top+inc,rUp=Math.floor(repsAt(S.one*1.005,up+bw,rir)+.15);
      if(minR>=hi||(rUp>=lo&&(maxR>=mid+1||avgR>=rir+1.5))){w=up;r=clamp(rUp,lo,hi);kind='weight';why=minR>=hi?`You did ${minR} reps on every set, the top of your range. Time for ${fmt(inc)} kg more.`:`Your sets had room to spare. ${fmt(inc)} kg more still keeps you in ${lo} to ${hi} reps.`}
      else{w=top;r=clamp(Math.min(minR+1,hi),lo,hi);kind='reps';if(minR<lo-1){w=Math.max(e.bw?0:inc,top-inc);r=lo+1;kind='back';why=`${minR} reps was below your range. One step lighter so the sets count.`}else why=`Same weight, one more rep than last time (${minR} to ${r}). Adding reps works as well as adding weight.`}}}
  return{w,reps:r,range:[lo,hi],rir,one:S.one,known:S.known,trend:S.trend,why,kind}}
const fmt=x=>String(Math.round(x*100)/100);
// correct the rest of the session after a set
function adjust(e,p,done,target){const bw=e.bw?p.weight*(e.bwf||1):0;const one=e1rm(done.w+bw,done.r,done.rir===undefined?target.rir:done.rir);let w=weightFor(one*.985,clamp(target.reps,target.range[0],target.range[1]),target.rir)-bw;w=e.bw?Math.max(0,Math.round(w/e.inc)*e.inc):roundTo(w,e.inc);const step=Math.max(e.inc,done.w*.2);w=clamp(w,done.w-step,done.w+step);w=e.bw?Math.max(0,Math.round(w/e.inc)*e.inc):roundTo(w,e.inc);
  const off=Math.abs(w-done.w)>=e.inc*1.0&&(Math.abs((done.rir===undefined?target.rir:done.rir)-target.rir)>=2||done.r<target.range[0]-1||done.r>target.range[1]+1);return{w:off?w:done.w,changed:off&&w!==done.w,one}}
function warmups(w,e){if(e.bw||w<20||e.type!=='compound')return[];const r=x=>roundTo(w*x,e.hand?2:2.5);return w>=60?[[r(.4),8],[r(.65),5],[r(.85),2]]:[[r(.5),8],[r(.75),4]]}
function plates(w,bar=20){let s=(w-bar)/2;if(s<0)return null;const o=[];for(const p of[25,20,15,10,5,2.5,1.25])while(s>=p-1e-6){o.push(p);s-=p}return{o,left:s>.01}}
// ---------- the whole plan ----------
function plan(profile){const p={...DEFAULTS,...profile},T=targets(p);let best=null;const all=[];
  for(const s of SPLITS[clamp(p.days,2,6)]){const b=build(p,s,T);all.push({split:b.split,score:b.score});if(p.split?b.split===p.split:(!best||b.score>best.score))best=b}
  const wk={},direct={};MUS.forEach(m=>{wk[m]=0;direct[m]=0});best.days.forEach(d=>d.items.forEach(i=>{for(const m in i.ex.m){wk[m]+=i.ex.m[m]*i.sets;if(i.ex.m[m]===1)direct[m]+=i.sets}}));
  const lines=[];const days=best.days.map((d,di)=>({name:d.name,minutes:d.minutes,items:d.items.map((i,k)=>({id:i.ex.id,sets:i.sets,pair:i.pair,range:repRange(i.ex,p),rest:restFor(i.ex,p,i.pair!==undefined),why:whyExercise(i,p,T,wk)}))}));
  return{split:best.split,options:all,days,weekly:wk,direct,targets:T.t,weight:T.w,focus:[...T.focus],growth:Object.fromEntries(MUS.map(m=>[m,growth(wk[m])])),nutrition:nutrition(p),profile:p}}
function whyExercise(i,p,T,wk){const e=i.ex,main=Object.keys(e.m).filter(k=>e.m[k]===1),n=G.muscles,L=[];const f=main.find(m=>T.focus.has(m));
  L.push({t:`Trains ${main.map(m=>n[m].toLowerCase()).join(' and ')} directly${f?', one of your focus areas':''}.`,s:null});
  if(e.id==='leg-curl')L.push({t:'Seated beats lying for hamstring growth.',s:'legcurl'});else if(e.id==='overhead-ext'||e.id==='db-overhead-ext')L.push({t:'Arms overhead grew the triceps more than arms down.',s:'triceps'});else if(e.len>=.85)L.push({t:'Loads the muscle in its stretched position.',s:'length'});
  if(e.stab>=.95)L.push({t:'Very stable, so you can push close to failure safely.',s:'machines'});
  if(i.pair!==undefined)L.push({t:'Paired as a superset to save time.',s:'superset'});
  const m=main[0];L.push({t:`${i.sets} sets here bring ${n[m].toLowerCase()} to ${fmt(Math.round(wk[m]*2)/2)} sets this week. Your target is ${T.t[m]}.`,s:'volume'});return L}
// ---------- 9. weekly review: keep sets steady unless there is a reason ----------
function review(muscleTrend,ready,sets,target){ // trend per session, ready 1..5
  if(muscleTrend<-.012&&ready<=2.5)return{d:-Math.max(2,Math.round(sets*.2)),t:'Strength fell and you felt worn out. Fewer sets this week.'};
  if(Math.abs(muscleTrend)<.002&&ready>=3.5&&sets<target*1.5)return{d:2,t:'No progress for a while and you feel fresh. Two more sets.'};
  return{d:0,t:'You are progressing. Sets stay the same.'}}
function deloadCheck(trends,ready,weeksSince){const down=trends.filter(t=>t<-.02).length/Math.max(1,trends.length);const s=(down>=.4?1:0)+(ready<=2.3?1:0)+(weeksSince>=6?1:0);return{due:s>=2,down,reason:s>=2?'Several lifts are down and you are tired.':'No need. You are still getting stronger.'}}
// ---------- nutrition ----------
function nutrition(p){const b=10*p.weight+6.25*p.height-5*p.age+(p.sex==='f'?-161:p.sex==='x'?-78:5),act=1.4+p.days*.03,tdee=b*act,k=GOALS[p.goal].kcal;const kcal=Math.round(tdee*(1+k)/50)*50;const pr=Math.round(p.weight*(p.goal==='muscle'||p.goal==='strength'?1.7:2.0)/5)*5;const fat=Math.round(p.weight*.85/5)*5;return{tdee:Math.round(tdee/50)*50,kcal,protein:pr,fat,carbs:Math.max(0,Math.round((kcal-pr*4-fat*9)/4/5)*5),diff:kcal-Math.round(tdee/50)*50}}
root.Engine={plan,next,adjust,strengthOf,e1rm,weightFor,repsAt,guess1RM,warmups,plates,targets,review,deloadCheck,nutrition,minutes,rirFor,repRange,restFor,WEEKS,LEVEL,GOALS,FOCUS,DEFAULTS,usable,growth,fmt,roundTo,pairOrder,PAT};
})(typeof window!=='undefined'?window:globalThis);

;/* Bones of the figure and the view of every exercise. Written by tools/figure. */
window.FIG_RIG={"bones":[["root",[0,1.05219,-0.06498]],["spine05",[0,1.06341,0.00908]],["spine04",[0,1.14913,-0.02491]],["spine03",[0,1.21693,-0.01474]],["spine02",[0,1.28368,-0.02369]],["spine01",[0,1.43722,-0.04648]],["neck01",[0,1.6571,0.01273]],["neck02",[0,1.66233,0.0188]],["head",[0,1.73793,0.04204]],["clavicle.L",[0.02388,1.5869,0.03113]],["shoulder01.L",[0.12088,1.60353,0.02982]],["upperarm01.L",[0.19565,1.55702,0.02282]],["upperarm02.L",[0.24557,1.49961,0.01811]],["lowerarm01.L",[0.38873,1.33976,0.02397]],["lowerarm02.L",[0.46098,1.27061,0.12671]],["wrist.L",[0.53324,1.20146,0.22945]],["finger1-1.L",[0.5353,1.19442,0.28329]],["finger1-2.L",[0.50987,1.18453,0.30864]],["finger1-3.L",[0.49448,1.16972,0.34727]],["finger2-1.L",[0.5664,1.15706,0.34487]],["finger2-2.L",[0.57016,1.13949,0.37046]],["finger2-3.L",[0.56954,1.12038,0.3913]],["finger3-1.L",[0.58585,1.14289,0.32429]],["finger3-2.L",[0.59461,1.11222,0.35026]],["finger3-3.L",[0.59768,1.08764,0.37133]],["finger4-1.L",[0.59499,1.13331,0.30369]],["finger4-2.L",[0.60582,1.10399,0.32173]],["finger4-3.L",[0.61137,1.07966,0.33806]],["finger5-1.L",[0.5967,1.12158,0.28072]],["finger5-2.L",[0.60387,1.09921,0.29081]],["finger5-3.L",[0.60637,1.08229,0.2985]],["upperleg01.L",[0.11173,1.05277,-0.00201]],["upperleg02.L",[0.10258,0.9671,0.02388]],["lowerleg01.L",[0.15737,0.56753,0.03312]],["lowerleg02.L",[0.18403,0.32379,0.02402]],["foot.L",[0.21069,0.08005,0.01493]],["toe2-1.L",[0.20624,0.03183,0.17629]],["clavicle.R",[-0.02388,1.5869,0.03113]],["shoulder01.R",[-0.12088,1.60353,0.02982]],["upperarm01.R",[-0.19565,1.55702,0.02282]],["upperarm02.R",[-0.24557,1.49961,0.01811]],["lowerarm01.R",[-0.38873,1.33976,0.02397]],["lowerarm02.R",[-0.46098,1.27061,0.12671]],["wrist.R",[-0.53324,1.20146,0.22945]],["finger1-1.R",[-0.5353,1.19442,0.28329]],["finger1-2.R",[-0.50987,1.18453,0.30864]],["finger1-3.R",[-0.49448,1.16972,0.34727]],["finger2-1.R",[-0.5664,1.15706,0.34487]],["finger2-2.R",[-0.57016,1.13949,0.37046]],["finger2-3.R",[-0.56954,1.12038,0.3913]],["finger3-1.R",[-0.58585,1.14289,0.32429]],["finger3-2.R",[-0.59461,1.11222,0.35026]],["finger3-3.R",[-0.59768,1.08764,0.37133]],["finger4-1.R",[-0.59499,1.13331,0.30369]],["finger4-2.R",[-0.60582,1.10399,0.32173]],["finger4-3.R",[-0.61137,1.07966,0.33806]],["finger5-1.R",[-0.5967,1.12158,0.28072]],["finger5-2.R",[-0.60387,1.09921,0.29081]],["finger5-3.R",[-0.60637,1.08229,0.2985]],["upperleg01.R",[-0.11173,1.05277,-0.00201]],["upperleg02.R",[-0.10258,0.9671,0.02388]],["lowerleg01.R",[-0.15737,0.56753,0.03312]],["lowerleg02.R",[-0.18403,0.32379,0.02402]],["foot.R",[-0.21069,0.08005,0.01493]],["toe2-1.R",[-0.20624,0.03183,0.17629]]],"tails":{"root":[0,1.06341,0.00908],"spine05":[0,1.14913,-0.02491],"spine04":[0,1.21693,-0.01474],"spine03":[0,1.28368,-0.02369],"spine02":[0,1.43722,-0.04648],"spine01":[0,1.6571,0.01273],"neck01":[0,1.66233,0.0188],"neck02":[0,1.69781,0.02927],"head":[0,1.91935,0.0414],"clavicle.L":[0.12088,1.60353,0.02982],"shoulder01.L":[0.19565,1.55702,0.02282],"upperarm01.L":[0.24557,1.49961,0.01811],"upperarm02.L":[0.38873,1.33976,0.02397],"lowerarm01.L":[0.46098,1.27061,0.12671],"lowerarm02.L":[0.53324,1.20146,0.22945],"wrist.L":[0.54684,1.18383,0.26233],"finger1-1.L":[0.50987,1.18453,0.30864],"finger1-2.L":[0.49448,1.16972,0.34727],"finger1-3.L":[0.48828,1.14976,0.37267],"finger2-1.L":[0.57016,1.13949,0.37046],"finger2-2.L":[0.56954,1.12038,0.3913],"finger2-3.L":[0.56572,1.0978,0.4129],"finger3-1.L":[0.59461,1.11222,0.35026],"finger3-2.L":[0.59768,1.08764,0.37133],"finger3-3.L":[0.59789,1.06164,0.39018],"finger4-1.L":[0.60582,1.10399,0.32173],"finger4-2.L":[0.61137,1.07966,0.33806],"finger4-3.L":[0.61448,1.05153,0.35252],"finger5-1.L":[0.60387,1.09921,0.29081],"finger5-2.L":[0.60637,1.08229,0.2985],"finger5-3.L":[0.60908,1.06043,0.30746],"upperleg01.L":[0.10258,0.9671,0.02388],"upperleg02.L":[0.15737,0.56753,0.03312],"lowerleg01.L":[0.18403,0.32379,0.02402],"lowerleg02.L":[0.21069,0.08005,0.01493],"foot.L":[0.2122,0.04455,0.08568],"toe2-1.L":[0.20781,0.02832,0.20134],"clavicle.R":[-0.12088,1.60353,0.02982],"shoulder01.R":[-0.19565,1.55702,0.02282],"upperarm01.R":[-0.24557,1.49961,0.01811],"upperarm02.R":[-0.38873,1.33976,0.02397],"lowerarm01.R":[-0.46098,1.27061,0.12671],"lowerarm02.R":[-0.53324,1.20146,0.22945],"wrist.R":[-0.54684,1.18383,0.26233],"finger1-1.R":[-0.50987,1.18453,0.30864],"finger1-2.R":[-0.49448,1.16972,0.34727],"finger1-3.R":[-0.48828,1.14976,0.37267],"finger2-1.R":[-0.57016,1.13949,0.37046],"finger2-2.R":[-0.56954,1.12038,0.3913],"finger2-3.R":[-0.56572,1.0978,0.4129],"finger3-1.R":[-0.59461,1.11222,0.35026],"finger3-2.R":[-0.59768,1.08764,0.37133],"finger3-3.R":[-0.59789,1.06164,0.39018],"finger4-1.R":[-0.60582,1.10399,0.32173],"finger4-2.R":[-0.61137,1.07966,0.33806],"finger4-3.R":[-0.61448,1.05153,0.35252],"finger5-1.R":[-0.60387,1.09921,0.29081],"finger5-2.R":[-0.60637,1.08229,0.2985],"finger5-3.R":[-0.60908,1.06043,0.30746],"upperleg01.R":[-0.10258,0.9671,0.02388],"upperleg02.R":[-0.15737,0.56753,0.03312],"lowerleg01.R":[-0.18403,0.32379,0.02402],"lowerleg02.R":[-0.21069,0.08005,0.01493],"foot.R":[-0.2122,0.04455,0.08568],"toe2-1.R":[-0.20781,0.02832,0.20134]}};
window.FIG_CAMS={"assisted-pullup":{"cam":[146,7,0,1.31,0.16,1.56],"tempo":[1.9,0.25,1.1,0.35]},"bb-bench":{"cam":[56,17,0,0.66,-0.02,1.08],"tempo":[1.9,0.25,1.1,0.35]},"bb-curl":{"cam":[36,5,0,1,0,1.08],"tempo":[1.9,0.25,1.1,0.35]},"bb-press":{"cam":[34,5,0,1.25,0.02,1.45],"tempo":[1.9,0.25,1.1,0.35]},"bb-row":{"cam":[128,15,0,0.8,-0.02,1.13],"tempo":[1.9,0.25,1.1,0.35]},"cable-crunch":{"cam":[60,9,0,0.98,0.18,1.27],"tempo":[1.9,0.25,1.1,0.35]},"cable-curl":{"cam":[60,7,0,0.92,0.32,1.17],"tempo":[1.9,0.25,1.1,0.35]},"cable-fly":{"cam":[18,9,0,0.98,-0.1,1.6],"tempo":[1.9,0.25,1.1,0.35]},"cable-lateral":{"cam":[20,8,0,0.98,0.1,1.58],"tempo":[1.9,0.25,1.1,0.35]},"cable-row":{"cam":[126,12,0,0.72,0.16,1.24],"tempo":[1.9,0.25,1.1,0.35]},"calf-machine":{"cam":[142,8,0,1.05,0.1,1.3],"tempo":[1.9,0.25,1.1,0.35]},"calf-raise":{"cam":[150,7,0,1.04,0,1.22],"tempo":[1.9,0.25,1.1,0.35]},"db-bench":{"cam":[56,17,0,0.66,-0.02,1.08],"tempo":[1.9,0.25,1.1,0.35]},"db-lateral":{"cam":[16,5,0,1.02,0,1.1],"tempo":[1.9,0.25,1.1,0.35]},"db-overhead-ext":{"cam":[122,8,0,1.18,-0.02,1.32],"tempo":[1.9,0.25,1.1,0.35]},"db-press":{"cam":[34,7,0,0.98,0.02,1.15],"tempo":[1.9,0.25,1.1,0.35]},"db-rdl":{"cam":[122,8,0,0.86,-0.06,1.12],"tempo":[1.9,0.25,1.1,0.35]},"db-row":{"cam":[128,15,0,0.8,-0.02,1.08],"tempo":[1.9,0.25,1.1,0.35]},"dip":{"cam":[42,6,0,1.08,-0.06,1.26],"tempo":[1.9,0.25,1.1,0.35]},"face-pull":{"cam":[142,10,0,1.05,0.28,1.28],"tempo":[1.9,0.25,1.1,0.35]},"hammer-curl":{"cam":[36,5,0,1,0,1.08],"tempo":[1.9,0.25,1.1,0.35]},"hip-thrust":{"cam":[64,13,0,0.46,-0.08,1.08],"tempo":[1.9,0.25,1.1,0.35]},"incline-bb":{"cam":[50,13,0,0.78,-0.02,1.06],"tempo":[1.9,0.25,1.1,0.35]},"incline-curl":{"cam":[60,8,0,0.78,0,1.06],"tempo":[1.9,0.25,1.1,0.35]},"incline-db":{"cam":[50,13,0,0.78,-0.02,1.06],"tempo":[1.9,0.25,1.1,0.35]},"lat-pulldown":{"cam":[148,9,0,1.12,0.22,1.38],"tempo":[1.9,0.25,1.1,0.35]},"leg-curl":{"cam":[66,3,0,0.74,0.02,1.22],"tempo":[1.9,0.25,1.1,0.35]},"leg-extension":{"cam":[52,10,0,0.74,0,1.22],"tempo":[1.9,0.25,1.1,0.35]},"leg-press":{"cam":[68,12,0,0.72,0.06,1.3],"tempo":[1.9,0.25,1.1,0.35]},"leg-raise":{"cam":[50,6,0,1.31,0.08,1.57],"tempo":[2.1,0.25,1.6,0.3]},"machine-press":{"cam":[34,9,0,0.95,-0.05,1.2],"tempo":[1.9,0.25,1.1,0.35]},"machine-row":{"cam":[130,11,0,0.83,0.14,1.16],"tempo":[1.9,0.25,1.1,0.35]},"machine-shoulder":{"cam":[38,8,0,1,-0.08,1.25],"tempo":[1.9,0.25,1.1,0.35]},"overhead-ext":{"cam":[112,6,0,1.12,-0.35,1.33],"tempo":[1.9,0.25,1.1,0.35]},"pec-deck":{"cam":[28,9,0,1.03,0.05,1.23],"tempo":[1.9,0.25,1.1,0.35]},"plank":{"cam":[60,13,0,0.32,-0.55,1.08],"tempo":[2,0.1,2,0.1]},"pull-up":{"cam":[152,5,0,1.31,-0.05,1.55],"tempo":[1.9,0.25,1.1,0.35]},"push-up":{"cam":[38,7,0,0.42,-0.5,1.12],"tempo":[1.9,0.25,1.1,0.35]},"pushdown":{"cam":[122,8,0,1.08,0.2,1.3],"tempo":[1.9,0.25,1.1,0.35]},"rdl":{"cam":[136,8,0,0.86,-0.06,1.18],"tempo":[1.9,0.25,1.1,0.35]},"rear-fly":{"cam":[148,24,0,0.86,0.06,1.08],"tempo":[1.9,0.25,1.1,0.35]},"rest":{"cam":[28,5,0,0.98,0,1.06],"tempo":[2,0.1,2,0.1]},"shrug":{"cam":[158,6,0,1.02,0,1.08],"tempo":[1.2,0.3,0.8,0.5]},"split-squat":{"cam":[58,9,0,0.82,-0.1,1.12],"tempo":[1.9,0.25,1.1,0.35]},"squat":{"cam":[46,8,0,0.9,-0.05,1.18],"tempo":[1.9,0.25,1.1,0.35]}};

;/* The person behind the exercises: turns a pose (where hips, hands and feet are) into bones.
   No graphics in here, so the same file also prepares the data for the iPhone app. */
(function(root){
'use strict';
// ---------- Vektoren, 3x3-Matrizen (Spalten a,b,c), Quaternionen ----------
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>Math.hypot(a[0],a[1],a[2]), nrm=a=>{const l=len(a)||1e-9;return[a[0]/l,a[1]/l,a[2]/l]}, mix=(a,b,t)=>a+(b-a)*t, mixv=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const perp=(v,d)=>nrm(sub(v,mul(d,dot(v,d)))), clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), RAD=Math.PI/180;
const m3=(a,b,c)=>[a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]];
const mv=(m,v)=>[m[0]*v[0]+m[3]*v[1]+m[6]*v[2],m[1]*v[0]+m[4]*v[1]+m[7]*v[2],m[2]*v[0]+m[5]*v[1]+m[8]*v[2]];
const mm=(a,b)=>{const r=[];for(let c=0;c<3;c++)for(let i=0;i<3;i++)r.push(a[i]*b[c*3]+a[i+3]*b[c*3+1]+a[i+6]*b[c*3+2]);return r};
const tr=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]], I3=[1,0,0,0,1,0,0,0,1];
const rx=d=>{const c=Math.cos(d*RAD),s=Math.sin(d*RAD);return[1,0,0,0,c,s,0,-s,c]}, ry=d=>{const c=Math.cos(d*RAD),s=Math.sin(d*RAD);return[c,0,-s,0,1,0,s,0,c]}, rz=d=>{const c=Math.cos(d*RAD),s=Math.sin(d*RAD);return[c,s,0,-s,c,0,0,0,1]};
const axisRot=(a,d)=>{const c=Math.cos(d*RAD),s=Math.sin(d*RAD),t=1-c,[x,y,z]=a;return[t*x*x+c,t*x*y+s*z,t*x*z-s*y,t*x*y-s*z,t*y*y+c,t*y*z+s*x,t*x*z+s*y,t*y*z-s*x,t*z*z+c]};
const fr=(d,n)=>{const p=perp(n,d);return m3(d,p,cross(d,p))};           // Rahmen aus Richtung und Scharnierachse
const frRot=(d,n,d0,n0)=>mm(fr(d,n),tr(fr(d0,n0)));
const swing=(a,b)=>{const c=cross(a,b),s=len(c),d=dot(a,b);if(s<1e-6)return d>0?I3:axisRot(perp([0.3,1,0.2],a),180);return axisRot(mul(c,1/s),Math.atan2(s,d)/RAD)};
const m2q=m=>{const t=m[0]+m[4]+m[8];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[(m[5]-m[7])/s,(m[6]-m[2])/s,(m[1]-m[3])/s,s/4]}
  else if(m[0]>m[4]&&m[0]>m[8]){const s=Math.sqrt(1+m[0]-m[4]-m[8])*2;q=[s/4,(m[3]+m[1])/s,(m[6]+m[2])/s,(m[5]-m[7])/s]}
  else if(m[4]>m[8]){const s=Math.sqrt(1+m[4]-m[0]-m[8])*2;q=[(m[3]+m[1])/s,s/4,(m[7]+m[5])/s,(m[6]-m[2])/s]}
  else{const s=Math.sqrt(1+m[8]-m[0]-m[4])*2;q=[(m[6]+m[2])/s,(m[7]+m[5])/s,s/4,(m[1]-m[3])/s]}return q};
const q2m=([x,y,z,w])=>{const l=Math.hypot(x,y,z,w);x/=l;y/=l;z/=l;w/=l;return[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)]};
const blend=(a,b,t)=>{const p=m2q(a),q=m2q(b);const s=(p[0]*q[0]+p[1]*q[1]+p[2]*q[2]+p[3]*q[3])<0?-1:1;return q2m(p.map((v,i)=>v*(1-t)+q[i]*s*t))};
const mir=v=>[-v[0],v[1],v[2]];

const alongY=d=>{const y=nrm(d),x=perp(Math.abs(y[1])>.95?[1,0,0]:[0,1,0],y);return m3(x,y,cross(x,y))};

const FD=root.FIG_RIG, NB=FD.bones.length, BI={}; FD.bones.forEach((b,i)=>BI[b[0]]=i);
const H0=n=>FD.bones[BI[n]][1];
// ---------- Ruhepose auswerten ----------
const LIMB={};
for(const s of ['.L','.R']){
  const S=H0('upperarm01'+s),E=H0('lowerarm01'+s),Wr=H0('wrist'+s),k=H0('finger3-1'+s),i2=H0('finger2-1'+s),i5=H0('finger5-1'+s);
  const hip=H0('upperleg01'+s),kn=H0('lowerleg01'+s),an=H0('foot'+s);
  const ud=nrm(sub(E,S)),fd=nrm(sub(Wr,E)),kd=nrm(sub(k,Wr));
  const a=nrm(sub(H0('finger3-2'+s),k)),b=nrm(sub(FD.tails['finger3-3'+s],H0('finger3-3'+s)));
  const th0=nrm(mixv(perp(sub(i2,i5),kd),nrm(sub(i2,i5)),.75)),kd1=perp(kd,th0);   // a bar lies across the hand along the knuckles
  LIMB[s]={ud,fd,hn:nrm(cross(ud,fd)),lu:len(sub(E,S)),lf:len(sub(Wr,E)),kd:kd1,th:th0,lk:len(sub(k,Wr)),curl:nrm(cross(a,b)),
    td:nrm(sub(kn,hip)),sd:nrm(sub(an,kn)),lt:len(sub(kn,hip)),ls:len(sub(an,kn)),kf:[0,0,1]};
}
const MID=mul(add(H0('upperleg01.L'),H0('upperleg01.R')),.5);
const ANKLE_Y=H0('foot.L')[1];

// where the middle of a bar sits in the hand: along the hand from the knuckles, and out from the palm
const AT=g=>HANDS.at[g]||HANDS.at[.014];
const HANDS=root.HANDS||{at:{.014:[-.004,.028]},h:{.014:Array.from({length:15},()=>[0,0,0,1])}};
// ---------- Pose lösen ----------
// Pose: hip Hüftmitte, pit Becken-Neigung (+ nach vorn), flex Wirbelsäule (+ rund), neck Kopf, aL/aR Arm, lL/lR Bein
function solve(P){
  const R={},T={}; // globale Drehung und Kopfposition je Knochen
  const Rr=mm(mm(ry(P.yaw||0),rz(P.roll||0)),rx(P.pit||0)); R.root=Rr;T.root=add(P.hip,mv(Rr,sub(H0('root'),MID)));
  let pr='root',cum=0; const spine=['spine05','spine04','spine03','spine02','spine01'],w=[.12,.2,.25,.25,.18];
  spine.forEach((b,i)=>{T[b]=add(T[pr],mv(R[pr],sub(H0(b),H0(pr))));cum+=w[i]*(P.flex||0);R[b]=mm(Rr,mm(ry((P.twist||0)*(i+1)/5),rx(cum)));pr=b});
  const Rc=R.spine01; let nk=0;
  ['neck01','neck02','head'].forEach((b,i)=>{T[b]=add(T[pr],mv(R[pr],sub(H0(b),H0(pr))));nk+=(P.neck||0)/3;R[b]=mm(Rc,rx(nk));pr=b});
  const out={grip:{},th:{},elbow:{},kn:{}};
  for(const s of ['.L','.R']){
    const L=LIMB[s],sg=s==='.L'?1:-1,a=s==='.L'?P.aL:(P.aR||null),m=(v)=>s==='.L'||P.aR?v:mir(v),A=a||P.aL,cl='clavicle'+s,sh='shoulder01'+s;
    T[cl]=add(T.spine01,mv(Rc,sub(H0(cl),H0('spine01'))));
    let u=A.ua?nrm(m(A.ua)):[0,-1,0],el,wr,f,n,th=nrm(A.tl?mv(Rc,nrm(m(A.tl))):m(A.th)),kd,Rh;const gW=A.gl?add(T.spine01,mv(Rc,sub(m(A.gl),H0('spine01')))):A.g?m(A.g):null,pW=A.pl?mv(Rc,m(A.pl)):A.pole?m(A.pole):null;
    if(A.loc){u=mv(Rc,u)}
    for(let it=0;it<18;it++){
      const uc=mv(tr(Rc),u),ang=Math.acos(clamp(-uc[1],-1,1))/RAD,hz=uc[2];
      const ele=36*Math.pow(clamp((ang-32)/122,0,1),1.75)+(A.shrug||0),pro=clamp(hz,-1,1)*Math.sin(clamp(ang,0,180)*RAD)*13+(A.scap||0);
      R[cl]=mm(Rc,mm(ry(-pro*sg),rz(ele*.62*sg)));
      T[sh]=add(T[cl],mv(R[cl],sub(H0(sh),H0(cl))));
      R[sh]=mm(Rc,mm(ry(-pro*1.2*sg),rz(ele*1.15*sg)));
      const S=T['upperarm01'+s]=add(T[sh],mv(R[sh],sub(H0('upperarm01'+s),H0(sh))));
      if(gW){ // Hand folgt dem Griff
        const g=gW,pole=nrm(pW);
        if(!kd)kd=perp(sub(g,S),th);
        const palm=mul(cross(kd,th),sg);                       // Handfläche
        const[gu,gw]=AT(A.gr);wr=sub(sub(g,mul(kd,L.lk+gu)),mul(palm,gw));
        let d=sub(wr,S),l=len(d);const mx=(L.lu+L.lf)*.9985;if(l>mx){d=mul(d,mx/l);l=mx;wr=add(S,d)}
        const c=clamp((L.lu*L.lu+l*l-L.lf*L.lf)/(2*L.lu*l),-1,1),dn=mul(d,1/l),pp=perp(pole,dn);
        el=add(S,add(mul(dn,L.lu*c),mul(pp,L.lu*Math.sqrt(1-c*c))));
        u=nrm(sub(el,S));f=nrm(sub(wr,el));n=nrm(cross(u,f));if(len(cross(u,f))<.05)n=nrm(cross(u,mul(pp,-1)));
        {const nk=A.kn?perp(m(A.kn),th):perp(f,th);kd=it<17?nrm(mixv(kd,nk,.6)):kd}
      }else{ // Gelenkwinkel
        const fb=perp(A.loc?mv(Rc,m(A.fb)):m(A.fb),u),e=(A.el||0)*RAD;
        f=add(mul(u,Math.cos(e)),mul(fb,Math.sin(e)));n=nrm(cross(u,fb));
        el=add(S,mul(u,L.lu));wr=add(el,mul(f,L.lf));
        const tw=A.loc?nrm(mv(Rc,m(A.th))):th;th=perp(tw,f);kd=A.kn?perp(m(A.kn),th):f;
      }
    }
    const R2=frRot(u,n,L.ud,L.hn),Rs=mm(swing(mv(R[sh],L.ud),u),R[sh]);
    R['upperarm02'+s]=R2;R['upperarm01'+s]=blend(Rs,R2,.45);
    T['upperarm02'+s]=add(T['upperarm01'+s],mv(R['upperarm01'+s],sub(H0('upperarm02'+s),H0('upperarm01'+s))));
    T['lowerarm01'+s]=el;const R1=R['lowerarm01'+s]=frRot(f,n,L.fd,L.hn);
    Rh=R['wrist'+s]=frRot(kd,th,L.kd,L.th);T['wrist'+s]=wr;
    const Ra=mm(swing(mv(Rh,L.fd),f),Rh);R['lowerarm02'+s]=blend(R1,Ra,.62);
    T['lowerarm02'+s]=add(el,mv(R1,sub(H0('lowerarm02'+s),H0('lowerarm01'+s))));
    const hq=A.hand||HANDS.h[A.gr||.014]||HANDS.h[.014],hm=s==='.L'?q2m:q=>q2m([q[0],-q[1],-q[2],q[3]]);
    for(let q=1;q<=5;q++){let p='wrist'+s,acc=Rh;for(let j=1;j<=3;j++){const b=`finger${q}-${j}${s}`;T[b]=add(T[p],mv(R[p],sub(H0(b),H0(p))));acc=mm(acc,hm(typeof hq==='string'||typeof hq==='number'?HANDS.h[hq][(q-1)*3+j-1]:hq[(q-1)*3+j-1]));R[b]=acc;p=b}}
    const palm=mul(cross(kd,th),sg);const[gu,gw]=AT(A.gr);out.grip[s]=add(add(wr,mul(kd,L.lk+gu)),mul(palm,gw));out.th[s]=th;out.elbow[s]=el;
    // ---- Bein
    const B=s==='.L'?P.lL:(P.lR||P.lL),ml=v=>s==='.L'||P.lR?v:mir(v),hp='upperleg01'+s;
    const hj=T[hp]=add(T.root,mv(Rr,sub(H0(hp),H0('root'))));let kj,aj,kf,td,sd;
    if(B.a){aj=ml(B.a);let d=sub(aj,hj),l=len(d);const mx=(L.lt+L.ls)*.9995;if(l>mx){d=mul(d,mx/l);l=mx;aj=add(hj,d)}
      const dn=mul(d,1/l),c=clamp((L.lt*L.lt+l*l-L.ls*L.ls)/(2*L.lt*l),-1,1);kf=perp(ml(B.kp||[0.15,0,1]),dn);
      kj=add(hj,add(mul(dn,L.lt*c),mul(kf,L.lt*Math.sqrt(1-c*c))))}
    else{td=nrm(ml(B.td));kf=perp(ml(B.kf||[0,1,0.2]),td);const k=(B.kn||0)*RAD;sd=add(mul(td,Math.cos(k)),mul(kf,-Math.sin(k)));kj=add(hj,mul(td,L.lt));aj=add(kj,mul(sd,L.ls))}
    td=nrm(sub(kj,hj));sd=nrm(sub(aj,kj));const hn=nrm(cross(td,perp(kf,td))),h0=nrm(cross(L.td,L.kf));
    const R2l=R['upperleg02'+s]=frRot(td,hn,L.td,h0);R[hp]=blend(mm(swing(mv(Rr,L.td),td),Rr),R2l,.6);
    T['upperleg02'+s]=add(hj,mv(R[hp],sub(H0('upperleg02'+s),H0(hp))));
    T['lowerleg01'+s]=kj;const Rk=R['lowerleg01'+s]=frRot(sd,hn,L.sd,h0);R['lowerleg02'+s]=Rk;T['lowerleg02'+s]=add(kj,mv(Rk,sub(H0('lowerleg02'+s),H0('lowerleg01'+s))));
    T['foot'+s]=aj;const Rf=B.ff?mm(Rk,rx(B.fp||0)):mm(ry((B.fy||0)*sg),rx(B.fp||0));R['foot'+s]=Rf;
    T['toe2-1'+s]=add(aj,mv(Rf,sub(H0('toe2-1'+s),H0('foot'+s))));R['toe2-1'+s]=mm(Rf,rx(-(B.toe||0)));out.kn[s]=kj;
  }
  out.M=pack(T,R);out.T=T;out.R=R;return out;
}
function pack(T,R){const M=new Float32Array(NB*12);
  FD.bones.forEach(([b,h],i)=>{const r=R[b],t=sub(T[b],mv(r,h));for(let c=0;c<3;c++){M[i*12+c*4]=r[c];M[i*12+c*4+1]=r[c+3];M[i*12+c*4+2]=r[c+6];M[i*12+c*4+3]=t[c]}});return M}
// Elternknochen: so bleibt die Figur beim Übergang zwischen zwei Übungen in sich ganz
const UPB={spine05:'root',spine04:'spine05',spine03:'spine04',spine02:'spine03',spine01:'spine02',neck01:'spine01',neck02:'neck01',head:'neck02',clavicle:'spine01',shoulder01:'clavicle',upperarm01:'shoulder01',upperarm02:'upperarm01',lowerarm01:'upperarm02',lowerarm02:'lowerarm01',wrist:'lowerarm02',upperleg01:'root',upperleg02:'upperleg01',lowerleg01:'upperleg02',lowerleg02:'lowerleg01',foot:'lowerleg02','toe2-1':'foot'};
const PAR={};FD.bones.forEach(([b])=>{const s=/\.[LR]$/.test(b)?b.slice(-2):'',k=s?b.slice(0,-2):b;if(k==='root')return;const f=/^finger(\d)-(\d)$/.exec(k);const p=f?(f[2]==='1'?'wrist':`finger${f[1]}-${f[2]-1}`):UPB[k];PAR[b]=BI[p+s]!==undefined?p+s:p});
// even turn from one place to the other, the short way round
const slerp=(a,b,t)=>{const p=m2q(a),q=m2q(b);let d=p[0]*q[0]+p[1]*q[1]+p[2]*q[2]+p[3]*q[3];const s=d<0?-1:1;d=Math.min(1,Math.abs(d));if(d>.9995)return q2m(p.map((v,i)=>v*(1-t)+q[i]*s*t));const o=Math.acos(d),n=Math.sin(o),u=Math.sin((1-t)*o)/n,w=Math.sin(t*o)/n*s;return q2m(p.map((v,i)=>v*u+q[i]*w))};
// points of the body that must not go below the floor
const LOW=[];for(const s of['.L','.R']){const f=H0('foot'+s),o=H0('toe2-1'+s),k=H0('lowerleg01'+s);LOW.push(['foot'+s,[f[0],.005,f[2]-.055]],['toe2-1'+s,[o[0],.005,o[2]+.055]],['lowerleg01'+s,[k[0],k[1],k[2]+.05]],['wrist'+s,H0('finger3-1'+s)],['lowerarm01'+s,H0('lowerarm01'+s)])}
{const h=H0('head'),r=H0('root');LOW.push(['head',[0,h[1]+.10,h[2]-.07]],['head',[0,h[1]+.10,h[2]+.12]],['root',[0,r[1],r[2]-.12]])}
const SOFT=40,under=(T,R)=>{let s=1;for(const[b,p]of LOW)s+=Math.exp(-SOFT*(T[b][1]+mv(R[b],sub(p,H0(b)))[1]));return Math.log(s)/SOFT};
// From one pose to another: every joint turns against its own parent, so arms and legs bend like arms and legs, and whoever gets up keeps the feet on the floor
function glide(a,b,t){const T={},R={};for(const[n]of FD.bones){const p=PAR[n];if(!p){R[n]=slerp(a.R[n],b.R[n],t);T[n]=mixv(a.T[n],b.T[n],t);continue}
    R[n]=mm(R[p],slerp(mm(tr(a.R[p]),a.R[n]),mm(tr(b.R[p]),b.R[n]),t));
    const da=mv(tr(a.R[p]),sub(a.T[n],a.T[p])),dbv=mv(tr(b.R[p]),sub(b.T[n],b.T[p]));T[n]=add(T[p],mv(R[p],mixv(da,dbv,t)))}
  const up=under(T,R)-mix(under(a.T,a.R),under(b.T,b.R),t);for(const n in T)T[n][1]+=up;return{T,R,M:pack(T,R),grip:b.grip,th:b.th}}
function lerpPose(a,b,t){ if(typeof a==='number')return typeof b==='number'?mix(a,b,t):b===undefined?a*(1-t):a; if(a===undefined)return typeof b==='number'?b*t:b; if(Array.isArray(a))return Array.isArray(b)?mixv(a,b,t):a;
  if(a&&typeof a==='object'){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b||{})]))o[k]=b?lerpPose(a[k],b[k],t):a[k];
    for(const k in o)if(o[k]===undefined)o[k]=(b||a)[k];return o} return a}


root.Pose={solve,glide,lerpPose,pack,LOW,PAR,BI,NB,H0,LIMB,v:{add,sub,mul,dot,cross,len,nrm,mix,mixv,perp,clamp,m3,mv,mm,tr,I3,rx,ry,rz,axisRot,m2q,q2m,blend,mir,alongY,swing}};
})(typeof window!=='undefined'?window:globalThis);

;/* Reads one exercise file (movement, equipment, light) and tells where everything is at a moment of the movement. */
(function(root){
'use strict';
const u16=(b,st)=>{const n=b.length/2,o=new Uint16Array(n),m=n/st;let j=0;for(let c=0;c<st;c++){let q=0;for(let i=0;i<m;i++,j++){q=(q+b[j]+(b[j+n]<<8))&65535;o[i*st+c]=q}}return o};
const u8=(b,st)=>{const n=b.length,o=new Uint8Array(n),m=n/st;let j=0;for(let c=0;c<st;c++){let q=0;for(let i=0;i<m;i++){q=(q+b[j++])&255;o[i*st+c]=q}}return o};
function parse(ab){const dv=new DataView(ab),h=dv.getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,h))),B=4+h,g=k=>new Uint8Array(ab,B+H.at[k][0],H.at[k][1]);
  const S={id:H.id,N:H.N,NB:H.NB,cam:H.cam,tempo:H.tempo,parts:H.parts,np:H.np,nv:H.nv,floorAt:H.fa,F:H.F};
  S.mot=new Int16Array(u16(g('mot'),H.NB*12).buffer);S.pm=new Float32Array(ab.slice(B+H.at.pm[0],B+H.at.pm[0]+H.at.pm[1]));
  S.gp=new Int16Array(u16(g('gp'),3).buffer);S.gn=new Int8Array(u8(g('gn'),3).buffer);S.gm=g('gm');S.gi=u16(g('gi'),1);
  {const a=g('ga'),n=H.nv;S.gk=[0,1,2].map(()=>new Uint8Array(n*4));for(let i=0;i<n;i++){let q=0;for(let k=0;k<3;k++){q=(q+a[k*n+i])&255;S.gk[k][i*4+3]=q}}}
  S.keys={};for(const s in H.sets){const[n,m]=H.sets[s],a=g(s+'A'),ix=u16(g(s+'I'),1),d=new Int8Array(ab,B+H.at[s+'D'][0],H.at[s+'D'][1]),K=[0,1,2].map(()=>new Int8Array(n*4));for(let i=0;i<n;i++){let q=0;for(let k=0;k<3;k++){q=(q+a[k*n+i])&255;K[k][i*4+3]=q}}for(let j=0;j<m;j++)for(let k=0;k<3;k++)for(let c=0;c<3;c++)K[k][ix[j]*4+c]=d[(k*3+c)*m+j];S.keys[s]=K}
  {const F=H.F,a=g('fl');S.floor=new Uint8Array(F*F*4);for(let k=0;k<3;k++)for(let y=0;y<F;y++){let q=0;for(let x=0;x<F;x++){q=(q+a[(k*F+y)*F+x])&255;S.floor[(y*F+x)*4+k]=q}}}
  return S}
// Between the stored steps the way is a smooth curve, not a row of straight lines. At both ends the movement comes to rest.
function between(S,k){const x=Math.max(0,Math.min(1,k))*(S.N-1),i=Math.min(S.N-2,Math.floor(x)),f=x-i,g=f*f,h=g*f,n=S.N-1;let w=[-.5*f+g-.5*h,1-2.5*g+1.5*h,.5*f+2*g-1.5*h,-.5*g+.5*h],at=[i-1,i,i+1,i+2];if(i===0){at[0]=0;w[1]+=2*w[0];w[2]-=w[0];w[0]=0}if(i+2>n){at[3]=n;w[2]+=2*w[3];w[1]-=w[3];w[3]=0}return[at,w]}
// bones as 3x4 matrices at k (0 short end, 1 long end)
function bones(S,k){const[at,w]=between(S,k),n=S.NB*12,o=new Float32Array(n),m=S.mot,[a,b,c,d]=at.map(i=>i*n),[p,q,r,s]=w;for(let j=0;j<n;j++)o[j]=(m[a+j]*p+m[b+j]*q+m[c+j]*r+m[d+j]*s)/(j%4===3?8191:32767);return o}
function parts(S,k){const[at,w]=between(S,k),o=[],n=S.np*12;for(let p=0;p<S.np;p++){const m=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<3;r++){let v=0;for(let h=0;h<4;h++)if(w[h])v+=S.pm[at[h]*n+p*12+c*3+r]*w[h];m[c*4+r]=v}m[15]=1;o.push(m)}return o}
// how much each of the three cloth shapes counts; round in the middle, so nothing changes speed there
const weights=(k,g=0)=>{const u=Math.pow(Math.abs(2*k-1),1.5),w=k<.5?[u,1-u,0]:[0,1-u,u];return[w[0]*(1-g),w[1]*(1-g),w[2]*(1-g),g*.86]};
async function inflate(buf){return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()}
root.Scene={parse,bones,parts,weights,inflate};
})(typeof window!=='undefined'?window:globalThis);

;/* The studio: light, materials and shadows for the figure and the equipment. WebGL 2, no library. */
(function(root){
'use strict';
const {add,sub,mul,dot,cross,len,nrm,mix,mixv,clamp,mv,mm,tr}=root.Pose.v, NB=root.Pose.NB, HB=root.Pose.BI.head*12, RAD=Math.PI/180;
const KS=1280;
const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
`;
const SKIN=`uniform vec4 B[${NB*3}];
mat4x3 bone(uvec4 i,vec4 w){mat4x3 m=mat4x3(0.);float s=w.x+w.y+w.z+w.w;for(int k=0;k<4;k++){float f=w[k]/s;if(f<=0.)continue;int o=int(i[k])*3;vec4 a=B[o],b=B[o+1],c=B[o+2];m+=f*mat4x3(a.x,b.x,c.x,a.y,b.y,c.y,a.z,b.z,c.z,a.w,b.w,c.w);}return m;}
`;
// what one key pose adds: how far the skin moves (contact, tension) and how much sky it sees
const KEYS=`uniform vec4 kw;uniform float dsc;in vec4 k0,k1,k2;vec4 key(){return k0*kw.x+k1*kw.y+k2*kw.z+vec4(0.,0.,0.,kw.w);}
`;
const LIGHT=`uniform vec3 eye,Lk,side;uniform mat4 SV;uniform sampler2DShadow sm;uniform sampler2D sd;uniform float day,fade;
const vec2 D[16]=vec2[16](vec2(.0,.0),vec2(-.39,.19),vec2(.15,-.47),vec2(.42,.31),vec2(-.29,-.53),vec2(-.13,.62),vec2(.67,-.12),vec2(-.70,-.14),vec2(.42,-.64),vec2(.35,.74),vec2(-.62,.58),vec2(-.62,-.66),vec2(.93,.27),vec2(.06,-.96),vec2(-.97,.24),vec2(.86,-.52));
float shade(vec3 P,vec3 N,float r){float nl=clamp(dot(N,Lk),0.,1.);vec4 q=SV*vec4(P+N*(.004+.010*(1.-nl)),1.);vec3 s=q.xyz*.5+.5;if(s.z>1.||any(lessThan(s.xy,vec2(.002)))||any(greaterThan(s.xy,vec2(.998))))return 1.;
 float zb=0.,n=0.;for(int i=0;i<10;i++){float z=texture(sd,s.xy+D[i]*.013).r;float h=step(z,s.z-.0012);n+=h;zb+=h*z;}if(n<.5)return 1.;
 float w=clamp((s.z-zb/n)*7.5*.075/3.5*2.2,.0016,.0125)*r;float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,cg=cos(g),sg=sin(g);mat2 q2=mat2(cg,sg,-sg,cg);float o=0.;for(int i=0;i<14;i++)o+=texture(sm,vec3(s.xy+q2*D[i]*w,s.z-.0007-w*.035));return o/14.;}
float shadeF(vec3 P){vec4 q=SV*vec4(P,1.);vec3 s=q.xyz*.5+.5;if(s.z>1.||any(lessThan(s.xy,vec2(.002)))||any(greaterThan(s.xy,vec2(.998))))return 1.;float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;float zb=0.,n=0.;
 for(int i=0;i<9;i++){float r=sqrt((float(i)+.5)/9.),a=float(i)*2.39996+g;float z=texture(sd,s.xy+vec2(cos(a),sin(a))*r*.022).r;float h=step(z,s.z-.0008);n+=h;zb+=h*z;}if(n<.5)return 1.;
 float w=clamp((s.z-zb/n)*.36,.0014,.021),o=0.;for(int i=0;i<18;i++){float r=sqrt((float(i)+.5)/18.),a=float(i)*2.39996+g*1.7;o+=texture(sm,vec3(s.xy+vec2(cos(a),sin(a))*r*w,s.z-.0007));}return o/18.;}
// a soft box as seen in a mirror of a given roughness
float box(vec3 R,vec3 L,vec3 X,vec2 h,float b){float z=dot(R,L);if(z<=0.)return 0.;vec3 Y=cross(L,X);vec2 p=vec2(dot(R,X),dot(R,Y))/z;vec2 a=smoothstep(h+b,h-b,abs(p));return a.x*a.y*smoothstep(0.,.25,z);}
vec3 room(vec3 R,float rough){float b=mix(.05,.85,rough),k=1./(1.+2.2*rough*rough*3.);
 vec3 X=normalize(cross(vec3(0.,1.,0.),Lk));float key=box(R,Lk,X,vec2(.42,.62),b);
 vec3 LS=normalize(-side*.92+vec3(0.,.22,0.)+Lk*.10);float strip=box(R,LS,normalize(cross(vec3(0.,1.,0.),LS)),vec2(.13,.95),b);
 vec3 LB=normalize(side*.50+vec3(0.,.55,0.)-normalize(vec3(eye.x,0.,eye.z)+1e-4)*.0-Lk*.62);float back=box(R,LB,normalize(cross(vec3(0.,1.,0.),LB)),vec2(.30,.8),b);
 float top=smoothstep(.35-.6*rough,1.,R.y);float g=.5+.5*R.y;
 vec3 sky=mix(mix(vec3(.030,.032,.036),vec3(.36,.35,.335),day),mix(vec3(.10,.115,.135),vec3(.86,.87,.88),day),smoothstep(-.15-.5*rough,.55+.4*rough,R.y));
 return sky+vec3(1.,.97,.93)*key*mix(3.6,2.9,day)*k+vec3(.86,.93,1.)*strip*mix(2.4,1.5,day)*k+vec3(1.,.98,.95)*back*mix(2.6,1.3,day)*k+top*mix(.32,.55,day);}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
float vis(float nl,float nv,float a){float k=a*.5;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
vec3 fres(vec3 f0,float c,float r){return f0+(max(vec3(1.-r),f0)-f0)*pow(1.-c,5.);}
vec2 dfg(float r,float nv){vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04);vec4 q=r*c0+c1;float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;return vec2(-1.04,1.04)*a+q.zw;}
// light that comes from everywhere, by how much of it reaches this spot
vec3 amb(vec3 N,float ao,vec3 alb){float u=.5+.5*N.y;vec3 s=mix(mix(vec3(.085,.080,.078),vec3(.40,.375,.35),day),mix(vec3(.24,.265,.30),vec3(.86,.87,.885),day),u*u*(3.-2.*u));
 vec3 b=max(vec3(ao),((ao*(2.0404*alb-.3324)-(4.7951*alb-.6417))*ao+(2.7552*alb+.6903))*ao);return s*b;}
vec3 fill(vec3 N,float ao){vec3 LS=normalize(-side*.85+vec3(0.,.20,0.)+Lk*.25);vec3 LB=normalize(side*.45+vec3(0.,.40,0.)-Lk*.75);
 return vec3(.80,.90,1.)*pow(clamp(dot(N,LS)*.6+.4,0.,1.),1.6)*mix(.30,.20,day)*ao+vec3(1.,.96,.92)*pow(clamp(dot(N,LB)*.75+.25,0.,1.),1.8)*mix(.62,.26,day)*ao;}
vec3 tone(vec3 c){c=max(c,0.);float x=min(c.r,min(c.g,c.b)),o=(x<.08?x-6.25*x*x:.04)*.25;c-=o;float p=max(c.r,max(c.g,c.b));const float s=.74,d=.15;if(p>=s){float e=1.-s,n=1.-e*e/(p+e-s);c*=n/p;float g=1.-1./(d*(p-n)+1.);c=mix(c,vec3(n),g);}
 return mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
#define KEYC (vec3(1.,.972,.94)*mix(2.6,1.86,day))
`;
const BODY_VS=HEAD+SKIN+KEYS+`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 t;layout(location=3) in vec2 uv;layout(location=4) in uvec4 wi;layout(location=5) in vec4 ww;
uniform mat4 VP;out vec3 vP,vN,vT,vR;out vec2 vU;out float vA;void main(){vec4 k=key();mat4x3 m=bone(wi,ww);vP=m*vec4(p+k.xyz*dsc,1.);vN=mat3(m)*n;vT=mat3(m)*t;vU=uv;vA=k.w;vR=p;gl_Position=VP*vec4(vP,1.);}`;
const NOISE=`float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
const BODY_FS=HEAD+LIGHT+NOISE+`in vec3 vP,vN,vT,vR;in vec2 vU;in float vA;uniform sampler2D tn,tc,tm,ti;uniform float act[16];uniform vec3 glow,tint;uniform float pulse,nk;out vec4 o;
void main(){vec3 G=normalize(vN),T=normalize(vT-G*dot(G,vT)),Bt=cross(G,T);vec3 q=texture(tn,vU).xyz*2.-1.;q.xy*=nk;vec3 N=normalize(T*q.x+Bt*q.y+G*q.z),V=normalize(eye-vP);
 vec3 a=texture(tc,vU).rgb;a=pow(a,vec3(2.2))*tint;vec3 m=texture(tm,vU).rgb;int id=int(texelFetch(ti,ivec2(vU*vec2(textureSize(ti,0))),0).r*255.+.5);
 float lv=mix(act[id&15],act[id>>4],m.g),on=smoothstep(.0,.9,lv)*m.r;
 float cav=mix(1.,m.b,.85),ao=vA*cav;
 // working muscle: warm colour under the skin, soft at the edges, stronger the harder it works
 vec3 mc=mix(a*vec3(1.20,.44,.31),glow,.07)*mix(.95,1.05,pulse);a=mix(a,mc,on*.68);
 float r=mix(.47,.43,on)+.06*(m.b-.5);
 float nl=dot(N,Lk),ng=dot(G,Lk),nv=clamp(dot(N,V),.02,1.);float sh=shade(vP,G,1.);
 // skin lets red light travel further than blue, so the edge of a shadow turns warm
 vec3 nn=vec3(mix(ng,nl,.55),nl,nl);vec3 w=vec3(.34,.16,.10);vec3 d=clamp((nn+w)/(1.+w),0.,1.);d*=d*(1.4-.4*d);vec3 s3=mix(vec3(.17,.105,.07),vec3(1.),vec3(pow(sh,.8),sh,pow(sh,1.06)));
 vec3 E=KEYC*1.12*d*s3+amb(N,ao,a)*mix(.95,.86,day)+fill(N,ao);vec3 c=a*E*.82;
 // light through thin parts and along the edge
 vec3 H=normalize(Lk+V);float nh=clamp(dot(N,H),0.,1.),f=.028+.972*pow(1.-clamp(dot(V,H),0.,1.),5.);
 float sp=(ggx(nh,r*r)*.75+ggx(nh,.10)*.25)*vis(clamp(nl,0.,1.),nv,r*r);c+=KEYC*clamp(nl,0.,1.)*sh*sp*f*1.15*cav;
 vec3 R=reflect(-V,N);vec2 g=dfg(r,nv);float un=1.-.86*(1.-smoothstep(-.50,.10,N.y))*(.4+.6*(1.-smoothstep(-.50,.10,G.y)));c+=room(R,r)*(.030*g.x+g.y)*ao*(.55+.45*cav)*mix(1.05,.70,day)*un;   // what faces down mirrors the body, not the room

 vec3 LB=normalize(side*.55+vec3(0.,.38,0.)-Lk*.70);float e=pow(1.-nv,3.);c+=e*(clamp(dot(N,LB)*.8+.2,0.,1.))*mix(vec3(.85,.80,.76),vec3(.20),day)*ao*un*mix(vec3(1.),a*2.+.4,.5);
 c+=glow*on*(.010+.014*pulse)*mix(1.2,.6,day);
 o=vec4(tone(c)*fade,fade);}`;
// hair: locks with strands along them; everything hangs on the head
const HAIR_VS=HEAD+`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 t;layout(location=3) in vec4 a;layout(location=4) in float k;uniform mat4 VP;uniform vec4 Hb[3];out vec3 vP,vN,vT;out vec4 vA;flat out float vK;
void main(){vec4 q=vec4(p,1.);vP=vec3(dot(Hb[0],q),dot(Hb[1],q),dot(Hb[2],q));vN=vec3(dot(Hb[0].xyz,n),dot(Hb[1].xyz,n),dot(Hb[2].xyz,n));vT=vec3(dot(Hb[0].xyz,t),dot(Hb[1].xyz,t),dot(Hb[2].xyz,t));vA=a;vK=k;gl_Position=VP*vec4(vP,1.);}`;
const HAIR_FS=HEAD+LIGHT+`in vec3 vP,vN,vT;in vec4 vA;flat in float vK;uniform vec3 hairc;out vec4 o;float h1(float x){x=fract(x*.1031);x*=x+33.33;x*=x+x;return fract(x);}
void main(){float w=vA.x,v=vA.y,sd=vA.z,li=vA.w,far=clamp(fwidth(w)*7.-.25,0.,1.);float q=w*7.+sd*91.;float s=h1(floor(q)+17.),f=abs(fract(q)-.5)*2.;s=mix(s,.5,far);
 if(vK>2.5){float g=fract(w*13.);if(v>.15&&abs(g-.5)>.5*(1.05-v))discard;}else if(vK<1.5&&v>mix(.80,1.02,s))discard;
 vec3 V=normalize(eye-vP),N=normalize(vN);if(dot(N,V)<0.)N=normalize(N-V*dot(N,V)*1.6);vec3 T=normalize(vT);N=normalize(N-T*dot(N,T));
 vec3 a=hairc*mix(.74,1.30,sd)*mix(.72,1.22,s)*mix(.60,1.10,v)*mix(1.,mix(1.,.72,f*f),1.-far);if(vK>2.5)a=hairc*.30;else if(vK>1.5)a=hairc*mix(.8,1.2,s);
 float ao=mix(.16,1.,li)*mix(.62,1.,smoothstep(0.,.45,v)),sh=shade(vP,N,1.),tl=dot(T,Lk),nl=dot(N,Lk);
 float d=mix(clamp(nl*.72+.28,0.,1.),sqrt(max(1.-tl*tl,0.))*clamp(nl*.6+.6,0.,1.),.45);vec3 H=normalize(Lk+V);
 vec3 T1=normalize(T+N*(.06+.16*(s-.5))),T2=normalize(T-N*(.10-.16*(s-.5)));float a1=dot(T1,H),a2=dot(T2,H);float p1=pow(max(1.-a1*a1,0.),46.),p2=pow(max(1.-a2*a2,0.),14.);float vs=clamp(nl*2.+.4,0.,1.);
 vec3 c=a*(KEYC*d*sh+amb(N,ao,a)*1.05+fill(N,ao))*.86+KEYC*sh*vs*ao*(p1*.040*vec3(1.,.93,.84)+p2*a*.80);
 c+=room(reflect(-V,N),.62)*.010*ao;o=vec4(tone(c)*fade,fade);}`;
const THING_VS=HEAD+KEYS+SKIN+`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in float mt;layout(location=3) in vec2 ax;layout(location=4) in uvec4 wi;layout(location=5) in vec4 ww;uniform mat4 VP;uniform mat4 Mo;uniform float worn,rs;uniform float act[16];out vec3 vP,vN,vR,vQ;out vec2 vX;out float vA,vW;flat out int vM;
void main(){vec4 k=key();vec3 q=p+k.xyz*dsc;mat4x3 m;if(worn>.5)m=bone(wi,ww);else m=mat4x3(Mo[0].xyz,Mo[1].xyz,Mo[2].xyz,Mo[3].xyz);vP=m*vec4(q,1.);vN=mat3(m)*n;vR=p*rs;vQ=n;vX=ax;vA=k.w;vM=int(mt+.5);vW=0.;gl_Position=VP*vec4(vP,1.);}`;
// materials: colour, roughness, metal, surface
const THING_FS=()=>HEAD+LIGHT+NOISE+MK.map((k,i)=>`#define M_${k} ${i}\n`).join('')+`in vec3 vP,vN,vR,vQ;in vec2 vX;in float vA,vW;flat in int vM;uniform vec3 glow;uniform float pulse;uniform vec4 mc[28];uniform vec4 mp[28];uniform float ghost;out vec4 o;
float seam(float d,float wide,float w){return (1.-smoothstep(wide,wide+w*1.3,abs(d)))*min(1.,(wide*2.+.0006)/w);}
float stitch(float d,float along,float w){return w<.0009?(1.-smoothstep(.0003,.0003+w,abs(d)))*step(.38,fract(along*260.)):0.;}
int shorts(inout vec3 b,inout float dk,inout vec2 x2){float x=vR.x,z=vR.z,y=vR.y-(1.142-.06*clamp(z,-.1,.12)),ax=abs(x),h=vX.x,l=0.,st=0.,wx=fwidth(x)+1e-5,wy=fwidth(y)+1e-5,wz=fwidth(z)+1e-5,wh=fwidth(h)+1e-5;   // fine seams, everything in one colour
 bool front=z>.012;float under=step(y,-.034);
 l=max(l,seam(y+.034,.0006,wy));st=max(st,max(stitch(y+.031,x+z,wy),stitch(y+.0035,x+z,wy)));                                    // waistband
 l=max(l,seam(x,.0004,wx)*under*(front?1.:.85)*step(.86,vR.y)*step(ax,.02));                                                     // middle seam, front and back
 if(front&&ax<.06){float e=.017-.017*(1.-smoothstep(-.140,-.112,y));l=max(l,seam(x,.0008,wx)*step(-.140,y));st=max(st,stitch(x-e,y,wx+wy)*step(-.140,y)*under);}   // front closing
 if(ax>.10)l=max(l,seam(z-.012,.0004,wz)*under);                                                                                // side seam
 if(front&&ax>.05){float t=clamp((-.034-y)/.125,0.,1.),d=(z-mix(.088,.018,t))*.87;l=max(l,seam(d,.0008,wz+wy*.5)*under*step(-.159,y));st=max(st,stitch(d-.006,y,wz+wy*.5)*under*step(-.159,y));}  // slanted pocket
 if(!front&&x<-.040&&x>-.112)l=max(l,seam(y+.086,.0009,wy)*under);                                                                // one back pocket
 st=max(st,stitch(h-.021,x*1.3+z,wh));l=max(l,seam(h-.0225,.0003,wh)*.6);                                                         // hem
 dk*=(1.+.20*clamp(vX.y,-1.,0.)+.10*max(vX.y,0.))*(1.-.50*l)*(1.+.35*st);return M_shorts;}
int shoe(inout float dk,inout vec2 x2){float x=abs(vR.x),z=vR.z,y=vR.y;if(vX.x>2.5){dk=1.12;return M_lace;}if(vX.x>1.5)return M_lace;if(vX.x<-1.6)return M_lining;
 float yb=-.024+.013*pow(smoothstep(.175,.262,z),1.4)+.007*smoothstep(-.040,-.068,z)+.0095*exp(-pow((z-.046)/.026,4.));
 if(vX.x<0.){dk=mix(1.,.72,smoothstep(.25,.0,-vX.x));return y<yb+.0072?M_sole:M_foam;}
 dk=mix(.70,1.,smoothstep(0.,.35,vX.x));float h=-.016+.55*(y-.02)-.25*max(y-.075,0.);float e=max(fwidth(z-h)*.7,.0002);
 if(z<h+.0014&&y<.103){float k=smoothstep(h+e,h-e,z);x2=vec2(float(M_heel),k);dk*=mix(.55,1.,smoothstep(.0,.0014,abs(z-h)));}
 else{vec2 c=vec2((z-.112)/.052,(y-.040)/.022);float w=smoothstep(1.,.55,length(c))*step(.022,abs(x-.2105));vec2 g=vec2(z,y)*300.;g.x+=.5*floor(g.y);vec2 f=fract(g)-.5;float px=length(fwidth(vR.zy))*300.;dk*=1.-.62*w*mix(smoothstep(.40,.22,length(f*vec2(1.,1.25))),.35,clamp(px*1.1-.3,0.,1.));}
 if(z>.028&&z<.140&&y>.050){float zc=clamp(z,.046,.122),hw=.0085+.0045*smoothstep(.125,.06,z),dd=length(vec2(x-.2105,z-zc))-hw;dk*=mix(1.,.66,smoothstep(.0006,-.0006,dd))*(1.-.35*smoothstep(.0012,.0,abs(dd-.0012)));}
 return M_knit;}
int eyeball(inout float dk,inout vec2 x2,inout float ao){vec2 q=vX;float d=length(q),w=fwidth(d)*.75+1e-6,far=smoothstep(.0003,.0013,w),R=.0070+.0005*far;
 float i=1.-smoothstep(R-w,R+w,d),p=1.-smoothstep(.0027-w,.0027+w,d),lid=mix(1.,.34,smoothstep(-.0022,.0040,q.y));   // the lid lays a shadow over the upper part
 float white=mix(.54,.26,smoothstep(.0062,.0125,abs(q.x)))*mix(1.,1.08,far),iris=mix(1.02,.24,smoothstep(.0036,.0070,d))*mix(1.,.50,far);
 dk=mix(white,iris*(1.-.90*p),i)*lid;x2=vec2(float(M_iris),i);ao*=mix(.62,1.,i)*mix(1.,.62,far)*lid;return M_eye;}
void main(){vec3 N=normalize(vN),V=normalize(eye-vP);if(!gl_FrontFacing)N=-N;vec3 b=vec3(0.);float dk=1.;int M=vM;vec2 x2=vec2(0.);float ao0=vA;if(M==30){M=shorts(b,dk,x2);if(!gl_FrontFacing){float q=1.-smoothstep(.07,.11,vX.x);dk*=mix(1.,.42,q);ao0*=mix(1.,.35,q);if(q<.5)N=-N;}}else if(M==31)M=shoe(dk,x2);else if(M==32)M=eyeball(dk,x2,ao0);vec3 a=mix(mc[M].rgb,mc[int(x2.x)].rgb,x2.y)*dk;float r=mp[M].x,me=mp[M].y,k=mp[M].z,sheen=mp[M].w;float ao=ao0;
 // surface: 1 leather grain, 2 knit, 3 knurl, 4 powder coat, 5 brushed, 6 rubber
 float px=length(fwidth(vR));
 if(k>.5){float s=k<1.5?620.:k<2.5?1500.:k<3.5?1.:k<4.5?700.:k<5.5?1.:420.;float am=k<1.5?.16:k<2.5?.17:k<4.5?.05:.10;float lod=clamp(1.3-px*s*.75,0.,1.);
  if((k<2.5||k>3.5)&&k<4.5||k>5.5){if(k>1.5&&k<2.5){vec3 q=vR*s;float w=sin(q.x+q.z)*sin(q.y*1.0);b+=vec3(cos(q.x+q.z)*sin(q.y),sin(q.x+q.z)*cos(q.y),cos(q.x+q.z)*sin(q.y))*am*lod;a*=1.+.16*w*lod;}
   else{vec3 e=vec3(.7,0.,0.);vec3 q=vR*s;float h=vn(q);b+=vec3(vn(q+e.xyy)-h,vn(q+e.yxy)-h,vn(q+e.yyx)-h)*-am*4.*lod;a*=1.+(h-.5)*.12*lod;}}
  N=normalize(N+b);}
 float nl=dot(N,Lk),nv=clamp(dot(N,V),.02,1.),sh=shade(vP,normalize(vN)*sign(dot(N,vN)+1e-4),1.);vec3 f0=mix(vec3(.04),a,me);vec3 gx=dFdx(vN),gy=dFdy(vN);float va=min(.6*(dot(gx,gx)+dot(gy,gy)),.30),al=sqrt(max(r*r*r*r,.00014)+va);   // an edge finer than a dot shines softly instead of breaking into dashes

 float w=sheen>0.?.12:.0;float d=clamp((nl+w)/(1.+w),0.,1.);vec3 E=KEYC*d*sh+amb(N,ao,a)+fill(N,ao);vec3 c=a*(1.-me)*E*.82;
 vec3 H=normalize(Lk+V);float nh=clamp(dot(N,H),0.,1.);vec3 sp=KEYC*clamp(nl,0.,1.)*sh*ggx(nh,al)*vis(clamp(nl,0.,1.),nv,al)*fres(f0,clamp(dot(V,H),0.,1.),0.);if(M==M_frame)sp/=1.+1.6*max(sp.r,max(sp.g,sp.b));c+=sp;   // seen along its face a painted bar shines, but never turns white
 vec2 g=dfg(r,nv);float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.);c+=room(reflect(-V,N),r)*(f0*g.x+g.y)*mix(so,ao,.35)*mix(1.,.85,day);
 if(M==M_frame){vec3 G=normalize(vN)*sign(dot(N,vN)+1e-4);float gv=clamp(dot(G,V),.02,1.),f1=.04+.96*pow(1.-gv,5.),cl=sqrt(.00026+va);c=c*(1.-f1*.5)+room(reflect(-V,G),max(.11,sqrt(cl)*.8))*f1*mix(so,ao,.3)*mix(1.1,.30,day)+KEYC*clamp(dot(G,Lk),0.,1.)*sh*ggx(clamp(dot(G,H),0.,1.),cl)*vis(clamp(dot(G,Lk),0.,1.),gv,cl)*.04;}   // lacquer over the paint
 if(sheen>0.){float e=pow(1.-nv,3.5);c+=a*e*sheen*(KEYC*.25*sh+1.1*ao)*(.6+.4*nl);}
 float f=fade*ghost;o=vec4(tone(c)*f,f);}`;
const DB_VS=HEAD+SKIN+KEYS+`layout(location=0) in vec3 p;layout(location=4) in uvec4 wi;layout(location=5) in vec4 ww;uniform mat4 VP;void main(){gl_Position=VP*vec4(bone(wi,ww)*vec4(p+key().xyz*dsc,1.),1.);}`;
const DT_VS=HEAD+`layout(location=0) in vec3 p;uniform mat4 VP,Mo;void main(){gl_Position=VP*Mo*vec4(p,1.);}`;
const D_FS=HEAD+`void main(){}`;
const FLOOR_VS=HEAD+`layout(location=0) in vec2 p;uniform mat4 VP;uniform vec3 ctr;uniform float rad;out vec3 vP;out vec2 vD;void main(){vD=p;vP=vec3(ctr.x+p.x*rad,0.,ctr.z+p.y*rad);gl_Position=VP*vec4(vP,1.);vec4 b=VP*vec4(vP-vec3(0.,.035,0.),1.);gl_Position.z=b.z*gl_Position.w/b.w;}`;
const FLOOR_FS=HEAD+LIGHT+`in vec3 vP;in vec2 vD;uniform sampler2D fs;uniform vec4 fr;uniform vec4 kw;uniform vec3 shc;out vec4 o;void main(){float d=length(vD);if(d>.92)discard;float e=1.-smoothstep(.45,1.,d);e*=e;
 vec2 q=(vP.xz-fr.xy)/fr.zw+.5;vec3 t=texture(fs,q).rgb;float in_=step(abs(q.x-.5),.5)*step(abs(q.y-.5),.5);float ao=1.-(1.-dot(t,kw.xyz)-kw.w/.86)*in_;
 float s=1.-shadeF(vP);float a=1.-(1.-s*mix(.62,.30,day))*(1.-(1.-ao)*mix(.80,.62,day));a*=e;
 float pool=(1.-day)*exp(-d*d*4.5)*.07;vec3 c=shc*a+vec3(.95,.97,1.)*pool*(1.-a);float al=clamp(a+pool,0.,1.);o=vec4(c,al)*fade;}`;

const m4m=(a,b)=>{const r=new Float32Array(16);for(let c=0;c<4;c++)for(let i=0;i<4;i++)r[c*4+i]=a[i]*b[c*4]+a[i+4]*b[c*4+1]+a[i+8]*b[c*4+2]+a[i+12]*b[c*4+3];return r};
const persp=(f,a,n,z)=>{const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0]};
const ortho=(s,n,f)=>[1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1];
const look=(e,c,u)=>{const z=nrm(sub(e,c)),x=nrm(cross(u,z)),y=cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]};
const hex=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)});
// name: [colour, roughness, metal, surface, sheen]
const MAT={shorts:['#151C39',.74,0,2,.45],band:['#161E3D',.70,0,2,.45],trim:['#D9D2C4',.70,0,2,.3],knit:['#161D3A',.84,0,2,.45],foam:['#232A44',.70,0,6,0],sole:['#1A1F30',.66,0,6,0],lace:['#161D38',.8,0,2,.3],lining:['#141A33',.9,0,2,.2],
 frame:['#24505A',.42,0,4,0],pad:['#74432B',.50,0,1,.25],piping:['#4E2B1B',.55,0,1,.1],steel:['#C9CCD0',.22,1,0,0],knurl:['#A9ADB3',.38,1,0,0],rubber:['#1D1E21',.62,0,6,0],plastic:['#23262B',.40,0,0,0],ring:['#C96F4A',.5,0,0,0],white:['#ECE8DF',.5,0,0,0],eye:['#D8C6B8',.20,0,0,0],iris:['#6B4A2C',.10,0,0,0],pupil:['#0B0A0A',.08,0,0,0],heel:['#141B2B',.38,0,1,.10],mat:['#3A5F63',.85,0,1,.2],wood:['#B98E62',.45,0,5,0],cable:['#3A3D42',.35,.6,0,0],stack:['#33383F',.45,.3,0,0],gold:['#FFC468',.33,.78,0,0]};
const MK=Object.keys(MAT),MI={};MK.forEach((k,i)=>MI[k]=i);

class Stage{
  constructor(cv,data,o={}){this.o=o;const gl=this.gl=o.gl||cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)throw new Error('no WebGL 2');
    this.theme='light';this.yaw=0;this.pit=0;this.zoom=1;this.fade=1;this.frame=null;this.act=new Float32Array(16);this.D=data;this.P={};if(!o.soft)for(const _ of this.build(data));}
  // the same start in small steps with a picture of the page between them. The chip gets all programs first and says when they are ready.
  static async soft(cv,data,off=()=>false){const s=new Stage(cv,data,{soft:1}),rest=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));for(const ready of s.build(data)){await rest();for(let i=0;ready&&i<240&&!ready();i++)await rest();if(off())return null}return s}
  *build(data){const gl=this.gl,L=Object.entries({body:[BODY_VS,BODY_FS],hair:[HAIR_VS,HAIR_FS],thing:[THING_VS,THING_FS()],db:[DB_VS,D_FS],dt:[DT_VS,D_FS],floor:[FLOOR_VS,FLOOR_FS]}),Q={};
    for(const[k,[v,f]]of L){Q[k]=this.ask(v,f);yield}const x=gl.getExtension('KHR_parallel_shader_compile');
    for(const[k]of L){yield x&&(()=>gl.getProgramParameter(Q[k].p,x.COMPLETION_STATUS_KHR));this.P[k]=this.done(Q[k])}
    yield;this.shadowMap();yield;for(const _ of this.body(data))yield;const f=[];const F=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];F.forEach(q=>f.push(...q));this.fl=this.vao([[0,new Float32Array(f),2]]);
    this.white=this.tex(new Uint8Array([255,255,255,255]),1,1)}
  ask(v,f){const gl=this.gl,mk=(t,s)=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);return h},p=gl.createProgram(),s=[mk(gl.VERTEX_SHADER,v),mk(gl.FRAGMENT_SHADER,f)];s.forEach(h=>gl.attachShader(p,h));gl.bindAttribLocation(p,6,'k0');gl.bindAttribLocation(p,7,'k1');gl.bindAttribLocation(p,8,'k2');gl.linkProgram(p);return{p,s}}
  done({p,s}){const gl=this.gl;if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(s.map(h=>gl.getShaderInfoLog(h)).join('\n')+gl.getProgramInfoLog(p));
    const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]=gl.getUniformLocation(p,a.name)}return{p,u}}
  // attributes: [place, data, size, type?, normalised?, whole numbers?]
  vao(L,ix){const gl=this.gl,v=gl.createVertexArray(),bufs=[];gl.bindVertexArray(v);for(const[l,d,s,n,int]of L){const b=gl.createBuffer();bufs.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);const t=d instanceof Float32Array?gl.FLOAT:d instanceof Uint8Array?gl.UNSIGNED_BYTE:d instanceof Int8Array?gl.BYTE:d instanceof Uint16Array?gl.UNSIGNED_SHORT:gl.SHORT;
      if(int)gl.vertexAttribIPointer(l,s,t,0,0);else gl.vertexAttribPointer(l,s,t,!!n,0,0)}
    let c=L[0][1].length/L[0][2],it=0;if(ix){const b=gl.createBuffer();bufs.push(b);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);c=ix.length;it=ix instanceof Uint16Array?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT}gl.bindVertexArray(null);return{v,c,it,bufs}}
  tex(px,w,h,o={}){const gl=this.gl;if(px&&px.width){w=px.width;h=px.height}const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);const f=o.one?[gl.R8,gl.RED]:[gl.RGBA8,gl.RGBA];
    if(px&&px.length!==undefined)gl.texImage2D(gl.TEXTURE_2D,0,f[0],w,h,0,f[1],gl.UNSIGNED_BYTE,px);else gl.texImage2D(gl.TEXTURE_2D,0,f[0],f[1],gl.UNSIGNED_BYTE,px);
    const mip=!o.near&&w>4;if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,o.near?gl.NEAREST:mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,o.near?gl.NEAREST:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const x=gl.getExtension('EXT_texture_filter_anisotropic');if(mip&&x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4);return t}
  shadowMap(){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,KS,KS,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
    const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);const p=gl.createSampler();for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.NONE]])gl.samplerParameteri(p,k,v);this.sm={t,f,p}}
  *body(d){const b=d.body;this.b=this.vao([[0,b.p,3],[1,b.n,3],[2,b.t,3],[3,b.uv,2],[4,b.wi,4,0,1],[5,b.ww,4,1]],b.ix);yield;if(d.hair){const h=d.hair;this.h=this.vao([[0,h.p,3],[1,h.n,3],[2,h.t,3],[3,h.a,4,1],[4,h.k,1]],h.ix)}yield;
    this.worn=(d.worn||[]).map(w=>this.vao([[0,w.p,3],[1,w.n,3],[2,w.m,1],[3,w.ax,2],[4,w.wi,4,0,1],[5,w.ww,4,1]],w.ix));yield;if(!d.texs){this.T=d.tex(this);return}this.T={};for(const[k,f]of d.texs){this.T[k]=f(this);yield}}
  // everything of one exercise that stays on the graphics chip
  scene(S){const gl=this.gl,mk=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};const o={S,bufs:[],keys:{}};
    for(const s in S.keys)o.keys[s]=S.keys[s].map(d=>{const b=mk(gl.ARRAY_BUFFER,d);o.bufs.push(b);return b});
    if(S.nv){const v=gl.createVertexArray();gl.bindVertexArray(v);const at=(l,d,s,t,n)=>{o.bufs.push(mk(gl.ARRAY_BUFFER,d));gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,t,n,0,0)};at(0,S.gp,3,gl.SHORT,true);at(1,S.gn,3,gl.BYTE,true);at(2,S.gm,1,gl.UNSIGNED_BYTE,false);for(let k=0;k<3;k++)at(6+k,S.gk[k],4,gl.UNSIGNED_BYTE,true);o.bufs.push(mk(gl.ELEMENT_ARRAY_BUFFER,S.gi));gl.bindVertexArray(null);o.v=v}
    o.floor=this.tex(S.floor,S.F,S.F);return o}
  // the equipment at a moment, ready to draw
  gear(o,k,ghost=1){const S=o.S,P=root.Scene.parts(S,k);return S.parts.map(p=>{const m=p.m===undefined?new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]):P[p.m];for(let i=0;i<12;i++)if(i%4<3)m[i]*=3;return{g:{v:o.v,c:p.i[1],it:this.gl.UNSIGNED_SHORT,off:p.i[0]*2},M:m,ghost,baked:1}})}
  drop(o){const gl=this.gl;if(this.cur===o)this.cur=null;o.bufs.forEach(b=>gl.deleteBuffer(b));if(o.v)gl.deleteVertexArray(o.v);gl.deleteTexture(o.floor)}
  // light and contact of this exercise go onto body and clothes
  use(o){if(this.cur===o)return;this.cur=o;const gl=this.gl,on=(vao,k)=>{gl.bindVertexArray(vao);for(let j=0;j<3;j++){if(!k){gl.disableVertexAttribArray(6+j);continue}gl.bindBuffer(gl.ARRAY_BUFFER,k[j]);gl.enableVertexAttribArray(6+j);gl.vertexAttribPointer(6+j,4,gl.BYTE,true,0,0)}};
    on(this.b.v,o&&o.keys.body);['shorts','shoeL','shoeR'].forEach((s,i)=>this.worn[i]&&on(this.worn[i].v,o&&o.keys[s]));gl.bindVertexArray(null)}
  thing(g){return this.vao([[0,g.p,3],[1,g.n,3],[2,g.m,1],[3,g.ax,2]],g.ix)}
  keys(u,on,far){const gl=this.gl;if(!on)for(const l of[6,7,8])gl.vertexAttrib4f(l,0,0,0,1);if(u.kw)gl.uniform4fv(u.kw,this.kw||[1,0,0,0]);if(u.dsc)gl.uniform1f(u.dsc,on?(far?.12:.03):0)}
  setup(P,X){const gl=this.gl,u=P.u;gl.useProgram(P.p);gl.uniformMatrix4fv(u.VP,false,X.VP);if(u.SV)gl.uniformMatrix4fv(u.SV,false,X.SV);if(u.eye)gl.uniform3fv(u.eye,X.eye);if(u.Lk)gl.uniform3fv(u.Lk,X.Lk);if(u.side)gl.uniform3fv(u.side,X.side);if(u.day)gl.uniform1f(u.day,X.day);if(u.fade)gl.uniform1f(u.fade,this.fade);if(u.sm)gl.uniform1i(u.sm,0);if(u.sd)gl.uniform1i(u.sd,7);if(u.B&&X.M)gl.uniform4fv(u.B,X.M);return u}
  tx(i,t){const gl=this.gl;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)}
  /* s: {M bones, cam:[yaw,pitch,x,y,z,r,fov], things:[{g:vao, M:mat4, ghost}], pulse} */
  draw(s){const gl=this.gl,W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,c=s.cam,fr=this.frame||[0,0,1,1],fw=Math.max(.02,fr[2]),fh=Math.max(.02,fr[3]),asp=W*fw/(H*fh),yaw=(c[0]+this.yaw)*RAD,pit=clamp(c[1]+this.pit,-80,80)*RAD,day=this.day!=null?this.day:this.theme==='light'?1:0;
    const ctr=[c[2],c[3],c[4]],fov=c[6]*RAD,hf=Math.min(fov,2*Math.atan(Math.tan(fov/2)*asp)),dist=c[5]*this.zoom/Math.sin(hf/2),eye=add(ctr,mul([Math.sin(yaw)*Math.cos(pit),Math.sin(pit),Math.cos(yaw)*Math.cos(pit)],dist));
    const Pm=persp(fov,asp,.1,40),ox=fr[0]*2+fw-1,oy=1-fr[1]*2-fh;for(let i=0;i<4;i++){Pm[i*4]=Pm[i*4]*fw+Pm[i*4+3]*ox;Pm[i*4+1]=Pm[i*4+1]*fh+Pm[i*4+3]*oy}
    const ly=yaw+.80,Lk=nrm([Math.sin(ly)*.82,.92,Math.cos(ly)*.82]),side=nrm([Math.cos(yaw),0,-Math.sin(yaw)]),lc=[ctr[0],Math.max(.75,ctr[1]*.9),ctr[2]];
    const X={VP:m4m(Pm,look(eye,ctr,[0,1,0])),SV:m4m(ortho(1.75,.5,8),look(add(lc,mul(Lk,4)),lc,[0,1,0.001])),eye,Lk,side,day,M:s.M};
    const things=s.things||[];
    // shadow
    gl.bindSampler(7,null);this.tx(7,null);this.tx(0,null);
    gl.bindFramebuffer(gl.FRAMEBUFFER,this.sm.f);gl.viewport(0,0,KS,KS);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);gl.disable(gl.CULL_FACE);
    let u=this.setup(this.P.db,{VP:X.SV,M:s.M});gl.bindVertexArray(this.b.v);this.keys(u,this.cur);gl.drawElements(gl.TRIANGLES,this.b.c,this.b.it,0);this.worn.forEach((w,i)=>{gl.bindVertexArray(w.v);this.keys(u,this.cur&&i<3,!i);gl.drawElements(gl.TRIANGLES,w.c,w.it,0)});
    u=this.setup(this.P.dt,{VP:X.SV});for(const t of things){if((t.ghost??1)<.6)continue;gl.uniformMatrix4fv(u.Mo,false,t.M);gl.bindVertexArray(t.g.v);gl.drawElements(gl.TRIANGLES,t.g.c,t.g.it,t.g.off||0)}gl.disable(gl.POLYGON_OFFSET_FILL);
    // picture
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(this.fade<=.002)return;this.tx(0,this.sm.t);this.tx(7,this.sm.t);gl.bindSampler(7,this.sm.p);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const floor=()=>{if(this.nofloor)return;gl.enable(gl.BLEND);gl.depthMask(false);u=this.setup(this.P.floor,X);gl.uniform3fv(u.ctr,[ctr[0],0,ctr[2]]);gl.uniform1f(u.rad,2.3);gl.uniform4fv(u.kw,s.floor?this.kw:[1,0,0,0]);gl.uniform3fv(u.shc,day?[.13,.105,.085]:[0,0,0]);this.tx(1,s.floor||this.white);gl.uniform1i(u.fs,1);gl.uniform4fv(u.fr,s.floorAt||[0,0,4,4]);gl.bindVertexArray(this.fl.v);gl.drawArrays(gl.TRIANGLES,0,6);gl.depthMask(true);gl.disable(gl.BLEND)};
    const pal=PAL[this.theme];
    u=this.setup(this.P.body,X);const T=this.T;[T.n,T.c,T.m,T.i].forEach((t,i)=>this.tx(1+i,t));gl.uniform1i(u.tn,1);gl.uniform1i(u.tc,2);gl.uniform1i(u.tm,3);gl.uniform1i(u.ti,4);gl.uniform1fv(u.act,this.act);gl.uniform3fv(u.glow,pal.glow);gl.uniform3fv(u.tint,pal.tint);gl.uniform1f(u.pulse,s.pulse??.5);gl.uniform1f(u.nk,1);gl.bindVertexArray(this.b.v);this.keys(u,this.cur);gl.drawElements(gl.TRIANGLES,this.b.c,this.b.it,0);
    u=this.setup(this.P.thing,X);gl.uniform4fv(u.mc,MCOL);gl.uniform4fv(u.mp,MPAR);gl.uniform1fv(u.act,this.act);gl.uniform3fv(u.glow,pal.glow);gl.uniform1f(u.pulse,s.pulse??.5);gl.uniform1f(u.rs,1);gl.uniform1f(u.worn,1);gl.uniform1f(u.ghost,1);this.worn.forEach((w,i)=>{gl.bindVertexArray(w.v);this.keys(u,this.cur&&i<3,!i);gl.drawElements(gl.TRIANGLES,w.c,w.it,0)});
    const pieces=soft=>{u=this.setup(this.P.thing,X);gl.uniform1f(u.worn,0);gl.vertexAttribI4ui(4,0,0,0,0);gl.vertexAttrib4f(5,1,0,0,0);for(const t of things){const g=t.ghost??1;if(g<.01||(g<1)!==soft)continue;if(g<1)gl.enable(gl.BLEND);gl.uniform1f(u.ghost,g);gl.uniform1f(u.rs,t.baked?3:1);gl.uniformMatrix4fv(u.Mo,false,t.M);gl.bindVertexArray(t.g.v);this.keys(u,t.baked);gl.drawElements(gl.TRIANGLES,t.g.c,t.g.it,t.g.off||0);if(g<1)gl.disable(gl.BLEND)}};pieces(false);
    if(this.h){u=this.setup(this.P.hair,X);gl.uniform4fv(u.Hb,s.M.subarray(HB,HB+12));gl.uniform3fv(u.hairc,pal.hair);gl.bindVertexArray(this.h.v);gl.drawElements(gl.TRIANGLES,this.h.c,this.h.it,0)}
    floor();if(things.some(t=>(t.ghost??1)<1))pieces(true);
    gl.bindVertexArray(null)}
}
const PAL={light:{glow:hex('#CB3A20'),tint:[.92,.89,.88],hair:hex('#3B2A20')},dark:{glow:hex('#D9411F'),tint:[.94,.91,.90],hair:hex('#38281F')}};
const MCOL=new Float32Array(112),MPAR=new Float32Array(112);MK.forEach((k,i)=>{const[c,r,m,s,w]=MAT[k];MCOL.set([...hex(c),1],i*4);MPAR.set([r,m,s,w],i*4)});
root.Studio={Stage,MAT,MI,MK,m4m,hex,PAL,MCOL,MPAR};
})(typeof window!=='undefined'?window:globalThis);

;/* The figure on the page: fetches its files, plays an exercise, glides from one to the next. Needs rig.js, pose.js, scene.js and stage.js. */
(function(root){
'use strict';
const P=root.Pose,V=P.v,Sc=root.Scene,NB=P.NB,BN=root.FIG_RIG.bones,CAMS=root.FIG_CAMS;
const MUS=['chest','frontDelt','sideDelt','rearDelt','lats','upperBack','traps','lowerBack','biceps','triceps','forearms','abs','glutes','quads','hams','calves'];
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,GLIDE=.95;
// start and stop without a jolt
const calm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(.45*(3-2*x)+.55*x*(x*(6*x-15)+10))};
// ---------- files ----------
let had=0,want=2.25e6;const listen=new Set();
const at=u=>(root.FILES&&root.FILES[u])||u;
async function get(u,count){const r=await fetch(at(u));if(!r.ok)throw new Error(u+' '+r.status);if(!count||!r.body)return r.arrayBuffer();const rd=r.body.getReader(),L=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;L.push(value);n+=value.length;had+=value.length;listen.forEach(f=>f(Math.min(.99,had/want)))}const o=new Uint8Array(n);let i=0;for(const c of L){o.set(c,i);i+=c.length}return o.buffer}
const u16=(b,st)=>{const n=b.length/2,o=new Uint16Array(n),m=n/st;let j=0;for(let c=0;c<st;c++){let q=0;for(let i=0;i<m;i++,j++){q=(q+b[j]+(b[j+n]<<8))&65535;o[i*st+c]=q}}return o};
const weave=(b,st)=>{const n=b.length/st,o=new Uint8Array(b.length);for(let c=0;c<st;c++)for(let i=0;i<n;i++)o[i*st+c]=b[c*n+i];return o};
function unpack(ab){const h=new DataView(ab).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,h))),B=4+h,g=k=>new Uint8Array(ab,B+H.at[k][0],H.at[k][1]);
  const fl=(k,st,s)=>{const a=new Int16Array(u16(g(k),st).buffer),o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]*s/32767;return o};
  const geo=k=>({p:fl(k+'p',3,H.scale),n:fl(k+'n',3,1),wi:weave(g(k+'wi'),4),ww:weave(g(k+'ww'),4),ix:u16(g(k+'ix'),1)});
  const body=geo('body');body.t=fl('bodyt',3,1);{const a=u16(g('bodyuv'),2);body.uv=new Float32Array(a.length);for(let i=0;i<a.length;i++)body.uv[i]=a[i]/65535}
  const i8=k=>{const b=new Int8Array(g(k)),n=b.length/3,o=new Float32Array(b.length);for(let c=0;c<3;c++)for(let i=0;i<n;i++)o[i*3+c]=b[c*n+i]/127;return o};
  const hair={p:fl('hairp',3,H.scale),n:i8('hairn'),t:i8('hairt'),a:weave(g('haira'),4),k:g('hairk').slice(),ix:u16(g('hairix'),1)};
  const worn=['shorts','shoeL','shoeR','eyes'].map(k=>{const o=geo(k),m=g(k+'m');o.ax=new Float32Array(weave(g(k+'ax'),4).buffer);o.m=Float32Array.from(m);return o});
  return{body,hair,worn}}
const image=ab=>createImageBitmap(new Blob([ab]),{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(new Blob([ab])));
let base=null;const load=()=>base||(base=(async()=>{const[f,...t]=await Promise.all([get('fig/figure.bin',1),...['skin_n.webp','skin_c.webp','skin_m.webp','skin_id.png'].map(n=>get('fig/'+n,1).then(image))]);const d=unpack(await Sc.inflate(f));
  d.texs=[['n',s=>s.tex(t[0])],['c',s=>s.tex(t[1])],['m',s=>s.tex(t[2])],['i',s=>s.tex(t[3],0,0,{near:1,one:1})]];d.tex=s=>Object.fromEntries(d.texs.map(([k,f])=>[k,f(s)]));listen.forEach(x=>x(1));return d})().catch(e=>{base=null;throw e}));
const files=new Map();function scene(id){if(!files.has(id)){const p=get('fig/ex/'+id+'.bin').then(Sc.inflate).then(Sc.parse);p.catch(()=>files.delete(id));files.set(id,p)}return files.get(id)}
// ---------- one picture ----------
class Stage{
  constructor(cv,o={}){this.cv=cv;this.o=o;this.theme='light';this.yaw=0;this.pit=0;this.zoom=1;this.fade=1;this.frame=null;this.speed=1;this.t=0;this.loops=0;this.mv=0;this.act=new Float32Array(16);this.actT=new Float32Array(16);this.id=null;this.up=new Map();this.ready=false;this.play=null;this.past=[];this.skin=null;this.loose=0;
    if(!cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'}))throw new Error('no WebGL 2');
    load().then(async d=>{if(this.dead)return;const g=o.soft?await root.Studio.Stage.soft(cv,d,()=>this.dead):new root.Studio.Stage(cv,d);if(!g||this.dead)return;this.g=g;this.warm()}).catch(e=>{this.error=e})}
  async warm(){this.based=true;if(this.next)this.take(this.next)}
  // show an exercise ('rest' = standing). The old one keeps moving until the new one is here.
  show(id,acts,o={}){this.setActs(acts||{});if(id===this.want)return;this.want=id;this.error=null;if(o.cut&&this.id!==id&&!this.up.has(id)){this.cur=null;this.play=null;this.ready=false;this.mv=0}this.next={id,cut:o.cut};if(this.based)this.take(this.next)}
  setActs(a){MUS.forEach((k,i)=>this.actT[i]=a[k]||0)}
  async take(n){let S;try{S=await scene(n.id)}catch(e){if(this.next===n){this.next=null;this.want=null;this.error=e;this.cur=null;this.play=null;this.ready=false}return}if(this.dead||this.next!==n||!this.g)return;this.next=null;let u=this.up.get(n.id);if(!u){u=this.g.scene(S);this.up.set(n.id,u);for(const[k,v]of this.up){if(this.up.size<=5)break;if(k!==n.id&&!this.uses(v)){this.g.drop(v);this.up.delete(k)}}}else{this.up.delete(n.id);this.up.set(n.id,u)}
    const was=this.play;this.play={u,t:0,go:1,mv:0,from:null,gear:0,dur:GLIDE};
    if(was&&!n.cut){this.play.from=was;this.play.mv=1;for(let q=was,d=0;q&&q.from;q=q.from)if(++d>3||q.from.go<.02){q.from=still(q.from);break}}else{this.act.set(this.actT);this.play.gear=1;this.past=[];this.skin=this.play;this.loose=0}
    if(was&&!n.cut){this.past.push(was);this.play.dur=this.far(was,u)}
    this.cur=u;this.id=n.id;this.loops=0;if(!this.ready){this.ready=true;this.born=performance.now();if(this.onready)this.onready()}}
  // lying down or getting up takes longer than a step to the side
  far(was,u){const a=open(was.at||this.place(was).at),b=open(Sc.bones(u.S,0)),p=a.R.root,q=b.R.root,t=p.reduce((s,x,i)=>s+x*q[i],0),w=Math.acos(Math.max(-1,Math.min(1,(t-1)/2)))/1.57,d=Math.hypot(...a.T.root.map((x,i)=>x-b.T.root[i]))/.8;return GLIDE-.1+.35*Math.min(1,w)+.2*Math.min(1,d)}
  // is this exercise still to be seen somewhere?
  uses(u){for(let q=this.play;q;q=q.from)if(q.u===u)return true;return this.skin&&this.skin.u===u||this.past.some(q=>q.u===u)}
  phase(t,T=this.cur.S.tempo){const sum=T[0]+T[1]+T[2]+T[3];let x=(t%sum+sum)%sum;this.loops=Math.floor(t/sum);if(x<T[0])return{k:calm(x/T[0]),con:0};x-=T[0];if(x<T[1])return{k:1,con:0};x-=T[1];if(x<T[2])return{k:1-calm(Math.pow(x/T[2],.92)),con:Math.sin(Math.PI*x/T[2])**2};return{k:0,con:0}}
  // Moves everything on by dt. What was shown before does not stop dead: it runs out softly while the new one takes over, however fast the changes come.
  step(q,dt,top){if(!q||q.M)return;if(!top){q.go*=Math.exp(-dt/.11);if(q.go<.002)q.go=0}const d=dt*q.go;if(q.mv>0){q.mv=Math.max(0,q.mv-d/q.dur);if(!q.mv)q.from=null}if(q.mv<=.12)q.t+=d*this.speed;if(q.from)this.step(q.from,dt)}
  place(q){if(q.M)return q;const ph=this.fixed!==undefined?{k:this.fixed,con:this.fixed}:this.phase(q.t,q.u.S.tempo);q.k=ph.k;q.con=ph.con;let M=Sc.bones(q.u.S,ph.k),cam=[...q.u.S.cam,26];if(q.mv>0&&q.from){const f=this.place(q.from),e=calm(1-q.mv);M=P.glide(open(f.at),open(M),e).M;const a=f.cam,dy=((cam[0]-a[0])%360+540)%360-180;cam=cam.map((v,i)=>i?mix(a[i],v,e):a[0]+dy*e)}q.at=M;q.cam=cam;return q}
  render(dt){const g=this.g;if(!g)return;if(!this.play||!this.cur){const f=g.fade;g.fade=0;g.draw({cam:[0,0,0,1,0,1,26],things:[]});g.fade=f;return}
    const q=this.play;this.step(q,dt,1);this.place(q);for(let i=0;i<16;i++)this.act[i]+=(this.actT[i]-this.act[i])*Math.min(1,dt*6);
    // equipment: the old one fades from where it is, the new one comes at the end of the way
    if(q.mv<=.48)q.gear=Math.min(1,q.gear+dt/(q.dur*.48));this.past=this.past.filter(o=>(o.gear-=dt/(q.dur*.36))>0);
    const list=g.gear(q.u,q.k);if(q.gear<1){const e=ease(q.gear);if(e<.01)list.length=0;else list.forEach(t=>t.ghost=e)}
    for(const o of this.past){const e=ease(o.gear);if(e<.01)continue;if(!this.linked(o)){this.step(o,dt)}if(!o.u)continue;const ph=this.phase(o.t,o.u.S.tempo);list.push(...g.gear(o.u,ph.k,Math.min(e,.999)))}
    // cloth and skin: loosen from the old pose, then settle into the new one
    if(this.skin!==q){this.loose=Math.min(1,this.loose+dt/(q.dur*.4));if(this.loose>=1)this.skin=q}else if(this.loose>0&&q.mv<=.4)this.loose=Math.max(0,this.loose-dt/(q.dur*.4));
    const s=this.skin,sk=s===q?q.k:this.phase(s.t,s.u.S.tempo).k;this.phase(q.t);
    this.M=q.at;this.k=q.k;this.cam=q.cam;this.mv=q.mv;this.t=q.t;const cam=q.cam;
    g.theme=this.theme;g.day=this.day;g.yaw=this.yaw;g.pit=Math.max(-cam[1]-4,Math.min(62-cam[1],this.pit));g.zoom=this.zoom;g.fade=this.fade*ease((performance.now()-this.born)/420);g.frame=this.frame;g.act.set(this.act);g.kw=Sc.weights(sk,ease(this.loose));g.use(s.u);
    g.draw({M:q.at,cam,things:list,pulse:.35+.65*q.con,floor:s.u.floor,floorAt:s.u.S.floorAt})}
  linked(o){for(let q=this.play;q;q=q.from)if(q===o)return true;return false}
  dispose(){this.dead=true;const e=this.g&&this.g.gl.getExtension('WEBGL_lose_context');if(e)e.loseContext()}
}
// a place on the way, held
const still=q=>q.M?q:{M:1,at:q.at,cam:q.cam,go:0,t:q.t,u:q.u,gear:q.gear};
// matrices back to turns and places, so two poses can be mixed joint by joint
function open(M){const T={},R={};BN.forEach(([b,h],i)=>{const m=i*12,r=[M[m],M[m+4],M[m+8],M[m+1],M[m+5],M[m+9],M[m+2],M[m+6],M[m+10]];R[b]=r;const p=V.mv(r,h);T[b]=[p[0]+M[m+3],p[1]+M[m+7],p[2]+M[m+11]]});return{T,R,M,grip:{},th:{}}}
root.Fig={Stage,load,scene,ahead(ids){ids.slice(0,6).forEach(i=>scene(i).catch(()=>{}))},progress(f){listen.add(f);return()=>listen.delete(f)},yaw:id=>(CAMS[id]||CAMS.rest).cam[0],muscles:MUS,PAL:root.Studio.PAL};
})(window);

;/* Everything the app remembers and works out, without any screen code.
   It is saved on this device. */
(function(root){
const G=root.GYM,E=root.Engine,KEY='firn.v1';
const pad=n=>String(n).padStart(2,'0');
const dayKey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dateOf=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(k,n)=>{const d=dateOf(k);d.setDate(d.getDate()+n);return dayKey(d)};
const monday=k=>{const d=dateOf(k);return addDays(k,-((d.getDay()+6)%7))};
const sum=a=>a.reduce((x,y)=>x+y,0),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const ALL=Object.keys(G.equipment);
const SCHEDULE={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5]};

const fresh=()=>({v:1,onb:false,name:'',
  profile:{goal:'recomp',level:'mid',sex:'m',age:25,height:180,weight:80,days:4,minutes:60,focus:[],avoid:[],equipment:ALL.slice(),supersets:true,known:{},excluded:[],pinned:[]},
  plan:null,week:1,block:1,nextDay:0,deload:false,log:[],weights:[],measures:[],food:{},ready:{},active:null,custom:[],notes:{},mine:[],
  gyms:[{id:'main',name:'My gym',eq:ALL.slice()},{id:'hotel',name:'Hotel gym',eq:['dumbbell','bench','cable']},{id:'none',name:'No equipment',eq:[]}],gym:'main',mins:0,
  set:{units:'kg',theme:'auto',accent:'petrol',sound:true,rir:true,rest:0,warm:true,bar:20,speed:1,share:'friends'},
  likes:{},comments:{},following:['mia','jonas'],chat:[],chats:[],talk:null,asked:null,sample:false,changed:0,more:null});
const newId=()=>root.crypto&&crypto.randomUUID?crypto.randomUUID().toUpperCase():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)).toUpperCase();

let S=fresh();
const listeners=[];
let timer=0;
let rev=0;
const keep=()=>{clearTimeout(timer);timer=0;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function save(){rev++;clearTimeout(timer);timer=setTimeout(keep,120);listeners.forEach(f=>f())}
const flush=()=>{if(timer)keep()};
function load(d){let raw=null;try{raw=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('stope.v1')||'null')}catch(e){}raw=raw||(d&&d.v?d:null);const f=fresh();
  if(raw){S=Object.assign(f,raw);S.profile=Object.assign(fresh().profile,raw.profile);S.set=Object.assign(fresh().set,raw.set)}else S=f;
  api.S=S;ready();return S}
// Workouts from before had a short number, and another phone may know exercises this one does not.
function ready(){S.custom.forEach(register);const seen={};S.log.forEach(w=>{if(/^w\d+$/.test(w.id))w.id=newId();w.items.forEach(i=>seen[i.id]=1)});(S.plan?S.plan.days:[]).forEach(d=>d.items.forEach(i=>seen[i.id]=1));
  for(const id in seen)if(!G.byId[id]){const t=id.replace(/^f-/,'').replace(/-/g,' ');register({id,name:t[0].toUpperCase()+t.slice(1),motion:'plank',m:{abs:.01},eq:['body']})}}
function replace(s){S=s;api.S=S;ready();save();flush()}
function reset(){S=fresh();api.S=S;try{localStorage.removeItem(KEY)}catch(e){}save()}
function register(c){if(G.byId[c.id])return;const base=G.exercises.find(e=>e.motion===c.motion&&(!c.variant||e.variant===c.variant))||G.exercises.find(e=>e.motion===c.motion)||G.exercises[0];
  const ex=Object.assign({},base,{id:c.id,name:c.name,m:c.m,eq:c.eq,custom:true,cues:c.cues&&c.cues.length?c.cues:['Your own exercise. Add notes below.'],pinnedOnly:true});G.exercises.push(ex);G.byId[ex.id]=ex}

// ---------- plan ----------
function fromEngine(p){return{split:p.split,options:p.options,targets:p.targets,weight:p.weight,focus:p.focus,nutrition:p.nutrition,edited:false,
  days:p.days.map(d=>({name:d.name,items:d.items.map(i=>({id:i.id,sets:i.sets,mate:i.pair===undefined?null:d.items[i.pair].id,range:i.range,rest:i.rest,why:i.why}))}))}}
function makePlan(){S.plan=fromEngine(E.plan(S.profile));S.nextDay=0;S.week=1;return S.plan}
const toEng=items=>items.map(i=>{const j=i.mate?items.findIndex(o=>o.id===i.mate):-1;return{ex:G.byId[i.id],sets:i.sets,pair:j>=0?j:undefined}});
const minutes=items=>items.length?Math.round(E.minutes(toEng(items))):0;
function weekly(days){const all={},direct={};Object.keys(G.muscles).forEach(m=>{all[m]=0;direct[m]=0});
  days.forEach(d=>d.items.forEach(i=>{const e=G.byId[i.id];for(const m in e.m){all[m]+=e.m[m]*i.sets;if(e.m[m]===1)direct[m]+=i.sets}}));return{all,direct}}
function item(id,profile){const e=G.byId[id];return{id,sets:3,mate:null,range:E.repRange(e,profile||S.profile),rest:S.set.rest||E.restFor(e,S.profile,false),why:[{t:'You added this one yourself.',s:null}]}}
const unmate=(items,id)=>items.forEach(i=>{if(i.mate===id)i.mate=null});
function pairUp(items,a,b){const x=items.find(i=>i.id===a),y=items.find(i=>i.id===b);[x,y].forEach(i=>{if(i.mate)unmate(items,i.id);i.mate=null});x.mate=b;y.mate=a;x.rest=y.rest=60;items.splice(items.indexOf(y),1);items.splice(items.indexOf(x)+1,0,y)}
function unpair(items,a){const x=items.find(i=>i.id===a);if(!x||!x.mate)return;const y=items.find(i=>i.id===x.mate);[x,y].forEach(i=>{if(i){i.mate=null;i.rest=E.restFor(G.byId[i.id],S.profile,false)}})}
// other exercises that do the same job, best first
function similar(id,eq,taken=[]){const e=G.byId[id],pr=Object.assign({},S.profile,{equipment:eq||S.profile.equipment}),main=Object.keys(e.m).filter(k=>e.m[k]===1),na=Math.sqrt(sum(Object.values(e.m).map(v=>v*v)));
  return G.exercises.filter(o=>o.id!==id&&!taken.includes(o.id)&&E.usable(o,pr)).map(o=>{let d=0;for(const m in e.m)d+=e.m[m]*(o.m[m]||0);const nb=Math.sqrt(sum(Object.values(o.m).map(v=>v*v)));let s=d/(na*nb);
    if(!main.some(m=>o.m[m]===1))s*=.35;if(E.PAT[o.motion]===E.PAT[e.motion])s+=.12;s+=.08*o.len+.05*o.stab;return{ex:o,s}}).filter(x=>x.s>.45).sort((a,b)=>b.s-a.s)}
function swapReason(a,b){const x=G.byId[a],y=G.byId[b],L=[];if(E.PAT[x.motion]===E.PAT[y.motion])L.push('same movement');else L.push('same main muscle');if(y.len>x.len+.1)L.push('more stretch');if(y.stab>x.stab+.15)L.push('steadier');if((x.jt||[]).some(j=>!(y.jt||[]).includes(j)))L.push('easier on the '+G.joints[(x.jt||[]).find(j=>!(y.jt||[]).includes(j))].toLowerCase());if(y.stab<x.stab-.15)L.push('needs more balance');const s=L.slice(0,2).join(', ');return s[0].toUpperCase()+s.slice(1)}

// ---------- today ----------
const gym=()=>S.gyms.find(g=>g.id===S.gym)||S.gyms[0];
const gymEq=()=>S.gym==='main'?S.profile.equipment:gym().eq;
// drop the sets that add the least growth per minute until the session fits
function fitTime(items,mins){const L=items.map(i=>Object.assign({},i)),wk=weekly(S.plan.days).all,W=S.plan.weight;let cut=0;
  while(L.length>1&&minutes(L)>mins){let best=null;L.forEach((i,k)=>{const e=G.byId[i.id];let loss=0;for(const m in e.m)loss+=(W[m]||.3)*(E.growth(wk[m])-E.growth(Math.max(0,wk[m]-e.m[m])));loss*=.62+.24*e.len+.14*e.stab;
      const t0=minutes(L);i.sets--;const gone=i.sets<2,T=gone?L.filter(x=>x!==i).map(x=>x.mate===i.id?Object.assign({},x,{mate:null}):x):L;const dt=Math.max(.4,t0-minutes(T));i.sets++;const v=(gone?loss*i.sets:loss)/dt;if(!best||v<best.v)best={v,k,gone,n:gone?i.sets:1}});
    const i=L[best.k];cut+=best.n;if(best.gone){unmate(L,i.id);L.splice(best.k,1)}else i.sets--}
  return{items:L,cut}}
function session(ix=S.nextDay){const d=S.plan&&S.plan.days[ix];if(!d)return null;let items=d.items.map(i=>Object.assign({},i));const eq=gymEq(),pr=Object.assign({},S.profile,{equipment:eq}),swapped=[],gone=[];
  items=items.map(i=>{if(E.usable(G.byId[i.id],pr))return i;const alt=similar(i.id,eq,items.map(x=>x.id).concat(swapped.map(x=>x[1])))[0];if(!alt){gone.push(i.id);return null}
    swapped.push([i.id,alt.ex.id]);return Object.assign({},i,{id:alt.ex.id,range:E.repRange(alt.ex,S.profile),why:[{t:`Stands in for ${G.byId[i.id].name}. ${swapReason(i.id,alt.ex.id)}.`,s:null}]})}).filter(Boolean);
  swapped.forEach(([a,b])=>items.forEach(i=>{if(i.mate===a)i.mate=b}));items.forEach(i=>{if(i.mate&&!items.some(o=>o.id===i.mate))i.mate=null});
  let cut=0;if(S.mins&&minutes(items)>S.mins){const f=fitTime(items,S.mins);items=f.items;cut=f.cut}
  if(S.deload)items.forEach(i=>i.sets=Math.max(1,Math.round(i.sets/2)));
  return{ix,name:d.name,items,minutes:minutes(items),swapped,gone,cut}}
const readyToday=()=>S.ready[dayKey()]||0;
const hist=(id,before)=>S.log.filter(w=>!before||w.at<before).map(w=>({date:w.date,at:w.at,item:w.items.find(i=>i.id===id)})).filter(x=>x.item).map(x=>({date:x.date,at:x.at,sets:x.item.sets}));
const target=(id)=>E.next(G.byId[id],S.profile,hist(id),S.week,{deload:S.deload,tired:readyToday()===1||readyToday()===2});
function acts(items){const a={};let mx=0;items.forEach(i=>{const e=G.byId[i.id];for(const m in e.m){a[m]=(a[m]||0)+e.m[m]*(i.sets.length||i.sets||1);mx=Math.max(mx,a[m])}});for(const m in a){a[m]=a[m]/mx;if(a[m]<.18)delete a[m]}return a}

// ---------- numbers ----------
const bwOf=e=>e.bw?S.profile.weight*(e.bwf||1):0;
const one=(e,s)=>E.e1rm(s.w+bwOf(e),s.r,s.rir===undefined?1:s.rir);
const vol=(e,s)=>e.time?0:(s.w*(e.hand?2:1)+bwOf(e))*s.r;
const work=s=>s.type!=='warm'&&s.r>0;
function records(id,before){const e=G.byId[id];const r={one:0,w:0,r:0,vol:0,n:0,at:{}};hist(id,before).forEach(h=>{r.n++;let v=0;h.sets.filter(work).forEach(s=>{const o=one(e,s);if(o>r.one){r.one=o;r.at.one=h.date}if(s.w>r.w||(s.w===r.w&&s.r>r.r)){r.w=s.w;r.r=s.r;r.at.w=h.date}v+=vol(e,s)});if(v>r.vol){r.vol=v;r.at.vol=h.date}});return r}
// ---------- running a workout ----------
function begin(sess,name){const items=(sess?sess.items:[]).map(i=>plannedItem(i));const seen=new Set();let first=true;
  if(S.set.warm)items.forEach(i=>{const e=G.byId[i.id];if(e.type!=='compound'||S.deload)return;const main=Object.keys(e.m).filter(k=>e.m[k]===1);if(main.every(m=>seen.has(m)))return;main.forEach(m=>seen.add(m));let w=E.warmups(i.sets[0].w,e);if(!first)w=w.slice(-1);first=false;i.sets.unshift(...w.map(([a,b])=>({type:'warm',w:a,r:b,done:false})))});
  S.active={id:newId(),day:sess?sess.ix:null,name:name||(sess?sess.name:'Free workout'),start:Date.now(),items,cur:[0,0],rest:null,changed:false,note:''};save();return S.active}
function plannedItem(i){const t=target(i.id),n=i.sets;return{id:i.id,mate:i.mate||null,rest:i.rest,range:t.range,rir:t.rir,why:i.why||[],t:{w:t.w,reps:t.reps,why:t.why,kind:t.kind},note:'',sets:Array.from({length:n},()=>({type:'norm',w:t.w,r:t.reps,rir:t.rir,done:false}))}}
const lastSets=id=>{const h=hist(id);return h.length?h[h.length-1].sets.filter(s=>s.type!=='warm'):[]};
// after a set: where to go next and how long to rest
function after(A,ix,sx){const it=A.items[ix],e=G.byId[it.id],left=i=>i.sets.findIndex(s=>!s.done),dn=i=>i.sets.filter(s=>s.done&&s.type!=='warm').length,m=it.mate?A.items.findIndex(o=>o.id===it.mate):-1,warm=it.sets[sx].type==='warm';
  if(!warm&&it.sets[sx+1]&&it.sets[sx+1].type==='drop'&&!it.sets[sx+1].done)return{cur:[ix,sx+1],rest:0};
  if(m>=0&&!warm){const o=A.items[m],lo=left(o);if(lo>=0&&(dn(o)<dn(it)))return{cur:[m,lo],rest:0,hop:true}}
  let ni=ix,ns=left(it);if(m>=0&&ns<0&&left(A.items[m])>=0){ni=m;ns=left(A.items[m])}
  else if(m>=0&&ns>=0&&!warm){const o=A.items[m];if(left(o)>=0&&m<ix){ni=m;ns=left(o)}}
  if(ns<0){for(let k=1;k<=A.items.length;k++){const j=(ix+k)%A.items.length;const l=left(A.items[j]);if(l>=0){ni=j;ns=l;break}}}
  if(ns<0)return{cur:null,rest:0};return{cur:[ni,ns],rest:warm?45:S.set.rest||it.rest||E.restFor(e,S.profile,m>=0)}}
function prCheck(id,s){const e=G.byId[id];if(e.time||s.type==='warm')return null;const r=records(id);if(!r.n)return null;const o=one(e,s);const A=S.active,now=A?Math.max(0,...A.items.filter(i=>i.id===id).flatMap(i=>i.sets.filter(x=>x!==s&&x.done&&work(x)).map(x=>one(e,x)))):0;
  if(o>Math.max(r.one,now)*1.002)return{kind:'one',v:o,was:r.one};if(s.w>r.w&&!e.bw)return{kind:'w',v:s.w,was:r.w};return null}
function finish(o={}){const A=S.active;const items=A.items.map(i=>({id:i.id,mate:i.mate,note:i.note,sets:i.sets.filter(s=>s.done).map(s=>({w:s.w,r:s.r,rir:s.rir,type:s.type}))})).filter(i=>i.sets.length);
  const at=A.start,prs=[];items.forEach(i=>{const e=G.byId[i.id],r=records(i.id,at);if(!r.n||e.time)return;const b=Math.max(0,...i.sets.filter(work).map(s=>one(e,s)));if(b>r.one*1.005)prs.push({id:i.id,v:b,was:r.one})});
  return{id:A.id,at,date:dayKey(new Date(at)),name:o.name||A.name,day:A.day,dur:Math.max(1,Math.round((Date.now()-at)/60000)),items,prs,note:o.note||'',vis:o.vis||S.set.share,ready:readyToday()}}
function commit(w,updatePlan){S.log.push(w);S.log.sort((a,b)=>a.at-b.at);const A=S.active;
  if(updatePlan&&A&&A.day!==null&&S.plan.days[A.day]){S.plan.days[A.day].items=A.items.map(i=>({id:i.id,sets:Math.max(1,i.sets.filter(s=>s.type!=='warm').length),mate:i.mate,range:i.range,rest:i.rest,why:i.why}));S.plan.edited=true}
  if(A&&A.day!==null&&A.day===S.nextDay)step();S.active=null;S.mins=0;save()}
function step(){S.nextDay++;if(S.nextDay>=S.plan.days.length){S.nextDay=0;if(S.deload){S.deload=false;S.week=1;S.block++}else if(++S.week>6){S.week=1;S.block++}}}

// ---------- looking back ----------
const since=(n)=>{const from=addDays(dayKey(),-n+1);return S.log.filter(w=>w.date>=from)};
function muscleSets(logs){const a={};Object.keys(G.muscles).forEach(m=>a[m]=0);logs.forEach(w=>w.items.forEach(i=>{const e=G.byId[i.id];if(!e)return;const n=i.sets.filter(work).length;for(const m in e.m)a[m]+=e.m[m]*n}));return a}
const totals=w=>{let sets=0,v=0;w.items.forEach(i=>{const e=G.byId[i.id];i.sets.filter(work).forEach(s=>{sets++;v+=vol(e,s)})});return{sets,vol:v}};
function streak(){let k=monday(dayKey()),n=0;const wk=new Set(S.log.map(w=>monday(w.date)));if(!wk.has(k))k=addDays(k,-7);while(wk.has(k)){n++;k=addDays(k,-7)}return n}
function curve(id){const e=G.byId[id];return hist(id).map(h=>({d:h.date,v:e.time?Math.max(0,...h.sets.map(s=>s.r)):Math.max(0,...h.sets.filter(work).map(s=>one(e,s)))})).filter(p=>p.v)}
function trendOf(id){const c=curve(id);if(c.length<3)return null;const a=c.slice(0,2).reduce((x,y)=>x+y.v,0)/2,b=c.slice(-2).reduce((x,y)=>x+y.v,0)/2;return(b-a)/a}
function weightTrend(){const w=S.weights.slice(-28);if(w.length<6)return null;const x=w.map(p=>(dateOf(p.d)-dateOf(w[0].d))/864e5),y=w.map(p=>p.v),mx=sum(x)/x.length,my=sum(y)/y.length;const k=sum(x.map((v,i)=>(v-mx)*(y[i]-my)))/Math.max(1e-6,sum(x.map(v=>(v-mx)**2)));return k*7}
// things worth telling, each with a place to go
function insights(){const L=[];if(!S.log.length)return[{t:'Your first session finds your weights.',s:'Start a little light. After every first set the app corrects the rest.',go:['why','onerm']}];
  const ids=[...new Set(S.log.flatMap(w=>w.items.map(i=>i.id)))],tr=ids.map(id=>[id,trendOf(id)]).filter(x=>x[1]!==null&&G.byId[x[0]]).sort((a,b)=>b[1]-a[1]);
  if(tr[0]&&tr[0][1]>.015)L.push({t:`${G.byId[tr[0][0]].name} is up ${Math.round(tr[0][1]*100)}%.`,s:'Your best mover so far.',go:['ex',tr[0][0]]});
  const last=tr[tr.length-1];if(last&&last[1]<-.01)L.push({t:`${G.byId[last[0]].name} has slipped ${Math.max(1,Math.round(-last[1]*100))}%.`,s:'The next session takes one small step back, then builds again.',go:['ex',last[0]]});
  const wt=weightTrend();if(wt!==null){const g=S.profile.goal,low=wt<-.007*S.profile.weight;L.push(low?{t:`You lose ${Math.abs(wt).toFixed(1)} kg a week.`,s:'That is fast enough to cost muscle. Eat about 200 kcal more.',go:['tab','food']}:{t:`Body weight ${Math.abs(wt)<.08?'is steady':(wt>0?'up ':'down ')+Math.abs(wt).toFixed(1)+' kg a week'}.`,s:g==='recomp'?'Right where you want it to build muscle and get leaner.':g==='lean'?'A slow drop keeps your muscle.':'Slow and steady is what adds muscle.',go:['tab','progress','body']})}
  return L.slice(0,3)}
// changes the algorithm would make, for the person to accept
function proposals(){if(!S.plan||S.log.length<8)return[];const L=[],days=S.plan.days,W=weekly(days).all;const ready=Object.values(S.ready).slice(-6),rd=ready.length?sum(ready)/ready.length:3.5;
  const tr={};[...new Set(S.log.flatMap(w=>w.items.map(i=>i.id)))].forEach(id=>{const e=G.byId[id];if(!e)return;const c=curve(id).slice(-4);if(c.length<3)return;const k=(c[c.length-1].v-c[0].v)/c[0].v/(c.length-1);Object.keys(e.m).filter(m=>e.m[m]===1).forEach(m=>(tr[m]=tr[m]||[]).push(k))});
  const dl=E.deloadCheck(Object.values(tr).flat(),rd,(S.block-1)*6+S.week);
  if(dl.due&&!S.deload)L.push({id:'deload',t:'Take a lighter week',s:dl.reason+' Half the sets, about 10% less weight.',study:'deload',run(){S.deload=true;save()}});
  for(const m in tr){const t=sum(tr[m])/tr[m].length,r=E.review(t,rd,W[m],S.plan.targets[m]);if(!r.d)continue;let slot=null;days.forEach(d=>d.items.forEach(i=>{if(G.byId[i.id].m[m]===1&&(!slot||(r.d>0?i.sets<slot.sets:i.sets>slot.sets)))slot=i}));if(!slot||(r.d>0&&slot.sets>4)||(r.d<0&&slot.sets<3))continue;const d=r.d>0?1:-1;
    L.push({id:m+d,t:`${G.muscles[m]}: ${d>0?'one more set':'one set less'}`,s:`${r.t.split('.')[0]}. ${G.byId[slot.id].name} goes from ${slot.sets} to ${slot.sets+d} sets.`,study:'keepvolume',run(){slot.sets+=d;S.plan.edited=true;save()}})}
  return L.slice(0,3)}
const foodToday=(k=dayKey())=>{const L=S.food[k]||[];return{list:L,kcal:sum(L.map(f=>f.kcal)),p:sum(L.map(f=>f.p)),c:sum(L.map(f=>f.c)),f:sum(L.map(f=>f.f))}};

// ---------- sample training, made by the real engine ----------
function sampleData(){let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},nz=()=>rnd()+rnd()-1;
  S.log=S.log.filter(w=>!w.sample);S.week=1;S.nextDay=0;S.deload=false;const today=dayKey(),start=addDays(monday(today),-28),sch=SCHEDULE[S.plan.days.length]||SCHEDULE[S.profile.days]||[0,2,4],real={},hour=7;let skip=0;
  for(let k=start;k<today;k=addDays(k,1)){const wd=(dateOf(k).getDay()+6)%7,wi=Math.floor((dateOf(k)-dateOf(start))/864e5/7+.02);if(!sch.includes(wd))continue;if(wi===2&&wd===sch[sch.length-1]&&!skip){skip=1;continue}
    const d=S.plan.days[S.nextDay],form=1+nz()*.018,at=dateOf(k).getTime()+hour*36e5+Math.round(600+rnd()*1500)*1e3;S.ready[k]=clamp(Math.round(3.6+nz()*1.3),2,5);
    const items=d.items.map(i=>{const e=G.byId[i.id],t=E.next(e,S.profile,hist(i.id),S.week,{});if(real[i.id]===undefined)real[i.id]=e.time?46:E.guess1RM(e,S.profile)*(.97+nz()*.07)*1;
      const sets=[];for(let s=0;s<i.sets;s++){if(e.time){sets.push({w:0,r:Math.round((t.reps+nz()*4)/5)*5,rir:1,type:'norm'});continue}const cap=E.repsAt(real[i.id]*form*(1-.013*s),t.w+bwOf(e),0);const r=clamp(Math.round(cap-t.rir),2,t.range[1]+1);sets.push({w:t.w,r,rir:clamp(Math.round(cap-r),0,4),type:'norm'})}
      real[i.id]*=e.time?1.03:1.011+nz()*.006;return{id:i.id,mate:i.mate,note:'',sets}});
    const w={id:'s'+k,at,date:k,name:d.name,day:S.nextDay,dur:minutes(d.items)+Math.round(nz()*5),items,note:'',vis:'friends',ready:S.ready[k],prs:[],sample:true};
    items.forEach(i=>{const e=G.byId[i.id],r=records(i.id,at);if(!r.n||e.time)return;const b=Math.max(0,...i.sets.map(s=>one(e,s)));if(b>r.one*1.004)w.prs.push({id:i.id,v:b,was:r.one})});S.log.push(w);step()}
  const n=36,W=S.profile.weight;S.weights=[];for(let i=n;i>=0;i--){if(rnd()<.14&&i)continue;S.weights.push({d:addDays(today,-i),v:Math.round((W+i*.026+nz()*.45*(i?1:.0))*10)/10,sample:true})}
  S.measures=[{d:addDays(today,-34),waist:86,chest:104,arm:35.5,thigh:57,sample:true},{d:addDays(today,-6),waist:85.2,chest:105,arm:36.1,thigh:57.4,sample:true}];
  S.food={};const N=S.plan.nutrition,F=root.FOODS;for(let i=6;i>=1;i--){const p=.9+rnd()*.2;S.food[addDays(today,-i)]=[{n:'Whole day',kcal:Math.round(N.kcal*p/10)*10,p:Math.round(N.protein*(.88+rnd()*.2)),c:Math.round(N.carbs*p),f:Math.round(N.fat*p),sample:true}]}
  S.food[today]=['oats','skyr','banana','whey'].map(id=>{const f=F.find(x=>x.id===id);return{n:f.n,q:f.q,kcal:f.kcal,p:f.p,c:f.c,f:f.f,sample:true}});S.sample=true;save()}
function clearSample(){S.log=S.log.filter(w=>!w.sample);S.weights=S.weights.filter(w=>!w.sample);S.measures=S.measures.filter(w=>!w.sample);for(const k in S.food){S.food[k]=S.food[k].filter(f=>!f.sample);if(!S.food[k].length)delete S.food[k]}S.ready={};S.sample=false;S.week=1;S.nextDay=0;S.deload=false;save()}

// ---------- units ----------
const LB=2.20462;
const U={unit:()=>S.set.units,max(kg){return E.fmt(Math.round(kg*(S.set.units==='kg'?1:LB)*2)/2)},show(kg){if(S.set.units==='kg')return E.fmt(kg);return E.fmt(Math.round(kg*LB/2.5)*2.5)},kg(v){return S.set.units==='kg'?v:v/LB},
  step(e){return S.set.units==='kg'?e.inc:(e.inc<=1.25?2.5:e.inc<=2.5?5:e.inc<=5?10:20)/LB},big(kg){const v=S.set.units==='kg'?kg:kg*LB;return Math.round(v).toLocaleString('en-US')}};
function setText(e,s){if(e.time)return`${s.r} s`;if(e.bw)return s.w?`+${U.show(s.w)} × ${s.r}`:`${s.r} reps`;return`${U.show(s.w)} × ${s.r}`}
function load_(e,w){if(e.time)return'';if(e.bw)return w?`+${U.show(w)} ${U.unit()}`:'Body weight';return`${U.show(w)} ${U.unit()}${e.hand?' each':''}`}
function csv(){const q=s=>`"${String(s).replace(/"/g,'""')}"`,L=['date,workout,exercise,set,type,weight_kg,reps,reps_in_reserve'];S.log.forEach(w=>w.items.forEach(i=>i.sets.forEach((s,k)=>L.push([w.date,q(w.name),q(G.byId[i.id]?G.byId[i.id].name:i.id),k+1,s.type,s.w,s.r,s.rir===undefined?'':s.rir].join(',')))));return L.join('\n')}

root.FOODS=[['chicken','Chicken breast, cooked','150 g',248,46.5,0,5.4],['skyr','Skyr','150 g',95,16.5,6,.3],['oats','Oats','80 g',303,10.5,54,5.2],['egg','2 eggs','100 g',143,12.6,.7,9.5],['whey','Whey protein','30 g',120,24,2,1.5],['rice','Rice, cooked','200 g',260,5.4,56,.6],['pasta','Pasta, cooked','200 g',316,11.6,62,1.8],['potato','Potatoes, boiled','250 g',218,4.8,50,.3],['salmon','Salmon, cooked','150 g',312,30.6,0,20],['beef','Lean beef, cooked','150 g',326,39,0,17.6],['tofu','Firm tofu','150 g',216,26,4.2,13],['cottage','Cottage cheese','200 g',196,22,6.8,8.6],['banana','Banana','120 g',107,1.3,27.4,.4],['bread','Wholegrain bread','2 slices',198,10,33,2.8],['milk','Whole milk','250 ml',155,8,12,8.3],['avocado','Avocado','half',112,1.4,6,10.3],['almonds','Almonds','30 g',174,6.4,6.5,15],['oil','Olive oil','1 tablespoon',119,0,0,13.5],['apple','Apple','180 g',94,.5,25,.3],['berries','Blueberries','150 g',86,1.1,21.8,.5]].map(([id,n,q,kcal,p,c,f])=>({id,n,q,kcal,p,c,f}));

const api={get rev(){return rev},newId,S,G,E,KEY,ALL,fresh,save,flush,load,reset,replace,onSave:f=>listeners.push(f),register,makePlan,fromEngine,minutes,weekly,item,pairUp,unpair,unmate,similar,swapReason,gym,gymEq,fitTime,session,readyToday,hist,target,acts,one,vol,work,records,begin,plannedItem,lastSets,after,prCheck,finish,commit,step,since,muscleSets,totals,streak,curve,trendOf,weightTrend,insights,proposals,foodToday,sampleData,clearSample,U,setText,loadText:load_,csv,dayKey,dateOf,addDays,monday,sum,clamp,SCHEDULE};
root.App=api;
})(typeof window!=='undefined'?window:globalThis);

;/* Food: the open food database, your own foods, barcodes, and the sums behind a portion. No page code in here.
   A food is {key,n,b,code,src,u,base,kcal,p,c,f,g,pk}. base 100: the numbers are for 100 g or ml. base 1: they are for one portion, and g says how much that weighs, if it is known.
   A number that is not known is null. It never becomes a zero by itself. */
(function(root){
const KJ=4.184,MAC=['p','c','f'],NAME={kcal:'Calories',p:'Protein',c:'Carbs',f:'Fat'};
const r1=x=>Math.round(x*10)/10,isN=x=>typeof x==='number'&&isFinite(x),pos=x=>{const v=typeof x==='string'?parseFloat(x):x;return isN(v)&&v>=0?v:null};
const list=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];

// ---------- a portion ----------
const weighs=F=>F.base===100||F.g>0;
const share=(F,a)=>F.base===100?a/100:F.g>0?a/F.g:a;
function portion(F,a){const k=share(F,a),o={};o.kcal=isN(F.kcal)?Math.round(F.kcal*k):null;MAC.forEach(m=>{o[m]=isN(F[m])?r1(F[m]*k):null});return o}
const amount=(F,a)=>weighs(F)?`${r1(a)} ${F.u||'g'}`:F.one?a===1?F.one:`${Math.round(a*100)/100} × ${F.one}`:`${Math.round(a*100)/100} portion${a===1?'':'s'}`;
// the amount that is offered first
const first=F=>!weighs(F)?1:F.g>0?F.g:100;
// what goes into the day
const entry=(F,a)=>{const x=portion(F,a),o={n:F.n||'My food',q:amount(F,a),kcal:x.kcal||0,p:x.p||0,c:x.c||0,f:x.f||0,amt:a};if(F.key)o.fid=F.key;if(F.b)o.b=F.b;return o};

// ---------- do the numbers make sense? ----------
// what protein, carbs and fat come to. Fibre and alcohol can add to it, sweeteners can take from it, so there is room on both sides
const energy=F=>4*(F.p||0)+4*(F.c||0)+9*(F.f||0);
function check(F){const miss=['kcal',...MAC].filter(k=>!isN(F[k])),o={miss,odd:'',sum:0};
  if(miss.length>=4){o.odd='';return o}
  const all=MAC.every(k=>isN(F[k]));
  if(F.base===100&&MAC.reduce((s,k)=>s+(F[k]||0),0)>103)o.odd='much';
  else if(F.base===100&&F.kcal>920)o.odd='high';
  else if(isN(F.kcal)){const e=energy(F),more=2*(F.fi||0)+7*(F.al||0),room=Math.max(F.base===100?9:14,.2*Math.max(e,F.kcal));o.sum=Math.round(e);if(all?(F.kcal>e+more+room||F.kcal<e-2.4*(F.fi||0)-room):F.kcal<e-room)o.odd='sum'}
  return o}
// one sentence about it, or nothing
function say(F,where){const q=check(F),m=q.miss.filter(k=>!F.own||!F.own[k]),pack=where==='photo';
  if(q.miss.length>=4)return pack?"I couldn't read the numbers. Type them in, or take the photo again closer and straight.":F.src==='off'?'The database has no numbers for this one yet. Type them from the pack once, and Firn keeps them.':'';
  if(q.odd==='much')return'Protein, carbs and fat come to more than 100 g here. Check them on the pack.';
  if(q.odd==='high')return'That is more than pure fat has. Check the calories on the pack.';
  if(q.odd==='sum')return`These don't fit together: protein, carbs and fat come to about ${q.sum} kcal, not ${Math.round(F.kcal)}. Check the pack.`;
  if(m.length){const n=list(m.map((k,i)=>i?NAME[k].toLowerCase():NAME[k])),are=m.length>1||m[0]!=='p'&&m[0]!=='f';return pack?`I couldn't read ${list(m.map(k=>NAME[k].toLowerCase()))}. Type ${m.length>1||are?'them':'it'} in from the pack.`:`${n} ${are?'are':'is'} missing in the database. Fill ${are?'them':'it'} in from the pack if you can.`}
  return''}

// ---------- names, brands, sizes ----------
const cap=s=>s.replace(/(^|[\s\-/(&])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
function tidy(s){s=String(s||'').normalize('NFKC').replace(/\s+/g,' ').trim();if(!s)return'';const P=s.split(/ [-–|] /);if(P.length>1)s=[...new Map(P.map(x=>[x.toLowerCase(),x])).values()].join(', ');
  if(s===s.toUpperCase()&&/\p{Lu}{4}/u.test(s))s=s.toLowerCase();s=s.replace(/ ,/g,',');s=s[0].toUpperCase()+s.slice(1);return s.length>64?s.slice(0,62).replace(/[\s,]+\S*$/,'')+'…':s}
function brand(b){const L=(Array.isArray(b)?b:String(b||'').split(',')).map(x=>String(x).replace(/^[a-z]{2}:/,'').trim()).filter(Boolean);if(!L.length)return'';let s=L[0];if(/^[a-z0-9]+(-[a-z0-9]+)+$/.test(s))s=s.replace(/-/g,' ');if(s===s.toLowerCase()||s===s.toUpperCase()&&s.length>4)s=cap(s.toLowerCase());return s.slice(0,32)}
// "4 x 100 g", "1,5 l", "330ml", "16 oz"
function size(s){s=String(s||'').normalize('NFKC').toLowerCase().replace(/,(\d)/g,'.$1');const m=/(?:(\d+)\s*[x×*]\s*)?(\d+(?:\.\d+)?)\s*(kg|gr?|gram(?:s|me|mes|m)?|l|cl|dl|ml|oz)(?![a-z])/.exec(s);if(!m)return null;const v=+m[2]*(m[1]?+m[1]:1),k={kg:[1000,'g'],l:[1000,'ml'],cl:[10,'ml'],dl:[100,'ml'],ml:[1,'ml'],oz:[28.35,'g']}[m[3]]||[1,'g'];const g=Math.round(v*k[0]);return g>0&&g<20000?{g,u:k[1],one:m[1]?Math.round(+m[2]*k[0]):0}:null}

// ---------- the open food database ----------
const FIELDS='code,product_name,product_name_en,brands,quantity,serving_quantity,serving_size,nutriments';
// the English name, unless it is only the beginning of the full one
const longer=(en,all)=>!en||all.length>en.length&&all.toLowerCase().startsWith(en.toLowerCase())?all:en;
function fromOff(x){if(!x||typeof x!=='object')return null;const N=x.nutriments||{},at=k=>pos(N[k+'_100g']);let kc=at('energy-kcal');const kj=at('energy-kj')===null?at('energy'):at('energy-kj');
  const F={src:'off',code:String(x.code||''),n:longer(tidy(x.product_name_en),tidy(x.product_name)),b:brand(x.brands),base:100,p:at('proteins'),c:at('carbohydrates'),f:at('fat'),fi:at('fiber')||0,al:(at('alcohol')||0)*.8,scans:+x.unique_scans_n||0};
  // two energies that don't agree: the one that fits protein, carbs and fat is right
  if(isN(kj)&&kj>0){const k2=kj/KJ;if(!isN(kc)||kc===0&&k2>8)kc=k2;else if(Math.abs(kc-k2)>Math.max(12,.14*k2)&&MAC.every(k=>isN(F[k]))){const e=energy(F);if(Math.abs(k2-e)+4<Math.abs(kc-e))kc=k2}}
  F.kcal=isN(kc)?r1(kc):null;MAC.forEach(k=>{if(isN(F[k]))F[k]=F[k]>100?null:r1(F[k])});
  const pk=size(x.quantity),sv=size(x.serving_size),q=pos(x.serving_quantity);F.u=(pk&&pk.u)||(sv&&sv.u)||'g';if(pk&&pk.g<=3000)F.pk=pk.g;
  const g=q||(sv?sv.g:0);if(g>=3&&g<=900&&!(pk&&g>=pk.g&&g>260))F.g=r1(g);else if(pk&&pk.one>=20&&pk.one<=400)F.g=pk.one;else if(pk&&pk.g<=120)F.g=pk.g;
  if(!F.n)F.n=F.b||'';return F}

// words become one question: each has to be in the name or in the brand, and the last one may still be half typed
const words=q=>String(q||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').filter(Boolean).slice(0,6);
const ask=(q,loose)=>words(q).map((w,i,L)=>{const o=[w];if(loose&&w.length>3)o.push(w+'~1');if(w.length>2||i===L.length-1&&w.length>1)o.push(w+'*');if(w.length>2)o.push(`brands:*${w.slice(1)}*`);return`(${o.join(' OR ')})`}).join(' AND ');
// where the phone is now, only to put the foods sold there first
const ZONES=[[/^Australia\//,'australia'],[/Zurich|Busingen/,'switzerland',['de','fr','it']],[/Tokyo/,'japan',['ja']],[/Berlin/,'germany',['de']],[/Vienna/,'austria',['de']],[/Paris/,'france',['fr']],[/Rome/,'italy',['it']],[/Madrid/,'spain',['es']],[/London/,'united-kingdom'],[/Auckland/,'new-zealand'],[/Johannesburg/,'south-africa'],[/Singapore/,'singapore'],[/Ho_Chi_Minh|Saigon/,'vietnam',['vi']],[/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix)/,'united-states']];
const here=()=>{let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}return ZONES.find(x=>x[0].test(z))||null};
function langs(q){const L=[],z=here();if(/[\u3040-\u30ff\u4e00-\u9fff]/.test(q))L.push('ja');L.push('en');const n=(root.navigator&&navigator.language||'').slice(0,2).toLowerCase();if(/^[a-z]{2}$/.test(n))L.push(n);if(z&&z[2])L.push(...z[2]);return[...new Set(L)].slice(0,5)}
const link=(q,loose)=>`https://search.openfoodfacts.org/search?q=${encodeURIComponent(ask(q,loose))}&langs=${langs(q).join(',')}&page_size=60&boost_phrase=true&fields=${FIELDS},unique_scans_n,countries`;

// the best first: all words in it, complete numbers that fit together, scanned by many people, sold where you are
function rank(hits,q){const W=words(q),z=here(),at=z&&'en:'+z[1],seen=new Set(),n=hits.length||1,full=W.join(' ');
  return hits.map((x,i)=>{const F=fromOff(x);if(!F||!F.n||!isN(F.kcal))return null;const c=check(F),t=words(F.n+' '+F.b).join(' '),nm=words(F.n).join(' '),name=(x.product_name||'')+' '+(x.product_name_en||'');
    let s=1-i/n+.42*Math.log10(1+F.scans);if(W.every(w=>t.includes(w)||name.toLowerCase().includes(w)))s+=.8;if(nm===full)s+=.35;else if(nm.startsWith(full))s+=.15;if(c.odd)s-=1.1;if(c.miss.length)s-=.7;if(at&&(x.countries||[]).includes(at))s+=.8;if(F.g)s+=.1;return{F,s,id:nm+'|'+F.b.toLowerCase()+'|'+Math.round(F.kcal/6)}})
   .filter(Boolean).sort((a,b)=>b.s-a.s).filter(x=>!seen.has(x.id)&&seen.add(x.id)).map(x=>x.F)}

class Trouble extends Error{constructor(code){super(code);this.code=code}}
async function get(url,signal,ms=12000){const c=new AbortController(),off=()=>c.abort();let late=false;if(signal){if(signal.aborted)throw new Trouble('stopped');signal.addEventListener('abort',off)}const t=setTimeout(()=>{late=true;c.abort()},ms);
  try{let r;try{r=await root.fetch(url,{signal:c.signal,credentials:'omit',headers:{Accept:'application/json'}})}catch(e){throw new Trouble(signal&&signal.aborted?'stopped':late?'slow':'offline')}
    if(r.status===404)return null;if(r.status===429||r.status===503)throw new Trouble('busy');if(!r.ok)throw new Trouble('server');try{return await r.json()}catch(e){throw new Trouble(signal&&signal.aborted?'stopped':late?'slow':'server')}}
  finally{clearTimeout(t);if(signal)signal.removeEventListener('abort',off)}}
// the database allows ten questions a minute: the app asks nine at most and waits for the rest
const times=[],known=new Map(),wait=(ms,signal)=>new Promise((ok,no)=>{const t=setTimeout(ok,ms);if(signal)signal.addEventListener('abort',()=>{clearTimeout(t);no(new Trouble('stopped'))})});
async function slot(signal){for(;;){const now=Date.now();while(times.length&&now-times[0]>61000)times.shift();if(times.length<9){times.push(now);return}await wait(Math.min(61200-(now-times[0]),2500),signal)}}
async function find(q,signal){const key=words(q).join(' ');if(!key)return[];if(known.has(key))return known.get(key);
  await slot(signal);let r=await get(link(key),signal),L=rank(r&&r.hits||[],key);
  if(!L.length&&words(key).some(w=>/^[a-z\u00c0-\u024f]{4,}$/.test(w))){await slot(signal);r=await get(link(key,1),signal);L=rank(r&&r.hits||[],key)}
  L=L.slice(0,24);known.set(key,L);if(known.size>80)known.delete(known.keys().next().value);return L}

// ---------- barcodes ----------
const sumOk=c=>{let s=0;for(let i=0;i<c.length-1;i++)s+=+c[c.length-2-i]*(i%2?1:3);return(10-s%10)%10===+c[c.length-1]};
// the short American code stands for a long one
const longE=c=>{const[a,b,d,e,f,g]=c.slice(1,7),k=+g,m=k<3?a+b+g+'0000'+d+e+f:k===3?a+b+d+'00000'+e+f:k===4?a+b+d+e+'00000'+f:a+b+d+e+f+'0000'+g;return c[0]+m+c[7]};
function code(s,kind){s=String(s||'').normalize('NFKC').replace(/\D/g,'');if(/UPC.?E/i.test(kind||'')&&s.length===8)s=longE(s);if(s.length===14&&s[0]==='0')s=s.slice(1);if(s.length===12)s='0'+s;return(s.length===13||s.length===8)&&sumOk(s)?s:''}
const same=(a,b)=>!!a&&!!b&&a.replace(/^0+/,'')===b.replace(/^0+/,'');
async function product(c,signal){const r=await get(`https://world.openfoodfacts.org/api/v3/product/${encodeURIComponent(c)}?fields=${FIELDS}`,signal);const x=r&&(r.product||null);if(!x||!Object.keys(x).length||r.status==='failure')return null;const F=fromOff(x);if(F)F.code=c;return F}
const page=c=>'https://world.openfoodfacts.org/product/'+encodeURIComponent(c);

// ---------- your own foods ----------
const A=()=>root.App;
const mine=()=>{const S=A().S;return S.mine||(S.mine=[])};
const low=s=>String(s||'').trim().toLowerCase(),twin=(a,b)=>a.key&&a.key===b.key||same(a.code,b.code)||!a.code&&!b.code&&low(a.n)===low(b.n)&&low(a.b)===low(b.b);
function keep(F,a){const L=mine(),i=L.findIndex(x=>twin(x,F)),old=i>=0?L.splice(i,1)[0]:null,o={key:F.key||old&&old.key||A().newId(),n:F.n||'My food',src:F.src||'own',u:F.u||'g',base:F.base===100?100:1};['b','code'].forEach(k=>{if(F[k]||old&&old[k])o[k]=F[k]||old[k]});['kcal',...MAC].forEach(k=>{o[k]=isN(F[k])?F[k]:null});['g','pk'].forEach(k=>{if(F[k]>0)o[k]=F[k]});if(a>0)o.amt=a;L.unshift(o);if(L.length>400)L.length=400;return o}
const byCode=c=>mine().find(x=>same(x.code,c))||null;
// a food that was only ever written down with its portion
function fromEntry(e){const m=e.fid&&mine().find(x=>x.key===e.fid);if(m)return{F:m,a:e.amt||first(m)};const x=/^(?:(\d+(?:\.\d+)?) × )?(\d+(?:\.\d+)?) (g|ml)$/.exec(e.q||'');
  if(x){const g=(+x[1]||1)*+x[2],k=100/g;return{F:{n:e.n,b:e.b||'',src:'own',u:x[3],base:100,kcal:r1(e.kcal*k),p:r1(e.p*k),c:r1(e.c*k),f:r1(e.f*k),g:+x[2]},a:g}}
  return{F:{n:e.n,b:e.b||'',src:'own',base:1,kcal:e.kcal,p:e.p,c:e.c,f:e.f,one:e.q||''},a:1}}
// what you ate, newest first, then the rest of your foods, then a few everyday ones
function usual(){const S=A().S,seen=new Set(),L=[],put=(x,e)=>{const id=low(x.n)+'|'+low(x.b);if(!x.n||seen.has(id))return;seen.add(id);L.push(e)};
  Object.keys(S.food).sort().reverse().forEach(k=>S.food[k].slice().reverse().forEach(e=>{if(e.n!=='Whole day')put(e,Object.assign({},e))}));mine().forEach(F=>put(F,entry(F,F.amt||first(F))));root.FOODS.forEach(f=>put(f,{n:f.n,q:f.q,kcal:f.kcal,p:f.p,c:f.c,f:f.f}));return L}

// the same food in another amount
const times_=(F,a,x)=>entry(F,weighs(F)?r1(a*x):a*x);
root.Pantry={times:times_,MAC,NAME,KJ,weighs,portion,amount,first,entry,check,say,energy,tidy,brand,size,fromOff,words,ask,link,rank,find,code,product,page,same,keep,byCode,fromEntry,usual,mine,here,Trouble};
})(typeof window!=='undefined'?window:globalThis);

;/* Shared building blocks: icons, the 3D figure, sheets, rulers, charts, sounds. */
(function(root){
const A=root.App,G=root.GYM,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I={code:'<path d="M4 8.500V6.500A2.500 2.500 0 0 1 6.500 4h2M15.500 4h2A2.500 2.500 0 0 1 20 6.500v2M20 15.500v2a2.500 2.500 0 0 1-2.500 2.500h-2M8.500 20h-2A2.500 2.500 0 0 1 4 17.500v-2"/><path d="M8 8.500v7M10.700 8.500v7M13.300 8.500v7M16 8.500v7"/>',bolt:'<path d="M13 3.500 6.500 13.500H12l-1 7L17.500 10.500H12z"/>',photo:'<rect x="4" y="5" width="16" height="14" rx="3.500"/><circle cx="9" cy="10" r="1.500"/><path d="m5 17.500 4.500-4 3 2.500 3.500-3.500 3.500 3.500"/>',info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11.500v4.500M12 8h.01" stroke-width="2"/>',pin:'<path d="M12 20.500s6.500-5.600 6.500-10.300a6.500 6.500 0 0 0-13 0C5.500 14.900 12 20.500 12 20.500z"/><circle cx="12" cy="10" r="2.300"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>',today:'<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M8 3.500v4M16 3.500v4"/><circle cx="12" cy="13" r="1.600" fill="currentColor" stroke="none"/>',plan:'<path d="M4 7h16M4 12h16M4 17h10"/>',progress:'<path d="M4 17 9 11.500l3.500 3L20 7"/>',food:'<path d="M4 11h16a8 8 0 0 1-5 7.400V20H9v-1.600A8 8 0 0 1 4 11zM9 7.500c0-1.500 1.500-1.500 1.500-3M13.500 7.500c0-1.500 1.500-1.500 1.500-3"/>',
 x:'<path d="m6.500 6.500 11 11M17.500 6.500l-11 11"/>',down:'<path d="m7 10 5 5 5-5"/>',right:'<path d="m10 7 5 5-5 5"/>',left:'<path d="m14 6-6 6 6 6"/>',up:'<path d="m7 14 5-5 5 5"/>',plus:'<path d="M12 5.500v13M5.500 12h13"/>',minus:'<path d="M6 12h12"/>',check:'<path d="m5.500 12.500 4.500 4.500 9-10"/>',more:'<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="2.600"/>',swap:'<path d="M5 8.500h13l-3-3M19 15.500H6l3 3"/>',search:'<circle cx="11" cy="11" r="6"/><path d="m15.500 15.500 4 4"/>',list:'<path d="M5 7h14M5 12h14M5 17h14"/>',send:'<path d="M12 18.500v-13M6.500 11 12 5.500 17.500 11"/>',heart:'<path d="M12 19S5 15 5 9.800A3.700 3.700 0 0 1 12 8a3.700 3.700 0 0 1 7 1.800C19 15 12 19 12 19z"/>',turn:'<path d="M4.500 12c0-2.200 3.400-4 7.500-4s7.500 1.800 7.500 4-3.400 4-7.500 4"/><path d="m14.500 13.500-2.700 2.500 2.700 2.600"/>',pen:'<path d="M12.500 5H7.200A2.700 2.700 0 0 0 4.500 7.700v9.100a2.700 2.700 0 0 0 2.700 2.700h9.100a2.700 2.700 0 0 0 2.700-2.700v-5.300"/><path d="M10 14l.600-2.900 7.700-7.700a1.600 1.600 0 0 1 2.300 2.300l-7.700 7.700z"/>',copy:'<rect x="8.500" y="8.500" width="11" height="11" rx="2.800"/><path d="M15.500 8.500V7.300a2.800 2.800 0 0 0-2.800-2.800H7.300a2.800 2.800 0 0 0-2.800 2.800v5.400a2.800 2.800 0 0 0 2.800 2.800h1.200"/>',again:'<path d="M19 12a7 7 0 1 1-2.200-5.100L19 9"/><path d="M19 4.500V9h-4.500"/>',chats:'<path d="M4.500 7h15M4.500 12h15M4.500 17h9"/>',user:'<circle cx="12" cy="8.500" r="3.500"/><path d="M5 19.500c.8-3.700 3.600-5 7-5s6.200 1.300 7 5"/>'};
// the coach's own mark: the snow layers of the app icon in the shape of a speech drop. Each layer is a drawing of its own, so it can move without being drawn again
const MK=[['M-3 17.73C0.53 17.46 3.81 16.79 6.15 13.98C8.84 10.63 10.59 5 13.4 5C16.21 5 17.96 10.63 20.42 14.11C22.76 17.33 25.1 18.4 28.61 18.4','M-3 20.39C0.53 20.19 3.81 19.68 6.15 17.53C8.84 14.98 10.59 10.7 13.4 10.7C16.21 10.7 17.96 14.98 20.42 17.64C22.76 20.08 25.1 20.9 28.61 20.9','M-3 23.25C0.53 23.11 3.81 22.76 6.15 21.29C8.84 19.54 10.59 16.6 13.4 16.6C16.21 16.6 17.96 19.54 20.42 21.36C22.76 23.04 25.1 23.6 28.61 23.6'],['M-3 17.95C0.53 17.69 3.81 17.04 6.15 14.31C8.84 11.06 10.59 5.6 13.4 5.6C16.21 5.6 17.96 11.06 20.42 14.44C22.76 17.56 25.1 18.6 28.61 18.6','M-3 21.12C0.53 20.93 3.81 20.45 6.15 18.43C8.84 16.03 10.59 12 13.4 12C16.21 12 17.96 16.03 20.42 18.53C22.76 20.83 25.1 21.6 28.61 21.6']],mark=(c='',big)=>{const L=big?MK[0]:MK[1],f=(k,d)=>`<svg class="${k}" viewBox="0 0 24 24" fill="currentColor"><path d="${d}V40H-3z"/></svg>`;return`<i class="cmk ${c}" aria-hidden="true">${f('k1',L[0])}${f('k2',L[1])}<svg class="kl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${big?1.7:2.5}"><path d="${L[1]}"/></svg>${L[2]?f('k3',L[2]):''}</i>`};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||''}</svg>`;
const still=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};

// ---------- theme ----------
const outer=document.documentElement.dataset.theme||'';
const TONES=['petrol','navy','forest','cognac','ink'];
function theme(){const s=A.S.set.theme;if(s!=='auto')return s;const o=document.documentElement.dataset.theme;if(o)return o;try{return matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'}catch(e){return'dark'}}
function paint(){const d=document.documentElement,s=A.S.set;if(!TONES.includes(s.accent))s.accent='petrol';if(s.theme==='auto'){if(d.dataset.own){delete d.dataset.own;if(outer)d.dataset.theme=outer;else delete d.dataset.theme}}else{d.dataset.own='1';d.dataset.theme=s.theme}if(root.Site)root.Site.tint(theme());
  if(s.accent==='petrol')delete d.dataset.accent;else d.dataset.accent=s.accent;
  for(const v of[Main,Pop])if(v.st)light(v.st);thumbs()}
// in the dark room the figure keeps a little of the daylight, or it would sink into the ground
const light=st=>{st.theme=theme();st.day=st.theme==='dark'?.24:1};

// ---------- the figure ----------
// Main lives on one canvas behind every screen, so the figure glides from place to place. Pop is a second one for sheets.
// A slot is <div data-stage>; what it shows sits on slot._s = {ex|motion, acts, cycle, spin, yaw, zoom, speed, home}
const mus=e=>{const a={};for(const m in e.m)a[m]=e.m[m]>=1?1:e.m[m]>=.5?.5:.3;return a};
const known=e=>root.FIG_CAMS[e.id],like=e=>G.exercises.find(x=>known(x)&&x.motion===e.motion&&(!e.variant||x.variant===e.variant))||G.exercises.find(x=>known(x)&&x.motion===e.motion);
const figId=e=>known(e)?e.id:(like(e)||{id:'rest'}).id;
function Viewer(own){this.own=own;this.st=null;this.cv=null;this.slot=null;this.o=null;this.run=false;this.last=0;this.vy=0;this.vis=0;this.d=[0,0,0,0,0];this.dv=[0,0,0,0,0];this.dts=[];this.lv=0;this.busy=-1e9;this.hold=0;this.odd=0}
// what a phone has to draw: sharpness, and every picture or every second one. It starts at the first and steps down only if the phone falls behind.
const LEVELS=[[2,1],[1.6,1],[1.3,1],[1.3,2]],TALL=.74;
Viewer.prototype={
 start(){if(this.st||this.fail)return!!this.st;try{this.cv=this.own?document.createElement('canvas'):$('#gl');this.st=new Fig.Stage(this.cv,{soft:this.own});light(this.st);
    this.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.st=null;if(!this.own){const c=this.cv.cloneNode();this.cv.replaceWith(c)}this.slot=null;setTimeout(restage,300)});return true}catch(e){this.fail=true;return false}},
 // fit: from so far below the top of the big word to so far past the end of its own place, so it never covers the text under it, however low the window is
 rect(){return this.place(this.slot)},
 place(s){if(this.own)return[0,0,1,1];if(s._s&&s._s.fit)return room4(s);if(s._s&&s._s.at)return s._s.at;const a=$('#app').getBoundingClientRect(),b=s.getBoundingClientRect(),w=a.width||1,h=a.height||1;return[(b.left-a.left)/w,(b.top-a.top)/h,b.width/w,b.height/h]},
 show(slot){const o=slot?slot._s:null;if(!slot){this.gone=true;return}if(!this.start()){if(!$('.nogl',slot))slot.insertAdjacentHTML('beforeend','<div class="nogl">This browser cannot show the 3D figure.</div>');return}
   this.gone=false;const moved=this.slot!==slot;if(moved){const was=this.cur;this.slot=slot;if(this.own){slot.prepend(this.cv);this.vis=0;this.d.fill(0)}else if(was&&this.vis>.1&&!still()){const r=this.rect();this.d=r.map((v,i)=>was[i]-v).concat(was[4]-(o.zoom||1));this.dv.fill(0)}else{this.d.fill(0);this.dv.fill(0)}}
   if(this.o!==o)this.apply(o,moved&&(this.own||this.vis<.1));if(!this.run)this.loop()},
 loop(){this.run=true;this.last=performance.now();const id=this.lid=(this.lid||0)+1;this.go=()=>requestAnimationFrame(t=>{if(this.run&&this.lid===id)this.tick(t)});this.go()},
 apply(o,cut){this.o=o;this.ci=o.ci||0;const id=o.cycle?o.cycle[this.ci]:o.ex;this.put(id,o,cut);if(!o.keep){const st=this.st,y=this.home(o);if(cut)st.yaw=y;else this.turn(y);st.pit=0}this.free=false},
 // every exercise has its own best side to look from. A standing figure takes the angle the page asks for.
 home:o=>o.yaw===undefined?0:o.yaw-(o.ex||o.cycle?0:Fig.yaw('rest')),
 put(id,o,cut){const e=id?G.byId[id]:null,st=this.st;this.ex=e;st.speed=o.speed||1;st.show(e?figId(e):'rest',o.acts||(e?mus(e):{}),{cut:cut||still()});if(o.cycle&&o.cycle.length>1)Fig.ahead([figId(G.byId[o.cycle[(this.ci+1)%o.cycle.length]])]);if(o.then&&G.byId[o.then])Fig.ahead([figId(G.byId[o.then])])},
 // a thin line while the figure is on its way
 // made ready while nothing happens, so the first sheet with a figure opens like every other
 warm(){if(!this.st&&!this.fail&&!sheets.length&&Main.st&&Main.st.ready)this.start()},
 wait(){const s=this.slot,st=this.st;if(!s)return;const w=$('.ld:not(.out)',s);if(st.ready){if(w){w.classList.add('out');setTimeout(()=>w.replaceWith(),400)}this.waits=false;return}
   if(!w){s.insertAdjacentHTML('beforeend','<div class="ld"><i></i></div>');this.waits=true;return}
   if(st.error){if(!w.dataset.bad){w.dataset.bad=1;w.innerHTML='<button class="t">The 3D figure did not load. Try again</button>';w.firstChild.onclick=()=>{w.replaceWith();this.again()}}}
   else w.firstChild.style.transform=`scaleX(${got.toFixed(3)})`},
 again(){this.run=false;if(this.st&&!this.st.g){this.st=null;if(!this.own){const c=this.cv.cloneNode();this.cv.replaceWith(c)}}this.slot=null;this.o=null;restage()},
 turn(to){const st=this.st;const d=((to-st.yaw)%360+540)%360-180;this.tw={a:st.yaw,d,t:0}},
 size(){const c=this.cv,b=this.own?this.slot:c,d=Math.min(LEVELS[this.lv][0],root.devicePixelRatio||1),w=Math.max(2,Math.round(b.clientWidth*d)),h=Math.max(2,Math.round(b.clientHeight*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h}},
 tick(t){if(!this.st){this.run=false;return}
   // a sheet that comes in, a chat that scrolls or a figure out of sight: he waits, the finger comes first
   if(this.own&&(t<this.hold||(this.slot&&this.slot._off))){this.last=t;this.go();return}
   // while the page scrolls or the glass moves, every second picture of the figure is enough: the finger comes first
   if((LEVELS[this.lv][1]>1||t-this.busy<140||(root.Liquid&&root.Liquid.busy()&&!root.Pager.busy()))&&(this.odd^=1)&&!this.drag){this.go();return}
   const raw=t-this.last,dt=Math.min(.05,Math.max(.001,(t-this.last)/1000)),go=this.go;this.last=t;
   if(document.hidden){go();return}if(!this.slot||!this.slot.isConnected)this.gone=true;
   this.vis=Math.max(0,Math.min(1,this.vis+(this.gone?-dt*6:dt*3.4)));const st=this.st;st.fade=this.vis*this.vis*(3-2*this.vis);if(this.own&&st.ready&&this.slot&&!this.slot._up){this.slot._up=1;this.slot.classList.add('shown')}
   if(this.gone&&this.vis<=0){this.run=false;try{st.render(0)}catch(e){}this.slot=null;this.o=null;return}
   if(this.gone){try{st.render(dt)}catch(e){}go();return}
   const o=this.o,sw=this.sw;let r=this.slot?this.rect():[0,.1,1,.5],zz=o.zoom||1;if(sw){zz=((sw.a||o).zoom||1);if(sw.slot){const b=this.place(sw.slot);r=r.map((v,i)=>v+(b[i]-v)*sw.p);zz+=((sw.slot._s.zoom||1)-zz)*sw.p}r=[r[0]+sw.x,r[1],r[2],r[3]]}if(!this.own&&(this.hid||r[1]+r[3]<-.12||r[1]>1.05)){if(!this.clear){this.clear=1;const f=st.fade;st.fade=0;try{st.render(0)}catch(e){}st.fade=f}go();return}this.clear=0;
   // critically damped: it settles without bouncing and can be interrupted at any time
   for(let i=0;i<5;i++){const w=9.5,x=this.d[i],v=this.dv[i],k=Math.exp(-w*dt),j=v+w*x;this.d[i]=(x+j*dt)*k;this.dv[i]=(v-w*j*dt)*k}
   const z=zz+this.d[4];const f=r.map((v,i)=>v+this.d[i]);st.frame=this.own?f:[f[0],f[1]/TALL,f[2],f[3]/TALL];st.zoom=z;this.cur=[...f,z];
   if(this.tw&&!this.drag){this.tw.t=Math.min(1,this.tw.t+dt/.75);const x=this.tw.t,e=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;st.yaw=this.tw.a+this.tw.d*e;if(x>=1)this.tw=null}
   else if(!this.drag){st.yaw+=this.vy*dt;this.vy*=Math.pow(.05,dt);if(o.spin&&!this.free&&!still())st.yaw+=o.spin*dt;if(o.home&&this.free&&Math.abs(this.vy)<6&&t-this.up>1400){this.free=false;this.turn(this.home(o))}}
   if(o.cycle&&o.cycle.length>1&&!o.stay&&!sw&&!still()&&!this.drag&&st.mv<=0&&!st.next&&(st.loops||0)>=2){this.ci=o.ci=(this.ci+1)%o.cycle.length;this.put(o.cycle[this.ci],o);st.loops=0;if(o.on)o.on(o.cycle[this.ci],this.ci)}
   st.fixed=still()?.5:undefined;this.size();if(!st.ready||this.waits)this.wait();const ty=sw?sw.yaw:0;st.yaw+=ty;try{st.render(dt)}catch(e){this.run=false;return}st.yaw-=ty;
   if(raw<120)this.ms=(this.ms||raw)*.96+raw*.04;if(st.ready&&t-this.busy>400)this.watch(raw);go()},
 // looks at 24 pictures at a time: too slow means one step lighter. If lighter does not help, the phone itself holds back (low power), and the sharp picture returns.
 watch(ms){if(this.capped||ms>120)return;const L=this.dts;L.push(ms);if(L.length<24)return;const m=[...L].sort((a,b)=>a-b)[14];L.length=0;const two=LEVELS[this.lv][1];if(m<20.5*two){this.was=0;return}
   if(this.was&&m>this.was*.93&&this.lv>1){this.capped=true;this.lv=0;return}if(this.lv<LEVELS.length-1){this.was=m;this.lv++}},
 // the finger chose it: it stays there. While the finger still moves, only the exercise it rests on for a moment is shown.
 jump(i,wait){const o=this.o;clearTimeout(this.jt);if(!o||!o.cycle)return;o.stay=true;o.ci=i;const go=()=>{if(this.o!==o||!this.st)return;this.ci=i;this.st.loops=0;this.put(o.cycle[i],o)};if(wait)this.jt=setTimeout(go,wait);else go()},
 // half way through a swipe the figure already takes the pose of the page that comes
 peek(s){const o=s&&s._s;if(!o||!this.st||this.o===o)return;this.apply(o)},
 wire(slot){const V=this;if(V.own&&root.IntersectionObserver)new IntersectionObserver(L=>{slot._off=!L[L.length-1].isIntersecting}).observe(slot);let h=0,hx=0,hy=0;const grab=e=>{clearTimeout(h);h=0;V.lock=!V.own||e.pointerType!=='touch'||!!e.target.closest('[data-turn]');if(!V.st)return;V.was0=V.free;V.drag={x:e.clientX,y:e.clientY,id:e.pointerId,t:performance.now(),vx:0};V.free=true;V.tw=null;V.vy=0;try{slot.setPointerCapture(e.pointerId)}catch(_){}};
   slot.addEventListener('pointerdown',e=>{const knob=e.target.closest('[data-turn]');if(e.target.closest('button,input')&&!knob||e.button)return;if(knob||V.own||!slot.closest('.view')||e.pointerType==='mouse'){V.kn=knob?{x:e.clientX,m:0}:null;hx=e.clientX;hy=e.clientY;grab(e);return}hx=e.clientX;hy=e.clientY;clearTimeout(h);h=setTimeout(()=>{grab(e);ring(slot,e)},170)});
   slot.addEventListener('pointermove',e=>{if(h&&Math.hypot(e.clientX-hx,e.clientY-hy)>8){clearTimeout(h);h=0}const d=V.drag;if(!d||d.id!==e.pointerId||!V.st)return;if(!V.lock){const x=Math.abs(e.clientX-hx),y=Math.abs(e.clientY-hy);if(Math.max(x,y)<3)return;if(y>x){V.drag=null;V.free=V.was0;return}V.lock=true}const dx=e.clientX-d.x,n=performance.now();if(V.kn&&Math.abs(e.clientX-V.kn.x)>5)V.kn.m=1;V.st.yaw-=dx*(V.kn?.9:.5);d.vx=.6*d.vx+.4*(-dx*.5/Math.max(.004,(n-d.t)/1000));if(e.pointerType==='mouse'&&!V.kn)V.st.pit=A.clamp(V.st.pit+(e.clientY-d.y)*.2,-10,40);d.x=e.clientX;d.y=e.clientY;d.t=n;if(V.gr)V.gr.style.transform=`translate3d(${e.clientX-V.gr._x}px,0,0)`});
   const up=()=>{clearTimeout(h);h=0;if(V.gr){const g=V.gr;V.gr=null;g.classList.add('out');setTimeout(()=>g.remove(),260)}if(V.drag){V.vy=performance.now()-V.drag.t>80?0:A.clamp(V.drag.vx,-420,420);V.drag=null;V.up=performance.now()}};slot.addEventListener('pointerup',up);slot.addEventListener('pointercancel',up);
   slot.addEventListener('touchmove',e=>{if(V.drag&&V.lock&&e.cancelable)e.preventDefault()},{passive:false});slot.addEventListener('contextmenu',e=>e.preventDefault());
   slot.addEventListener('click',e=>{const k=e.target.closest('[data-turn]');if(!k||!V.st)return;const m=V.kn&&V.kn.m;V.kn=null;if(m)return;V.vy=0;V.free=true;V.up=performance.now()+4000;V.turn(V.st.yaw+45)});
   function ring(slot,e){const r=slot.getBoundingClientRect(),g=document.createElement('i');g.className='grip';g._x=e.clientX;g.style.left=e.clientX-r.left+'px';g.style.top=e.clientY-r.top+'px';slot.append(g);V.gr=g}}};
function room4(s){const app=$('#app'),H=app.clientHeight||1,h=s.clientHeight,k=H+'/'+h;if(s._k!==k||!s._r){s._k=k;let y=0;for(let e=s;e&&e!==app;e=e.offsetParent)y+=e.offsetTop;const w=$('.word:not(.old)'),[t,b,up=0]=s._s.fit,top=(w?w.offsetTop:62)+t-up*Math.max(0,700-H);s._r=[0,top/H,1,Math.max(120,y+h+b-top)/H]}return s._r}
let got=0;if(root.Fig)Fig.progress(v=>got=v);
const Main=new Viewer(false),Pop=new Viewer(true);
const viewer=slot=>slot&&slot.closest('#sheets')?Pop:Main;
function setStage(slot,o){if(!slot)return;slot._s=o;slot._k=0;if(!slot._wired){slot._wired=1;viewer(slot).wire(slot)}restage()}
// ---------- the room behind it: soft light and one big word ----------
const ADV={"c":"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 &-'.","a":[416,413,393,413,406,250,388,408,203,202,408,202,615,408,410,413,413,262,363,248,408,362,568,396,359,359,483,474,500,500,447,391,526,499,232,411,496,400,661,503,537,465,537,491,445,448,491,463,688,479,479,456,417,356,412,416,403,421,416,370,405,416,121,516,240,191,206],"b":[587,613,581,613,591,330,612,607,271,269,578,271,900,607,618,613,613,385,561,351,607,552,811,580,552,522,729,726,737,742,686,625,805,761,307,608,734,597,880,761,796,685,796,734,683,648,755,701,967,712,706,659,601,602,602,602,602,601,602,602,602,601,194,774,333,255,309],"d":[759,748,749,748,763,456,749,736,298,296,711,298,1146,736,764,748,748,460,689,476,736,680,1027,726,680,646,921,905,944,934,864,794,1013,977,360,717,930,735,1131,977,1015,859,1015,927,859,832,957,885,1203,927,891,846,772,687,769,776,759,775,778,709,789,778,312,965,416,252,332]};
const wide=(t,k)=>[...t].reduce((n,c)=>n+(ADV[k][ADV.c.indexOf(c)]||580)-42,0)/1000;
// as wide as the page allows, with the same air on both sides on every phone
const across=()=>Math.max(280,Math.min(430,(document.getElementById('app')||{}).clientWidth||402)-36);
const fit=(t,max,W=across())=>{const a=wide(t,'a'),b=wide(t,'b'),d=wide(t,'d'),z=Math.min(max,W/a),w=W/z;return{t,z:Math.round(z),w:Math.round(w>=d?125:w>=b?100+(w-b)/(d-b)*25:62+(w-a)/(b-a)*38)}};
// a long page title gets a little smaller and a little narrower, so it is never cut
const head=(t,taken)=>{const free=across()+36-taken,W=k=>[...t].reduce((n,c)=>n+(c===','?250:ADV[k][ADV.c.indexOf(c)]||580)-22,0)/1000,a=W('a'),b=W('b'),d=W('d'),at=w=>w>100?b+(d-b)*(w-100)/25:a+(b-a)*(w-62)/38;
  for(let z=29;z>=20;z-=.5){const lo=112-(29-z)*4.4;if(at(lo)*z<=free){let w=112;while(w>lo&&at(w)*z>free)w-=2;return`font-size:${z}px;font-stretch:${Math.round(w)}%`}}return'font-size:20px;font-stretch:70%'};
const word=(t,max=138)=>{const one=fit(t,max);let L=[one];if(one.z<104&&t.includes(' ')){const p=[...t].reduce((b,c,i)=>c===' '&&Math.abs(i-t.length/2)<Math.abs(b-t.length/2)?i:b,-99);L=[t.slice(0,p),t.slice(p+1)].map(x=>fit(x,Math.min(max,104)))}
  return L.map(x=>`<span style="font-size:${x.z}px;font-stretch:${x.w}%">${esc(x.t)}</span>`).join('')};
const mkword=(name,t)=>{const w=document.createElement('div');w._t=t;w.className='word gone'+(name==='work'?' low':'');w.innerHTML=word(t,name==='work'?108:138);return w};
function room(name,t=''){const g=$('#ground');if(!g)return;const on=$('.rm.on',g);if(!on||on.dataset.room!==name){const n=$$('.rm',g).find(x=>x!==on);n.dataset.room=name;n.classList.add('on');if(on)on.classList.remove('on')}
  const was=$('.word:not(.old)',g);if((was?was._t:'')===t)return;if(was){was.classList.add('gone','old');setTimeout(()=>was.remove(),still()?0:500)}if(!t)return;const w=mkword(name,t);g.append(w);if(still())w.classList.remove('gone');else{void w.offsetWidth;w.classList.remove('gone')}}
// the figure stays where it is and steps back a little while the page slides over it
function pose(v){const y=Math.max(0,v.scrollTop),c=v._g||(v._g={s:$('.slab',v),top:($('.slab',v)||{offsetTop:0}).offsetTop}),top=c.top,k=c.s&&!still()?Math.min(y,top):0;return{hid:top>60&&y>top-34,gy:-k*.30,go:k&&top?1-.55*k/top:1,wy:-k*.52,edge:top>60&&y>top-46,y,top}}
function wear(q){const g=$('#gl'),w=$('.word:not(.old):not(.nx)');Main.hid=q.hid;if(g){g.style.transform=q.gy?`translate3d(0,${q.gy.toFixed(1)}px,0)`:'';g.style.opacity=q.go<1?q.go.toFixed(3):''}if(w)w.style.transform=q.wx||q.wy?`translate3d(${(q.wx||0).toFixed(1)}px,${q.wy.toFixed(1)}px,0)`:'';const e=$('#et');if(e)e.classList.toggle('on',!!q.edge)}
function glide(v){wear(layer()===v?pose(v):{hid:false,gy:0,go:1,wy:0,edge:false});const f=root.Workout&&root.Workout.float;if(f)f(layer()===v&&pose(v).hid)}
const layer=()=>['#onb','#wo','#view'].map(s=>$(s)).find(x=>!x.hidden&&!x.classList.contains('off'));
function restage(closing){const S=$$('#sheets>.sheet:not(.out)'),full=S.some(s=>s.classList.contains('full'));let p=null;for(let i=S.length-1;i>=0;i--){p=$$('[data-stage]',S[i]).find(x=>x._s);if(p||S[i].classList.contains('full'))break}
  // a sheet comes in alone: the figure behind it stops at once, the one in it starts when the sheet is there
  clearTimeout(restage.p);const now=performance.now(),in_=opened+520-now;if(p&&closing!==true){if(!Pop.st&&in_>0)restage.p=setTimeout(restage,in_);else Pop.show(p)}
  const l=layer(),m=l&&$$('[data-stage]',l).find(x=>x._s);if(l&&l._room)room(...l._room);clearTimeout(restage.t);cover(full);const rest=()=>{Main.run=false;Main.paused=1};if(S.length){if(Main.vis>=1)rest();else restage.t=setTimeout(rest,380)}else if(closing===true){}else{if(Main.paused){Main.paused=0;if(!Main.run&&Main.slot)Main.loop()}Main.show(m||null);const v=$('#view');if(v)glide(v)}}
// under a page that covers everything the menu bar needs no glass
let opened=-1e9,ct=0;function cover(on){const a=$('#app');clearTimeout(ct);if(!on)a.classList.remove('cov');else if(!a.classList.contains('cov'))ct=setTimeout(()=>a.classList.add('cov'),600)}
const setActs=(a,v=Main)=>{if(v.st)v.st.setActs(a);if(v.o)v.o.acts=a};

// ---------- small pictures of every exercise, taken from the same figure ----------
// one sheet of pictures for light, one for dark
const TH=Object.keys(root.FIG_CAMS||{}).filter(k=>k!=='rest'),thRows=Math.ceil(TH.length/8);
const th=id=>{const n=G.byId[id]?TH.indexOf(figId(G.byId[id])):-1;return`<span class="th" data-th="${esc(id)}">${n<0?'':`<i style="background-position:${(n%8)/7*100}% ${Math.floor(n/8)/(thRows-1)*100}%;background-size:800% ${thRows*100}%"></i>`}</span>`};
function thumbs(){const s=document.documentElement.style;for(const k of['th','mu']){const v=`url("${new URL((p=>(root.FILES&&root.FILES[p])||p)(`fig/${k}-${theme()==='dark'?'d':'l'}.webp`),document.baseURI)}")`;if(s.getPropertyValue('--'+k)!==v)s.setProperty('--'+k,v)}}
const MU=Object.keys(G.muscles),mi=m=>{const n=MU.indexOf(m);return`<span class="mi"><i style="background-position:${(n%8)/7*100}% ${Math.floor(n/8)*100}%"></i></span>`};

// ---------- sheets ----------
const sheets=[];
function sheet(html,o={}){const box=$('#sheets'),sc=document.createElement('div'),s=document.createElement('div');sc.className='scrim';s.className='sheet '+(o.full?'full':'glass')+(o.cls?' '+o.cls:'');s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');if(o.label||o.title)s.setAttribute('aria-label',o.label||o.title);
  s.innerHTML=`<button class="grab" data-a="close" aria-label="Close"></button>${o.title?`<div class="shd"><h2 class="${o.full?'h':'w'} f">${o.title}</h2></div>`:''}${o.raw?html:`<div class="sc">${html}</div>`}`;
  const rm=$('.sc>.sroom',s);if(rm){const p=rm.parentNode;s.classList.add('deep');p.addEventListener('scroll',()=>s.classList.toggle('past',p.scrollTop>4),{passive:true})}box.append(sc,s);opened=performance.now();Pop.hold=opened+240;const me={el:s,sc,o,back:document.activeElement};sheets.push(me);sc.onclick=()=>closeSheet(me);sway(me);if(o.init)o.init(s,me);thumbs();restage();const f=$('[data-a=close]',s);if(f&&!o.nofocus)f.focus({preventScroll:true});return me}
// by: the swipe that sent it away. What was typed is handed over first: the field lets go, then the window keeps what it holds
function closeSheet(me=sheets[sheets.length-1],quick,by){if(!me||me.dead)return;const f=document.activeElement;if(f&&f!==document.body&&me.el.contains(f)&&f.blur)f.blur();if(me.dead)return;if(me.keep&&!me.ok)me.keep();me.dead=true;sheets.splice(sheets.indexOf(me),1);me.el.classList.add('out');me.sc.classList.add('out');me.el.style.pointerEvents=me.sc.style.pointerEvents='none';if(me.o.onclose)me.o.onclose();restage(true);
  let ms=380;if(!by){if(me.an)me.an.stop();me.el.style.transition=me.el.style.transform=''}if(by&&!quick&&!still()){const x=by.ax==='x',S=x?me.el.offsetWidth:me.el.offsetHeight+20;ms=away(S-by.d,by.v);me.an=play([[me.el,'transform',at(by.ax,by.d),x?'translate3d(105%,0,0)':'translate3d(0,calc(100% + 20px),0)'],[me.sc,'opacity',me.sc.style.opacity||1,0]],ms,ease(S-by.d,by.v,ms))}
  Pop.hold=performance.now()+ms-60;const end=()=>{me.el.remove();me.sc.remove();Pop.hold=0;restage()};if(quick||still())end();else setTimeout(end,ms);if(me.back&&me.back.isConnected&&me.back.focus&&!/^(INPUT|TEXTAREA)$/.test(me.back.tagName))me.back.focus({preventScroll:true})}
const done=me=>{me.ok=true;closeSheet(me)};
const closeAll=()=>{while(sheets.length)closeSheet(sheets[sheets.length-1])};
// ---------- every window closes with a swipe ----------
// Down from anywhere while its page is at the top, or to the right from anywhere in a window that fills the screen. It follows the finger, springs back when let go early, and only
// the graphics chip moves it. Lines you pull along, the figure you turn, text you are typing in and a page that still scrolls keep their own movement.
const at=(ax,d)=>ax==='x'?`translate3d(${Math.max(0,d).toFixed(1)}px,0,0)`:`translate3d(0,${d.toFixed(1)}px,0)`;
// how long it is on its way, and a curve that starts with the speed of the finger
const away=(way,v)=>Math.round(A.clamp(way/Math.max(v,1.9),190,340)),ease=(way,v,ms)=>`cubic-bezier(.3,${A.clamp(v*ms*.3/Math.max(1,way),.06,.95).toFixed(3)},.45,1)`,BACK='cubic-bezier(.22,.9,.28,1)';
// moves things from one place to another: the last value stands on the element itself, so nothing is taken away when it ends
function play(L,ms,how,then){const R=still()?[]:L.map(([e,k,a,b])=>e.animate?e.animate([{[k]:a},{[k]:b}],{duration:ms,easing:how}):null).filter(Boolean);L.forEach(([e,k,a,b])=>e.style[k]=b);const t=then?setTimeout(then,R.length?ms:0):0;return{stop(){clearTimeout(t);R.forEach(r=>r.cancel&&r.cancel())}}}
const LINES='.scr,.rt,.tabs,.x,[data-stage],[data-turn],input[type=range]',alone=()=>{try{return matchMedia('(display-mode:standalone)').matches||navigator.standalone===true}catch(e){return false}};
function swipe(el,o){let m=null,ate=-1e9;const now=()=>performance.now();
  const below=t=>{for(let e=t;e&&e!==el.parentNode;e=e.parentNode)if(e.scrollTop>0)return true;return false},rows=t=>{for(let e=t;e&&e!==el;e=e.parentElement)if(e.scrollWidth>e.clientWidth+3&&/auto|scroll/.test(getComputedStyle(e).overflowX))return true;return false};
  const begin=(x,y,t)=>{if(o.off&&o.off())return;const line=!!t.closest(LINES),edge=!alone()&&x-$('#app').getBoundingClientRect().left<20;m={x,y,on:'',top:!below(t),line,side:!!o.wide&&!edge&&!line&&!rows(t),L:[[now(),x,y]]}};
  const go=(x,y)=>{if(!m)return false;const dx=x-m.x,dy=y-m.y,ax=Math.abs(dx),ay=Math.abs(dy);
    if(!m.on){if(Math.max(ax,ay)<4)return false;const G=root.Glass,Q=root.Liquid;if(Main.drag||Pop.drag&&Pop.lock||G&&G.held&&G.held.lift){m=null;return false}
      if(m.top&&dy>0&&ay>ax*(m.line?2:1.15))m.on='y';else if(m.side&&dx>0&&ax>ay*1.5)m.on='x';else{if(Math.max(ax,ay)>=12)m=null;return false}
      if(G&&G.held)G.held.cancel();if(Q&&Q.busy())Q.end();Pop.drag=null;m.b=o.start(m.on)||0}
    m.d=m.on==='x'?Math.max(0,m.b+dx-4):m.b+dy-4;m.L.push([now(),x,y]);while(m.L.length>2&&now()-m.L[0][0]>90)m.L.shift();o.move(m.on,m.d);return true};
  const end=ok=>{const q=m;m=null;if(!q||!q.on)return false;ate=now();const i=q.on==='x'?1:2,a=q.L[0],b=q.L[q.L.length-1],dt=b[0]-a[0],v=dt>8&&now()-b[0]<90?(b[i]-a[i])/dt:0,far=q.on==='x'?el.clientWidth*.34:Math.min(170,el.clientHeight*.32);o.end(ok&&(q.d>far&&v>-.15||v>.4&&q.d>18),q.on,q.d,v);return true};
  el.addEventListener('touchstart',e=>{if(e.touches.length>1){end(false);m=null;return}const t=e.target,p=e.touches[0];if(t===document.activeElement&&/^(INPUT|TEXTAREA)$/.test(t.tagName))return;begin(p.clientX,p.clientY,t)},{passive:true});
  el.addEventListener('touchmove',e=>{if(!m)return;if(!m.on&&e.cancelable===false){m=null;return}const p=e.touches[0];if(go(p.clientX,p.clientY)&&e.cancelable)e.preventDefault()},{passive:false});
  el.addEventListener('touchend',e=>{if(end(true)&&e.cancelable)e.preventDefault()});el.addEventListener('touchcancel',()=>end(false));
  // with a mouse the handle and the title are what you pull
  el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||!e.target.closest('.grab,.shd,.wtop')||e.target.closest('button:not(.grab)'))return;begin(e.clientX,e.clientY,e.target);if(m)m.side=false;const mv=e=>{go(e.clientX,e.clientY)},up=e=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);end(e.type==='pointerup')};addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
  el.addEventListener('click',e=>{if(e.isTrusted&&now()-ate<350){e.stopPropagation();e.preventDefault()}},true)}
const place=(e,ax)=>{const t=getComputedStyle(e).transform;if(!t||t==='none'||!root.DOMMatrixReadOnly)return 0;const q=new DOMMatrixReadOnly(t);return Math.max(0,ax==='x'?q.m41:q.m42)};
function sway(me){const el=me.el,sc=me.sc,full=!!me.o.full,h={wide:full,off:()=>me.dead,
    // the figure in it waits, the finger comes first. The opening is not started again: once it is off it stays off
    start(ax){const b=place(el,ax);if(me.an)me.an.stop();me.an=null;el.style.transition='none';el.style.animation='none';el.classList.add('mv');sc.classList.add('mv');cover(false);Pop.hold=Infinity;return b},
    move(ax,d){el.style.transform=at(ax,d<0?full?0:d*.12:d);sc.style.opacity=A.clamp(1-Math.max(0,d)/((ax==='x'?el.offsetWidth:el.offsetHeight)*1.15),0,1).toFixed(3)},
    end(ok,ax,d,v){if(ok){closeSheet(me,false,{ax,d,v});return}me.an=play([[el,'transform',at(ax,d<0?full?0:d*.12:d),'translate3d(0,0,0)'],[sc,'opacity',sc.style.opacity||1,1]],still()?0:A.clamp(230+Math.abs(d)*.6,240,400),BACK,()=>{me.an=null;if(me.dead)return;el.style.transform=el.style.transition='';sc.style.opacity='';el.classList.remove('mv');sc.classList.remove('mv');Pop.hold=0;restage()})}};
  swipe(el,h);swipe(sc,Object.assign({},h,{wide:false}))}
// The running workout and the questions are pages, not sheets. Pulled away they become a card with its own piece of the room and the figure on it, and the page you came from lies behind it.
function pull(el,o){let an=null,card=null;const app=$('#app'),v=$('#view'),gl=$('#gl'),all=()=>[el,gl,card].filter(Boolean);
  const lay=()=>{if(card)return;const r=$('#ground .rm.on'),w=$('#ground .word:not(.old)');card=document.createElement('div');card.id='card';card.setAttribute('aria-hidden','true');if(r)card.append(r.cloneNode());if(w)card.append(w.cloneNode(true));app.insertBefore(card,gl);app.classList.add('pulls');
    Main.run=false;Main.paused=1;clearTimeout(restage.t);v.classList.remove('off');$('#tabs').classList.remove('away');if(o.behind)o.behind();if(v._room)room(...v._room);const q=pose(v),x=$('#ground .word:not(.old)');if(x)x.style.transform=q.wy?`translate3d(0,${q.wy.toFixed(1)}px,0)`:'';$('#et').classList.toggle('on',!!q.edge)};
  const clear=()=>{all().forEach(e=>e.style.transform='');card.remove();card=null;requestAnimationFrame(()=>{if(!card)app.classList.remove('pulls')})};
  swipe(el,{wide:true,off:()=>!o.can()||sheets.length>0,
    start(ax){const b=card?place(el,ax):0;if(an)an.stop();an=null;lay();return b},
    move(ax,d){const t=at(ax,Math.max(0,d));all().forEach(e=>e.style.transform=t)},
    end(ok,ax,d,V){const x=ax==='x',S=x?app.clientWidth:app.clientHeight,from=at(ax,Math.max(0,d)),to=ok?x?`translate3d(${S+20}px,0,0)`:`translate3d(0,${S+20}px,0)`:'translate3d(0,0,0)',ms=still()?0:ok?away(S-d,V):A.clamp(230+Math.abs(d)*.6,240,400);
      an=play(all().map(e=>[e,'transform',from,to]),ms,ok?ease(S-d,V,ms):BACK,()=>{an=null;
        if(ok){const s=Main.st;Main.vis=0;Main.slot=null;Main.o=null;if(s){s.fade=0;try{s.render(0)}catch(e){}}clear();o.gone()}
        else{v.classList.add('off');$('#tabs').classList.add('away');if(o.back)o.back();$('#et').classList.remove('on');if(el._room)room(...el._room);clear();restage()}})}})}
// a short list of choices
function menu(title,items){const L=items.filter(Boolean);const me=sheet(`<div class="list pad">${L.map((i,k)=>`<button class="r" data-k="${k}" ${i.on!==undefined?`role="radio" aria-checked="${!!i.on}"`:''} style="min-height:54px"><span class="f ${i.red?'red':''}">${esc(i.t)}${i.s?`<br><span class="c m">${esc(i.s)}</span>`:''}</span>${i.on!==undefined?'<i class="rd">'+ic('check')+'</i>':''}</button>`).join('')}</div>`,{title:esc(title),label:title});me.el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;closeSheet(me);L[b.dataset.k].f()});return me}
function toast(t,o={}){const box=$('#toast');[...box.children].forEach(c=>c.remove());const d=document.createElement('div');d.className='toast glass';d.innerHTML='<span></span>';$('span',d).textContent=t;if(o.act){const b=document.createElement('button');b.className='w';b.textContent=o.act;b.onclick=()=>{d.remove();o.f()};d.append(b)}box.append(d);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),320)},o.ms||2800)}

// ---------- ruler ----------
// ruler(id,{min,max,step,val,every,unit,label}) then wireRulers(root,(id,val)=>…). One flick sets any value, a tap left or right moves one step, a tap on the number types it.
const RU=10;
const ruler=(id,o)=>{const n=Math.round((o.max-o.min)/o.step),ev=o.every||5;return`<div class="rul" data-rul="${id}" data-min="${o.min}" data-max="${o.max}" data-step="${o.step}" data-val="${o.val}"><button class="rv" data-rv aria-label="${esc(o.label||'Value')}, type it">${esc((o.fmt||String)(o.val))}</button><p class="c m">${esc(o.unit||'')}</p><div class="rdial"><i class="rbody" aria-hidden="true"></i><div class="rt" tabindex="0" role="slider" aria-label="${esc(o.label||'')}" aria-valuemin="${o.min}" aria-valuemax="${o.max}" aria-valuenow="${o.val}">${Array.from({length:n+1},(_,i)=>i%ev?'<i></i>':'<i class="k"></i>').join('')}</div><i class="rpin" aria-hidden="true"></i></div></div>`};
function wireRulers(r,cb,fmt={}){$$('.rul',r).forEach(el=>{if(el._w)return;el._w=1;const id=el.dataset.rul,mn=+el.dataset.min,mx=+el.dataset.max,st=+el.dataset.step,tr=$('.rt',el),F=fmt[id]||(v=>String(Math.round(v*100)/100));let val=+el.dataset.val,idx=Math.round((val-mn)/st),mute=0;
    const lab=()=>{const b=$('.rv',el);if(b&&b.tagName==='BUTTON')b.textContent=F(val);tr.setAttribute('aria-valuenow',Math.round(val*100)/100)},pos=()=>{tr.scrollLeft=idx*RU};
    el.set=(v,q)=>{val=Math.min(mx,Math.max(mn,v));idx=Math.round((val-mn)/st);const go=!still()&&tr.scrollTo&&Math.abs(tr.scrollLeft-idx*RU)>1;mute=performance.now()+(go?650:140);if(go)tr.scrollTo({left:idx*RU,behavior:'smooth'});else pos();lab();if(!q)cb(id,val,el)};
    // held, the scale itself grows: its body a little, wider and flatter the faster it is pulled, and the marks in the middle the most, like a soft wave. The marks further out make room for them
    const T=$$('.rt i',el),body=$('.rbody',el),pin=$('.rpin',el);let x0=0,S=0,L=0,Lv=0,up=0,rf=0,lt=0,ut=0,pt=0,dn=0,tn=0,mv=0,t0=0,a0=0,a1=-1;
    const swell=()=>{const c=tr.scrollLeft/RU,a=Math.max(0,Math.ceil(c-9)),b=Math.min(T.length-1,Math.floor(c+9)),off=L<.004;for(let i=a0;i<=a1;i++)if(off||i<a||i>b)T[i].style.cssText='';if(!off)for(let i=a;i<=b;i++){const d=i-c;T[i].style.cssText=`--x:${(L*4.4*d*Math.exp(-d*d/13)).toFixed(2)}px;--s:${(1+L*.95*Math.exp(-d*d/9)).toFixed(3)}`}a0=a;a1=off?-1:b;body.style.transform=off?'':`scale(${(1+L*.035+S*.018).toFixed(4)},${(1+L*.24-S*.07).toFixed(4)})`;pin.style.transform=off?'':`scale(${(1+L*.25).toFixed(3)},${(1+L*.6).toFixed(3)})`};
    const beat=t=>{const d1=Math.min(.032,Math.max(.004,(t-lt)/1000)),dt=d1/4,x=tr.scrollLeft;lt=t;S+=(Math.min(1,Math.abs(x-x0)/d1/900)-S)*Math.min(1,d1*11);x0=x;for(let i=0;i<4;i++){Lv+=((up-L)*380-25*Lv)*dt;L+=Lv*dt}if(!up&&Math.abs(L)<.004&&Math.abs(Lv)<.06){L=Lv=S=rf=0;swell();return}swell();rf=requestAnimationFrame(beat)};
    const lift=()=>{clearTimeout(ut);if(up||still())return;up=1;el.classList.add('up');if(!rf){lt=performance.now();x0=tr.scrollLeft;rf=requestAnimationFrame(beat)}},rest=()=>{clearTimeout(pt);clearTimeout(ut);ut=setTimeout(()=>{if(dn||tn&&mv)return;up=0;el.classList.remove('up')},140)};
    tr.addEventListener('pointerdown',()=>{mute=0;dn=1;mv=0;t0=performance.now();clearTimeout(pt);pt=setTimeout(lift,60)});for(const k of['pointerup','pointercancel'])tr.addEventListener(k,()=>{dn=0;rest()});
    tr.addEventListener('touchstart',()=>{tn=1},{passive:true});for(const k of['touchend','touchcancel'])tr.addEventListener(k,()=>{tn=0;rest()},{passive:true});tr.addEventListener('contextmenu',e=>e.preventDefault());
    tr.addEventListener('scroll',()=>{if(performance.now()<mute)return;mv=1;lift();rest()},{passive:true});
    mute=performance.now()+300;requestAnimationFrame(pos);pos(); // finding its place is not a pull
    tr.addEventListener('scroll',()=>{if(performance.now()<mute)return;const k=A.clamp(Math.round(tr.scrollLeft/RU),0,Math.round((mx-mn)/st));if(k===idx)return;idx=k;val=Math.round((mn+k*st)*1000)/1000;lab();cb(id,val,el)},{passive:true});
    const by=d=>{const k=A.clamp(idx+d,0,Math.round((mx-mn)/st));if(k!==idx)el.set(Math.round((mn+k*st)*1000)/1000)};el.by=by;
    tr.addEventListener('click',e=>{if(t0&&performance.now()-t0>380)return;const b=tr.getBoundingClientRect(),x=e.clientX-b.left-b.width/2;if(Math.abs(x)>14)by(x>0?1:-1)});
    tr.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:5,PageDown:-5}[e.key];if(d){e.preventDefault();by(d)}});
    $('.rv',el).addEventListener('click',()=>{const b=$('.rv',el),i=document.createElement('input');i.className='rv';i.inputMode='decimal';i.value=F(val);i.setAttribute('aria-label',tr.getAttribute('aria-label'));b.replaceWith(i);i.focus();i.select();let done=0;const ok=()=>{if(done)return;done=1;const v=parseFloat(i.value.replace(',','.'));i.replaceWith(b);if(v>=0&&isFinite(v))el.set(el.parse?el.parse(v):v);else lab()};i.addEventListener('blur',ok);i.addEventListener('keydown',e=>{if(e.key==='Enter')i.blur()})})})}

// ---------- sound ----------
let ac=null;const wake=()=>{try{ac=ac||new(root.AudioContext||root.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}};
function beep(f=[660,880],l=.13){if(!A.S.set.sound||!ac)return;try{f.forEach((q,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*l;o.type='sine';o.frequency.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+l*1.5);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l*1.6)})}catch(e){}}

// ---------- numbers that turn over instead of jumping ----------
function num(el,s){if(!el)return;s=String(s);const was=el._s===undefined?el.textContent:el._s;if(was===s)return;el._s=s;if(still()||!el.animate||!was){el.textContent=s;return}
  const n=s.length,a=was.padStart(n).slice(-n);el.innerHTML=[...s].map((c,i)=>`<span style="display:inline-block;position:relative">${c===' '?'&nbsp;':esc(c)}</span>`).join('');[...el.children].forEach((x,i)=>{if(a[i]===s[i]||!x.animate)return;const up=a[i]<s[i]?1:-1;x.animate([{transform:`translateY(${up*38}%)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.32,.72,0,1)'})})}

// ---------- charts ----------
const day=(k,o={day:'numeric',month:'short'})=>A.dateOf(k).toLocaleDateString('en-GB',o);
// a line that never overshoots its points
function slopes(P){const n=P.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/Math.max(.01,P[i+1][0]-P[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return m}
function curve(P){const n=P.length;if(n<3)return P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');const m=slopes(P);
  return P.map((p,i)=>{if(!i)return`M${p[0].toFixed(1)} ${p[1].toFixed(1)}`;const q=P[i-1],h=(p[0]-q[0])/3;return`C${(q[0]+h).toFixed(1)} ${(q[1]+m[i-1]*h).toFixed(1)} ${(p[0]-h).toFixed(1)} ${(p[1]-m[i]*h).toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`}).join('')}
let gid=0;
function line(el,pts,o={}){const f=o.fmt||(v=>Math.round(v*10)/10);if(!el)return;if(pts.length<2){el.innerHTML=`<p class="m c" style="padding:12px 0">${o.empty||'Two sessions are needed to draw a line.'}</p>`;return}
  const W=Math.max(240,o.wide||(el.clientWidth&&!o.fake?el.clientWidth-(el.classList.contains('plate')?36:0):Math.min(root.innerWidth||402,500)-(o.inset===undefined?48:o.inset))),H=o.h||176,R=38,B=26,Tp=16,all=pts.concat(o.dots||[]);let lo=Math.min(...all.map(p=>p.v)),hi=Math.max(...all.map(p=>p.v));const pd=Math.max((hi-lo)*.16,hi*.01,.3);lo-=pd;hi+=pd;const t0=+A.dateOf(pts[0].d),t1=Math.max(t0+1,+A.dateOf(pts[pts.length-1].d));
  const X=p=>2+(+A.dateOf(p.d)-t0)/(t1-t0)*(W-R-14),Y=v=>Tp+(hi-v)/(hi-lo)*(H-B-Tp),g=[.1,.5,.9].map(k=>lo+(hi-lo)*k),d=curve(pts.map(p=>[X(p),Y(p.v)])),L=pts[pts.length-1],id='g'+(++gid),night=!!el.closest('.night,.acc'),c1=night?'#fff6ea':'var(--tone)',mid=pts[Math.floor(pts.length/2)];
  el.innerHTML=`<div class="row sb" style="align-items:flex-end;padding-bottom:14px"><p><span class="${o.big||'d l'} n" data-v></span> <span class="c m">${esc(o.unit||'')}</span></p><span class="chg ${o.note?'':'flat'}" data-d></span></div><svg class="chs" viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc(o.label||'Trend')}: from ${esc(f(pts[0].v))} to ${esc(f(L.v))} ${esc(o.unit||'')}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${c1};stop-opacity:${night?.42:.34}"/><stop offset=".6" style="stop-color:${c1};stop-opacity:.10"/><stop offset="1" style="stop-color:${c1};stop-opacity:0"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:${c1};stop-opacity:.45"/><stop offset=".5" style="stop-color:${c1};stop-opacity:1"/><stop offset="1" style="stop-color:${c1};stop-opacity:1"/></linearGradient></defs>${g.map(v=>`<line class="g" x1="0" x2="${W-R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text x="${W}" y="${(Y(v)+4).toFixed(1)}" text-anchor="end">${esc(f(v))}</text>`).join('')}<path class="ar" fill="url(#${id})" d="${d}L${X(L).toFixed(1)} ${H-B}L${X(pts[0]).toFixed(1)} ${H-B}Z"/>${(o.dots||[]).map(p=>`<circle class="pt" r="2.5" cx="${X(p).toFixed(1)}" cy="${Y(p.v).toFixed(1)}"/>`).join('')}<path class="ln" stroke="url(#${id}s)" pathLength="1" d="${d}"/><text x="0" y="${H-4}">${day(pts[0].d)}</text>${pts.length>4?`<text x="${((W-R)/2).toFixed(0)}" y="${H-4}" text-anchor="middle">${day(mid.d)}</text>`:''}<text x="${W-R}" y="${H-4}" text-anchor="end">${day(L.d)}</text><g data-c><line class="cur" y1="${Tp-8}" y2="${H-B}"/><circle class="halo" r="13"/><circle class="dot" r="6"/></g></svg>`;
  const vv=$('[data-v]',el),dd=$('[data-d]',el),c=$('[data-c]',el);const show=(p,live)=>{vv.textContent=f(p.v);dd.textContent=live?day(p.d):o.note||day(p.d)};show(L);const Q=pts.map(p=>[X(p),Y(p.v)]),M=slopes(Q),yAt=k=>{const i=Math.max(0,Math.min(Q.length-2,Math.floor(k))),t=k-i,u=1-t,h=(Q[i+1][0]-Q[i][0])/3;return u*u*u*Q[i][1]+3*u*u*t*(Q[i][1]+M[i]*h)+3*u*t*t*(Q[i+1][1]-M[i+1]*h)+t*t*t*Q[i+1][1]};
  // the point glides on the line itself and grows under the finger
  const move=(x,l,w,k)=>{const[a,b,e]=c.children,q=(x*W/(w||W)).toFixed(1),y=yAt(k).toFixed(1);a.setAttribute('x1',q);a.setAttribute('x2',q);a.style.opacity=Math.min(1,l).toFixed(2);for(const z of[b,e]){z.setAttribute('cx',q);z.setAttribute('cy',y)}b.setAttribute('r',(13+9*l).toFixed(1));e.setAttribute('r',(6+3*l).toFixed(1))};const svg=$('svg',el);
  svg.style.pointerEvents='none';const ov=document.createElement('div');ov.className='cs';ov.style.height=H+'px';$('svg',el).replaceWith(ov);ov.append(svg);
  root.Glass.scrub(ov,{n:pts.length,at:pts.length-1,stops:w=>pts.map(p=>X(p)*(w||W)/W),bead:false,move,label:o.label||'Trend',say:i=>`${f(pts[i].v)} ${o.unit||''}, ${day(pts[i].d)}`,pass:i=>show(pts[i],1),always:1,end:()=>{const q=ov._q;setTimeout(()=>{if(!q.down&&ov.isConnected){show(L);q.go(pts.length-1)}},900)}})}
function spark(pts){if(pts.length<2)return'<span class="spk"></span>';const lo=Math.min(...pts.map(p=>p.v)),hi=Math.max(...pts.map(p=>p.v)),k=Math.max(hi-lo,hi*.02),x=i=>4+i/(pts.length-1)*62,y=v=>26-(v-lo)/k*20,d=curve(pts.map((p,i)=>[x(i),y(p.v)])),id='g'+(++gid);return`<svg class="spk" viewBox="0 0 72 32" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--tone);stop-opacity:.30"/><stop offset="1" style="stop-color:var(--tone);stop-opacity:0"/></linearGradient></defs><path fill="url(#${id})" d="${d}L${x(pts.length-1)} 32L4 32Z"/><path class="l" d="${d}"/><circle cx="${x(pts.length-1)}" cy="${y(pts[pts.length-1].v).toFixed(1)}" r="4"/></svg>`}
// a ring that fills: ring(share 0..1, size, width, colour)
const ring=(k,s,w,c='var(--tone)',o={})=>{const R=(s-w)/2,L=2*Math.PI*R,v=Math.max(.0001,Math.min(1,k)),id='g'+(++gid),a=v*2*Math.PI;return`<svg class="ring" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:${c}"/><stop offset="1" style="stop-color:color-mix(in srgb,${c} 62%,#dff6fb)"/></linearGradient></defs><circle class="tr" cx="${s/2}" cy="${s/2}" r="${R}" fill="none" stroke-width="${w}"/><circle class="va" cx="${s/2}" cy="${s/2}" r="${R}" fill="none" stroke="url(#${id})" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L*(1-v)).toFixed(1)}"/>${v>.03?`<circle cx="${(s/2+R*Math.cos(a)).toFixed(1)}" cy="${(s/2+R*Math.sin(a)).toFixed(1)}" r="${(w*.24).toFixed(1)}" fill="#fff" opacity=".95"/>`:''}</svg>`};
const half=v=>{const x=Math.round(v*2)/2;return x%1?x.toFixed(1):String(x)};
const mbar=(m,v,t,mx,act)=>`<button class="mb" ${act||`data-a="muscle" data-m="${m}"`} aria-label="${G.muscles[m]}: ${half(v)} of ${t} sets">${mi(m)}<span class="l"><span class="el">${G.muscles[m]}</span><span class="n"><b>${half(v)}</b><span class="m c"> of ${t}</span></span></span><u><i style="width:${Math.min(100,v/mx*100).toFixed(1)}%"></i><b style="--t:${Math.min(100,t/mx*100).toFixed(1)}"></b></u></button>`;
// text tabs: tabs(name,[[value,label]],current)
const tabs=(name,opts,val,role='radio',cl='')=>`<div class="tabs ${cl}" role="${role==='tab'?'tablist':'radiogroup'}" aria-label="${esc(name)}" data-seg="${esc(name)}">${opts.map(o=>`<button role="${role}" aria-${role==='tab'?'selected':'checked'}="${String(o[0])===String(val)}" data-v="${esc(o[0])}">${esc(o[1])}</button>`).join('')}</div>`;
function segs(r,f){r.addEventListener('click',e=>{const b=e.target.closest('.tabs button');if(!b)return;const s=b.parentNode,at=b.getAttribute('role')==='tab'?'aria-selected':'aria-checked';$$('button',s).forEach(x=>x.setAttribute(at,x===b));f(s.dataset.seg,b.dataset.v,s)})}
const count=(el,v,f=x=>Math.round(x))=>{if(!el)return;if(still()){el.textContent=f(v);return}const t0=performance.now();const go=t=>{const k=Math.min(1,(t-t0)/800),e=1-Math.pow(1-k,4);el.textContent=f(v*e);if(k<1&&el.isConnected)requestAnimationFrame(go)};el.textContent=f(0);requestAnimationFrame(go)};
const evidence={strong:'Strong evidence',medium:'Good evidence',weak:'Weak evidence'};
const nice=k=>{const t=A.dayKey();if(k===t)return'Today';if(k===A.addDays(t,-1))return'Yesterday';return day(k,{weekday:'short',day:'numeric',month:'short'})};

// a round glass with three layers in it: carbs, protein and fat, as much as you ate of your day. It moves when the page moves.
let vsl=null;
function vessel(el,old){const H=248,T=20,q={el,k:old?old.k.slice():[0,0,0],t:[0,0,0],v:[0,0,0],a:0,av:0,w:0,wv:0,ph:0,run:0};vsl=q;
  el.innerHTML=`<svg viewBox="0 0 ${H} ${H}" aria-hidden="true"><defs><clipPath id="vc"><circle cx="124" cy="124" r="116"/></clipPath>${[2,1,3].map(n=>`<linearGradient id="vg${n}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="60"><stop offset="0" style="stop-color:color-mix(in srgb,var(--l${n}) 70%,#fff);stop-opacity:${n===3?1:0}"/><stop offset=".42" style="stop-color:var(--l${n});stop-opacity:1"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--l${n}) 88%,#000);stop-opacity:1"/></linearGradient>`).join('')}<radialGradient id="vs1" cx=".36" cy=".24" r=".82"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/><stop offset=".78" stop-color="#1a0d04" stop-opacity=".05"/><stop offset="1" stop-color="#1a0d04" stop-opacity=".36"/></radialGradient><radialGradient id="vs2" cx=".72" cy=".92" r=".42"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#vc)">${[3,1,2].map(n=>`<path data-v="${n}" fill="url(#vg${n})"/>${n===3?'<path data-l="3" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>':''}`).join('')}<circle cx="124" cy="124" r="116" fill="url(#vs1)"/><circle cx="124" cy="124" r="116" fill="url(#vs2)"/></g><path d="M46 78A92 92 0 0 1 104 34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".62"/><circle cx="124" cy="124" r="116" fill="none" class="vr"/></svg><div class="vt" data-vt><p class="d n"></p><p class="c w"></p><p class="c n"></p></div><div class="vt wt" aria-hidden="true" data-vw><p class="d n"></p><p class="c w"></p><p class="c n"></p></div>`;
  const P=[2,1,3].map(n=>[$(`[data-v="${n}"]`,el),$(`[data-l="${n}"]`,el),$('#vg'+n,el)]),A1=$('[data-vt]',el),B1=$('[data-vw]',el);
  const draw=()=>{let sum=0;const ys=[];q.k.forEach((k,i)=>{sum+=k;const y0=H-8-(H-16)*Math.min(1.02,sum*.94),pts=[];for(let j=0;j<=6;j++){const x=4+j*40,z=(x-124)/120;pts.push([x,y0+q.a*z*22*(1-i*.12)+q.w*Math.sin(q.ph+j*1.25+i*1.7)*4.5])}const c=curve(pts);ys.push(y0);P[i][0].setAttribute('d',sum<.004?'':`${c}L${H} ${H}L0 ${H}Z`);if(P[i][1])P[i][1].setAttribute('d',sum<.012?'':c);P[i][2].setAttribute('y1',(y0-9).toFixed(1));P[i][2].setAttribute('y2',(y0+58).toFixed(1))});
    const cut=Math.max(0,ys[2]);B1.style.clipPath=`inset(${cut.toFixed(1)}px 0 0 0)`;A1.style.clipPath=`inset(0 0 ${(H-cut).toFixed(1)}px 0)`};
  let last=0;const step=t=>{if(!el.isConnected){q.run=0;return}const dt=Math.min(.032,Math.max(.004,(t-last)/1000));last=t;let e=0;for(let s=0;s<3;s++){const d=dt/3;q.k.forEach((k,i)=>{q.v[i]+=((q.t[i]-k)*70-2*.62*8.4*q.v[i])*d;q.k[i]=k+q.v[i]*d;e+=Math.abs(q.t[i]-q.k[i])*60+Math.abs(q.v[i])*8});q.av+=((0-q.a)*52-2*.16*7.2*q.av)*d;q.a+=q.av*d;q.w+=(-q.w*1.5)*d;q.ph+=6.2*d}
    draw();if(e+Math.abs(q.a)*30+Math.abs(q.av)*4+q.w*3>.05)requestAnimationFrame(step);else{q.k=q.t.slice();q.a=q.av=q.w=0;draw();q.run=0}};
  const go=()=>{if(!q.run){q.run=1;last=performance.now();requestAnimationFrame(step)}};
  q.push=v=>{if(still())return;q.av+=v;q.w=Math.min(1.4,q.w+Math.abs(v)*.12);go()};
  q.set=(L,a,b,c)=>{q.t=L;[A1,B1].forEach(x=>{const p=x.children;num(p[0],a);p[1].textContent=b;p[2].textContent=c});if(still()||!root.requestAnimationFrame){q.k=L.slice();draw()}else{q.w=Math.min(1.2,q.w+.5);go()}};
  draw();return q}
const slosh=v=>{if(vsl&&vsl.el.isConnected)vsl.push(v)};
const thread=(L,cl='')=>`<div class="tk ${cl}">${L.map(x=>`<u class="${x.c||''}" style="flex-grow:${x.n}">${Array.from({length:x.n},(_,i)=>`<i class="${i<(x.d||0)?'d':''}"></i>`).join('')}</u>`).join('')}</div>`;
// words that make room for the next ones in the direction the finger moves
function slip(el,t,d=1){if(!el||el._s===t)return;el._s=t;if(still()||!el.animate){el.textContent=t;return}el.textContent=t;el.animate([{transform:`translate3d(${d*16}px,0,0)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.22,.8,.2,1)'})}
root.UI={vessel,slosh,thread,slip,pose,wear,mkword,layer,fit,head,room,glide,mi,ring,$,$$,esc,ic,mark,theme,paint,Main,Pop,setStage,restage,setActs,mus,figId,th,thumbs,sheet,closeSheet,done,closeAll,sheets,swipe,pull,menu,toast,ruler,wireRulers,wake,beep,num,line,spark,half,mbar,tabs,segs,count,evidence,nice,day,still};
})(window);

;/* The liquid drop. Press a bar or a row of choices: the chosen plate lifts off as a clear drop of glass, follows the finger, enlarges what lies under it,
   stretches with its speed and settles with a soft spring where you let go. It can be caught again at any time. At rest nothing of it exists. */
(function(root){
const {$,$$,still}=root.UI;let g=null,raf=0,last=0,eat=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const chosen=B=>B.findIndex(b=>b.getAttribute('aria-selected')==='true'||b.getAttribute('aria-checked')==='true');

function make(row,B){const big=row.classList.contains('bar'),R=B.map(b=>({l:b.offsetLeft,w:b.offsetWidth,c:b.offsetLeft+b.offsetWidth/2})),b0=B[0],h=b0.offsetHeight,cy=b0.offsetTop+h/2;
  const el=document.createElement('i'),dm=document.createElement('i'),dr=document.createElement('i');el.className='drop';dm.className='dm';dr.className='dr';el.setAttribute('aria-hidden','true');
  B.forEach((b,i)=>{const c=document.createElement('button');c.innerHTML=b.innerHTML;c.tabIndex=-1;c.className='dc';c.style.cssText=`left:${R[i].l}px;top:${b0.offsetTop}px;width:${R[i].w}px;height:${h}px`;dr.append(c)});
  dr.style.cssText=`width:${row.offsetWidth}px;height:${row.offsetHeight}px`;dm.append(dr);el.append(dm);row.append(el);row.classList.add('lz');const w=row.parentNode;if(w.classList.contains('tw'))w.classList.add('lz');
  const k=chosen(B),s=k<0?0:k;return{row,B,R,el,dr,big,h,cy,at:s,none:k<0,x:R[s].c,v:0,tx:R[s].c,L:0,Lv:0,S:0,Sv:0,over:0,ov:0}}
// how wide the drop is at a place between two choices
function wide(q,x){const R=q.R;if(x<=R[0].c)return R[0].w;for(let i=1;i<R.length;i++)if(x<=R[i].c)return mix(R[i-1].w,R[i].w,(x-R[i-1].c)/Math.max(1,R[i].c-R[i-1].c));return R[R.length-1].w}
const near=(q,x)=>q.R.reduce((a,r,i)=>Math.abs(r.c-x)<Math.abs(q.R[a].c-x)?i:a,0);
function place(q){const L=Math.max(0,q.L),S=q.S,w=(wide(q,q.x)+(q.big?20:12)*L)*(1+.24*S),h=(q.h+(q.big?22:11)*L)*(1-.12*S),m=1+(q.big?.17:.12)*L,x=q.x,st=q.el.style;
  st.width=w.toFixed(2)+'px';st.height=h.toFixed(2)+'px';st.transform=`translate3d(${(x-w/2).toFixed(2)}px,${(q.cy-h/2).toFixed(2)}px,0)`;st.setProperty('--l',clamp(L,0,1).toFixed(3));
  q.dr.style.transform=`translate3d(${(w/2-x*m).toFixed(2)}px,${(h/2-q.cy*m).toFixed(2)}px,0) scale(${m.toFixed(4)})`;
  // words under the drop are seen only through it
  const a=x-w/2+1,b=x+w/2-1;q.B.forEach((n,i)=>{const r=q.R[i],p=a-r.l,e=b-r.l,k=e<=0||p>=r.w?'':`linear-gradient(90deg,#000 ${p.toFixed(1)}px,#0000 ${(p+3).toFixed(1)}px ${(e-3).toFixed(1)}px,#000 ${e.toFixed(1)}px)`;if(n._k!==k){n._k=k;n.style.webkitMaskImage=n.style.maskImage=k}});
  if(q.big)q.row.style.transform=L>.002||Math.abs(q.over)>.05?`translate3d(${q.over.toFixed(2)}px,0,0) scale(${(1+.022*L).toFixed(4)})`:''}
const spring=(q,x,v,to,w,z,dt)=>{const a=(to-q[x])*w*w-2*z*w*q[v];q[v]+=a*dt;q[x]+=q[v]*dt};
function step(q,dt){const live=q.down&&(q.drag||q.held),far=Math.abs(q.tx-q.x);for(let i=0;i<4;i++){const d=dt/4;spring(q,'x','v',q.tx,live?44:20,live?.95:.68,d);const up=live?1:far>8||Math.abs(q.v)>90?.9:0;spring(q,'L','Lv',up,up?24:17,up?.62:.72,d);spring(q,'S','Sv',Math.min(1,Math.abs(q.v)/1500),30,.5,d);spring(q,'over','ov',q.down?q.pull||0:0,22,.7,d)}}
function tick(t){raf=0;if(!g)return;const dt=clamp((t-last)/1000,.004,.032);last=t;const q=g;step(q,dt);place(q);
  if(!q.down&&Math.abs(q.tx-q.x)<.35&&Math.abs(q.v)<6&&Math.abs(q.L)<.012&&Math.abs(q.Lv)<.3&&Math.abs(q.over)<.2){end();return}raf=requestAnimationFrame(tick)}
function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function end(){const q=g;if(!q)return;g=null;if(raf)cancelAnimationFrame(raf);raf=0;clearTimeout(q.hold);q.el.replaceWith();q.row.classList.toggle('lz',false);if(q.row.parentNode)q.row.parentNode.classList.toggle('lz',false);q.row.style.transform='';q.B.forEach(n=>{n._k='';n.style.webkitMaskImage=n.style.maskImage=''})}

function down(e){if(e.button||still()||e.isPrimary===false)return;const row=e.target.closest&&e.target.closest('.bar,.tabs:not(.pills)');if(!row)return;const B=$$(':scope>button',row);if(B.length<2||row.scrollWidth>row.clientWidth+24)return;
  let q=g;if(!q||q.row!==row||!q.el.isConnected){end();q=g=make(row,B)}const r=row.getBoundingClientRect();q.r=r;q.k=r.width/row.offsetWidth||1;q.down=true;q.drag=q.held=false;q.id=e.pointerId;q.px=e.clientX;q.pull=0;
  const x=(e.clientX-r.left)/q.k,b=near(q,x);if(q.none){q.x=q.tx=q.R[b].c;q.none=false}
  try{row.setPointerCapture(e.pointerId)}catch(_){}
  const lift=()=>{q.held=true;q.tx=clamp(x,q.R[0].c,q.R[q.R.length-1].c);run()};clearTimeout(q.hold);if(b===q.at||Math.abs(q.x-x)<q.R[b].w/2)lift();else q.hold=setTimeout(()=>{if(g===q&&q.down)lift()},120);place(q);run()}
function move(e){const q=g;if(!q||!q.down||e.pointerId!==q.id)return;if(!q.drag&&Math.abs(e.clientX-q.px)>5){q.drag=true;clearTimeout(q.hold)}if(!q.drag&&!q.held)return;const x=(e.clientX-q.r.left)/q.k,a=q.R[0].c,b=q.R[q.R.length-1].c,o=x<a?x-a:x>b?x-b:0;q.tx=clamp(x,a,b)+Math.sign(o)*Math.min(7,Math.abs(o)*.12);{const i=near(q,x);if(q.ps!==i){q.ps=i;q.row.dispatchEvent(new CustomEvent('pass',{detail:q.B[i]}))}}q.pull=Math.sign(o)*Math.min(6,Math.abs(o)*.07);run()}
function up(e){const q=g;if(!q||!q.down||e.pointerId!==q.id)return;q.down=false;clearTimeout(q.hold);const was=q.at;let i=was;if(e.type==='pointerup'){const x=(e.clientX-q.r.left)/q.k;i=near(q,x);eat=performance.now()}q.tx=q.R[i].c;run();
  if(e.type!=='pointerup')return;const tap=!q.drag;q.at=i;if(i===was&&!tap)return;const b=q.B[i];
  // the drop starts to flow first, then the page changes
  requestAnimationFrame(()=>{if(b.isConnected)b.click()})}
// the browser's own click would come a second time
function click(e){if(e.isTrusted&&e.detail&&performance.now()-eat<450&&e.target.closest&&e.target.closest('.bar,.tabs:not(.pills)')){e.stopPropagation();e.preventDefault()}}
// a swipe between the pages leads the drop of the menu bar: at = place between the choices, up = how far it is lifted
let ln=null;
function lane(at,up){const row=$('#tabs .bar');if(!row)return;if(at===null){if(!ln)return;const q=ln;ln=null;if(g===q){q.down=false;const i=chosen(q.B);q.at=i<0?q.at:i;q.tx=q.R[q.at].c;run()}return}
  if(!ln||g!==ln){end();ln=g=make(row,$$(':scope>button',row));ln.led=true}const q=ln,i=clamp(Math.floor(at),0,q.R.length-2),f=clamp(at-i,-.2,1.2);q.tx=q.x=mix(q.R[i].c,q.R[i+1].c,f);q.v=0;q.L+=(clamp(up,0,1)-q.L)*.22;q.Lv=0;q.S=0;place(q)}
function init(){const a=$('#app');a.addEventListener('pointerdown',down);a.addEventListener('pointermove',move,{passive:true});a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up);a.addEventListener('click',click,true)}
root.Liquid={init,end,lane,busy:()=>!!g,make,place,step};
})(window);

;/* One way to move along every line. Press: the line itself grows under the finger, nothing lies on top of it. Move: the swell follows, a bead stretches with its speed,
   and everything it stands for changes with it. Let go: it settles on the nearest stop. Taps and the arrow keys do the same without any gesture. */
(function(root){
const {$,$$,still}=root.UI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const live=new Set();let raf=0,last=0,held=null;
const spring=(q,x,v,to,w,z,dt)=>{const a=(to-q[x])*w*w-2*z*w*q[v];q[v]+=a*dt;q[x]+=q[v]*dt};
function run(q){live.add(q);if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){raf=0;const dt=clamp((t-last)/1000,.004,.032);last=t;for(const q of live){if(!q.el.isConnected){live.delete(q);continue}q.step(dt);q.place();if(q.rd&&!q.down&&q.L<.45)q.unread();if(!q.down&&Math.abs(q.tx-q.x)<.3&&Math.abs(q.v)<5&&Math.abs(q.L)<.01&&Math.abs(q.Lv)<.2){q.x=q.tx;q.v=q.L=q.Lv=q.S=q.Sv=0;q.place();q.el.classList.remove('up');live.delete(q)}}if(live.size)raf=requestAnimationFrame(tick)}
const mk=(c,p)=>{const i=document.createElement('g-l');i.className=c;i.setAttribute('aria-hidden','true');p.append(i);return i};

/* scrub(el,{n,at,stops(W)->[px],move(x,L,W,f),pass(i,dir),set(i),say(i),read(i),label,bead}) L is how far it has grown, 0 to 1 */
function scrub(el,o){
  if(el._q){el._q.kill();}
  const n=o.n,q={el,o,n,at:o.at===undefined?0:o.at,x:0,v:0,tx:0,L:0,Lv:0,S:0,Sv:0,down:false,now:o.at};el._q=q;
  el.classList.add('scr');el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',o.label||'');el.setAttribute('aria-valuemin',1);el.setAttribute('aria-valuemax',n);
  const bead=o.bead===false?null:mk('bead',el),bw=o.bw||26,bh=o.bh||14;
  const size=()=>{q.W=el.clientWidth;q.c=o.stops(q.W)};
  const near=x=>q.c.reduce((a,c,i)=>Math.abs(c-x)<Math.abs(q.c[a]-x)?i:a,0);
  const frac=x=>{const c=q.c;if(n<2||x<=c[0])return 0;for(let i=1;i<n;i++)if(x<=c[i])return i-1+(x-c[i-1])/Math.max(1,c[i]-c[i-1]);return n-1};
  const say=()=>{const i=Math.max(0,q.now||0);el.setAttribute('aria-valuenow',i+1);el.setAttribute('aria-valuetext',o.say?o.say(i):String(i+1))};
  q.step=dt=>{for(let i=0;i<4;i++){const d=dt/4;spring(q,'x','v',q.tx,q.down?46:19,q.down?.95:.72,d);spring(q,'L','Lv',q.lift?1:0,q.lift?23:17,q.lift?.60:.86,d);spring(q,'S','Sv',Math.min(1,Math.abs(q.v)/1400),28,.55,d)}
    if(q.down){const i=Math.round(frac(q.x));if(i!==q.now)pass(i)}};
  // while the finger is down, the line at the top of the page says what lies under it, because a thumb can hide it
  const room=el.closest('.room');q.read=(i,d)=>{if(!o.read||!room)return;const f=$('.top .f',room);if(!f)return;let b=$('.rdg',f);if(!b){b=document.createElement('div');b.className='rdg';b.setAttribute('aria-hidden','true');b.innerHTML='<b class="h"></b><span class="c m n"></span>';f.append(b)}const[t,s]=o.read(i),h=b.firstChild;root.UI.slip(h,t,d);root.UI.slip(b.lastChild,s,d);h.style.fontStretch=Math.round(112*Math.max(.56,Math.min(1,17.5/t.length)))+'%';if(!q.rd){q.rd=true;room.classList.add('reads')}};
  q.unread=()=>{if(q.rd){q.rd=false;room.classList.remove('reads')}};
  const pass=i=>{const d=i>(q.now||0)?1:-1;q.now=i;say();buzz();if(o.pass)o.pass(i,d);if(q.lift)q.read(i,d)};
  q.place=()=>{const L=Math.max(0,q.L),S=q.S,x=q.x;
    if(bead){const w=bw*(1+.45*S+.10*L),h=bh*(1+.45*L)*(1-.14*S);bead.style.transform=`translate3d(${(x-bw/2).toFixed(2)}px,0,0) scale(${(w/bw).toFixed(3)},${(h/bh).toFixed(3)})`;bead.style.opacity=q.now===undefined||q.now<0?0:1}
    if(o.move)o.move(x,L,q.W,frac(x))};
  // from outside: the bead glides there
  q.go=(i,fast)=>{if(i===undefined||i<0){q.now=i;q.place();return}size();q.now=q.at=i;q.tx=q.c[i];say();if(fast||still()||!q.W){q.x=q.tx;q.v=0;q.place()}else run(q)};
  q.pick=i=>{i=clamp(i,0,n-1);const was=q.at;size();q.tx=q.c[i];if(q.now!==i){const d=i>(q.now||0)?1:-1;q.now=i;say();if(o.pass)o.pass(i,d)}q.at=i;if(still()){q.x=q.tx;q.place()}else run(q);if(o.set&&(i!==was||o.always))o.set(i)};
  const lift=()=>{if(q.lift||still())return;clearTimeout(q.t);q.lift=true;el.classList.add('up');if(o.grab)o.grab();q.read(Math.max(0,q.now||0),1);run(q)};
  q.begin=(e,now)=>{if(held&&held!==q)held.cancel();held=q;size();q.id=e.pointerId;q.down=true;q.lift=false;q.px=e.clientX;q.py=e.clientY;q.moved=false;const r=el.getBoundingClientRect();q.l=r.left;q.k=r.width/(el.offsetWidth||r.width||1)||1;
    if(q.now===undefined||q.now<0){q.x=q.tx=(e.clientX-q.l)/q.k}
    try{el.setPointerCapture(e.pointerId)}catch(_){}
    const at=()=>{q.tx=clamp((q.ex-q.l)/q.k,q.c[0],q.c[n-1])};q.ex=e.clientX;q.t=setTimeout(()=>{if(q.down){lift();at();run(q)}},now?0:110);q.at_=at};
  el.addEventListener('pointerdown',e=>{if(e.button||e.isPrimary===false)return;q.begin(e)});
  el.addEventListener('pointermove',e=>{if(!q.down||e.pointerId!==q.id)return;q.ex=e.clientX;const dx=Math.abs(e.clientX-q.px),dy=Math.abs(e.clientY-q.py);if(!q.lift&&!q.moved){if(dy>9&&dy>dx){q.cancel();return}if(dx>4){lift();q.moved=true}else return}q.moved=q.moved||dx>4;q.at_();run(q);if(still()){q.x=q.tx;q.step(0);q.place()}});
  const up=e=>{if(!q.down||e.pointerId!==q.id)return;clearTimeout(q.t);q.down=false;held=null;const tap=!q.moved;q.lift=false;if(e.type!=='pointerup'){q.cancel();return}
    const i=near(tap?clamp((e.clientX-q.l)/q.k,0,q.W):q.tx);q.pick(i);if(o.end)o.end(i,tap)};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  // while a line is held the page underneath stays where it is
  el.addEventListener('touchmove',e=>{if(q.lift&&e.cancelable)e.preventDefault()},{passive:false});
  el.addEventListener('contextmenu',e=>e.preventDefault());
  el.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-n,End:n}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();q.pick((q.now<0||q.now===undefined?-1:q.now)+d)});
  q.cancel=()=>{clearTimeout(q.t);q.down=false;q.lift=false;if(held===q)held=null;if(q.now!==q.at){const i=q.at;q.now=i;say();if(o.pass)o.pass(i,1)}q.tx=q.c[Math.max(0,q.at||0)];run(q);if(o.end)o.end(q.at,false,true)};
  q.kill=()=>{q.unread();live.delete(q);clearTimeout(q.t);if(bead)bead.replaceWith()};
  // where it rests before the page has a size, for the first picture
  size();q.x=q.tx=q.c[Math.max(0,q.at||0)]||0;q.place();say();requestAnimationFrame(()=>{if(q.down||live.has(q)||!el.isConnected)return;size();q.x=q.tx=q.c[Math.max(0,q.at||0)]||0;q.place()});
  return q}
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}};

/* hold(el,…): a short tap does what the button always did; press and hold turns it into a line you can move along */
function hold(el,open){let t=0,x=0,y=0,on=null;
  el.addEventListener('pointerdown',e=>{if(e.button||e.isPrimary===false||still())return;x=e.clientX;y=e.clientY;clearTimeout(t);t=setTimeout(()=>{const q=open(e);if(!q)return;on=q;el._held=performance.now();buzz();q.begin(e,1)},230)});
  const no=()=>{clearTimeout(t)};el.addEventListener('pointermove',e=>{if(!on&&Math.hypot(e.clientX-x,e.clientY-y)>8)no()});el.addEventListener('pointerup',no);el.addEventListener('pointercancel',no);
  el.addEventListener('touchmove',e=>{if(held&&held.lift&&e.cancelable)e.preventDefault()},{passive:false});el.addEventListener('contextmenu',e=>e.preventDefault());
  el.addEventListener('click',e=>{if(el._held&&performance.now()-el._held<900){e.stopPropagation();e.preventDefault()}},true)}
addEventListener('resize',()=>$$('.scr').forEach(e=>e._q&&!e._q.down&&e._q.go(e._q.at,1)));

// how a line grows: its parts rise towards the finger like a soft wave. sel the parts, kid what is drawn in them, top and side how much they grow, wide how far the wave reaches
const wave=(el,{sel='.tk u',kid='',rest=.27,top=.72,side=0,wide=34}={})=>{let c=null,w=0,U=[];return(x,L,W)=>{if(!c||w!==W||!U.length||!U[0].isConnected){U=$$(sel,el);w=W;c=U.map(u=>u.offsetLeft+u.offsetWidth/2);if(U.length>1&&c[1]===c[0])c=null}
  U.forEach((u,i)=>{const on=u.classList.contains('on'),k=c?Math.exp(-Math.pow((x-c[i])/(wide+u.offsetWidth/2),2)):on?1:0,s=1+(on?rest:0)+L*top*k,z=1+L*side*k;(kid?$(kid,u):u).style.transform=s>1.002?`scale(${z.toFixed(3)},${s.toFixed(3)})`:''})}};
// evenly spaced stops, and stops in the middle of parts of different length with a gap between them
const even=n=>W=>Array.from({length:n},(_,i)=>(i+.5)*W/n);
const parts=(L,gap)=>W=>{const s=L.reduce((a,b)=>a+b,0),w=(W-gap*(L.length-1))/s;let x=0;return L.map(v=>{const c=x+v*w/2;x+=v*w+gap;return c})};
root.Glass={scrub,hold,even,parts,spring,wave,busy:()=>!!held||live.size>0,get held(){return held}};
})(window);

;/* A list where one thing can be open. Press a row and it opens in place; the one that was open closes in the same movement. The row you pressed stays under your finger:
   the page is moved by exactly as much as closed above it, then everything glides from where it was. Only transforms and clips move, so it stays smooth. */
(function(root){
const {$,$$,still}=root.UI,E={duration:460,easing:'cubic-bezier(.3,.9,.25,1)',fill:'both'};let live=[],tidy=[];
const stop=()=>{live.forEach(a=>{try{a.cancel()}catch(e){}});live=[];tidy.forEach(f=>f());tidy=[]};
const box=e=>e.getBoundingClientRect();
const play=(e,k,o)=>{if(!e||!e.animate)return;const a=e.animate(k,{...E,...o});live.push(a);return a};
/* turn(items, next or null, {fill(item) draws the inside, view the page that scrolls, below: what follows the list}) */
function turn(items,next,o){stop();const cur=items.find(x=>x.classList.contains('on'));if(cur===next)next=null;const act=next||cur;if(!act)return null;
  const view=o.view,quiet=still(),all=items.concat(o.below||[]),y0=quiet?null:all.map(e=>box(e).top),h0=cur?box(cur).height:0,sp0=next&&!quiet&&$('.spk',next)?box($('.spk',next)):null,t0=box(act).top,n0=next?box(next):null,g0=cur&&!quiet&&$('.cs',cur)?box($('.cs',cur)):null;
  if(cur){cur.classList.remove('on','night');cur.classList.add('shut');$('.r',cur).setAttribute('aria-expanded','false')}
  if(next){next.classList.add('on','night');$('.r',next).setAttribute('aria-expanded','true');o.fill(next)}
  const done=()=>{if(cur){cur.classList.remove('shut');$('.ax',cur).innerHTML='';$('.abg',cur).style.bottom=''}};
  // the pressed row stays where it is; the page only goes on as far as the graph needs to be seen
  view.scrollTop+=box(act).top-t0;if(next){const b=box(next),V=box(view),low=V.bottom-(o.foot||112),top=V.top+(o.head||150);if(b.bottom>low)view.scrollTop+=Math.max(0,Math.min(b.bottom-low,b.top-top))}
  if(quiet){done();return next}
  all.forEach((e,i)=>{const d=y0[i]-box(e).top;if(Math.abs(d)>.5)play(e,[{transform:`translate3d(0,${d.toFixed(1)}px,0)`},{transform:'none'}])});
  const clip=(e,a,b)=>play(e,[{clipPath:`inset(0 0 ${a.toFixed(1)}px 0 round 26px)`},{clipPath:`inset(0 0 ${b.toFixed(1)}px 0 round 26px)`}]);
  const bring=(e,from,to,back)=>{const k=`translate3d(${(from.left-to.left).toFixed(1)}px,${(from.top-to.top).toFixed(1)}px,0) scale(${(from.width/to.width).toFixed(4)},${(from.height/to.height).toFixed(4)})`,a={transform:k,opacity:0,transformOrigin:'0 0'},b={transform:'none',opacity:1,transformOrigin:'0 0'};play(e,back?[b,{...a,opacity:.0}]:[{...a,opacity:.25},{...b,offset:.999},b],back?{duration:300}:{})};
  const rel=(r,q)=>({left:r.left-q.left,top:r.top-q.top,width:r.width,height:r.height});
  if(next){const b=box(next);clip(next,b.height-n0.height,0);play($('.abg',next),[{opacity:0},{opacity:1}],{duration:220});const c=$('.cs',next);if(c&&sp0)bring(c,rel(sp0,n0),rel(c._r||box(c),b))}
  if(cur){const b=box(cur),x=h0-b.height;$('.abg',cur).style.bottom=-x+'px';clip(cur,-x,0);play($('.abg',cur),[{opacity:1},{opacity:1,offset:.45},{opacity:0}]);const c=$('.cs',cur),s=$('.spk',cur);if(c&&s&&g0)bring(c,rel(box(s),b),rel(box(c),b),1)}
  const last=live[live.length-1];tidy=[done];const end=()=>{if(tidy[0]===done){live.forEach(a=>{try{a.cancel()}catch(e){}});live=[];tidy=[];done()}};setTimeout(end,E.duration+20);
  return next}
root.Fold={turn,stop};
})(window);

;/* Swipe from menu to menu. The page follows the finger, the figure turns and walks along in the same room, the word behind it moves slower, the light changes with the way,
   and the drop in the menu bar runs under the finger's hand. Taps on the bar, a trackpad and the arrow keys do the same. */
(function(root){
const {$,$$,still,Main}=root.UI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
let g=null,m=null,raf=0,last=0,H=null,wh=0,wt=0;
const app=()=>$('#app'),alone=()=>{try{return matchMedia('(display-mode:standalone)').matches||navigator.standalone===true}catch(e){return false}};
const figure=v=>$$('[data-stage]',v).find(x=>x._s)||null;
// lists that move sideways keep their own movement
function sideways(t){for(let e=t;e&&e.id!=='app';e=e.parentElement){if(e.scrollWidth>e.clientWidth+3){const o=getComputedStyle(e).overflowX;if(o==='auto'||o==='scroll')return true}}return false}
const free=()=>H&&$('#wo').hidden&&$('#onb').hidden&&!root.UI.sheets.length;

function begin(x){const W=app().clientWidth,k=H.at(),A=$('#view');g={W,k,n:H.tabs.length,A,x:0,tx:0,v:0,down:true,x0:x,s:{},side:0,pa:root.UI.pose(A),fa:figure(A),wa:$('.word:not(.old):not(.nx)'),ra:$('.rm.on')};A.classList.add('mov');root.Liquid.end();app().classList.add('swp');lane()}
// the neighbour on the side the finger opens
function side(d){if(g.side===d)return;drop();g.side=d;const i=g.k+d;if(i<0||i>=g.n)return;const B=H.ready(i);B.classList.add('near');const s=g.s={i,B,pb:root.UI.pose(B),fb:figure(B),room:B._room||['today','']};
  const gr=$('#ground');s.rb=$$('.rm',gr).find(x=>x!==g.ra);if(s.rb&&g.ra&&s.room[0]!==g.ra.dataset.room){s.rb.dataset.room=s.room[0];s.rb.classList.add('hand')}else s.rb=null;
  s.same=!!(g.wa&&s.room[1]===g.wa._t);if(s.room[1]&&!s.same){s.wb=root.UI.mkword(s.room[0],s.room[1]);s.wb.classList.remove('gone');s.wb.classList.add('nx');gr.append(s.wb)}
  if(!g.fa&&s.fb&&!still()){Main.sw={slot:null,p:0,x:d,yaw:0};Main.show(s.fb)}}
function drop(){const s=g.s;if(s.B){s.B.classList.remove('near');s.B.style.transform=''}if(s.wb)s.wb.remove();if(s.rb){s.rb.classList.remove('hand');s.rb.style.opacity=''}g.s={}}
function draw(){const s=g.s,W=g.W,x=g.x,vx=x-(g.lx===undefined?x:g.lx);g.lx=x;if(vx)root.UI.slosh(-vx*.011);const p=clamp(Math.abs(x)/W,0,1),d=x<0?1:-1,gap=14,q=!!s.B,calm=still();
  g.A.style.transform=`translate3d(${(calm?0:x).toFixed(2)}px,0,0)`;if(calm)g.A.style.opacity=1-p;if(q){s.B.style.transform=`translate3d(${(calm?0:x+d*(W+gap)).toFixed(2)}px,0,0)`;if(calm)s.B.style.opacity=p}
  if(s.rb)s.rb.style.opacity=p.toFixed(3);
  const slow=.62,wa=g.wa;if(wa&&s.same)wa.style.transform=`translate3d(${(-d*Math.sin(Math.PI*p)*26).toFixed(1)}px,${mix(g.pa.wy,s.pb.wy,p).toFixed(1)}px,0)`;else if(wa){wa.style.transform=`translate3d(${(x*slow).toFixed(1)}px,${g.pa.wy.toFixed(1)}px,0)`;wa.style.opacity=clamp(1-p*2.1,0,1).toFixed(3)}
  if(s.wb){s.wb.style.transform=`translate3d(${(d*(W-Math.abs(x))*slow).toFixed(1)}px,${s.pb.wy.toFixed(1)}px,0)`;s.wb.style.opacity=clamp(p*2.1-1.1,0,1).toFixed(3)}
  if(!calm){const e=q?p:0,gl=$('#gl'),gy=mix(g.pa.gy,q?s.pb.gy:g.pa.gy,e),go=mix(g.pa.go,q?s.pb.go:g.pa.go,e);if(gl){gl.style.transform=gy?`translate3d(0,${gy.toFixed(1)}px,0)`:'';gl.style.opacity=go<1?go.toFixed(3):''}Main.hid=false;
    // the figure stays in the room: a small step along, a turn towards the page that comes. Only where the next page has none it leaves with the page.
    const arc=Math.sin(Math.PI*p);if(g.fa&&(s.fb||!q))Main.sw={a:g.fa._s,slot:s.fb||null,p:e,x:x/W*(q?.10*(1-p):.5),yaw:-d*34*arc*(q?1:0)-(q?0:x*.12)};else if(g.fa)Main.sw={a:g.fa._s,slot:null,p:0,x:x/W*1.05,yaw:-d*40*p};else if(s.fb)Main.sw={slot:null,p:0,x:d*(1-p)*1.05,yaw:d*50*(1-p)};
    if(g.fa&&s.fb){const half=p>.5;if(half!==!!g.half){g.half=half;Main.peek(half?s.fb:g.fa)}}}
  lane()}
// the menu bar: its drop is where the finger is between two pages
function lane(){const f=clamp(g.k-g.x/g.W,-.12,g.n-.88);root.Liquid.lane(f,g.down?1:clamp(Math.abs(g.v)/1500,0,.7)+Math.sin(Math.PI*clamp(Math.abs(g.x)/g.W,0,1))*.5)}
function tick(t){raf=0;if(!g)return;const dt=clamp((t-last)/1000,.004,.032);last=t;
  if(g.down){g.x=g.tx}else for(let i=0;i<4;i++){const h=dt/4,w=15.5,z=.92,a=(g.tx-g.x)*w*w-2*z*w*g.v;g.v+=a*h;g.x+=g.v*h}
  if(g.x)side(g.x<0?1:-1);draw();if(!g.down&&Math.abs(g.tx-g.x)<.6&&Math.abs(g.v)<14){done();return}raf=requestAnimationFrame(tick)}
const run=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
function pull(dx){const i=g.k+(dx<0?1:-1);g.tx=i<0||i>=g.n?Math.sign(dx)*46*(1-Math.exp(-Math.abs(dx)/130)):dx;run()}
function let_(v){g.down=false;const d=g.x<0?1:-1,i=g.k+d,far=Math.abs(g.x)/g.W,ok=i>=0&&i<g.n&&(far>.38&&v*d<240||v*d<-260&&far>.03);g.to=ok?i:g.k;g.v=clamp(v,-2600,2600);if(!ok&&v*d<0)g.v*=.3;g.tx=ok?-d*(g.W+14):0;if(still()){g.x=g.tx;side(d);draw();done();return}run()}
function done(){const s=g.s,ok=g.to!==g.k&&s.B,A=g.A;if(!(ok?s.fb:g.fa))Main.vis=0;if(raf)cancelAnimationFrame(raf);raf=0;app().classList.remove('swp');A.style.transform=A.style.opacity='';A.classList.remove('mov');Main.sw=null;
  if(ok){const B=s.B;B.style.transform=B.style.opacity='';B.classList.remove('near');if(g.wa&&!s.same)g.wa.remove();if(s.wb){s.wb.classList.remove('nx');s.wb.style.transform=s.wb.style.opacity=''}if(s.rb){g.ra.classList.add('hand');s.rb.classList.add('on');g.ra.classList.remove('on');s.rb.style.opacity='';const a=g.ra,b=s.rb;requestAnimationFrame(()=>{a.classList.remove('hand');b.classList.remove('hand')})}
    const i=g.to;g=null;H.land(i);root.Liquid.lane(null)}
  else{if(g.wa){g.wa.style.opacity='';g.wa.style.transform=''}const a=A;drop();g=null;root.UI.restage();root.UI.glide(a);root.Liquid.lane(null)}}
function stop(){if(!g)return;if(g.to===undefined)g.to=g.k;g.x=g.tx;m=null;done()}

function down(e){if(e.button||e.isPrimary===false||!free()||e.pointerType==='mouse'&&e.target.closest('[data-stage],input,textarea'))return;const t=e.target;if(t.closest('.bar,.coach,.scr,[data-turn],.mini,.toast,.rt')||t.closest('.tabs:not(.pills)')||sideways(t))return;
  const r=app().getBoundingClientRect(),x=e.clientX-r.left;if(e.pointerType==='touch'&&!alone()&&(x<20||x>r.width-20))return;      // the edge belongs to Safari's own way back
  if(g){if(!g.down&&g.to!==undefined){g.down=true;g.x0=e.clientX-g.x;g.tx=g.x;g.to=undefined;m={id:e.pointerId,x:e.clientX,y:e.clientY,on:true,L:[[performance.now(),e.clientX]]};cap(e)}return}
  m={id:e.pointerId,x:e.clientX,y:e.clientY,on:false,L:[[performance.now(),e.clientX]]}}
const cap=e=>{try{app().setPointerCapture(e.pointerId)}catch(_){}};
function move(e){if(!m||e.pointerId!==m.id)return;if(Main.drag||root.Glass.held){m=null;return}const dx=e.clientX-m.x,dy=e.clientY-m.y;
  if(!m.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)*.9){m=null;return}if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.3)return;m.on=true;cap(e);begin(e.clientX-Math.sign(dx)*6);m.eat=1}
  m.L.push([performance.now(),e.clientX]);while(m.L.length>2&&m.L[m.L.length-1][0]-m.L[0][0]>90)m.L.shift();if(g&&g.down)pull(e.clientX-g.x0)}
let eat=0;
function up(e){if(!m||e.pointerId!==m.id)return;const q=m;m=null;if(!q.on||!g||!g.down)return;eat=performance.now();const a=q.L[0],b=q.L[q.L.length-1],dt=(b[0]-a[0])/1000,idle=performance.now()-b[0]>90;let_(e.type==='pointerup'&&!idle&&dt>.004?(b[1]-a[1])/dt:0)}
// a trackpad pushes the pages too
function wheel(e){if(!free()||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.2||sideways(e.target)&&!e.target.closest('.tabs'))return;e.preventDefault();const now=performance.now();if(now<wt)return;if(!g){begin(0);g.x0=0;wh=0}if(!g.down)return;wh=clamp(wh-e.deltaX,-g.W,g.W);pull(wh);clearTimeout(wheel.t);
  const far=Math.abs(wh)/g.W;if(far>.42){wt=now+650;let_(Math.sign(wh)*900);return}wheel.t=setTimeout(()=>{if(g&&g.down)let_(0)},90)}
// a tap in the bar slides there as well
function slide(i){if(!H||!free()||still()||g||Math.abs(i-H.at())!==1)return false;begin(0);g.down=false;g.to=i;const d=i>g.k?1:-1;g.x=-d*.5;g.v=-d*900;g.tx=-d*(g.W+14);run();return true}
function init(h){H=h;const a=app();a.addEventListener('pointerdown',down);a.addEventListener('pointermove',move,{passive:true});a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up);a.addEventListener('wheel',wheel,{passive:false});
  a.addEventListener('click',e=>{if(e.isTrusted&&performance.now()-eat<350){e.stopPropagation();e.preventDefault()}},true)}
root.Pager={init,slide,stop,busy:()=>!!g,get g(){return g},_:{begin,side,draw,set x(v){g.x=g.tx=v}}};
})(window);

;/* The workout screen: one exercise at a time, everything needed for a set in reach of the thumb, the rest timer in the same place. */
(function(root){
const A=root.App,E=root.Engine,G=root.GYM,U=A.U,{$,$$,esc,ic,th,sheet,closeSheet,menu,toast,ruler,wireRulers,num}=root.UI;
let tickT=0,hold=null;
const ACT=()=>A.S.active;
const TYPES={norm:['','Working set','Counts for your plan'],warm:['W','Warm-up','Does not count'],drop:['D','Drop set','Right after the last set, less weight, no rest'],fail:['F','To failure','No rep left at the end']};
const clock=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};

function open(){const w=$('#wo'),a=ACT();if(!a)return;if(!a.cur){const i=a.items.findIndex(x=>x.sets.some(s=>!s.done));a.cur=i<0?(a.items.length?[a.items.length-1,a.items[a.items.length-1].sets.length-1]:null):[i,a.items[i].sets.findIndex(s=>!s.done)]}
  w.hidden=false;w.classList.add('off');void w.offsetWidth;w.classList.remove('off');$('#view').classList.add('off');$('#tabs').classList.add('away');$('#mini').innerHTML='';frame();clearInterval(tickT);tickT=setInterval(tick,250);tick()}
const goon=()=>{const sb=$('#view [data-a="start"]');if(sb&&ACT())sb.textContent='Continue '+ACT().name};
// now: it was swiped away and is out of sight already
function hide(now){const w=$('#wo'),end=()=>{if(w.classList.contains('off')){w.hidden=true;w.innerHTML=''}};goon();w.classList.add('off');$('#view').classList.remove('off');$('#tabs').classList.remove('away');if(now===true)end();else setTimeout(end,300);UI.restage();mini()}
function mini(behind){const a=ACT(),m=$('#mini'),w=$('#wo');if(!a||!behind&&!w.hidden&&!w.classList.contains('off')){m.innerHTML='';fl=null;return}
  m.innerHTML=`<button class="mini glass" data-a="resume"><span class="f el w">${esc(a.name)}</span><span class="n m" data-clock></span></button>`;clearInterval(tickT);tickT=setInterval(tick,250);tick()}
function frame(){const w=$('#wo');
  w.innerHTML=`<button class="grab" data-w="hide" aria-label="Close, the workout keeps running"></button><header class="wtop w3"><span></span><button class="c1 n w" data-w="all" data-clock aria-label="All exercises">0:00</button><button class="gb glass txt" data-w="finish">Finish</button></header><div class="twr"></div>
  <div class="wst" data-stage></div><div class="body slab"></div><div class="dock glass"><div class="face log"></div><div class="face rest off0"></div></div>`;w._dk=null;all()}
function all(){bar();table();dock();stage()}
const cur=()=>{const a=ACT();if(!a||!a.cur)return null;const it=a.items[a.cur[0]];return it?{it,s:it.sets[a.cur[1]],e:G.byId[it.id],i:a.cur[0],k:a.cur[1]}:null};
const WA=[0,.128,1,.335];let SO=null;function stage(){const c=cur(),el=$('.wst');if(!el)return;const W=$('#wo'),lab=c?c.s.type==='warm'?'Warm':c.s.type==='drop'?'Drop':`Set ${c.it.sets.filter(x=>x.type!=='warm').indexOf(c.s)+1}`:'Free';W._room=['work',lab];UI.room('work',lab);if(!c){SO=null;UI.setStage(el,{acts:{},at:WA,zoom:.92});return}if(SO&&SO.ex===c.it.id&&SO.speed===A.S.set.speed&&el._s===SO)return;const nx=ACT().items[c.i+1];SO={ex:c.it.id,speed:A.S.set.speed,at:WA,zoom:1,then:nx&&nx.id};UI.setStage(el,SO)}
// the same line as on the first page, now it fills with every set you tick
function bar(){const a=ACT(),r=$('#wo .twr');if(!r)return;const L=a.items.map(it=>{const n=it.sets.filter(s=>s.type!=='warm');return{n:Math.max(1,n.length),d:n.filter(s=>s.done).length}}),key=a.items.map((i,k)=>i.id+L[k].n).join(),at=a.cur?a.cur[0]:0;if(!L.length){r.innerHTML='';r._key='';return}
  if(r._key!==key){r._key=key;r.innerHTML=`<div class="thr">${UI.thread(L)}</div>`;r._q=root.Glass.scrub($('.thr',r),{n:L.length,at,stops:root.Glass.parts(L.map(x=>x.n),9),bead:false,move:root.Glass.wave($('.thr',r)),label:'Exercises',say:i=>`${G.byId[ACT().items[i].id].name}, ${L[i].d} of ${L[i].n} sets done`,pass(i,d){UI.slip($('#wo .body h2'),G.byId[ACT().items[i].id].name,d);mark(i)},set:i=>{if(ACT().cur&&ACT().cur[0]!==i)go(i)},always:1})}
  else $$('.tk u',r).forEach((u,k)=>$$('i',u).forEach((x,n)=>x.classList.toggle('d',n<L[k].d)));
  const mark=i=>$$('.tk u',r).forEach((u,k)=>{u.className=k===i?'on':L[k].d>=L[k].n?'was':''});mark(at);if(r._q.now!==at)r._q.go(at)}
const today=(e,s,rir)=>A.setText(e,{w:s.w,r:s.r}).replace(' reps','')+(rir&&s.done&&s.type!=='warm'&&s.rir!==undefined?`<span class="c m" style="margin-left:8px">${s.rir>=4?'4+':s.rir} left</span>`:'');
function table(){const a=ACT(),b=$('#wo .body'),c=cur();if(!b)return;if(!c){b.innerHTML=`<div class="pad"><h2 class="h">Add your first exercise</h2><p class="m" style="margin:8px 0 20px">Your last weights are remembered and the next ones suggested.</p><button class="go" data-w="add">Add exercise</button></div>`;return}
  const{it,e}=c,last=A.lastSets(it.id),rir=A.S.set.rir&&!e.time;let n=0,w=0;const mt=it.mate?G.byId[it.mate]:null,nt=[A.S.notes[it.id],it.note].filter(Boolean).join('. ');
  const key=[it.id,it.sets.map(s=>s.type).join(''),rir,U.unit(),it.range,it.mate,it.t.why,nt,it.rest].join('|');
  // same exercise: only what changed moves, so the tick draws itself and the marker walks on
  if(b._k===key&&$('.sr[data-k]',b)){it.sets.forEach((s,k)=>{const r=$(`.sr[data-k="${k}"]`,b),t=$('.to',r);r.classList.toggle('dn',s.done);r.classList.toggle('cur',a.cur[1]===k&&!s.done);t.innerHTML=today(e,s,rir);$('.ch1',r).setAttribute('aria-label',s.done?'Undo set':'Mark set done')});return}
  const other=b._id&&b._id!==it.id;b._k=key;b._id=it.id;b.classList.remove('in');if(other){void b.offsetWidth;b.classList.add('in')}
  b.innerHTML=`<div class="row pad" style="align-items:flex-start;gap:10px"><button class="f" data-w="info"><h2 class="h2" style="font-size:24px;line-height:29px">${esc(e.name)}</h2></button><button class="pl" data-w="more" aria-label="Exercise options">${ic('more')}</button></div>
  <button class="pad c m" data-w="why" style="display:block;width:100%;padding-block:4px 8px">${it.range[0]} to ${it.range[1]} ${e.time?'seconds':'reps'}${rir?`, stop with ${it.rir} left`:''}${mt?`. Superset with ${esc(mt.name)}`:''}. <span style="color:var(--ink)">Why</span></button>${nt?`<button class="pad c" data-w="note" style="display:block;width:100%;padding-bottom:8px">${esc(nt)}</button>`:''}
  <div role="table" aria-label="Sets"><div class="sr h0 c m"><span>Set</span><span>Last time</span><span>Today${e.time?'':`, ${U.unit()}${e.hand?' each':''}`}</span><span></span></div>${it.sets.map((s,k)=>{const t=s.type,lab=t==='norm'?++n:TYPES[t][0],pv=t==='warm'?null:last[w++];return`<div class="sr ${s.done?'dn':''} ${a.cur[1]===k&&!s.done?'cur':''}" data-k="${k}"><button class="m" data-w="type" data-k="${k}" aria-label="Set ${lab}, change type">${lab}</button><button class="m" data-w="pick" data-k="${k}">${pv?A.setText(e,pv).replace(' reps',''):'–'}</button><button class="to" data-w="pick" data-k="${k}">${today(e,s,rir)}</button><button class="ch1" data-w="chk" data-k="${k}" aria-label="${s.done?'Undo set':'Mark set done'}"><i>${ic('check')}</i></button></div>`}).join('')}</div>
  <div class="acts qk2"><button class="t" data-w="addset">Add set</button><button class="t" data-w="swap">Swap</button>${e.eq.includes('barbell')?'<button class="t" data-w="plates">Plates</button>':e.type==='compound'&&!e.bw&&!e.time?'<button class="t" data-w="plates">Warm-up</button>':''}<button class="t" data-w="rest">Rest ${clock(it.rest)}</button><button class="t" data-w="note">Note</button><button class="t" data-w="add">Add exercise</button></div>`}
const RI=(e,s)=>{const f=U.unit()==='kg'?1:2.20462,st=Math.round(U.step(e)*f*100)/100,cu=Math.round(s.w*f*100)/100,mx=Math.max(cu*1.9,e.bw?60:e.hand?60:e.type==='compound'?180:90);return{min:0,max:Math.ceil(mx/st)*st,step:st,val:cu,every:st>=5?4:st===2.5?4:5}};
// the rest is a line too: pull it longer or shorter
const RT=Array.from({length:21},(_,i)=>i*15);let rq=null;const near=ms=>Math.max(0,Math.min(RT.length-1,Math.round(ms/15000)));
function dock(){const a=ACT(),w=$('#wo'),d=$('#wo .dock');if(!d)return;const c=cur(),i=$('.face.log',d),r=$('.face.rest',d);const resting=a.rest&&a.rest.end>Date.now();const left=a.items.some(x=>x.sets.some(s=>!s.done));
  i.classList.toggle('off0',!!resting);r.classList.toggle('off0',!resting);d.hidden=!a.items.length;
  if(resting){const nx=c&&c.s&&!c.s.done?c:null;r.innerHTML=`<div class="row" style="flex:1;gap:16px;padding:2px 4px 12px"><div class="dial" style="width:126px;height:126px;flex:none">${UI.ring(1,126,11,'var(--acc)')}<div><p class="d l n" data-left></p></div></div><div class="f"><p class="c m">${nx?'Next':'Last rest'}</p><p style="font-weight:600;line-height:21px;padding:2px 0 4px">${nx?esc(nx.e.name):'All sets done'}</p><p class="n m" style="font-size:15px">${nx?A.setText(nx.e,nx.s)+(nx.e.bw||nx.e.time?'':' '+U.unit()):''}</p></div>${nx?th(nx.it.id):''}</div><div class="thr rest1" data-rl><div class="tt">${RT.map((_,i)=>`<i class="${i%4?'':'k'}"></i>`).join('')}</div></div><div class="rg"><button data-w="r-" aria-label="15 seconds less">−15</button><button data-w="r+" aria-label="15 seconds more">+15</button><button data-w="skip" class="k">Skip</button></div>`;w._dk=null;rq=root.Glass.scrub($('[data-rl]',r),{n:RT.length,at:near(a.rest.end-Date.now()),stops:W=>RT.map((_,i)=>18+i*(W-36)/(RT.length-1)),bw:30,bh:26,move:root.Glass.wave($('[data-rl]',r),{sel:'.tt i',rest:0,top:1.1,wide:24}),label:'Rest left',say:i=>clock(RT[i]),pass(i){const b=$('[data-left]',r);if(b)num(b,clock(RT[i]))},always:1,end(i,tap,off){if(off||!a.rest)return;a.rest.end=Date.now()+RT[i]*1000;a.rest.len=Math.max(a.rest.len,RT[i]);A.save();tick()}});tick();return}
  if(!left||!c){w._dk=null;i.innerHTML=`<div style="padding:16px 8px"><h3 class="h">Every set is done</h3><p class="c m">Finish to see what changes next time.</p></div><button class="go" data-w="finish">Finish workout</button>`;return}
  const{it,s,e,k}=c;const n=it.sets.filter(x=>x.type!=='warm'),lab=s.type==='warm'?'Warm-up':s.type==='drop'?'Drop set':`Set ${n.indexOf(s)+1} of ${n.length}`,rr=A.S.set.rir&&!e.time&&s.type!=='warm';
  const key=[it.id,U.unit(),rr].join('|'),go=s.done?'Save change':e.time?(hold?'<span data-hold>0 s</span>&nbsp;Stop':'Start hold'):lab+' done';
  // same exercise: the rulers glide to the new values instead of being rebuilt
  if(w._dk===key&&$('.rul',i)){const rw=$('[data-rul=w]',i),rp=$('[data-rul=r]',i);if(rw){const v=RI(e,s).val;if(+rw.dataset.max>=v)rw.set(v,1);else{w._dk=null;return dock()}}rp.set(s.r,1);$$('.left [data-v]',i).forEach(x=>x.setAttribute('aria-checked',s.rir===+x.dataset.v));$('.go',i).innerHTML=go;return}
  w._dk=key;i.innerHTML=`<div class="${e.time?'':'two'}">${e.time?'':ruler('w',{...RI(e,s),unit:(e.bw?'extra ':'')+U.unit()+(e.hand?' each':''),label:'Weight'})}${ruler('r',e.time?{min:5,max:300,step:5,val:s.r,every:6,unit:'seconds to hold',label:'Seconds'}:{min:1,max:40,step:1,val:s.r,unit:'reps',label:'Reps'})}</div>
   ${rr?`<div class="left" role="radiogroup" aria-label="Reps left in the tank"><span class="c m">Reps left</span><div class="tabs">${[0,1,2,3,4].map(v=>`<button role="radio" aria-checked="${s.rir===v}" data-w="rir" data-v="${v}">${v===4?'4+':v}</button>`).join('')}</div></div>`:'<div></div>'}<button class="go" data-w="done">${go}</button>`;
  wireRulers(i,(f,v)=>{const c=cur();if(!c)return;const{s,it,k}=c;if(f==='w'){s.w=U.unit()==='kg'?v:v/2.20462;if(!s.done&&s.type!=='warm')for(let q=k+1;q<it.sets.length;q++)if(!it.sets[q].done&&it.sets[q].type===s.type)it.sets[q].w=s.w}else s.r=Math.max(1,Math.round(v));soft()},{w:v=>E.fmt(v)})}
function tick(){const a=ACT();if(!a){clearInterval(tickT);return}const t=clock((Date.now()-a.start)/1000);$$('[data-clock]').forEach(x=>{if(x.textContent!==t)x.textContent=t});
  if(a.rest){const l=(a.rest.end-Date.now())/1000;if(l<=0){a.rest=null;UI.beep();A.save();if($('#wo .dock'))dock();return}const b=$('[data-left]');if(b){if(!(rq&&rq.el.isConnected&&rq.lift))num(b,clock(Math.ceil(l)));if(rq&&rq.el.isConnected&&!rq.down&&!rq.lift&&rq.c){const p=Math.min(RT.length-1,l/15),i=Math.min(RT.length-2,Math.floor(p));rq.at=rq.now=Math.round(p);rq.x=rq.tx=rq.c[i]+(rq.c[i+1]-rq.c[i])*(p-i);rq.place()}const q=$('#wo .face.rest .va');if(q){const k=Math.max(0,Math.min(1,l/a.rest.len)),L=+q.getAttribute('stroke-dasharray'),x=q.nextElementSibling;q.style.strokeDashoffset=L*(1-k);if(x)x.style.transform=`rotate(${(k-1)*360}deg)`}}if(l<3.2&&Math.ceil(l)!==a.rest.b){a.rest.b=Math.ceil(l);UI.beep([520],.07)}}
  const h=$('[data-hold]');if(h&&hold)h.textContent=Math.floor((Date.now()-hold)/1000)+' s'}
const soft=()=>{clearTimeout(soft.t);soft.t=setTimeout(()=>{const c=cur();if(c){const{it,e}=c;$$('#wo .sr[data-k]').forEach(r=>{const s=it.sets[r.dataset.k],t=$('.to',r);if(s&&t&&!s.done)t.textContent=A.setText(e,{w:s.w,r:s.r}).replace(' reps','')})}A.save()},60)};
function done(k){const a=ACT();if(k!==undefined&&k!==a.cur[1])a.cur=[a.cur[0],k];const c=cur(),{it,s,e,i}=c;UI.wake();
  if(e.time&&k===undefined&&!s.done){if(!hold){hold=Date.now();dock();return}s.r=Math.max(1,Math.round((Date.now()-hold)/1000));hold=null}
  if(s.done){A.save();const n=A.after(a,i,c.k);if(n.cur)a.cur=n.cur;all();return}
  if(s.type==='fail')s.rir=0;s.done=true;const pr=A.prCheck(it.id,s);let msg=null;
  // the first working sets correct the rest of the session
  if(s.type==='norm'&&!e.time&&!A.S.deload){const rest=it.sets.filter(x=>!x.done&&x.type==='norm');if(rest.length){const adj=E.adjust(e,A.S.profile,{w:s.w,r:s.r,rir:A.S.set.rir?s.rir:undefined},{reps:it.t.reps,range:it.range,rir:it.rir});if(adj.changed){rest.forEach(x=>{x.w=adj.w});msg=adj.w>s.w?`That was light. Next sets: ${A.loadText(e,adj.w)}.`:`That was heavy. Next sets: ${A.loadText(e,adj.w)}.`}}}
  const nx=A.after(a,i,c.k);const last=it.sets[c.k+1]&&it.sets[c.k+1].type==='drop'&&!it.sets[c.k+1].done;if(last){it.sets[c.k+1].w=E.roundTo(s.w*.75,e.inc);it.sets[c.k+1].r=s.r}
  if(nx.cur)a.cur=nx.cur;a.rest=nx.rest?{end:Date.now()+nx.rest*1000,len:nx.rest}:null;A.save();
  const row=$(`#wo .sr[data-k="${c.k}"]`);if(row&&nx.cur&&nx.cur[0]!==i){row.classList.add('dn');row.classList.remove('cur')}
  const go=()=>{if(ACT()!==a)return;all();const b=$('#wo .sr.cur');if(b&&b.scrollIntoView)b.scrollIntoView({block:'nearest'})};if(nx.cur&&nx.cur[0]!==i){dock();setTimeout(go,420)}else go();
  if(pr){UI.beep([784,1047],.1);toast(pr.kind==='one'?`Best so far. Max ${U.max(pr.was)} to ${U.max(pr.v)} ${U.unit()}`:`Heaviest so far, ${U.show(pr.v)} ${U.unit()}`,{ms:3600})}else if(msg)toast(msg,{ms:3800});else if(nx.hop)toast('Straight to '+G.byId[a.items[nx.cur[0]].id].name,{ms:1600})}

function more(){const c=cur(),a=ACT(),{it,e,i}=c;menu(e.name,[{t:'How to do it',s:'Cues, records and history',f:()=>root.Sheets.exercise(it.id)},{t:'Swap exercise',s:'Same muscles, other equipment',f:swap},{t:'Note',s:it.note||'For today, or pinned to this exercise',f:note},{t:'Rest time',s:`${clock(it.rest)} between sets`,f:rest},it.mate?{t:'End superset',s:'With '+G.byId[it.mate].name,f:()=>{A.unpair(a.items,it.id);a.changed=true;A.save();all()}}:{t:'Make a superset',s:'Two exercises back to back',f:pair},{t:'Add warm-up sets',s:'Worked out from your working weight',f:warm},i>0&&{t:'Move earlier',f:()=>move(-1)},i<a.items.length-1&&{t:'Move later',f:()=>move(1)},{t:'Remove from today',red:1,f:()=>{A.unmate(a.items,it.id);a.items.splice(i,1);a.changed=true;a.cur=a.items.length?[Math.min(i,a.items.length-1),0]:null;const x=cur();if(x){const l=x.it.sets.findIndex(s=>!s.done);a.cur[1]=Math.max(0,l)}A.save();all()}}])}
function move(d){const a=ACT(),i=a.cur[0],j=i+d;[a.items[i],a.items[j]]=[a.items[j],a.items[i]];a.cur[0]=j;a.changed=true;A.save();all()}
function pair(){const a=ACT(),c=cur(),L=a.items.filter(x=>x!==c.it&&!x.mate);if(!L.length){toast(a.items.length<2?'Add another exercise first.':'Every other exercise already has a partner');return}menu('Pair with',L.map(x=>({t:G.byId[x.id].name,f:()=>{A.pairUp(a.items,c.it.id,x.id);a.changed=true;a.cur=[a.items.indexOf(c.it),c.k];A.save();all()}})))}
function warm(){const c=cur(),{it,e}=c;const w=E.warmups((it.sets.find(s=>s.type==='norm')||it.sets[0]).w,e);if(!w.length){toast('This one needs no warm-up sets.');return}it.sets=it.sets.filter(s=>s.type!=='warm'||s.done);it.sets.unshift(...w.map(([a,b])=>({type:'warm',w:a,r:b,done:false})));ACT().cur=[c.i,0];A.save();all()}
function rest(){const c=cur();const me=sheet(`<div class="pad"><div class="pick" role="radiogroup">${[30,45,60,75,90,120,150,180,240].map(v=>`<button role="radio" aria-checked="${c.it.rest===v}" data-v="${v}">${clock(v)}</button>`).join('')}</div><p class="m c" style="margin-top:12px">Past 90 seconds studies found no clear extra growth. Heavy strength work is the exception.</p></div>`,{title:'Rest between sets'});me.el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){c.it.rest=+b.dataset.v;ACT().changed=true;A.save();table();closeSheet(me)}})}
function note(){const c=cur();const me=sheet(`<div class="pad"><label class="c m" for="n1">Only today</label><textarea class="fi" id="n1" placeholder="How it felt">${esc(c.it.note)}</textarea><label class="c m" for="n2" style="display:block;padding-top:16px">Every time</label><textarea class="fi" id="n2" placeholder="For example: seat on 4">${esc(A.S.notes[c.it.id]||'')}</textarea></div>`,{title:'Note'});me.keep=()=>{const a=$('#n1').value.trim(),b=$('#n2').value.trim();if(a===(c.it.note||'')&&b===(A.S.notes[c.it.id]||''))return;c.it.note=a;A.S.notes[c.it.id]=b;A.save();table();toast('Your note is saved')}}
function swap(){const c=cur(),a=ACT();root.Sheets.swap(c.it.id,{eq:A.gymEq(),taken:a.items.map(x=>x.id)},id=>{const n=A.plannedItem({id,sets:c.it.sets.filter(s=>s.type!=='warm').length,mate:c.it.mate,rest:c.it.rest,why:[{t:`You swapped it in for ${c.e.name}.`,s:null}]});a.items.forEach(x=>{if(x.mate===c.it.id)x.mate=id});a.items[c.i]=n;a.cur=[c.i,0];a.changed=true;A.save();all()})}
function add(){const a=ACT();root.Sheets.library({pick:id=>{a.items.push(A.plannedItem(A.item(id)));a.cur=[a.items.length-1,0];a.changed=true;a.rest=null;A.save();all()},taken:a.items.map(x=>x.id)})}
function type(k){const c=cur(),it=c.it,s=it.sets[k];menu('Set type',[...Object.keys(TYPES).map(t=>({t:TYPES[t][1],s:TYPES[t][2],on:s.type===t,f:()=>{s.type=t;if(t==='fail')s.rir=0;if(t!=='warm'&&s.rir===undefined)s.rir=it.rir;A.save();all()}})),{t:'Delete set',red:1,f:()=>{it.sets.splice(k,1);if(!it.sets.length)it.sets.push({type:'norm',w:it.t.w,r:it.t.reps,rir:it.rir,done:false});const l=it.sets.findIndex(x=>!x.done);ACT().cur[1]=l<0?it.sets.length-1:l;ACT().changed=true;A.save();all()}}])}
function plates(){const c=cur(),{e,s}=c,bar=A.S.set.bar;const w=s.w,P=e.eq.includes('barbell')?E.plates(w,bar):null;const H={25:108,20:108,15:94,10:80,5:62,2.5:48,1.25:38};const W=E.warmups(w,e);
  sheet(`<div class="pad">${P?`<p class="m c">Each side of a ${bar} kg bar for ${E.fmt(w)} kg</p><div class="pls" aria-hidden="true"><u></u>${P.o.map(p=>`<i style="width:${p>=10?24:18}px;height:${H[p]}px">${E.fmt(p)}</i>`).join('')}<u></u></div><p class="h n" style="text-align:center">${P.o.length?P.o.map(p=>E.fmt(p)).join(' + '):'Just the bar'}</p>${P.left?'<p class="c m" style="text-align:center">Small plates are missing for the exact weight.</p>':''}`:e.eq.includes('barbell')?'<p>This is lighter than the bar.</p>':''}
  ${W.length?`<div class="s2"></div><p class="c m">Warm-up</p>${W.map(([a,b])=>`<div class="r" style="min-height:48px"><span class="f">${b} reps</span><span class="v">${U.show(a)} ${U.unit()}</span></div>`).join('')}<button class="go" style="margin-top:12px" data-warm>Add these sets</button>`:''}</div>`,{title:P?'Plates':'Warm-up',init(el,me){const b=$('[data-warm]',el);if(b)b.onclick=()=>{closeSheet(me);warm()}}})}
function overview(){const a=ACT();const me=sheet(`<div class="pad list">${a.items.map((it,i)=>{const n=it.sets.filter(s=>s.type!=='warm'),d=n.filter(s=>s.done).length,e=G.byId[it.id];return`<button class="r" data-i="${i}">${th(it.id)}<span class="f">${esc(e.name)}<br><span class="c m n">${n.length} × ${it.t.reps}${e.time?' s':''}${e.time?'':', '+A.loadText(e,n[0]?n[0].w:it.t.w)}</span></span><span class="v ${d===n.length?'m':''}">${d} / ${n.length}</span></button>`}).join('')}<div class="row" style="gap:28px"><button class="t" data-x="add">Add exercise</button><button class="t red" data-x="drop">Discard workout</button></div></div>`,{title:esc(a.name)});
  me.el.addEventListener('click',e=>{const b=e.target.closest('[data-i]'),x=e.target.closest('[data-x]');if(b){go(+b.dataset.i);closeSheet(me)}if(x&&x.dataset.x==='add'){closeSheet(me);add()}if(x&&x.dataset.x==='drop'){closeSheet(me);menu('Discard this workout?',[{t:'Discard',s:'Your ticked sets are lost',red:1,f:()=>{A.S.active=null;A.save();hide();root.Main.render()}}])}})}
function go(i){const a=ACT(),l=a.items[i].sets.findIndex(s=>!s.done);a.cur=[i,l<0?a.items[i].sets.length-1:l];hold=null;A.save();all();const b=$('#wo .body');if(b)b.scrollTop=0}

function finish(){const a=ACT();const any=a.items.some(i=>i.sets.some(s=>s.done));if(!any){menu('No sets ticked yet',[{t:'Discard workout',red:1,f:()=>{A.S.active=null;A.save();hide();root.Main.render()}}]);return}
  const left=a.items.reduce((n,i)=>n+i.sets.filter(s=>!s.done&&s.type!=='warm').length,0);if(left&&!finish.ok){menu(`${left} set${left>1?'s are':' is'} still open`,[{t:'Finish anyway',s:'Open sets are left out',f:()=>{finish.ok=1;finish();finish.ok=0}}]);return}
  const w=A.finish(),t=A.totals(w);a.rest=null;const next=w.items.map(i=>{const e=G.byId[i.id];const h=A.hist(i.id).concat([{date:w.date,sets:i.sets}]);const n=E.next(e,A.S.profile,h,A.S.week,{});return{e,n}});
  const ch=a.changed&&a.day!==null,K=a.fin||{};const me=sheet(`<div class="sroom"><div class="word in1" aria-hidden="true"><span style="${(f=>`font-size:${f.z}px;font-stretch:${f.w}%`)(UI.fit('Strong',132))}">Strong</span></div><div data-stage style="height:42cqh"></div></div><div class="pad"><h2 class="d l">${esc(w.name)}</h2><p class="m" style="margin:4px 0 18px">${w.dur} min${w.prs.length?`, ${w.prs.length} best${w.prs.length>1?'s':''} so far`:''}</p><div class="plate stats" style="margin:0 -8px;padding:16px 4px"><div><b data-n="${t.sets}">0</b><span class="c m">sets</span></div><div><b data-n="${Math.round(U.unit()==='kg'?t.vol:t.vol*2.20462)}">0</b><span class="c m">${U.unit()} moved</span></div><div><b data-n="${A.streak()||1}">0</b><span class="c m">weeks in a row</span></div></div></div>
   ${w.prs.length?`<div style="padding:20px 12px 0"><div class="night" style="padding:20px 20px 10px"><h3 class="h2" style="padding-bottom:4px">Best so far</h3><div class="list">${w.prs.map(p=>`<div class="r" style="min-height:58px"><span class="f" style="font-weight:550">${esc(G.byId[p.id].name)}</span><span class="v"><span class="m n">${U.max(p.was)}</span>&ensp;<span class="big">${U.max(p.v)}</span> <span class="c m">${U.unit()}</span></span></div>`).join('')}</div></div></div>`:''}
   <div class="pad"><h3 class="h2" style="padding:28px 0 6px">Next time</h3><div class="list">${next.map(({e,n})=>`<div class="r">${th(e.id)}<span class="f"><span style="font-weight:550">${esc(e.name)}</span><br><span class="c m">${esc(n.why)}</span></span><span class="v big">${A.setText(e,{w:n.w,r:n.reps}).replace(' reps','')}</span></div>`).join('')}</div>
   <div class="s3"></div><label class="c m" for="f1">Name</label><input class="fi" id="f1" value="${esc(K.n||w.name)}"><label class="c m" for="f2" style="display:block;padding-top:16px">Note</label><textarea class="fi" id="f2" placeholder="How was it?">${esc(K.t||'')}</textarea><p class="c m" style="padding-top:16px">Who can see it</p></div>${UI.tabs('vis',[['me','Only me'],['friends','Friends']].concat(root.Cloud?[]:[['all','Everyone']]),root.Cloud&&(K.vis||w.vis)==='all'?'friends':K.vis||w.vis)}
   <div class="pad">${ch?`<button class="r" data-up role="switch" aria-checked="${!!K.up}"><span class="f">Keep today's changes<br><span class="c m">Use this version of the day from now on</span></span><span class="sw"></span></button>`:''}</div><div style="height:96px"></div>`,{full:true,title:'',label:'Workout finished',init(el){UI.setStage($('[data-stage]',el),{acts:A.acts(w.items),spin:22,yaw:-20,zoom:.90});$$('[data-n]',el).forEach(x=>UI.count(x,+x.dataset.n,v=>Math.round(v).toLocaleString('en-US')));
     const f=document.createElement('div');f.className='sf';f.innerHTML=`<button class="go" data-save>Save workout</button>`;el.append(f)}});
  let vis=K.vis||w.vis,up=!!K.up;UI.segs(me.el,(n,v)=>vis=v);
  // swiped away it is not over: the workout goes on, and what was typed waits for the next time
  me.keep=()=>{const a=ACT();if(!a)return;a.fin={n:$('#f1').value.trim(),t:$('#f2').value.trim(),vis,up};A.save();toast('Not saved yet, your workout is still running',{ms:3400})};const u=$('[data-up]',me.el);if(u)u.onclick=()=>{up=!up;u.setAttribute('aria-checked',up)};
  $('[data-save]',me.el).onclick=()=>{w.name=$('#f1').value.trim()||w.name;w.note=$('#f2').value.trim();w.vis=vis;A.commit(w,up);if(root.Cloud)root.Cloud.share(w);UI.done(me);hide();$('#mini').innerHTML='';root.Main.tab('today',true)}}

function click(e){const b=e.target.closest('[data-w]');if(!b||!ACT())return;const a=ACT(),k=+b.dataset.k;
  ({hide,all:overview,finish,go:()=>go(+b.dataset.i),add,more,swap,why:()=>root.Sheets.why(cur().it),info:()=>root.Sheets.exercise(cur().it.id),type:()=>type(k),pick:()=>{a.cur[1]=k;a.rest=null;hold=null;A.save();table();dock()},chk:()=>{const s=cur().it.sets[k];if(s.done){s.done=false;a.cur[1]=k;a.rest=null;A.save();all()}else{a.cur[1]=k;if(cur().e.time)hold=hold||Date.now()-s.r*1000;done()}},rest,note,addset:()=>{const it=cur().it,l=it.sets[it.sets.length-1];it.sets.push({type:'norm',w:l.type==='warm'?it.t.w:l.w,r:it.t.reps,rir:it.rir,done:false});const x=it.sets.findIndex(s=>!s.done);a.cur[1]=x;a.changed=true;A.save();all()},plates,rir:()=>{cur().s.rir=+b.dataset.v;$$('.left button').forEach(x=>x.setAttribute('aria-checked',x===b));A.save()},done:()=>done(),'r+':()=>{a.rest.end+=15e3;a.rest.len+=15;tick()},'r-':()=>{a.rest.end-=15e3;tick()},skip:()=>{a.rest=null;A.save();dock()}}[b.dataset.w]||(()=>{}))()}
function init(){$('#wo').addEventListener('click',click);UI.pull($('#wo'),{can:()=>!!ACT(),behind(){goon();mini(true)},back(){$('#mini').innerHTML=''},gone(){hide(true)}})}
let fl=null;function float(on){const m=$('#mini');if(ACT()){fl=null;return}const v=$('#view'),b=v&&$('[data-a=start]',v),k=on&&b?b.textContent:'';if(k===fl)return;fl=k;m.innerHTML=k?`<button class="mini glass fs" data-a="start"><span class="w">${esc(k)}</span></button>`:''}
root.Workout={float,open,hide,mini,init,clock,done,cur,finish,TYPES};
})(window);

;/* The four main tabs. Everything used often is on the page itself; a tap never leads to a page that only holds one thing. */
(function(root){
const A=root.App,E=root.Engine,G=root.GYM,U=A.U,{$,$$,esc,ic,th,mbar,tabs}=root.UI;
const {scrub,hold,even,parts}=root.Glass;const V={};const st={lift:undefined,day:null,food:0,cal:0,q:''};
const ver=()=>root.VERSION?`<p class="ver n" aria-label="Version ${root.VERSION}">${root.VERSION}</p>`:'';
const ava=()=>`<button class="av glass" data-a="profile" aria-label="Profile, friends and settings">${A.S.name?esc(A.S.name[0].toUpperCase()):ic('user')}</button>`;
const kg=()=>A.S.set.units==='kg',LB=2.20462;
const reps=(e,i)=>`${i.sets} × ${i.range[0]} to ${i.range[1]}${e.time?' s':''}`;
const load=(e,t)=>e.time?'':e.bw?(t.w?`+${U.show(t.w)}`:'BW'):U.show(t.w);
const unitOf=e=>e.time||(e.bw)?'':U.unit()+(e.hand?' each':'');
const mate=(L,k)=>{const i=L[k];if(!i.mate)return'';if(L[k+1]&&L[k+1].id===i.mate)return' ss a';if(L[k-1]&&L[k-1].id===i.mate)return' ss b';return''};
const FRESH=['','Worn out','Tired','Okay','Good','Great'];
const pips=(n,w=0)=>`<span class="pip" aria-hidden="true">${'<i></i>'.repeat(Math.min(8,n))}</span>`;
let into=null;const room=(name,word)=>{(into||$('#view'))._room=[name,word||'']};
// writes a page into its own place, also while another one shows
const build=(k,v)=>{into=v;try{V[k](v)}finally{into=null}};
// the line of a whole workout: it carries the pictures and the name above it
const ROW=362;
const shot=id=>`<span class="ls1">${th(id)}</span>`;
const freshLine=r=>!r?'Steers how hard today gets':r<=2?'One more rep left on every set':r===3?'Normal plan':'Full plan';

// ---------- Today ----------
V.today=v=>{const S=A.S,s=A.session();if(!s){room('today','Today');v.innerHTML=`<div class="room"><header class="top">${ver()}<h1 class="h f">Today</h1>${ava()}</header><div class="hero"></div><div class="pad"><button class="go" data-a="redo">Make my plan</button></div></div>`;return}
  const today=A.dayKey(),mon=A.monday(today),done=S.log.filter(w=>w.date===today),sch=A.SCHEDULE[S.plan.days.length]||[],R=A.readyToday(),ins=A.insights(),pr=A.proposals(),ids=s.items.map(i=>i.id),d=A.dateOf(today),wn=new Set(S.log.filter(w=>w.date>=mon).map(w=>w.date)).size;room('today',s.name);
  let nx=s.ix;const wd=[],wk=Array.from({length:7},(_,i)=>{const k=A.addDays(mon,i),L=S.log.filter(w=>w.date===k),on=L.length>0,due=!on&&sch.includes(i)&&k>=today,now=k===today;let nm='';if(on){const w=L[L.length-1],t=A.totals(w);nm=w.name;wd.push([w.name,`${w.dur} min, ${t.sets} sets`])}else if(due||now){const D=S.plan.days[nx%S.plan.days.length];nm=D.name;nx++;wd.push([D.name,`${D.items.length} exercises, ${A.minutes(D.items)} min`])}else wd.push(['Rest',k<today?'No training':'Nothing planned']);return`<div class="${on?'on':due?'due':''}${now?' now':''}"><span>${'MTWTFSS'[i]}</span><i>${on?ic('check'):A.dateOf(k).getDate()}</i></div>`}).join(''),ti=(d.getDay()+6)%7,dn=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const sub=[s.swapped.length&&`${s.swapped.length} swapped for this gym`,s.gone.length&&`${s.gone.length} left out`,s.cut&&`${s.cut} sets cut`].filter(Boolean).join(', '),sets=s.items.reduce((n,i)=>n+i.sets,0);
  const goal=i=>{const e=G.byId[i.id],t=A.target(i.id);return[`${i.sets} × ${i.range[0]} to ${i.range[1]}${e.time?' s':''}`,load(e,t),unitOf(e)]};
  v.innerHTML=`<section class="room td"><header class="top">${ver()}<div class="f"><h1 class="h">${d.toLocaleDateString('en-GB',{weekday:'long'})}</h1><p class="c m">${d.toLocaleDateString('en-GB',{day:'numeric',month:'long'})}, ${S.deload?'lighter week':`week ${S.week} of 6`}</p></div>${ava()}</header>
  <div class="hero" data-stage>${ids.length?`<button class="turn glass" data-turn aria-label="Turn the figure">${ic('turn')}</button>`:''}</div>
  <div class="nw" data-cap><button class="f" data-a="ex" data-id="${ids[0]||''}" data-cb><span class="nm el" data-cx>${ids[0]?esc(G.byId[ids[0]].name):''}</span><span class="c m n" data-ct>${ids[0]?goal(s.items[0])[0]:''}</span></button><span class="kg"><b data-cw>${ids[0]?goal(s.items[0])[1]:''}</b><span class="c m" data-cu>${ids[0]?goal(s.items[0])[2]:''}</span></span></div>
  <div class="thr" data-thr>${UI.thread(s.items.map(i=>({n:i.sets})))}</div>
  <div class="split pad" data-split><button class="go" data-a="start">${A.S.active?`Continue ${esc(A.S.active.name)}`:`Start ${esc(s.name)}`}</button><button class="go tm" data-a="mins" aria-label="Time, ${s.minutes} minutes">${s.minutes}<span>min</span></button><div class="tl" data-tl hidden></div></div></section>
  <section class="slab st"><div class="wk"><div class="days" data-days>${wk}</div><p class="wl"><b data-w1>${ti===((d.getDay()+6)%7)?'Today':dn[ti]}: ${esc(wd[ti][0])}</b><span class="c m n" data-w2>${wd[ti][1]}</span></p></div>
  <div class="pad" style="padding-top:22px"><div class="row sb" style="padding-bottom:12px"><p class="h2">Energy</p><p class="c m el" data-rn>${R?FRESH[R]+'. ':''}${freshLine(R)}</p></div><div class="nrg" data-ready></div></div>
  <div class="chips"><button class="chip soft" data-a="gym"><span class="el">${esc(A.gym().name)}</span>${ic('down')}</button><button class="chip soft" data-a="pickday" aria-label="Day ${s.ix+1} of ${S.plan.days.length}"><span class="el">Day ${s.ix+1}, ${esc(s.name)}</span>${ic('down')}</button></div>
  <div><div class="hd" style="padding-top:14px"><div><h2 class="h2">${s.items.length} exercises</h2><p class="c m">${done.length?'Done for today, this is next. ':''}${sets} sets${sub?', '+sub:''}</p></div><button class="pl" data-a="addex" data-d="${s.ix}" aria-label="Add exercise">${ic('plus')}</button></div>
  <div class="pad list">${s.items.map((i,k)=>{const e=G.byId[i.id],t=A.target(i.id);return`<div class="r${mate(s.items,k)}"><button data-a="ex" data-id="${i.id}" aria-label="${esc(e.name)}, how to do it">${th(i.id)}</button><button class="f" data-a="ex" data-id="${i.id}"><span style="font-weight:550">${esc(e.name)}</span><span class="row" style="gap:9px">${pips(i.sets)}<span class="c m n" style="padding-top:3px">${i.range[0]} to ${i.range[1]}${e.time?' s':''}</span></span></button><button class="v" data-a="ex" data-id="${i.id}" tabindex="-1"><span class="big n" data-load="${i.id}">${load(e,t)}</span>${unitOf(e)||t.kind==='weight'||t.kind==='back'?`<br><span class="c m">${t.kind==='weight'?`<span style="color:var(--tone);font-weight:600">more</span> `:t.kind==='back'?'a step back ':''}${unitOf(e)}</span>`:''}</button><button class="ib end" data-a="swapday" data-d="${s.ix}" data-id="${s.swapped.some(x=>x[1]===i.id)?s.swapped.find(x=>x[1]===i.id)[0]:i.id}" aria-label="Swap ${esc(e.name)}">${ic('swap')}</button></div>`}).join('')}</div></div>
  ${pr.length||ins.length?`<div style="padding:26px 12px 0"><div class="night" style="padding:20px 8px 8px"><h2 class="h2" style="padding:0 12px 6px">Worth a look</h2><div class="list" style="padding:0 12px">${pr.map(p=>`<button class="r" data-a="tab" data-t="plan"><span class="f"><span class="w">${esc(p.t)}</span><br><span class="c m">${esc(p.s)}</span></span>${ic('right')}</button>`).join('')}${ins.map((n,i)=>`<button class="r" data-a="ins" data-i="${i}"><span class="f"><span class="w">${esc(n.t)}</span><br><span class="c m">${esc(n.s)}</span></span>${ic('right')}</button>`).join('')}</div></div></div>`:''}
  <div class="row pad sb" style="padding-top:18px"><button class="t" data-a="empty">Empty workout</button>${S.sample?'<button class="t c m" data-a="sample">Sample training. Clear it</button>':''}</div></section>`;
  if(!ids.length){UI.setStage($('[data-stage]',v),{acts:{},at:[0,.13,1,.38],zoom:.86});return}
  const cap=(i,dir)=>{const e=G.byId[ids[i]],g=goal(s.items[i]);UI.slip($('[data-cx]',v),e.name,dir);UI.slip($('[data-ct]',v),g[0],dir);UI.num($('[data-cw]',v),g[1]);$('[data-cu]',v).textContent=g[2];$('[data-cb]',v).dataset.id=ids[i];$$('.tk u',v).forEach((u,k)=>{u.className=k<i?'was':k===i?'on':''})};
  const q=scrub($('[data-thr]',v),{n:ids.length,at:0,stops:parts(s.items.map(i=>i.sets),9),bead:false,move:root.Glass.wave($('[data-thr]',v)),label:'Exercises of today',say:i=>`${G.byId[ids[i]].name}, ${i+1} of ${ids.length}`,grab:()=>Fig.ahead(ids.map(id=>UI.figId(G.byId[id]))),pass(i,dir){cap(i,dir);UI.Main.jump(i,110)},set:i=>UI.Main.jump(i),always:1});cap(0,1);
  UI.setStage($('[data-stage]',v),{cycle:ids,fit:[-9,-4],zoom:1.02,home:1,on(id,i){if(q.down)return;cap(i,1);q.go(i)}});
  // the week: move along it to see every day
  let wt=0;const days=(i,dir)=>{UI.slip($('[data-w1]',v),`${i===ti?'Today':dn[i]}: ${wd[i][0]}`,dir);UI.slip($('[data-w2]',v),wd[i][1],dir);$$('[data-days]>div',v).forEach((x,k)=>x.classList.toggle('see',k===i&&i!==ti))};
  const dq=scrub($('[data-days]',v),{n:7,at:ti,stops:even(7),bead:false,label:'Days of this week',say:i=>`${dn[i]}: ${wd[i].join(', ')}`,pass(i,dir){clearTimeout(wt);days(i,dir)},end(i){clearTimeout(wt);if(i!==ti)wt=setTimeout(()=>{if(dq.el.isConnected&&!dq.down){dq.go(ti);days(ti,1)}},3200)},always:1});
  // energy: five steps on one coloured line
  const en=$('[data-ready]',v),paint=n=>{en.dataset.e=n;UI.slip($('[data-rn]',v),FRESH[n]+'. '+freshLine(n),1)};en.dataset.e=R||0;en.innerHTML='<div class="nt">'+'<i></i>'.repeat(5)+'</div>';
  scrub(en,{n:5,at:R?R-1:-1,stops:even(5),bw:58,bh:36,label:'Energy today',say:i=>FRESH[i+1],pass:i=>paint(i+1),set(i){S.ready[today]=i+1;A.save();paint(i+1);fresh()}});
  const fresh=()=>{const x=A.session();if(x)$$('[data-load]',v).forEach(b=>{const e=G.byId[b.dataset.load];if(e)UI.num(b,load(e,A.target(e.id)))})};
  // time: hold the minutes and the whole bar becomes a line of time. The sets that matter least drop out first.
  const full=A.minutes(S.plan.days[S.nextDay].items),T=[];for(let m=15;m<full;m+=5)T.push(m);T.push(full);const was=()=>{const m=S.mins||full;let b=T.length-1;T.forEach((x,i)=>{if(Math.abs(x-m)<Math.abs(T[b]-m))b=i});return b};
  hold($('[data-a=mins]',v),()=>{const L=$('[data-tl]',v),sp=$('[data-split]',v);L.hidden=false;L.innerHTML=`<div class="tt">${T.map((m,i)=>`<i class="${i%3===0||i===T.length-1?'k':''}"></i>`).join('')}</div>`;sp.classList.add('open');const at=was(),x=scrub(L,{n:T.length,at,stops:W=>T.map((_,i)=>24+i*(W-48)/Math.max(1,T.length-1)),bw:38,bh:44,grab(){$('[data-cu]',v).textContent='min'},label:'Time today',say:i=>T[i]+' minutes',pass(i,dir){const keep=S.mins;S.mins=i===T.length-1?0:T[i];const n=A.session();S.mins=keep;UI.slip($('[data-cx]',v),n.cut?`${n.cut} sets less`:'The whole workout',dir);UI.slip($('[data-ct]',v),`${n.items.reduce((a,b)=>a+b.sets,0)} sets`,dir);UI.num($('[data-cw]',v),String(T[i]));$('[data-cu]',v).textContent='min'},always:1,
      end(i,tap,off){sp.classList.remove('open');setTimeout(()=>{L.hidden=true},320);if(off){cap(q.at,1);return}S.mins=i===T.length-1?0:T[i];A.save();setTimeout(()=>root.Main.keep(),340)}});return x});
};

// ---------- Plan ----------
const FRONT=['chest','frontDelt','abs','quads','biceps'],BACK=['lats','upperBack','rearDelt','traps','lowerBack','glutes','hams','triceps','calves'];
function look(d){const a={};d.items.forEach(i=>{const e=G.byId[i.id];for(const m in e.m)a[m]=(a[m]||0)+e.m[m]*i.sets});const mx=Math.max(1,...Object.values(a)),o={};let f=0,b=0;for(const m in a){const k=a[m]/mx;if(k>.16)o[m]=Math.min(.95,.10+k*.85);if(FRONT.includes(m))f+=k;if(BACK.includes(m))b+=k}return{acts:o,yaw:b>f*1.15?152:-24,fit:[14,-10],zoom:.93}}
V.plan=v=>{const S=A.S,P=S.plan;if(!P)return V.today(v);const W=A.weekly(P.days),pr=A.proposals(),tot=P.days.reduce((n,d)=>n+d.items.reduce((a,i)=>a+i.sets,0),0);if(st.day===null||st.day>=P.days.length)st.day=Math.min(S.nextDay,P.days.length-1);
  const ms=Object.keys(G.muscles).filter(m=>P.targets[m]>=4||W.all[m]>=4).sort((a,b)=>P.targets[b]-P.targets[a]||W.all[b]-W.all[a]),mx=Math.max(...ms.map(m=>Math.max(W.all[m],P.targets[m])))*1.05,wn=E.WEEKS[S.week-1];
  v.innerHTML=`<section class="room"><header class="top">${ver()}<div class="f"><h1 class="h el" style="${UI.head(P.split,162)}">${esc(P.split)}</h1><p class="c m n">${P.days.length} days, ${tot} sets</p></div><button class="gb glass" data-a="library" aria-label="All exercises">${ic('search')}</button>${ava()}</header>
  <div class="hero" data-stage></div><div class="glass tw">${tabs('day',P.days.map((d,i)=>[i,P.days.some((o,j)=>j!==i&&o.name.split(' & ')[0]===d.name.split(' & ')[0])?d.name:d.name.split(' & ')[0]]),st.day,'tab')}</div><div class="stats glass" style="margin-top:10px;padding:11px 4px" data-ds></div></section>
  <section class="slab st"><div data-day></div>
  ${pr.length?`<div style="padding:26px 12px 0"><div class="night" style="padding:20px 20px 8px"><h2 class="h2">Suggested changes</h2><div class="list">${pr.map(p=>`<div class="r"><span class="f"><span class="w">${esc(p.t)}</span><br><span class="c m">${esc(p.s)}</span></span><button class="chip" style="background:rgba(255,250,242,.92);color:#12333e;height:36px" data-a="accept" data-id="${p.id}">Accept</button></div>`).join('')}</div></div></div>`:''}
  <div style="padding-top:28px"><div class="hd"><div><h2 class="h2" data-b1>${S.deload?'Lighter week':`Week ${S.week} of 6`}</h2><p class="c m" data-b2>${wn.t}, stop ${wn.rir} rep${wn.rir===1?'':'s'} short on big lifts</p></div><button class="pl" data-a="block" aria-label="Six week block">${ic('info')}</button></div><div class="pad"><div class="blk" data-blk>${E.WEEKS.map((w,i)=>`<u class="${i+1<S.week?'past':i+1===S.week?'now':''}"><i style="height:${100-w.rir*24}%"></i></u>`).join('')}</div></div></div>
  <div><div class="hd" style="padding-top:30px"><div><h2 class="h2">Sets a week</h2><p class="c m">The notch marks your target</p></div><button class="pl" data-a="study" data-id="volume" aria-label="Why these targets">${ic('info')}</button></div><div class="pad">${ms.map(m=>mbar(m,W.all[m],P.targets[m],mx)).join('')}</div></div>
  <div class="pad list" style="padding-top:22px"><button class="r" data-a="how"><span class="pl">${ic('plan')}</span><span class="f">How this plan was made</span>${ic('right')}</button><button class="r" data-a="splits"><span class="pl">${ic('swap')}</span><span class="f">Other ways to split your week</span><span class="m v">${P.options.length}</span>${ic('right')}</button><button class="r" data-a="redo"><span class="pl">${ic('user')}</span><span class="f">Goal, days, focus, equipment, pain</span>${ic('right')}</button></div></section>`;
  let bt=0;const bw=(i,dir)=>{const w=E.WEEKS[i];UI.slip($('[data-b1]',v),`Week ${i+1} of 6`,dir);UI.slip($('[data-b2]',v),`${w.t}, stop ${w.rir} rep${w.rir===1?'':'s'} short on big lifts`,dir);$$('[data-blk] u',v).forEach((u,k)=>u.classList.toggle('see',k===i))},b0=S.week-1;
  const bq=scrub($('[data-blk]',v),{n:6,at:b0,stops:even(6),bead:false,move:root.Glass.wave($('[data-blk]',v),{sel:'u',rest:0,top:.15,side:.09,wide:14}),label:'Six week block',say:i=>`Week ${i+1}, ${E.WEEKS[i].t}, ${E.WEEKS[i].rir} left`,pass:bw,end(i){clearTimeout(bt);if(i!==b0)bt=setTimeout(()=>{if(bq.el.isConnected&&!bq.down){bq.go(b0);bw(b0,1);$$('[data-blk] u',v).forEach(u=>u.classList.remove('see'))}},3200)},always:1});
  day(v);const tb=$('[data-seg=day]',v),tc=$('[aria-selected=true]',tb);if(tc)tb.scrollLeft=Math.max(0,tc.offsetLeft-tb.clientWidth/2+tc.offsetWidth/2);const ends=()=>{const r=tb.scrollWidth-tb.clientWidth;tb.classList.toggle('fl',tb.scrollLeft>6);tb.classList.toggle('fr',tb.scrollLeft<r-6)};tb.addEventListener('scroll',ends,{passive:true});ends();tb.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;st.day=+b.dataset.v;$$('[data-seg=day] button',v).forEach(x=>x.setAttribute('aria-selected',x===b));day(v,1);if(tb.scrollTo)tb.scrollTo({left:Math.max(0,b.offsetLeft-tb.clientWidth/2+b.offsetWidth/2),behavior:'smooth'})})};
function day(v,an){const di=st.day,d=A.S.plan.days[di],box=$('[data-day]',v);if(!d||!box)return;box.className=an?'in':'';room('plan',d.name);const sg=$('[data-stage]',v);if(sg)UI.setStage(sg,look(d));const ds=$('[data-ds]',v);if(ds)ds.innerHTML=[[d.items.length,'exercises'],[d.items.reduce((n,i)=>n+i.sets,0),'sets'],[A.minutes(d.items),'minutes']].map(([a,b])=>`<div><b>${a}</b><span class="c m">${b}</span></div>`).join('');
  box.innerHTML=`<div class="hd"><h2 class="h2">${esc(d.name)}${di===A.S.nextDay?' <span class="chg" style="vertical-align:3px">next</span>':''}</h2><span class="row" style="gap:8px"><button class="pl" data-a="dayopt" data-d="${di}" aria-label="Day options">${ic('more')}</button><button class="pl" data-a="addex" data-d="${di}" aria-label="Add exercise">${ic('plus')}</button></span></div><div class="pad list">${d.items.map((i,k)=>{const e=G.byId[i.id],t=A.target(i.id);return`<div class="r${mate(d.items,k)}"><button data-a="ex" data-id="${i.id}" aria-label="${esc(e.name)}, how to do it">${th(i.id)}</button><button class="f" data-a="item" data-d="${di}" data-id="${i.id}"><span style="font-weight:550">${esc(e.name)}</span><br><span class="c m n">${i.range[0]} to ${i.range[1]}${e.time?' s':' reps'}${e.time?'':', '+A.loadText(e,t.w)}</span></button><span class="stp"><button data-a="less" data-d="${di}" data-id="${i.id}" aria-label="One set less">${ic('minus')}</button><b aria-label="${i.sets} sets">${i.sets}</b><button data-a="moreset" data-d="${di}" data-id="${i.id}" aria-label="One set more">${ic('plus')}</button></span></div>`}).join('')||'<p class="m c" style="padding:12px 0">No exercises yet.</p>'}</div><div class="pad"><button class="t" data-a="newday">New day</button></div>`;UI.thumbs()}

// ---------- Progress: one page, the tabs on top jump to a part ----------
const PARTS=[['muscles','Muscles'],['lifts','Strength'],['body','Body'],['log','History']];
const WK=8;
V.progress=v=>{const S=A.S,nd=S.plan?S.plan.days.length:3,mo=A.monday(A.dayKey()),T=S.plan?S.plan.targets:{},weeks=Array.from({length:WK},(_,i)=>{const a=A.addDays(mo,(i-WK+1)*7),b=A.addDays(a,7),L=S.log.filter(w=>w.date>=a&&w.date<b),t=L.reduce((x,w)=>{const q=A.totals(w);x.s+=q.sets;x.v+=q.vol;return x},{s:0,v:0}),m=A.muscleSets(L),acts={};for(const k in m){const z=m[k]/(T[k]||6);if(z>.12)acts[k]=Math.min(.95,.12+z*.70)}return{a,L,s:t.s,v:t.v,acts,m,best:L.reduce((n,w)=>n+w.prs.length,0)}}),mx=Math.max(1,...weeks.map(w=>w.v)),ms=muscles();room('progress',S.deload?'Rest':'Week '+S.week);
  const name=i=>i===WK-1?'This week':i===WK-2?'Last week':`${UI.day(weeks[i].a)} to ${UI.day(A.addDays(weeks[i].a,6))}`,w0=weeks[WK-1];
  v.innerHTML=`<section class="room pg"><header class="top">${ver()}<div class="f"><h1 class="h">Progress</h1></div>${ava()}</header><div class="hero" data-stage><button class="turn glass" data-turn aria-label="Turn the figure">${ic('turn')}</button></div>
  <div class="nw"><div class="f"><span class="nm el" data-p1>${name(WK-1)}</span><span class="c m n" data-p2></span></div><span class="kg"><b data-p3>${U.big(w0.v)}</b><span class="c m">${U.unit()} moved</span></span></div>
  <div class="thr wv" data-thr><div class="wvs">${weeks.map(w=>`<u><i style="height:${Math.max(8,w.v/mx*100).toFixed(0)}%"></i></u>`).join('')}</div></div></section>
  <section class="slab" style="padding-top:12px"><div class="stick">${tabs('prog',PARTS,'muscles','tab')}</div><div class="s3"></div>${PARTS.map(([k])=>`<section data-p="${k}"></section><div class="s4"></div>`).join('')}${S.sample?'<div class="pad"><button class="t c m" data-a="sample">Sample training. Clear it</button></div>':''}</section>`;
  const line2=w=>`${w.L.length} of ${nd} workouts, ${w.s} sets${w.best?`, ${w.best} best${w.best>1?'s':''}`:''}`,go=(i,dir)=>{const w=weeks[i];UI.slip($('[data-p1]',v),name(i),dir);UI.slip($('[data-p2]',v),line2(w),dir);UI.num($('[data-p3]',v),U.big(w.v));$$('.wvs u',v).forEach((u,k)=>u.className=k===i?'on':'');UI.setActs(w.acts)};
  const O={acts:w0.acts,spin:0,yaw:-22,fit:[8,-6],zoom:.95};UI.setStage($('[data-stage]',v),O);
  scrub($('[data-thr]',v),{n:WK,at:WK-1,stops:even(WK),bead:false,move:root.Glass.wave($('[data-thr]',v),{sel:'.wvs u',kid:'i',rest:0,top:.2,side:.16,wide:14}),label:'Weeks',say:i=>`${name(i)}, ${line2(weeks[i])}`,read:i=>[name(i),`${line2(weeks[i])}, ${U.big(weeks[i].v)} ${U.unit()}`],pass:go});
  $('[data-p2]',v).textContent=line2(w0);$$('.wvs u',v)[WK-1].className='on';
  for(const[k]of PARTS)P[k]($(`[data-p=${k}]`,v),ms);const bar=$('.tabs',v),slab=$('.slab',v);let mute=0;const top=p=>slab.offsetTop+p.offsetTop-$('.stick',v).clientHeight-70;bar.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;mute=performance.now()+700;mark(b.dataset.v);v.scrollTo({top:Math.max(0,top($(`[data-p=${b.dataset.v}]`,v))),behavior:'smooth'})};
  const mark=k=>$$('button',bar).forEach(x=>x.setAttribute('aria-selected',x.dataset.v===k));v.onscroll=()=>{if(performance.now()<mute)return;let c='muscles';for(const[k]of PARTS){const p=$(`[data-p=${k}]`,v);if(p&&top(p)<v.scrollTop+v.clientHeight*.30)c=k}if(v.scrollTop+v.clientHeight>=v.scrollHeight-4)c='log';mark(c)}};
function muscles(){const S=A.S,a=A.muscleSets(A.since(7)),T=S.plan?S.plan.targets:{},ms=Object.keys(G.muscles).filter(m=>T[m]>=4).sort((x,y)=>T[y]-T[x]||a[y]-a[x]),mx=Math.max(8,...ms.map(m=>Math.max(a[m],T[m]||0)))*1.05,acts={};for(const m in a){const k=a[m]/(T[m]||6);if(k>.12)acts[m]=Math.min(.95,.12+k*.70)}return{a,T,ms,mx,acts}}
const P={
 muscles(p,o=muscles()){const hit=o.ms.filter(m=>o.a[m]>=o.T[m]).length;p.innerHTML=`<div class="hd"><div><h2 class="h2">Sets in 7 days</h2><p class="c m">${hit} of ${o.ms.length} muscles at their target</p></div><button class="pl" data-a="study" data-id="volume" aria-label="Why these targets">${ic('info')}</button></div><div class="pad">${o.ms.map(m=>mbar(m,o.a[m],o.T[m]||4,o.mx)).join('')}</div>`},
 lifts(p){const S=A.S,ids=[...new Set(S.log.flatMap(w=>w.items.map(i=>i.id)))].filter(id=>G.byId[id]);if(!ids.length){p.innerHTML='<div class="hd"><h2 class="h2">Strength</h2></div><p class="pad m c">Your lines start here after two sessions.</p>';return}
  const n=id=>A.curve(id).length,L=ids.sort((x,y)=>n(y)-n(x)||(G.byId[x].type==='compound'?-1:1));const few=L.slice(0,st.more?99:6);if(st.lift===undefined||(st.lift&&!ids.includes(st.lift)))st.lift=few[0];
  p.innerHTML=`<div class="hd"><div><h2 class="h2">Strength</h2><p class="c m">What you could lift once</p></div></div><div class="fold">${few.map(id=>{const t=A.trendOf(id),r=A.records(id),e=G.byId[id],on=id===st.lift;return`<div class="acc${on?' on night':''}" data-acc="${id}"><i class="abg night"></i><button class="r" data-lift="${id}" aria-expanded="${on}">${th(id)}<span class="f"><span class="nm2">${esc(e.name)}</span><span class="c m n">${e.time?`${r.r} s`:'Best '+A.setText(e,{w:r.w,r:r.r})}</span></span><span class="sp">${UI.spark(A.curve(id).slice(-10))}${t===null?'':`<span class="chg ${t<-.002?'dn':t<.002?'flat':''}">${pct(t)}</span>`}</span></button><button class="ib axo" data-a="ex" data-id="${id}" aria-label="Open ${esc(e.name)}">${ic('right')}</button><div class="ax ch"></div></div>`}).join('')}</div>${L.length>6?`<div class="pad"><button class="t" data-more>${st.more?'Show less':`All ${L.length} exercises`}</button></div>`:''}`;
  const items=$$('.acc',p),o=items.find(x=>x.dataset.acc===st.lift);if(o)graph(o);
  p.onclick=e=>{const b=e.target.closest('[data-lift]');if(b){const x=b.parentNode,v=p.closest('.view')||$('#view'),below=[...$$('.fold~*',p)];let q=p;while(q=q.nextElementSibling)below.push(q);const n=root.Fold.turn(items,x,{fill:graph,view:v,below});st.lift=n?n.dataset.acc:null}if(e.target.closest('[data-more]')){st.more=!st.more;P.lifts(p)}}},
 body(p){const S=A.S,w=S.weights,t=A.weightTrend(),M=S.measures[S.measures.length-1],O=S.measures[0];const sm=w.map((x,i)=>{const L=w.slice(Math.max(0,i-4),i+1);return{d:x.d,v:A.sum(L.map(y=>y.v))/L.length}});const f=kg()?1:LB;
  p.innerHTML=`<div class="hd"><h2 class="h2">Body weight</h2><button class="pl" data-a="weigh" aria-label="Add weight">${ic('plus')}</button></div><div style="padding:0 12px"><div class="plate ch" style="padding:18px 18px 16px" data-c></div></div><div class="s3"></div><div class="hd"><h2 class="h2">Measures</h2><button class="pl" data-a="measure" aria-label="Add measures">${ic('plus')}</button></div>${M?`<div style="padding:0 12px"><div class="plate stats" style="margin:0;padding:18px 4px">${[['chest','Chest'],['arm','Arm'],['waist','Waist'],['thigh','Thigh']].map(([k,n])=>{const q=O!==M&&O[k]&&M[k]?M[k]-O[k]:null;return`<div><span class="c m">${n}</span><b>${M[k]||'–'}</b>${q===null?'<span class="c m">cm</span>':`<span class="chg ${Math.abs(q)<.05?'flat':''}" style="height:20px;padding:0 7px;font-size:12px;margin-top:4px">${q>=0?'+':'−'}${Math.abs(q).toFixed(1)}</span>`}</div>`}).join('')}</div></div>`:'<p class="pad m c">Once a month is enough.</p>'}`;
  UI.line($('[data-c]',p),sm.map(x=>({d:x.d,v:x.v*f})),{dots:w.map(x=>({d:x.d,v:x.v*f})),unit:U.unit(),fmt:x=>x.toFixed(1),label:'Body weight',inset:60,note:t===null?'':Math.abs(t)<.08?'steady':`${t>0?'+':'−'}${Math.abs(t*f).toFixed(1)} a week`,empty:'Add two weigh-ins to see your line.'})},
 log(p){const S=A.S,d=new Date();d.setDate(1);d.setMonth(d.getMonth()+st.cal);const y=d.getFullYear(),m=d.getMonth(),n=new Date(y,m+1,0).getDate(),off=(d.getDay()+6)%7,by={};S.log.forEach(w=>(by[w.date]=by[w.date]||[]).push(w));const key=k=>A.dayKey(new Date(y,m,k)),L=S.log.slice().reverse(),vol=w=>A.totals(w).vol,top=Math.max(1,...S.log.map(vol));
  const mo=A.monday(A.dayKey()),W=Array.from({length:8},(_,i)=>{const a=A.addDays(mo,(i-7)*7),b=A.addDays(a,7),q=S.log.filter(w=>w.date>=a&&w.date<b);return{a,v:A.sum(q.map(vol)),n:q.length}}),wm=Math.max(1,...W.map(x=>x.v))*1.04;
  p.innerHTML=`<div class="hd"><div><h2 class="h2">History</h2><p class="c m" data-wl>${U.big(W[7].v)} ${U.unit()} this week</p></div></div><div class="pad cols" style="--ht:104px" data-w8>${W.map((x,i)=>`<button data-i="${i}" class="${i===7?'now':''}" aria-label="Week of ${UI.day(x.a)}: ${U.big(x.v)} ${U.unit()}"><u><i style="height:${(x.v/wm*100).toFixed(1)}%"></i></u>${i===7?'Now':i&&x.a.slice(5,7)===W[i-1].a.slice(5,7)?+x.a.slice(8):UI.day(x.a)}</button>`).join('')}</div><div class="s3"></div>
  <div class="hd"><h2 class="w" style="font-size:17px">${d.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h2><span class="row" style="gap:0;margin-right:-11px"><button class="ib" data-cal="-1" aria-label="Month before">${ic('left')}</button><button class="ib" data-cal="1" ${st.cal>=0?'disabled':''} aria-label="Month after">${ic('right')}</button></span></div><div class="cal">${[...'MTWTFSS'].map(x=>`<span>${x}</span>`).join('')}${'<i></i>'.repeat(off)}${Array.from({length:n},(_,i)=>{const k=key(i+1),w=by[k];return w?`<button class="${k===A.dayKey()?'td':''}" data-a="wk" data-id="${w[w.length-1].id}" aria-label="${esc(w[0].name)} on ${i+1}"><b style="--v:${(vol(w[w.length-1])/top).toFixed(2)}">${i+1}</b></button>`:`<i class="${k===A.dayKey()?'td':''}">${i+1}</i>`}).join('')}</div><div class="s2"></div><div class="pad list">${L.slice(0,st.all?999:8).map(w=>{const t=A.totals(w),q=A.dateOf(w.date);return`<button class="r" data-a="wk" data-id="${w.id}"><span class="dt"><b class="n">${q.getDate()}</b><span>${q.toLocaleDateString('en-GB',{month:'short'})}</span></span><span class="f"><span style="font-weight:550">${esc(w.name)}</span>${w.prs.length?` <span class="chg" style="height:20px;padding:0 7px;font-size:12px;vertical-align:1px">${w.prs.length} best${w.prs.length>1?'s':''}</span>`:''}<br><span class="c m n">${w.dur} min, ${t.sets} sets</span></span><span class="v"><span class="big">${U.big(t.vol)}</span><br><span class="c m">${U.unit()}</span></span></button>`}).join('')||'<p class="m c" style="padding-top:12px">Nothing yet.</p>'}</div>${L.length>8&&!st.all?`<div class="pad"><button class="t" data-all>All ${L.length} workouts</button></div>`:''}`;
  p.onclick=e=>{const b=e.target.closest('[data-cal]');if(b){st.cal+=+b.dataset.cal;P.log(p)}if(e.target.closest('[data-all]')){st.all=1;P.log(p)}const c=e.target.closest('[data-w8] [data-i]');if(c){const x=W[+c.dataset.i];$('[data-wl]',p).textContent=`${U.big(x.v)} ${U.unit()} in ${x.n} workout${x.n===1?'':'s'}, week of ${UI.day(x.a)}`;$$('[data-w8] [data-i]',p).forEach(z=>z.classList.toggle('now',z===c))}}}};
const pct=t=>`${t>=0?'+':'−'}${Math.abs(t*100).toFixed(1)}%`;
function graph(x){const id=x.dataset.acc,e=G.byId[id],c=A.curve(id),t=A.trendOf(id),f=e.time||kg()?1:LB;UI.line($('.ax',x),c.map(q=>({d:q.d,v:q.v*f})),{unit:e.time?'seconds':`${U.unit()} estimated max`,fmt:q=>e.time?Math.round(q):q.toFixed(1),label:e.name,inset:52,h:190,note:t===null?'':pct(t)})}

// ---------- Food: what is left, what you ate, and the next thing to add, all here ----------
const P2=root.Pantry;
V.food=v=>{const S=A.S,N=S.plan?S.plan.nutrition:E.nutrition(S.profile),t0=A.dayKey(),days=Array.from({length:7},(_,i)=>{const d=A.addDays(t0,i-6);return{d,...A.foodToday(d)}}),k=days[6-st.food].d,D=days[6-st.food],mx=Math.max(N.kcal*1.1,...days.map(x=>x.kcal));room('food','');
  v.innerHTML=`<section class="room fd" style="height:auto;min-height:0"><header class="top">${ver()}<div class="f"><h1 class="h">Food</h1><p class="c m" data-fd>${UI.nice(k)}</p></div>${ava()}</header>
  <div class="vs glass" data-vs></div>
  <div class="stats glass mac">${[['Protein',1],['Carbs',2],['Fat',3]].map(([n,q])=>`<div class="q${q}"><span class="c m">${n}</span><span class="n"><b data-m${q}></b><span class="c m" data-g${q}></span></span><span class="kb"><i data-k${q} style="width:0%"></i></span></div>`).join('')}</div>
  <div class="thr wv" data-thr style="margin-top:12px"><div class="wvs fdw">${days.map(x=>`<u><i style="height:${Math.max(6,x.kcal/mx*100).toFixed(1)}%"></i><span>${'MTWTFSS'[(A.dateOf(x.d).getDay()+6)%7]}</span></u>`).join('')}<b class="goal" style="bottom:${(20+44*N.kcal/mx).toFixed(0)}px"></b></div></div></section>
  <section class="slab st"><div class="pad" style="position:relative"><div class="row" data-fr style="gap:8px"><label class="srch f">${ic('search')}<input class="fi" type="search" id="fq" placeholder="Food or brand" aria-label="Search a food or a brand" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" value="${esc(st.q)}"></label><button class="pl fbt" data-a="scan" data-k="${k}" aria-label="Scan a barcode or a nutrition table">${ic('code')}</button><button class="pl fbt" data-a="addfood" data-k="${k}" aria-label="Type in your own food">${ic('plus')}</button></div><div class="qk" data-fl></div><div data-fo></div></div>
  ${D.list.length?`<div><div class="hd" style="padding-top:20px"><h2 class="h2">Eaten</h2><span class="chg flat">${D.kcal.toLocaleString('en-US')} kcal</span></div><div class="pad list">${D.list.map((f,i)=>`<div class="r"><button class="f rb" ${f.n==='Whole day'?'disabled':`data-a="eatfood" data-k="${k}" data-i="${i}" aria-label="Change ${esc(f.n)}, ${f.kcal} kcal"`}><span class="f"><span class="el" style="font-weight:550">${esc(f.n)}</span><span class="c m n el">${esc([f.b,f.q,Math.round(f.p)+' g protein'].filter(Boolean).join(', '))}</span></span><span class="v"><span class="big">${f.kcal}</span></span></button><button class="ib end" data-a="rmfood" data-k="${k}" data-i="${i}" aria-label="Remove ${esc(f.n)}">${ic('x')}</button></div>`).join('')}</div></div>`:''}
  <div class="pad row sb" style="padding-top:22px"><span class="m">On average this week</span><span class="big n">${Math.round(A.sum(days.map(x=>x.kcal))/Math.max(1,days.filter(x=>x.kcal).length)).toLocaleString('en-US')} <span class="c m">kcal a day</span></span></div>
  <div style="padding:28px 12px 0"><div class="night" style="padding:8px 20px"><div class="list"><button class="r" data-a="study" data-id="deficit"><span class="f"><span class="w">You burn about ${N.tdee.toLocaleString('en-US')} kcal a day</span><br><span class="c m">${N.diff<0?`${Math.abs(N.diff)} under that still builds muscle`:N.diff>0?`${N.diff} over that adds muscle without much fat`:'You eat just that'}</span></span>${ic('right')}</button><button class="r" data-a="study" data-id="protein"><span class="f"><span class="w">${N.protein} g protein</span><br><span class="c m">About ${(N.protein/S.profile.weight).toFixed(1)} g for each kg you weigh</span></span>${ic('right')}</button></div></div></div></section>`;
  const vs=UI.vessel($('[data-vs]',v),v._vs);v._vs=vs;
  // the glass and the three bars show a day, or that day with a portion you are still holding
  const paint=(D,x,dir)=>{const add=x||{kcal:0,p:0,c:0,f:0},q={kcal:D.kcal+add.kcal,p:D.p+add.p,c:D.c+add.c,f:D.f+add.f},left=N.kcal-q.kcal;vs.set([q.c*4,q.p*4,q.f*9].map(y=>y/N.kcal),Math.abs(left).toLocaleString('en-US'),left>=0?'kcal left':'kcal over',`of ${N.kcal.toLocaleString('en-US')}`);
    [[1,q.p,N.protein],[2,q.c,N.carbs],[3,q.f,N.fat]].forEach(([i,a,b])=>{UI.num($(`[data-m${i}]`,v),Math.round(a));$(`[data-g${i}]`,v).textContent=` / ${b} g`;$(`[data-k${i}]`,v).style.width=Math.min(100,a/b*100).toFixed(1)+'%'})};paint(D);
  scrub($('[data-thr]',v),{n:7,at:6-st.food,stops:even(7),bead:false,move:root.Glass.wave($('[data-thr]',v),{sel:'.wvs u',kid:'i',rest:0,top:.2,side:.14,wide:14}),label:'Seven days',say:i=>`${UI.nice(days[i].d)}, ${days[i].kcal} kcal`,read:i=>[UI.nice(days[i].d),`${days[i].kcal.toLocaleString('en-US')} of ${N.kcal.toLocaleString('en-US')} kcal`],pass(i,dir){paint(days[i]);UI.slip($('[data-fd]',v),UI.nice(days[i].d),dir);$$('.fdw u',v).forEach((u,j)=>u.classList.toggle('on',j===i))},set(i){st.food=6-i;setTimeout(()=>{if(v.isConnected)root.Main.keep()},420)}});$$('.fdw u',v)[6-st.food].classList.add('on');
  // ---- finding something: your own foods at once, the open database as soon as you stop typing
  const fl=$('[data-fl]',v),fo=$('[data-fo]',v),fq=$('#fq',v);let job=null,tm=0;
  const own=q=>{const W=P2.words(q);return P2.usual().filter(f=>{const t=P2.words(f.n+' '+(f.b||'')).join(' ');return W.every(w=>t.includes(w))})},mk=(e,F)=>F?{e:P2.entry(F,P2.first(F)),F,a:P2.first(F),db:1}:Object.assign({e},P2.fromEntry(e));
  const OFF='<a href="https://world.openfoodfacts.org" target="_blank" rel="noopener noreferrer">Open Food Facts</a>';
  const row=(x,i)=>{const f=x.e,c=x.db?P2.check(x.F):{odd:'',miss:[]},bad=c.odd||c.miss.length;return`<div class="r fr"><button class="f rb" data-open="${i}" aria-label="${esc(f.n)}, choose how much"><span class="f"><span class="el" style="font-weight:550">${esc(f.n)}</span><span class="c m n el">${esc([f.b,f.q].filter(Boolean).join(', '))}${bad?`, <span class="wa">${c.odd?'check the numbers':'numbers missing'}</span>`:`, ${Math.round(f.p)} g protein`}</span></span><span class="v big">${f.kcal}</span></button><button class="pl" data-add="${i}" aria-label="Add ${esc(f.n)}, ${esc(f.q||'one portion')}, ${f.kcal} kcal">${ic('plus')}</button></div>`};
  const list=()=>{const q=st.q,O=own(q).slice(0,q?4:10).map(e=>mk(e)),on=q&&st.hq===q,H=on?(st.hits||[]).filter(F=>!O.some(o=>o.F&&(P2.same(o.F.code,F.code)))).map(F=>mk(null,F)):[],L=fl._l=O.concat(H);fl.className=q?'list':'qk';
    fl.innerHTML=q?L.map(row).join('')+(on||!st.hw?'':'<div class="r fr sk" aria-hidden="true"><span class="f"><i></i><i></i></span></div>'.repeat(O.length?2:4)):L.map((x,i)=>`<button data-add="${i}" aria-label="Add ${esc(x.e.n)}, ${esc(x.e.q||'')}, ${x.e.kcal} kcal"><span class="el">${esc(x.e.n)}</span><span class="c m n">${x.e.kcal} kcal</span></button>`).join('');
    const say=!q?'':st.he&&st.hf===q?`<p class="m c">${{offline:'No connection, so only your own foods show here.',busy:'The food database is busy right now.',slow:'The food database takes too long right now.'}[st.he]||'The food database does not answer right now.'}</p><button class="t" data-fx="again">Try again</button>`:on&&!H.length?`<p class="m c">${O.length?'Nothing more in the database.':`Nothing found for “${esc(q)}”.`}</p><button class="t" data-a="scan" data-k="${k}">Scan its barcode</button>${root.FoodUI.can()?`<button class="t" data-a="scan" data-m="label" data-k="${k}">Photograph its label</button>`:''}<button class="t" data-a="addfood" data-k="${k}">Type it in</button>`:'';
    fo.innerHTML=(say?`<div class="row fnd">${say}</div>`:'')+(H.length?`<p class="c m fsrc">Food data from ${OFF}. People enter it by hand, so check numbers that look odd.</p>`:'');arm()};
  const hunt=async()=>{clearTimeout(tm);const q=st.q;if(!q||st.hq===q)return;const code=P2.code(q);if(job)job.abort();const c=job=new AbortController();st.he='';st.hw=1;list();try{const L=code?[await P2.product(code,c.signal)].filter(Boolean):await P2.find(q,c.signal);if(job!==c)return;st.hits=L;st.hq=q}catch(e){if(job!==c||e.code==='stopped')return;st.he=e.code||'server';st.hf=q}st.hw=0;if(v.isConnected&&st.q===q)list()};
  fq.addEventListener('input',e=>{const q=e.target.value.trim();if(q===st.q)return;st.q=q;clearTimeout(tm);if(job){job.abort();job=null}st.he='';const n=/[^\u0000-\u024f]/.test(q)?2:3;st.hw=q.length>=n?1:0;list();if(q.length>=n)tm=setTimeout(hunt,650)});
  fq.addEventListener('keydown',e=>{if(e.key==='Enter'){hunt();e.target.blur()}});
  // the field goes to the top, so the foods have the room above the keyboard. The page is there at once and only its picture glides
  fq.addEventListener('focus',()=>{const r=$('[data-fr]',v),sl=$('.slab',v);sl.classList.add('find');const y0=v.scrollTop,y1=Math.max(0,sl.offsetTop+r.offsetTop+r.parentNode.offsetTop-(parseFloat(getComputedStyle($('.room',v)).paddingTop)||0)-28);if(!(y1>y0+8))return;v.scrollTop=y1;const d=v.scrollTop-y0;if(d>8&&!UI.still()&&sl.animate)[...v.children].forEach(x=>x.animate([{transform:`translate3d(0,${d}px,0)`},{transform:'translate3d(0,0,0)'}],{duration:380,easing:'cubic-bezier(.22,.9,.28,1)'}))});
  const PO=[.25,.5,.75,1,1.25,1.5,1.75,2,2.5,3],sc=(x,m)=>P2.times(x.F,x.a,m);
  const add=(x,m)=>{let F=x.F;if(x.db||F.key)F=P2.keep(F,F.base===100||F.g>0?x.a*m:0);const y=P2.times(F,x.a,m);(S.food[k]=S.food[k]||[]).push(y);st.q='';A.save();root.Main.keep();UI.toast(y.n+' added',{act:'Undo',f:()=>{const L=S.food[k],n=L.indexOf(y);if(n>=0)L.splice(n,1);A.save();root.Main.keep()}})};
  const open=x=>root.Sheets.food(x.F,{k,a:x.a,from:'search'});
  fl.onclick=e=>{const b=e.target.closest('[data-add]'),o=e.target.closest('[data-open]');if(o){open(fl._l[o.dataset.open]);return}if(!b)return;const x=fl._l[b.dataset.add],c=x.db?P2.check(x.F):null;if(c&&(c.odd||c.miss.length))open(x);else add(x,1)};
  fo.onclick=e=>{if(e.target.closest('[data-fx]')){st.hf='';hunt()}};
  const arm=()=>$$('.qk [data-add],[data-open]',v).forEach(b=>{if(b._h||!fl.contains(b))return;b._h=1;hold(b,()=>{const x=fl._l[b.dataset.open||b.dataset.add],L=document.createElement('div'),sz=m=>P2.amount(x.F,x.a*m),pq=m=>`${sz(m)}, ${sc(x,m).kcal} kcal`;L.className='pt glass';if(b.dataset.open){const p=fl.parentNode.getBoundingClientRect(),q=b.getBoundingClientRect();L.style.top=Math.round(q.top-p.top)+'px'}L.innerHTML=`<p><b class="el">${esc(x.e.n)}</b><span class="c m n" data-pq>${esc(pq(1))}</span></p><div class="thr"><div class="tt">${PO.map(x=>`<i class="${x%1?'':'k'}"></i>`).join('')}</div></div>`;fl.parentNode.append(L);const hid=b.dataset.open?b.parentNode:fl;hid.classList.add('held');
    const z=scrub($('.thr',L),{n:PO.length,at:3,stops:W=>PO.map((_,i)=>22+i*(W-44)/(PO.length-1)),bw:30,bh:30,move:root.Glass.wave($('.thr',L),{sel:'.tt i',rest:0,top:.9,wide:26}),label:'How much',say:i=>`${sz(PO[i])}, ${sc(x,PO[i]).kcal} kcal`,pass(i){paint(D,sc(x,PO[i]));UI.slip($('[data-pq]',L),pq(PO[i]),1)},always:1,end(i,tap,off){L.classList.add('out');hid.classList.remove('held');setTimeout(()=>L.remove(),260);if(off){paint(D);return}setTimeout(()=>add(x,PO[i]),200)}});paint(D,sc(x,1));return z})});
  list();if(st.q&&st.hq!==st.q&&st.hw)hunt();
};

root.Screens={V,st,P,day,build};
})(window);

;/* Everything that opens on top: exercise page, reasons and studies, library, swap, food, profile, friends, settings. */
(function(root){
const A=root.App,E=root.Engine,G=root.GYM,U=A.U,{$,$$,esc,ic,th,sheet,closeSheet,menu,toast,tabs,segs,ruler,wireRulers}=root.UI;
const render=()=>root.Main.render(),refresh=()=>root.Main.keep();
const eqName=e=>e.eq.includes('body')?'No equipment':e.eq.map(q=>G.equipment[q]).join(', ');
const kg=()=>A.S.set.units==='kg',LB=2.20462;
const wt=(e,t)=>`${A.setText(e,{w:t.w,r:t.reps})}${e.time||e.bw?'':' '+U.unit()+(e.hand?' each':'')}`;

// ---------- one exercise: movement, next target, records and reasons on one page ----------
function exercise(id){const e=G.byId[id];if(!e)return;const S=A.S,P=S.plan,inPlan=P&&P.days.flatMap(d=>d.items.map(i=>({d,i}))).find(x=>x.i.id===id),t=A.target(id),h=A.hist(id).slice(-6).reverse(),r=A.records(id),mm=Object.entries(e.m).sort((a,b)=>b[1]-a[1]),first=mm.filter(x=>x[1]===1).map(x=>G.muscles[x[0]]),also=mm.filter(x=>x[1]<1).map(x=>G.muscles[x[0]].toLowerCase());let slow=false;
  const me=sheet(`<div class="sroom"><div data-stage style="height:44cqh"></div>
  <div class="row pad sb" style="padding-bottom:18px"><div class="tabs glass" style="margin:0" role="radiogroup" aria-label="View">${[['0','Front'],['90','Side'],['180','Back']].map(([v,n])=>`<button role="radio" aria-checked="false" data-v="${v}">${n}</button>`).join('')}</div><button class="chip glass" data-sp style="height:48px;border-radius:24px">Slow</button></div></div>
  <div class="pad"><h2 class="d l">${esc(e.name)}</h2><p style="margin-top:8px">${first.join(', ')}${also.length?`<span class="m">, with ${also.join(', ')}</span>`:''}</p><p class="c m" style="margin-top:4px">${esc(eqName(e))}</p>
  </div><div style="padding:20px 12px 0"><div class="plate stats" style="margin:0;padding:16px 4px"><div><b>${A.setText(e,{w:t.w,r:t.reps}).replace(' reps','').replace(/\s/g,'\u2009')}</b><span class="c m">${r.n?'next time':'start with'}</span></div><div><b>${r.n?(e.time?r.r+' s':U.max(r.one)):'–'}</b><span class="c m">${e.time?'longest':'estimated max'}</span></div><div><b>${r.n?A.setText(e,{w:r.w,r:r.r}).replace(' reps','').replace(/\s/g,'\u2009'):'–'}</b><span class="c m">best set</span></div></div></div><p class="c m pad" style="margin-top:12px">${esc(t.why)}</p>
  <div class="pad"><h3 class="h2" style="padding:26px 0 6px">How to do it</h3><ol class="list">${e.cues.map((c,i)=>`<li class="r" style="min-height:56px"><span class="num1">${i+1}</span><span class="f">${esc(c)}</span></li>`).join('')}</ol></div>
  ${r.n>1?`<div style="padding:18px 12px 0"><div class="night ch" style="padding:18px 18px 16px" data-c></div></div>`:''}<div class="pad">${r.n?`<h3 class="h2" style="padding:26px 0 6px">Last times</h3><div class="list">${h.map(x=>`<div class="r" style="min-height:50px"><span class="m c" style="width:92px">${UI.nice(x.date)}</span><span class="f n" style="text-align:right;font-weight:500">${x.sets.filter(A.work).map(s=>A.setText(e,s).replace(' reps','')).join(', ')}</span></div>`).join('')}</div>`:''}
  ${r.one&&!e.bw&&!e.time?`<h3 class="h2" style="padding:26px 0 12px">What you could lift</h3><div class="cols lift">${[1,3,5,8,12,20].map((n,i)=>{const w=E.roundTo(E.weightFor(r.one,n),e.inc);return`<div><b class="n">${U.show(w)}</b><u><i style="height:${(w/r.one*100).toFixed(0)}%"></i></u>${n} rep${n>1?'s':''}</div>`}).join('')}</div>`:''}
  ${inPlan?`<div class="s4"></div><h3 class="h2">Why it is in your plan</h3>${why(inPlan.i.why)}`:''}
  <div class="s3"></div><label class="c m" for="pn">Note for every time</label><input class="fi" id="pn" placeholder="For example: seat on 4" value="${esc(S.notes[id]||'')}"><div class="s2"></div><div class="row" style="gap:28px;flex-wrap:wrap"><button class="t" data-x="swap">Similar exercises</button><button class="t" data-x="ban">${S.profile.excluded.includes(id)?'Allow in my plans':'Never plan this'}</button></div></div>`,{full:true,title:'',label:e.name,init(el){
    UI.setStage($('[data-stage]',el),{ex:id,zoom:.98});if(r.n>1)UI.line($('[data-c]',el),A.curve(id).map(x=>({d:x.d,v:x.v*(e.time||kg()?1:LB)})),{unit:e.time?'seconds':U.unit()+' estimated max',fmt:x=>e.time?Math.round(x):x.toFixed(1),inset:60})}});
  me.el.addEventListener('click',ev=>{const v=ev.target.closest('[data-v]'),x=ev.target.closest('[data-x]'),V=UI.Pop;if(v&&V.st){V.free=true;V.turn(+v.dataset.v-Fig.yaw(UI.figId(e)));$$('[data-v]',me.el).forEach(b=>b.setAttribute('aria-checked',b===v))}
    const s0=ev.target.closest('[data-sp]');if(s0){slow=!slow;if(V.st)V.st.speed=slow?.4:1;s0.textContent=slow?'Full speed':'Slow'}
    if(x&&x.dataset.x==='swap')swap(id,{eq:A.gymEq()},n=>{closeSheet(me);exercise(n)},'Similar exercises');if(x&&x.dataset.x==='ban'){const L=S.profile.excluded,k=L.indexOf(id);if(k>=0){L.splice(k,1);toast('Allowed again')}else{L.push(id);toast('Your next plan leaves it out')}A.save();x.textContent=k>=0?'Never plan this':'Allow in my plans'}
    const s=ev.target.closest('[data-st]');if(s)study(s.dataset.st)});
  $('#pn',me.el).addEventListener('change',ev=>{S.notes[id]=ev.target.value.trim();A.save()})}
const why=L=>`<div class="list">${(L||[]).map(w=>w.s?`<button class="r" data-st="${w.s}" style="min-height:52px"><span class="f">${esc(w.t)}</span><span class="c m">Study</span></button>`:`<div class="r" style="min-height:52px"><span class="f">${esc(w.t)}</span></div>`).join('')}</div>`;

// reasons behind today's numbers
function whySheet(it){const e=G.byId[it.id],one=A.records(it.id).one||E.guess1RM(e,A.S.profile);const me=sheet(`<div class="pad"><p>${esc(it.t.why)}</p><div class="s2"></div><div class="list top1">${[!e.time&&['Your estimated max',`${U.max(one)} ${U.unit()}`,'onerm'],['Rep range',`${it.range[0]} to ${it.range[1]}`,'load'],!e.time&&['Reps left in the tank',String(it.rir),'refalo'],['Rest',root.Workout.clock(it.rest),it.mate?'superset':'rest'],['Weight goes up',it.t.kind==='weight'?'now':'after the reps','progress']].filter(Boolean).map(([a,b,s])=>`<button class="r" data-st="${s}" style="min-height:52px"><span class="f">${a}</span><span class="v">${b}</span><span class="c m" style="width:40px;text-align:right">Study</span></button>`).join('')}</div>${it.why.length?`<div class="s3"></div><h3 class="w">Why this exercise</h3>${why(it.why)}`:''}</div>`,{title:'Why these numbers'});me.el.addEventListener('click',ev=>{const s=ev.target.closest('[data-st]');if(s)study(s.dataset.st)})}
function study(id){const s=G.studies[id];if(!s)return;sheet(`<div class="pad"><p>${esc(s.s)}</p><p class="c m" style="margin-top:14px">${UI.evidence[s.q]}. ${esc(s.a)}<br>${esc(s.n)}</p><a class="t" href="${esc(s.u)}" target="_blank" rel="noopener">Read the study</a></div>`,{title:esc(s.t)})}
const RULES=[['How many sets','More weekly sets help, each one a little less than the one before. Every set goes where that curve still gives you the most, and your focus muscles count more.',['volume','acsm']],['How many per day','After about 11 sets for one muscle in a session extra growth fades, so sets are spread over the week.',['session','split']],['Which exercises','Stable ones and ones that load the muscle in a stretch get a small bonus. Pain and equipment rule others out.',['length','machines','triceps','legcurl','variety']],['How heavy','Your max is estimated from every set you log. The target weight keeps you inside the rep range.',['onerm','load']],['How hard','You start with 3 reps left and end the block with 1. People guess about one rep wrong, so the app corrects for it.',['failure','refalo','rir']],['When to add','Reps first, then weight, as soon as the estimate says you stay in range.',['progress']],['When to change sets','Sets stay the same while you improve. Only a stall adds sets, only real fatigue removes them.',['keepvolume']],['Lighter weeks','Only when at least two signs point to it. Half the sets, never a full week off.',['deload','deloadwhen']],['Rest and supersets','60 to 120 seconds. Opposite muscles are paired to save time.',['rest','superset']],['Food','A small gap and 2 g of protein per kg. Training your belly does not burn belly fat.',['deficit','protein','spot']]];
function how(){const me=sheet(`<div class="pad"><p class="m" style="padding-bottom:20px">The maths runs on your phone. No chatbot writes your plan.</p>${RULES.map(([t,s,L])=>`<section style="padding-block:16px;border-top:1px solid var(--line)"><h3 class="w">${t}</h3><p style="margin:4px 0 6px">${s}</p><div style="display:flex;flex-wrap:wrap;gap:0 20px">${L.map(k=>`<button class="c m" data-st="${k}" style="min-height:36px">${esc(G.studies[k].t)}</button>`).join('')}</div></section>`).join('')}<section style="padding-block:16px;border-top:1px solid var(--line)"><h3 class="w">What is not settled</h3><p style="margin-top:4px">First weights from body weight, how much a bad night should change, and the bonus for stretched positions rest on thin evidence. They are a first guess that your own sets correct.</p></section></div>`,{full:true,title:'How your plan is made'});me.el.addEventListener('click',ev=>{const s=ev.target.closest('[data-st]');if(s)study(s.dataset.st)})}
function splits(){const P=A.S.plan,mx=Math.max(...P.options.map(o=>o.score));const me=sheet(`<div class="pad"><div class="list" role="radiogroup">${P.options.slice().sort((a,b)=>b.score-a.score).map(o=>`<button class="r" data-sp="${esc(o.split)}" aria-checked="${o.split===P.split}" role="radio"><span class="f">${esc(o.split)}<br><span class="c m">${o.score===mx?'Best fit for you':`${Math.max(1,Math.round((1-o.score/mx)*100))}% less growth in the model`}</span></span><i class="rd">${ic('check')}</i></button>`).join('')}</div><p class="m c" style="margin-top:12px">With the same weekly sets, studies find no difference between splits. The best one places your sets best in your time. <button data-a="study" data-id="split" class="w" style="color:var(--ink)">See the study</button></p></div>`,{title:'Your week'});
  me.el.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(!b)return;const w=A.S.week;A.S.profile.split=b.dataset.sp;A.makePlan();A.S.week=w;root.Screens.st.day=null;A.save();closeSheet(me);render()})}
function block(){sheet(`<div class="pad"><div class="list">${E.WEEKS.map((w,i)=>`<div class="r" style="min-height:52px"><span class="n ${i+1===A.S.week?'w':'m'}" style="width:16px">${i+1}</span><span class="f ${i+1===A.S.week?'w':''}">${w.t}</span><span class="c m">${w.rir} left, ${Math.max(0,w.rir-1)} on small lifts</span></div>`).join('')}</div><p class="m c" style="padding:12px 0">After week 6 your strength and energy decide. If two signs point to fatigue you get a lighter week, if not the next block starts right away.</p><button class="go q" data-dl>${A.S.deload?'End the lighter week':'Start a lighter week now'}</button></div>`,{title:'Six week block',init(el,me){$('[data-dl]',el).onclick=()=>{A.S.deload=!A.S.deload;A.save();closeSheet(me);render()}}})}
function muscle(m){const P=A.S.plan,W=A.weekly(P.days),D=A.muscleSets(A.since(7)),L=P.days.flatMap(d=>d.items.filter(i=>G.byId[i.id].m[m]).map(i=>({d:d.name,i,v:G.byId[i.id].m[m]}))),f=P.focus.includes(m);const me=sheet(`<div class="sroom"><div data-stage style="height:42cqh"></div></div><div class="pad"><h2 class="d l">${G.muscles[m]}</h2><p class="m" style="margin:8px 0 20px">${f?'One of your focus muscles, so it gets more.':'Enough to grow while your focus muscles get the extra time.'}</p><div class="plate stats" style="margin:0 -8px;padding:16px 4px"><div><b>${UI.half(D[m])}</b><span class="c m">in 7 days</span></div><div><b>${UI.half(W.all[m])}</b><span class="c m">planned</span></div><div><b>${P.targets[m]}</b><span class="c m">target</span></div></div><div class="s3"></div><div class="list top1">${L.map(x=>`<button class="r" data-id="${x.i.id}">${th(x.i.id)}<span class="f">${esc(G.byId[x.i.id].name)}<br><span class="c m">${esc(x.d)}</span></span><span class="v">${UI.half(x.i.sets*x.v)}</span></button>`).join('')}</div><p class="c m" style="margin-top:12px">A set that only helps a muscle counts half.</p></div>`,{full:true,title:'',label:G.muscles[m],init(el){UI.setStage($('[data-stage]',el),{acts:{[m]:1},spin:0,yaw:['lats','upperBack','rearDelt','traps','lowerBack','glutes','hams','calves','triceps'].includes(m)?205:-22,zoom:.92})}});me.el.addEventListener('click',e=>{const b=e.target.closest('.r[data-id]');if(b)exercise(b.dataset.id)})}

// ---------- swap and library ----------
function swap(id,o,cb,title){const e=G.byId[id],L=A.similar(id,o.eq,o.taken||[]);const me=sheet(`<div class="pad"><div class="list">${L.slice(0,5).map((x,i)=>`<button class="r" data-id="${x.ex.id}">${th(x.ex.id)}<span class="f">${esc(x.ex.name)}<br><span class="c m">${esc(A.swapReason(id,x.ex.id))}</span></span>${i?'':'<span class="v c m">Best match</span>'}</button>`).join('')||'<p class="m" style="padding-bottom:12px">Nothing else here trains this muscle.</p>'}</div><button class="t" data-all>Whole library</button></div>`,{title:title||'Instead of '+esc(e.name)});me.el.addEventListener('click',ev=>{const b=ev.target.closest('[data-id]');if(b){closeSheet(me);cb(b.dataset.id)}if(ev.target.closest('[data-all]')){closeSheet(me);library({pick:cb,taken:o.taken||[]})}})}
function library(o={}){let q='',m='',eq='';const taken=o.taken||[];const row=(k,L)=>`<div class="tabs pills" data-g="${k}" role="radiogroup">${L.map(([v,n],i)=>`<button role="radio" aria-checked="${!i}" data-${k}="${v}">${n}</button>`).join('')}</div>`;const me=sheet(`<div class="pad" style="padding-bottom:10px"><label class="srch">${ic('search')}<input class="fi" type="search" id="lq" placeholder="Search ${G.exercises.length} exercises" aria-label="Search"></label></div>${row('m',[['','All muscles'],...Object.entries(G.muscles).filter(([k])=>k!=='lowerBack')])}${row('e',[['','Any equipment'],...Object.entries(G.equipment)])}<div class="pad"><div class="list top1" data-l></div><button class="t" data-new>Create my own</button></div>`,{full:true,title:o.pick?'Add exercise':'Exercises',nofocus:1});
  const L=$('[data-l]',me.el);const list=()=>{const r=G.exercises.filter(e=>(!q||(e.name+' '+Object.keys(e.m).map(k=>G.muscles[k]).join(' ')).toLowerCase().includes(q))&&(!m||e.m[m]>=.5)&&(!eq||e.eq.includes(eq))).sort((a,b)=>m?(b.m[m]||0)-(a.m[m]||0):0);L.innerHTML=r.map(e=>{const n=A.records(e.id).n;return`<button class="r" data-id="${esc(e.id)}" ${taken.includes(e.id)?'disabled':''}>${th(e.id)}<span class="f"><span style="font-weight:550">${esc(e.name)}</span><br><span class="c m">${Object.keys(e.m).filter(k=>e.m[k]===1).map(k=>G.muscles[k]).join(', ')}${e.custom?', mine':n?`, done ${n} times`:''}</span></span>${ic(o.pick?'plus':'right')}</button>`}).join('')||'<p class="m" style="padding:16px 0">Nothing fits. Create your own below.</p>';UI.thumbs()};list();
  const on=(k,v)=>$$(`[data-g="${k}"] button`,me.el).forEach(x=>x.setAttribute('aria-checked',x.dataset[k]===v));
  $('#lq').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();list()});me.el.addEventListener('click',ev=>{const a=ev.target.closest('button[data-m]'),b=ev.target.closest('button[data-e]'),c=ev.target.closest('[data-id]');if(a){m=a.dataset.m;on('m',m);list()}if(b){eq=b.dataset.e;on('e',eq);list()}if(c){if(o.pick){closeSheet(me);o.pick(c.dataset.id)}else exercise(c.dataset.id)}if(ev.target.closest('[data-new]'))custom(id=>{list();if(o.pick){closeSheet(me);o.pick(id)}})})}
const pick=(k,L,on,role='radio')=>`<div class="pick" data-p="${k}">${L.map(([v,n])=>`<button role="${role}" aria-checked="${on(v)}" data-${k}="${v}">${n}</button>`).join('')}</div>`;
function custom(cb){const mo=[['bench','Press lying'],['press','Press up'],['row','Row'],['pulldown','Pull down'],['curl','Curl'],['pushdown','Push down'],['lateral','Raise'],['fly','Fly'],['squat','Squat'],['rdl','Hinge'],['legext','Leg extension'],['legcurl','Leg curl'],['calf','Calf'],['crunch','Core']],K=D.cu||{};let m=K.m||mo[0][0],ms=K.ms||'chest';const me=sheet(`<div class="pad"><label class="c m" for="cn">Name</label><input class="fi" id="cn" placeholder="For example: Smith machine press" maxlength="48" value="${esc(K.n||'')}"><p class="c m" style="padding-top:20px">Main muscle</p>${pick('m',Object.entries(G.muscles),v=>v===ms)}<p class="c m" style="padding-top:16px">Closest movement, for the 3D figure</p>${pick('v',mo,v=>v===m)}<button class="go" data-ok style="margin-top:20px">Create</button></div>`,{full:true,title:'My own exercise'});me.keep=()=>{D.cu={n:$('#cn').value,m,ms}};
  me.el.addEventListener('click',e=>{const a=e.target.closest('button[data-m]'),b=e.target.closest('button[data-v]');if(a){ms=a.dataset.m;$$('button[data-m]',me.el).forEach(x=>x.setAttribute('aria-checked',x===a))}if(b){m=b.dataset.v;$$('button[data-v]',me.el).forEach(x=>x.setAttribute('aria-checked',x===b))}if(e.target.closest('[data-ok]')){const n=$('#cn').value.trim();if(!n){$('#cn').focus();return}const base=G.exercises.find(x=>x.motion===m),c={id:'c'+Date.now(),name:n,motion:m,variant:base.variant,eq:base.eq.slice(),m:Object.assign({},Object.fromEntries(Object.entries(base.m).map(([k,v])=>[k,Math.min(.5,v)])),{[ms]:1})};A.S.custom.push(c);A.register(c);A.save();D.cu=null;done(me);toast('Added to your library');cb(c.id)}})}

// what was typed or chosen in a new entry that was swiped away. It is there again the next time, until the entry is made
const D={cf:{}},done=UI.done;

// ---------- today's choices ----------
function gymPick(){const S=A.S;const me=sheet(`<div class="pad"><div class="list" role="radiogroup">${S.gyms.map(g=>`<button class="r" role="radio" aria-checked="${g.id===S.gym}" data-g="${esc(g.id)}"><span class="f">${esc(g.name)}<br><span class="c m">${g.id==='main'?'Everything from your details':g.eq.map(q=>G.equipment[q]).join(', ')||'Floor only'}</span></span><i class="rd">${ic('check')}</i></button>`).join('')}</div><button class="t" data-add>Another gym</button><p class="m c">What you cannot do there is swapped for the closest match, only today.</p></div>`,{title:'Where are you training?'});
  me.el.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){S.gym=b.dataset.g;A.save();closeSheet(me);refresh()}if(e.target.closest('[data-add]')){closeSheet(me);gymNew()}})}
function gymNew(){const K=D.gym||{},eq=new Set(K.eq||['dumbbell','bench','cable','machine']);const me=sheet(`<div class="pad"><label class="c m" for="gn">Name</label><input class="fi" id="gn" placeholder="For example: Gym in Zurich" maxlength="30" value="${esc(K.n||'')}"><p class="c m" style="padding-top:20px">What it has</p>${pick('e',Object.entries(G.equipment),v=>eq.has(v),'checkbox')}<button class="go" data-ok style="margin-top:20px">Save gym</button></div>`,{title:'Another gym'});me.keep=()=>{D.gym={n:$('#gn').value,eq:[...eq]}};me.el.addEventListener('click',e=>{const b=e.target.closest('button[data-e]');if(b){const k=b.dataset.e;eq.has(k)?eq.delete(k):eq.add(k);b.setAttribute('aria-checked',eq.has(k))}if(e.target.closest('[data-ok]')){const id='g'+Date.now();A.S.gyms.push({id,name:$('#gn').value.trim()||'New gym',eq:[...eq]});A.S.gym=id;A.save();D.gym=null;done(me);refresh()}})}
function mins(){const S=A.S,full=A.minutes(S.plan.days[S.nextDay].items),L=[15,20,25,30,35,40,50].filter(v=>v<full);const me=sheet(`<div class="pad"><div class="pick" role="radiogroup"><button role="radio" data-v="0" aria-checked="${!S.mins}">Full, ${full} min</button>${L.map(v=>`<button role="radio" data-v="${v}" aria-checked="${S.mins===v}">${v} min</button>`).join('')}</div><p class="m c" style="margin-top:12px">The sets that matter least for you drop out first.</p></div>`,{title:'Time today'});me.el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){S.mins=+b.dataset.v;A.save();closeSheet(me);refresh()}})}
const pickday=()=>menu('Which day?',A.S.plan.days.map((d,i)=>({on:i===A.S.nextDay,t:d.name,s:`${d.items.length} exercises, ${A.minutes(d.items)} min`,f:()=>{A.S.nextDay=i;A.save();render()}})));
// swap straight from Today or Plan, with a way back
function swapIn(di,id){const d=A.S.plan.days[di],k=d.items.findIndex(i=>i.id===id);if(k<0)return;const i=d.items[k];swap(id,{eq:A.gymEq(),taken:d.items.map(x=>x.id)},n=>{const was=JSON.stringify(d.items);d.items.forEach(x=>{if(x.mate===id)x.mate=n});const x=A.item(n);x.sets=i.sets;x.mate=i.mate;x.rest=i.rest;x.why=[{t:`You swapped it in for ${G.byId[id].name}.`,s:null}];d.items[k]=x;A.S.plan.edited=true;A.save();refresh();toast(`${G.byId[n].name} is in your plan`,{act:'Undo',ms:4200,f:()=>{d.items=JSON.parse(was);A.save();refresh()}})})}

// ---------- changing the plan ----------
function planItem(di,id){const d=A.S.plan.days[di],k=d.items.findIndex(i=>i.id===id),i=d.items[k];if(!i)return;const ok=()=>{A.S.plan.edited=true;A.save();refresh()};const R=[[3,6],[5,8],[6,10],[8,12],[10,15],[12,20],[15,25]];const e=G.byId[id];
  const me=sheet(`<div class="pad"><p class="c m">Reps</p><div class="tabs" style="margin:0" role="radiogroup" aria-label="Rep range" data-rr>${R.map(r=>`<button role="radio" aria-checked="${r[0]===i.range[0]&&r[1]===i.range[1]}" data-lo="${r[0]}" data-hi="${r[1]}">${r[0]} to ${r[1]}</button>`).join('')}</div><div class="s1"></div><div class="list top1">${[['swap','Swap'],['ex','How to do it, records'],['pair',i.mate?`End superset with ${esc(G.byId[i.mate].name)}`:'Make a superset'],k>0&&['up','Move up'],k<d.items.length-1&&['down','Move down'],['pin','Always keep in my plans'],['rm','Remove']].filter(Boolean).map(([a,t])=>`<button class="r ${a==='rm'?'red':''}" data-x="${a}" style="min-height:52px" ${a==='pin'?`role="switch" aria-checked="${A.S.profile.pinned.includes(id)}"`:''}><span class="f">${t}</span>${a==='pin'?'<span class="sw"></span>':''}</button>`).join('')}</div></div>`,{title:esc(e.name)});
  me.el.addEventListener('click',ev=>{const r=ev.target.closest('[data-lo]'),b=ev.target.closest('[data-x]');if(r){i.range=[+r.dataset.lo,+r.dataset.hi];i.own=1;$$('[data-lo]',me.el).forEach(x=>x.setAttribute('aria-checked',x===r));ok()}if(!b)return;const a=b.dataset.x;if(a==='pin'){const L=A.S.profile.pinned,q=L.indexOf(id);q>=0?L.splice(q,1):L.push(id);b.setAttribute('aria-checked',q<0);A.save();return}closeSheet(me);
    ({swap:()=>swapIn(di,id),ex:()=>exercise(id),up:()=>{[d.items[k-1],d.items[k]]=[d.items[k],d.items[k-1]];ok()},down:()=>{[d.items[k+1],d.items[k]]=[d.items[k],d.items[k+1]];ok()},rm:()=>{const was=JSON.stringify(d.items);A.unmate(d.items,id);d.items.splice(k,1);ok();toast(e.name+' removed',{act:'Undo',ms:4200,f:()=>{d.items=JSON.parse(was);A.save();refresh()}})},pair:()=>{if(i.mate){A.unpair(d.items,id);ok();return}const L=d.items.filter(x=>x.id!==id&&!x.mate);if(!L.length){toast('Every other exercise here already has a partner');return}menu('Pair with',L.map(x=>({t:G.byId[x.id].name,f:()=>{A.pairUp(d.items,id,x.id);ok()}})))}})[a]()})}
function dayopt(di){const P=A.S.plan,d=P.days[di],st=root.Screens.st;const ok=()=>{P.edited=true;A.save();refresh()};menu(d.name,[{t:'Do this day next',f:()=>{A.S.nextDay=di;ok()}},{t:'Rename',f:()=>{const me=sheet(`<div class="pad"><input class="fi" id="dn" aria-label="Name" value="${esc(d.name)}" maxlength="28" enterkeyhint="done"></div>`,{title:'Rename day'});$('#dn').addEventListener('keydown',e=>{if(e.key==='Enter')closeSheet(me)});me.keep=()=>{const n=$('#dn').value.trim();if(!n||n===d.name)return;d.name=n;ok();toast('Now called '+n)}}},{t:'Copy this day',f:()=>{const c=JSON.parse(JSON.stringify(d));c.name+=' copy';P.days.splice(di+1,0,c);st.day=di+1;ok()}},di>0&&{t:'Move earlier',f:()=>{[P.days[di-1],P.days[di]]=[P.days[di],P.days[di-1]];st.day=di-1;ok()}},di<P.days.length-1&&{t:'Move later',f:()=>{[P.days[di+1],P.days[di]]=[P.days[di],P.days[di+1]];st.day=di+1;ok()}},P.days.length>1&&{t:'Delete day',red:1,f:()=>{const was=JSON.stringify(P.days),n=A.S.nextDay;P.days.splice(di,1);A.S.nextDay=Math.min(A.S.nextDay,P.days.length-1);ok();toast(d.name+' deleted',{act:'Undo',ms:4200,f:()=>{P.days=JSON.parse(was);A.S.nextDay=n;A.save();refresh()}})}}])}

// ---------- a past workout ----------
function workout(id){const w=A.S.log.find(x=>x.id===id);if(!w)return;const t=A.totals(w);const me=sheet(`<div class="sroom"><div data-stage style="height:36cqh"></div></div><div class="pad"><h2 class="d l">${esc(w.name)}</h2><p class="m" style="margin:4px 0 18px">${UI.nice(w.date)}${w.note?'. '+esc(w.note):''}</p><div class="plate stats" style="margin:0 -8px;padding:16px 4px"><div><b>${w.dur}</b><span class="c m">minutes</span></div><div><b>${t.sets}</b><span class="c m">sets</span></div><div><b>${U.big(t.vol)}</b><span class="c m">${U.unit()} moved</span></div></div><div class="s2"></div><button class="go" data-x="again">Do it again</button><div class="s2"></div><div class="list">${w.items.map(i=>{const e=G.byId[i.id];return e?`<button class="r" data-id="${i.id}">${th(i.id)}<span class="f">${esc(e.name)}<br><span class="c m n">${i.sets.map(s=>(s.type==='warm'?'W ':'')+A.setText(e,s).replace(' reps','')).join(', ')}${w.prs.some(p=>p.id===i.id)?', best so far':''}</span></span></button>`:''}).join('')}</div><div class="s2"></div><div class="row" style="gap:4px 28px;flex-wrap:wrap"><button class="t" data-x="copy">Copy as text</button><button class="t" data-x="keep">Add to my plan</button><button class="t red" data-x="del">Delete</button></div></div>`,{full:true,title:'',label:w.name,init(el){UI.setStage($('[data-stage]',el),{acts:A.acts(w.items),spin:14,yaw:-20,zoom:.92})}});
  const asDay=()=>({name:w.name,items:w.items.filter(i=>G.byId[i.id]).map(i=>Object.assign(A.item(i.id),{sets:Math.max(1,i.sets.filter(A.work).length),mate:i.mate||null}))});
  me.el.addEventListener('click',e=>{const q=e.target.closest('.r[data-id]');if(q)exercise(q.dataset.id);const b=e.target.closest('[data-x]');if(!b)return;({again(){if(A.S.active){toast('Finish the running workout first');return}closeSheet(me);A.begin(Object.assign({ix:null},asDay()));root.Workout.open()},copy(){clip(`${w.name}, ${UI.nice(w.date)}\n`+w.items.map(i=>`${G.byId[i.id].name}: ${i.sets.map(x=>A.setText(G.byId[i.id],x)).join(', ')}`).join('\n'))},keep(){A.S.plan.days.push(asDay());A.S.plan.edited=true;A.save();closeSheet(me);toast('Added to your plan')},del(){menu('Delete this workout?',[{t:'Delete',red:1,f:()=>{A.S.log=A.S.log.filter(x=>x!==w);A.save();if(root.Cloud)root.Cloud.unshare(w);closeSheet(me);refresh()}}])}})[b.dataset.x]()})}
function clip(s){const ok=()=>toast('Copied');const bad=()=>sheet(`<div class="pad"><textarea class="fi" style="min-height:220px" readonly>${esc(s)}</textarea></div>`,{title:'Copy this'});try{navigator.clipboard.writeText(s).then(ok,bad)}catch(e){bad()}}

// ---------- body and food ----------
function weigh(){const S=A.S,l=S.weights.length?S.weights[S.weights.length-1].v:S.profile.weight,f=kg()?1:LB,K=D.w&&D.w.k===A.dayKey()&&D.w.f===f?D.w:null;let v=K?K.v:Math.round(l*f*10)/10;const me=sheet(`${ruler('bw',{min:Math.floor(v)-12,max:Math.floor(v)+12,step:.1,val:v,every:10,unit:U.unit(),label:'Body weight'})}<div class="pad" style="padding-top:20px"><button class="go" data-ok>Save</button></div>`,{title:'Weight today',init(el){wireRulers(el,(_,x)=>{v=x},{bw:x=>x.toFixed(1)})}});me.keep=()=>{D.w={k:A.dayKey(),v,f}};$('[data-ok]',me.el).onclick=()=>{const x=v/f;if(!(x>30&&x<300))return;const k=A.dayKey();S.weights=S.weights.filter(w=>w.d!==k);S.weights.push({d:k,v:Math.round(x*10)/10});S.profile.weight=Math.round(x*10)/10;A.save();D.w=null;done(me);refresh()}}
function measure(){const S=A.S,M=S.measures[S.measures.length-1]||{};const F=[['chest','Chest',100],['arm','Arm',36],['waist','Waist',84],['thigh','Thigh',56]],o=D.m&&D.m.k===A.dayKey()?D.m.o:{};const me=sheet(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px 0">${F.map(([k,n,d])=>ruler(k,{min:Math.max(10,Math.round((M[k]||d)-25)),max:Math.round((M[k]||d)+25),step:.5,val:o[k]||M[k]||d,every:10,unit:n+', cm',label:n})).join('')}</div><div class="pad" style="padding-top:20px"><button class="go" data-ok>Save</button></div>`,{title:'Measures',init(el){wireRulers(el,(k,x)=>{o[k]=x})}});me.keep=()=>{D.m={k:A.dayKey(),o}};$('[data-ok]',me.el).onclick=()=>{const r={d:A.dayKey()};F.forEach(([k])=>{const v=o[k]||M[k];if(v>0&&v<250)r[k]=v});if(Object.keys(r).length>1){S.measures=S.measures.filter(x=>x.d!==r.d);S.measures.push(r);A.save()}D.m=null;done(me);refresh()}}


// ---------- profile, friends, settings ----------
const face=(n,c,z=48)=>`<span class="fc" style="--fc:${c};width:${z}px;height:${z}px;font-size:${Math.round(z*.4)}px">${n}</span>`;
const PEOPLE=[{id:'mia',c:'#b4583a',n:'Mia',s:'Upper and lower, 4 days'},{id:'jonas',c:'#8a5636',n:'Jonas',s:'Push, pull, legs, 6 days'},{id:'lena',c:'#4d7f63',n:'Lena',s:'Full body, 3 days'}];
const FEED=[{id:'f1',p:'mia',w:'Lower A',d:0,t:'Squats finally felt easy.',s:'52 min, 18 sets, 6,240 kg',b:'Best so far: Barbell Back Squat 72.5 × 6',l:4},{id:'f2',p:'jonas',w:'Pull',d:1,t:'',s:'61 min, 22 sets, 7,810 kg',b:'Best so far: Pull-up +10 × 8',l:7},{id:'f3',p:'mia',w:'Upper A',d:2,t:'Short one before work.',s:'34 min, 13 sets, 3,150 kg',b:'',l:2}];
function profile(){const S=A.S;let tab='feed';const vis=()=>({me:'Only me',friends:'Friends',all:'Everyone'}[S.set.share]);const me=sheet(`<div class="sroom" style="margin-bottom:18px"><div class="row pad" style="gap:16px;padding-top:26px;padding-bottom:18px">${face(S.name?esc(S.name[0].toUpperCase()):ic('user'),'var(--tone)',72)}<input id="pname" class="d l f" style="border:0;background:none;padding:0;width:100%;outline:0" placeholder="Your name" aria-label="Your name" value="${esc(S.name)}" maxlength="24"></div><div class="stats glass"><div><b>${S.log.length}</b><span class="c m">workouts</span></div><div><b>${A.streak()}</b><span class="c m">weeks in a row</span></div><div><b>${A.sum(S.log.map(w=>w.prs.length))}</b><span class="c m">bests</span></div></div></div>${tabs('ptab',[['feed','Friends'],['set','Settings']],tab,'tab')}<div data-pt></div>`,{full:true,title:'',label:'Profile',nofocus:1});
  const box=$('[data-pt]',me.el),Ac=root.Account,go=()=>{box.innerHTML=tab==='feed'?(Ac?Ac.feed():feed(vis())):(Ac?Ac.settings():'')+settings();for(const k in D.cf)if(D.cf[k]){const f=$$('[data-cf]',box).find(x=>x.dataset.cf===k),i=f&&$('input',f);if(i){f.hidden=false;i.value=D.cf[k]}}};go();if(Ac)Ac.bind(me.el,go);const name=()=>{const n=$('#pname',me.el).value.trim();if(n===(A.S.name||''))return;A.S.name=n;A.save();refresh();if(root.Cloud)root.Cloud.rename()};$('#pname',me.el).addEventListener('change',name);me.keep=name;
  me.el.addEventListener('input',e=>{const f=e.target.closest('[data-cf]');if(f)D.cf[f.dataset.cf]=e.target.value});
  segs(me.el,(n,v)=>{if(n==='ptab'){tab=v;go()}else setOpt(n,v)});
  me.el.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.id;({like(){S.likes[k]=!S.likes[k];b.setAttribute('aria-pressed',S.likes[k]);$('svg',b).style.fill=S.likes[k]?'currentColor':'none';$('span',b).textContent=+b.dataset.n+(S.likes[k]?1:0);A.save()},com(){const f=$(`[data-cf="${k}"]`,box);f.hidden=!f.hidden;if(!f.hidden)$('input',f).focus()},send(){const i=$(`[data-cf="${k}"] input`,box),v=i.value.trim();if(!v)return;(S.comments[k]=S.comments[k]||[]).push(v);D.cf[k]='';A.save();go()},fol(){const L=S.following,q=L.indexOf(k);q>=0?L.splice(q,1):L.push(k);A.save();go()},inv(){invite()},cmp(){compare(k)},vis(){menu('Who sees your workouts',[['me','Only me'],['friends','Friends'],['all','Everyone']].map(([v,t])=>({t,on:S.set.share===v,f:()=>{S.set.share=v;A.save();go()}})))},snd(){S.set.sound=!S.set.sound;b.setAttribute('aria-checked',S.set.sound);A.save();UI.wake();UI.beep()},rir(){S.set.rir=!S.set.rir;b.setAttribute('aria-checked',S.set.rir);A.save()},warm(){S.set.warm=!S.set.warm;b.setAttribute('aria-checked',S.set.warm);A.save()},rest(){menu('Standard rest',[[0,'The app decides'],...[45,60,90,120,180].map(v=>[v,root.Workout.clock(v)])].map(([v,t])=>({t,on:S.set.rest===v,f:()=>{S.set.rest=v;A.save();go()}})))},bar(){menu('Barbell',[20,15,10].map(v=>({t:v+' kg',on:S.set.bar===v,f:()=>{S.set.bar=v;A.save();go()}})))},csv(){clip(A.csv())},upd(){root.Site.update()},redo(){closeSheet(me);root.Onb.open(true)},sample(){sample()},wipe(){menu('Delete everything?',[{t:'Start from zero',s:root.Cloud&&root.Cloud.me?'Plan, workouts and settings, on this phone and in your profile':'Plan, workouts and settings on this device',red:1,f:()=>{UI.closeAll();if(root.Cloud)root.Cloud.wipe();A.reset();UI.paint();root.Onb.open()}}])}})[b.dataset.p]()});
  function setOpt(n,v){if(n==='units')S.set.units=v;if(n==='theme')S.set.theme=v;if(n==='accent')S.set.accent=v;A.save();if(n!=='units')UI.paint();refresh()}}
function feed(vis){const S=A.S;return`<div class="pad"><div class="list" style="padding-top:10px">${PEOPLE.map(p=>{const on=S.following.includes(p.id);return`<div class="r"><button data-p="cmp" data-id="${p.id}" tabindex="-1" aria-hidden="true">${face(p.n[0],p.c)}</button><button class="f" data-p="cmp" data-id="${p.id}"><span style="font-weight:600">${p.n}</span><br><span class="c m">${p.s}</span></button><button class="chg ${on?'flat':''}" style="height:36px;padding:0 15px;border-radius:18px;font-size:15px" data-p="fol" data-id="${p.id}" aria-pressed="${on}">${on?'Friend':'Add'}</button></div>`}).join('')}</div><button class="go q" style="margin-top:10px" data-p="inv">${ic('plus')}Add a friend</button><p class="c m" style="padding-top:10px">Sample people. Real friends come with accounts in the iPhone app.</p></div><div style="padding:18px 12px 0;display:grid;gap:12px">${FEED.filter(f=>S.following.includes(f.p)).map(f=>{const p=PEOPLE.find(x=>x.id===f.p),L=S.likes[f.id],C=S.comments[f.id]||[];return`<article class="plate" style="padding:16px 18px 8px"><div class="row">${face(p.n[0],p.c,38)}<div class="f"><p style="font-weight:600;line-height:20px">${f.w}</p><p class="c m">${p.n}, ${UI.nice(A.addDays(A.dayKey(),-f.d)).toLowerCase()}</p></div></div><p class="c m n" style="padding-top:10px">${f.s}</p>${f.t?`<p style="margin-top:4px">${f.t}</p>`:''}${f.b?`<p style="padding-top:8px"><span class="chg" style="white-space:normal;height:auto;padding:4px 10px">${f.b}</span></p>`:''}<div class="row m" style="gap:24px;padding-top:4px"><button class="row" style="gap:6px;min-height:44px" data-p="like" data-id="${f.id}" data-n="${f.l}" aria-pressed="${!!L}" aria-label="Like"><svg class="i ht" viewBox="0 0 24 24" style="width:22px;fill:${L?'currentColor':'none'}"><path d="M12 19S5 15 5 9.800A3.700 3.700 0 0 1 12 8a3.700 3.700 0 0 1 7 1.800C19 15 12 19 12 19z"/></svg><span class="n">${f.l+(L?1:0)}</span></button><button style="min-height:44px" data-p="com" data-id="${f.id}">${C.length?`${C.length} comment${C.length>1?'s':''}`:'Comment'}</button></div>${C.map(c=>`<p class="c" style="padding-bottom:6px"><span class="w">You</span> ${esc(c)}</p>`).join('')}<div class="row" style="padding-bottom:10px" data-cf="${f.id}" hidden><input class="fi f" aria-label="Comment" placeholder="Say something nice"><button class="t" data-p="send" data-id="${f.id}">Send</button></div></article>`}).join('')}<div class="plate" style="padding:0 18px"><button class="r" data-p="vis"><span class="f">Who sees your workouts</span><span class="m">${vis}</span>${ic('right')}</button></div></div>`}
function invite(){const c=Array.from({length:6},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('');sheet(`<div class="pad"><div class="night" style="padding:26px 10px;margin:4px 0 16px;text-align:center"><p class="d" style="letter-spacing:.06em">${c}</p></div><p class="m">Your friend types this code, you say yes, and you see each other's workouts.</p><p class="c m" style="margin-top:8px">A sample code. Requests start working with accounts in the iPhone app.</p></div>`,{title:'Add a friend'})}
function compare(id){const p=PEOPLE.find(x=>x.id===id),L=[['bb-bench',{mia:47,jonas:104,lena:39}],['lat-pulldown',{mia:52,jonas:92,lena:44}],['squat',{mia:86,jonas:140,lena:61}]].map(([e,v])=>({e,a:A.records(e).one,b:v[id]}));sheet(`<div class="pad">${L.map(x=>{const m=Math.max(x.a,x.b);return`<div style="padding:10px 0"><p style="padding-bottom:4px;font-weight:600">${esc(G.byId[x.e].name)}</p>${[['You',x.a,1],[p.n,x.b,0]].map(([n,v,me])=>`<div class="row" style="min-height:28px"><span class="c m" style="width:48px">${n}</span><span class="f"><span class="kb" style="--kb:var(--${me?'tone':'cog'})"><i style="width:${v?(v/m*100).toFixed(1):0}%"></i></span></span><span class="n" style="width:52px;text-align:right">${v?U.max(v):'–'}</span></div>`).join('')}</div>`}).join('')}<p class="m c" style="padding-top:8px">Estimated max in ${U.unit()}. ${p.n} is a sample person.</p></div>`,{title:'You and '+p.n})}
function settings(){const s=A.S.set,sw=(k,t,d,on)=>`<button class="r" role="switch" aria-checked="${on}" data-p="${k}"><span class="f">${t}<br><span class="c m">${d}</span></span><span class="sw"></span></button>`,go=(k,t,v,r)=>`<button class="r ${r?'red':''}" data-p="${k}" style="min-height:56px"><span class="f">${t}</span><span class="m">${v||''}</span>${ic('right')}</button>`,seg=(n,L,v)=>`<div class="tabs" style="margin:0" role="radiogroup" aria-label="${n}" data-seg="${n}">${L.map(([a,b,c])=>`<button role="radio" aria-checked="${a===v}" data-v="${a}" ${c?`aria-label="${b}"`:''}>${c?`<i class="swt" style="background:linear-gradient(150deg,color-mix(in srgb,${c} 76%,#fff),${c})"></i>`:b}</button>`).join('')}</div>`,box=(h,t)=>`<h3 class="h2 pad" style="padding-top:26px;padding-bottom:10px">${t}</h3><div style="padding:0 12px"><div class="plate" style="padding:6px 18px">${h}</div></div>`;
  return box(`<div style="padding:10px 0">${seg('theme',[['auto','Automatic'],['light','Light'],['dark','Dark']],s.theme)}</div><div style="padding:4px 0 10px">${seg('accent',[['petrol','Petrol','#1b6175'],['navy','Navy','#2f4f86'],['forest','Forest','#2f6b4d'],['cognac','Cognac','#8a5030'],['ink','Black','#2b2825']],s.accent)}</div>`,'Look')+box(`<div class="list">${go('redo','Goal, days, focus, equipment, pain')}${go('rest','Standard rest',s.rest?root.Workout.clock(s.rest):'The app decides')}${go('bar','Barbell',s.bar+' kg')}${sw('rir','Ask reps left in the tank','Makes the next weights more exact',s.rir)}${sw('warm','Add warm-up sets','For your first big lift',s.warm)}${sw('snd','Sounds','Rest timer and best sets',s.sound)}</div><div style="padding:6px 0 12px">${seg('units',[['kg','Kilograms'],['lb','Pounds']],s.units)}</div>`,'Training')+box(`<div class="list">${go('csv','Copy my data','CSV')}${A.S.sample?go('sample','Clear sample training'):''}${go('wipe','Delete everything','',1)}</div>`,'Data')+(root.Site?box(`<div class="list">${root.Site.rows()}</div>`,'This app'):'')}
function sample(){menu('Sample training',[{t:'Clear it and start for real',s:'Your plan stays, weights start from your details',red:1,f:()=>{A.clearSample();UI.closeAll();render();toast('Clean start')}}])}

root.Sheets={exercise,why:whySheet,study,how,splits,block,muscle,swap,swapIn,library,custom,gymPick,mins,pickday,planItem,dayopt,workout,weigh,measure,profile,sample,clip};
})(window);

;/* The food windows: one food with its portion and its numbers, and the camera that reads a barcode or a nutrition table. */
(function(root){
const A=root.App,E=root.Engine,P=root.Pantry,UI=root.UI,{$,$$,esc,ic,sheet,closeSheet,done,toast,ruler,wireRulers}=UI;
const isN=x=>typeof x==='number'&&isFinite(x),refresh=()=>root.Main.keep(),D={hand:{},fix:null};
const goal=()=>A.S.plan?A.S.plan.nutrition:E.nutrition(A.S.profile);
const show=x=>x===null||x===undefined?'':String(Math.round(x*10)/10);
const read=s=>{const v=parseFloat(String(s).replace(',','.'));return isFinite(v)&&v>=0?v:null};

// ---------- one food: how much, and what is in it ----------
// o: k the day, i its place in the day when it is changed, a the amount, note a sentence above the numbers, from 'search' | 'code' | 'photo' | 'hand' | 'eaten'
function card(F0,o={}){const S=A.S,k=o.k||A.dayKey(),was=o.i>=0?(S.food[k]||[])[o.i]:null,hand=o.from==='hand',X=Object.assign({},F0,{own:Object.assign({},F0.own)}),free=X.src!=='off'&&!was;let a=o.a||P.first(X),dirty=!!o.dirty;
  const N=goal(),day=A.foodToday(k),rest=N.kcal-day.kcal+(was?was.kcal:0),off=X.src==='off';
  const from=[X.b,X.src==='off'?'Open Food Facts':X.src==='label'?'from your photo':''].filter(Boolean).join(', ');
  const me=sheet(`<div class="pad fch"><input class="ftn" id="fn" placeholder="${o.from==='photo'?'Give it a name':'Name'}" aria-label="Name" maxlength="64" autocomplete="off" enterkeyhint="done" value="${esc(X.n||'')}">${from?`<p class="c m el">${esc(from)}</p>`:''}</div>
  <div class="fck"><p><b class="d n" data-kc></b><span class="m">kcal</span></p><p class="c m n" data-left></p></div>
  ${free?'':`<div class="stats plate mac fcm">${[['Protein',1,'p'],['Carbs',2,'c'],['Fat',3,'f']].map(([n,q,m])=>`<div class="q${q}"><span class="c m">${n}</span><span class="n"><b data-v="${m}"></b><span class="c m"> g</span></span><span class="kb"><i data-w="${m}" style="width:0%"></i></span></div>`).join('')}</div>`}
  <div class="fcr" data-ru></div>
  <div class="pad fce"><p class="c fcs" data-say hidden></p><div class="row sb fcb"><p class="c m" data-in></p>${free?`<div class="tabs" style="margin:0" role="radiogroup" aria-label="The numbers are for">${[[1,'One portion'],[100,'100 g']].map(([v,t])=>`<button role="radio" data-b="${v}" aria-checked="${X.base===v}">${t}</button>`).join('')}</div>`:''}</div>
  <div class="fcg">${[['kcal','kcal'],['p','Protein'],['c','Carbs'],['f','Fat']].map(([m,t])=>`<label class="c m">${t}<input class="fi n" id="f-${m}" data-n="${m}" inputmode="decimal" autocomplete="off" value="${show(X[m])}"></label>`).join('')}</div></div>
  <div class="pad fcx"><button class="go" data-ok></button>${off&&X.code?`<p class="c m fcl">${can()?'<button data-lab>Read it from the pack</button>':''}<a href="${esc(P.page(X.code))}" target="_blank" rel="noopener noreferrer">See it on Open Food Facts</a></p>`:''}</div>`,{cls:free?'fcd free':'fcd',label:X.n||'A food'});
  const el=me.el,q=s=>$(s,el),kc=q('[data-kc]'),left=q('[data-left]'),note=q('[data-say]');
  // what counts: typed by hand, the calories may be left out and come from protein, carbs and fat
  const guess=()=>!isN(X.kcal)&&hand&&P.MAC.some(m=>isN(X[m]))?Math.round(P.energy(X)):null,full=()=>{const g=guess();return g===null?X:Object.assign({},X,{kcal:g})};
  const paint=()=>{const x=P.portion(full(),a);UI.num(kc,x.kcal===null?hand?'0':'–':x.kcal.toLocaleString('en-US'));const l=rest-(x.kcal||0);left.textContent=x.kcal===null?'':l>=0?`${Math.round(l).toLocaleString('en-US')} left after it`:`${Math.round(-l).toLocaleString('en-US')} over after it`;
    [['p',N.protein],['c',N.carbs],['f',N.fat]].forEach(([m,g])=>{const b=q(`[data-v="${m}"]`);if(!b)return;UI.num(b,x[m]===null?'–':show(x[m]));q(`[data-w="${m}"]`).style.width=Math.min(100,(x[m]||0)/g*100).toFixed(1)+'%'});const g=guess();q('#f-kcal').placeholder=g===null?hand?'0':'?':String(g)};
  const tell=()=>{const t=o.note&&!dirty?o.note:hand&&!X.code&&P.check(X).miss.length?'':P.say(X,o.from==='photo'?'photo':'');note.hidden=!t;note.textContent=t;const c=P.check(X);$$('[data-n]',el).forEach(i=>i.classList.toggle('ask',!hand&&!isN(X[i.dataset.n])||c.odd==='sum'&&i.dataset.n==='kcal'));q('[data-in]').textContent=X.base===100?`Numbers for 100 ${X.u||'g'}`:free?'Numbers for':'Numbers for one portion'};
  const rule=()=>{const w=P.weighs(X),b=w?P.first(X):1,fine=w&&b<=45,st=w?fine?1:5:.25,mx=w?fine?200:Math.min(2000,Math.max(500,b*3,X.pk||0,a*1.5)):Math.max(8,a*1.5),mn=0;
    const L=w?[X.g>0&&[X.g,'Portion'],[100,''],X.pk>0&&X.pk!==X.g&&X.pk<=2000&&[X.pk,'Whole pack'],X.amt>0&&[X.amt,'Last time']].filter(Boolean):[];const seen=new Set(),C=L.filter(x=>x[0]>mn&&x[0]<=mx&&!seen.has(x[0])&&seen.add(x[0]));
    q('[data-ru]').innerHTML=ruler('amt',{min:mn,max:Math.ceil(mx/st)*st,step:st,val:a,every:w?10:4,unit:w?X.u==='ml'?'ml':'grams':X.one||(a===1?'portion':'portions'),label:'Amount'})+(C.length>1?`<div class="qk fcq">${C.map(x=>`<button data-am="${x[0]}"><span class="el">${show(x[0])} ${X.u||'g'}</span>${x[1]?`<span class="c m">${x[1]}</span>`:''}</button>`).join('')}</div>`:'');
    wireRulers(q('[data-ru]'),(_,v)=>{a=v;if(!w&&!X.one)$('.rul>p',el).textContent=v===1?'portion':'portions';q('[data-ok]').disabled=!(a>0);paint()},{amt:show})};
  rule();paint();tell();q('[data-ok]').textContent=was?'Save':k===A.dayKey()?'Add':'Add to '+UI.nice(k);
  let t=0;el.addEventListener('input',e=>{const i=e.target;if(i.id==='fn'){X.n=i.value;dirty=true;return}const m=i.dataset.n;if(!m)return;X[m]=read(i.value);X.own[m]=1;dirty=true;paint();clearTimeout(t);t=setTimeout(tell,500)});
  el.addEventListener('focusin',e=>{if(e.target.dataset.n)e.target.select()});el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()});
  el.addEventListener('click',e=>{const m=e.target.closest('[data-am]'),b=e.target.closest('[data-b]');if(e.target.closest('[data-lab]')){closeSheet(me);scan(k,'label',{code:X.code,n:X.n,b:X.b});return}if(m){$('.rul',el).set(+m.dataset.am);return}
    if(b&&+b.dataset.b!==X.base){X.base=+b.dataset.b;dirty=true;if(X.base===1)delete X.g;a=P.first(X);$$('[data-b]',el).forEach(x=>x.setAttribute('aria-checked',x===b));rule();paint();tell()}});
  // closed without adding: what was typed or read is still there the next time
  me.keep=()=>{clearTimeout(t);if(was)return;if(hand||o.from==='photo'){D.hand[k]=dirty||o.from==='photo'?{F:X,a,from:o.from}:null}else if(dirty)D.fix={id:X.code||X.key,F:X,a}};
  q('[data-ok]').onclick=()=>{const Y=full();if(!isN(Y.kcal)){const i=q('#f-kcal');note.hidden=false;note.textContent='Firn needs the calories to count it. They are on the back of the pack.';i.classList.add('ask');i.focus();return}
    if(o.from==='photo'&&!String(X.n||'').trim()){note.hidden=false;note.textContent='Give it a name, so you find it the next time.';q('#fn').focus();return}
    Y.n=String(X.n||'').trim();const F=P.keep(Y,a),x=P.entry(F,a);if(was){const L=S.food[k];const y=Object.assign({},was,x);delete y.sample;L[o.i]=y}else(S.food[k]=S.food[k]||[]).push(x);
    D.hand[k]=null;D.fix=null;A.save();done(me);if(!was){const st=root.Screens.st;st.q=''}refresh();toast(was?x.n+' changed':x.n+' added',{act:'Undo',f:()=>{const L=S.food[k];if(was)L[o.i]=was;else{const n=L.indexOf(x);if(n>=0)L.splice(n,1)}A.save();refresh()}})};
  return me}
// a food you change before you add it, and one you found and corrected but did not add yet
const open=(F,o={})=>{const id=F.code||F.key,m=D.fix&&id&&D.fix.id===id?D.fix:null;return m?card(m.F,Object.assign({},o,{a:m.a,dirty:true})):card(F,o)};
// your own, typed in
const hand=k=>{const m=D.hand[k];return m?card(m.F,{k,a:m.a,from:m.from,dirty:true}):card({src:'own',n:'',u:'g',base:1,kcal:null,p:null,c:null,f:null},{k,from:'hand'})};
const eaten=(k,i)=>{const e=(A.S.food[k]||[])[i];if(!e||e.n==='Whole day')return;const x=P.fromEntry(e);card(x.F,{k,i,a:x.a,from:'eaten'})};

// ---------- the barcode reader ----------
const file=p=>new URL((root.FILES&&root.FILES[p])||p,document.baseURI).href;
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('script'))};document.head.append(s)});
// edges made crisper, for a picture that is a little soft or was taken while the hand moved
function sharp(im){const d=im.data,w=im.width,h=im.height,g=new Float32Array(w*h),o=new Uint8ClampedArray(d.length),r=3;for(let i=0;i<w*h;i++)g[i]=.3*d[4*i]+.59*d[4*i+1]+.11*d[4*i+2];
  for(let y=0;y<h;y++){const y0=Math.max(0,y-r)*w,y1=Math.min(h-1,y+r)*w,q=y*w;for(let x=0;x<w;x++){const i=q+x;o[4*i]=o[4*i+1]=o[4*i+2]=5*g[i]-g[q+(x<r?0:x-r)]-g[q+(x+r<w?x+r:w-1)]-g[y0+x]-g[y1+x];o[4*i+3]=255}}return new ImageData(o,w,h)}
// phones that read barcodes themselves do so, the others get the reader that comes with the app
let eye=null;const reader=()=>eye||(eye=(async()=>{if('BarcodeDetector'in root)try{const f=await root.BarcodeDetector.getSupportedFormats();if(f.includes('ean_13')){const d=new root.BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e'].filter(x=>f.includes(x))});return async c=>(await d.detect(c)).map(x=>P.code(x.rawValue,x.format)).filter(Boolean)}}catch(e){}
  if(!root.ZXingWASM)await script(file('lib/zx.js'));const b=await root.fetch(file('lib/zx.wasm'));if(!b.ok)throw new Error('reader');const Z=root.ZXingWASM;await Z.prepareZXingModule({overrides:{wasmBinary:await b.arrayBuffer()},fireImmediately:true});
  return async(c,crisp)=>{const x=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height);return(await Z.readBarcodes(crisp?sharp(x):x,{formats:['EAN13','EAN8','UPCA','UPCE'],tryHarder:true,tryRotate:true,tryInvert:false,maxNumberOfSymbols:2})).filter(r=>r.isValid!==false).map(r=>P.code(r.text,r.format)).filter(Boolean)}})().catch(e=>{eye=null;throw e}));
// a picture as it comes from the camera, made smaller
async function still(f,max){let b=null;try{b=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){b=await new Promise((ok,no)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);no(e)};i.src=u})}
  const w=b.width||b.naturalWidth,h=b.height||b.naturalHeight,k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height);if(b.close)b.close();return c}

// how much detail there is in the middle of a picture, to pick the sharpest of a few
function crisp(c){const n=Math.min(420,c.width,c.height),t=document.createElement('canvas');t.width=t.height=n;const g=t.getContext('2d',{willReadFrequently:true});g.drawImage(c,(c.width-n)/2,(c.height-n)/2,n,n,0,0,n,n);const d=g.getImageData(0,0,n,n).data;let s=0;for(let y=1;y<n-1;y+=2)for(let x=1;x<n-1;x+=2){const i=4*(y*n+x)+1;s+=Math.abs(4*d[i]-d[i-4]-d[i+4]-d[i-4*n]-d[i+4*n])}return s}
// a barcode on the same side of the pack, so the food is known by it the next time
async function codeOn(c){const R=await reader(),k=Math.min(1,1600/Math.max(c.width,c.height)),t=document.createElement('canvas');t.width=Math.round(c.width*k);t.height=Math.round(c.height*k);t.getContext('2d',{willReadFrequently:true}).drawImage(c,0,0,t.width,t.height);const a=await R(t,false),b=await R(t,true);return a.find(x=>b.includes(x))||''}

// ---------- the camera: a barcode is read by itself, a nutrition table is photographed ----------
// had: what is known already, from a barcode the database doesn't have or a food whose numbers look wrong
const AX={hand:'Type it in',join:'Join or sign in',again:'Try again',fresh:'New photo'},signed=()=>!!(root.Cloud&&root.Cloud.me),can=()=>!!(root.Cloud&&root.Cloud.label);
function scan(k,mode='code',had=null){if(!can())mode='code';let live=null,on=true,busy=false,run=0,last='',turn=0,ctl=null,tr=null,dead='',ice=null,was=signed(),wt=0;
  const me=sheet(`<div class="cam"><video playsinline muted autoplay aria-hidden="true"></video><div class="csh" aria-hidden="true"></div><div class="cfr one" aria-hidden="true"><i></i></div><div class="cfr big" aria-hidden="true"><u><i></i></u></div><div class="cms"><p class="cmt" role="status" data-t></p><div class="cax" data-x></div></div></div>
  <div class="cbr">${can()?UI.tabs('What to read',[['code','Barcode'],['label','Nutrition table']],mode):''}<div class="cbt"><label class="srch f">${ic('code')}<input class="fi n" id="bc" inputmode="numeric" placeholder="Or type the number" aria-label="Barcode number" autocomplete="off" maxlength="16"></label><button class="cbb bo" data-c="bolt" aria-label="Light" aria-pressed="false" hidden>${ic('bolt')}</button><button class="cst" data-c="shoot" aria-label="Take the photo"></button><label class="cbb ph" role="button" tabindex="0" aria-label="Use a picture">${ic('photo')}<input type="file" accept="image/*" data-f></label></div></div>`,{full:true,raw:true,cls:'cams',label:'Scan a food',nofocus:1,onclose(){on=false;off();clearInterval(iv);clearTimeout(wt);if(ctl)ctl.abort();document.removeEventListener('visibilitychange',eyes)}});
  const el=me.el,v=$('video',el),t=$('[data-t]',el),ax=$('[data-x]',el),bolt=$('[data-c=bolt]',el),still_=$('.csh',el),pick=$('[data-f]',el),cv=document.createElement('canvas');
  const lab=()=>mode==='label',say=(s,c='')=>{clearTimeout(wt);t.textContent=s;t.className='cmt '+c},acts=(...L)=>{ax.innerHTML=L.map(x=>`<button data-ax="${x}">${AX[x]}</button>`).join('')},later=(f,ms)=>{clearTimeout(wt);wt=setTimeout(()=>{if(on)f()},ms)};
  const off=()=>{run++;if(live)live.getTracks().forEach(x=>x.stop());live=tr=null;v.srcObject=null};
  // what to do now
  const hint=()=>{el.classList.toggle('shut',lab()&&!signed());if(!lab()){say(dead||'Point at the barcode');acts();return}if(!signed()){say('A photo of the label is read by Claude, so it needs your Firn profile.');acts(...(root.Account?['join','hand']:['hand']));return}
    const a=had?had.n?'Now the numbers from the pack.':"This one isn't in the database yet.":'',b=dead?dead.replace(/, or (the|type the) number\.$/,', or type it in.').replace(/a picture or the number\.$/,'a picture.'):'Fill the frame with the nutrition table.';say(a?a+' '+b:b);acts('hand')};
  const zoom=async()=>{try{const c=tr&&tr.getCapabilities?tr.getCapabilities():{},lo=Math.max(1,c.zoom&&c.zoom.min||1);if(c.zoom&&c.zoom.max>=2)await tr.applyConstraints({advanced:[{zoom:lab()?lo:Math.min(c.zoom.max,lo*1.6)}]})}catch(e){}};
  const thaw=()=>{ice=null;still_.innerHTML='';el.classList.remove('read','iced','got');if(live)v.play().catch(()=>{})};
  function face(m){mode=m;el.classList.toggle('lab',lab());$$('.tabs [data-v]',el).forEach(b=>b.setAttribute('aria-checked',b.dataset.v===m));last='';if(ctl&&busy)ctl.abort();busy=false;thaw();zoom();hint()}
  UI.segs(el,(_,m)=>{if(m!==mode)face(m)});
  // someone who joined from here can go on at once
  const iv=setInterval(()=>{if(was!==signed()){was=signed();if(lab()&&!busy)hint()}},600);
  // the camera sleeps with the app and wakes up with it
  const eyes=()=>{if(document.hidden)off();else if(on&&!live&&!busy&&!ice)start()};document.addEventListener('visibilitychange',eyes);
  async function start(){const M=root.navigator.mediaDevices,mine=++run;if(!M||!M.getUserMedia){blind('This browser has no camera for Firn. Use a picture, or type the number.');return}
    reader().catch(()=>{});let s=null;try{s=await M.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}})}catch(e){if(mine!==run||!on)return;blind(e&&(e.name==='NotAllowedError'||e.name==='SecurityError')?'Firn may not use the camera. Allow it, or use a picture or the number.':'The camera did not start. Use a picture, or type the number.');return}
    if(mine!==run||!on){s.getTracks().forEach(x=>x.stop());return}live=s;tr=s.getVideoTracks()[0];v.srcObject=s;dead='';el.classList.remove('blind');if(!busy)hint();try{await v.play()}catch(e){}
    try{const c=tr.getCapabilities?tr.getCapabilities():{};bolt.hidden=!c.torch}catch(e){}zoom();
    let R;try{R=await reader()}catch(e){if(on&&mine===run&&!lab())say('The reader did not load. Check your connection, or type the number.');return}look(R,mine)}
  const blind=s=>{dead=s;el.classList.add('blind');if(!busy)hint()};
  // the strip in the frame, every second time made crisper, and every fourth time only its middle, for a code further away. Two pictures have to say the same
  async function look(R,mine){while(on&&mine===run){if(!busy&&!lab()&&v.readyState>=2&&v.videoWidth&&!UI.sheets.slice(UI.sheets.indexOf(me)+1).length){const W=v.videoWidth,H=v.videoHeight,b=v.getBoundingClientRect(),z=Math.max(b.width/W,b.height/H)||1,z2=++turn%4!==3?1:.55,w=Math.min(W,b.width*.94/z)*z2,h=Math.min(H,b.height*.5/z)*z2,s=Math.min(1,900/w)*(z2<1?1.25:1);
        cv.width=Math.round(w*s);cv.height=Math.round(h*s);try{cv.getContext('2d',{willReadFrequently:true}).drawImage(v,(W-w)/2,(H-h)/2,w,h,0,0,cv.width,cv.height);const L=await R(cv,turn%2===1);if(!on||mine!==run)return;if(L.length&&!busy&&!lab()){if(L.includes(last)){found(last);last=''}else last=L[0]}}catch(e){}}
      await new Promise(r=>setTimeout(r,lab()?300:last?40:120))}}
  const good=()=>{el.classList.add('got');try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}UI.beep([880],.08)};
  async function found(c){if(busy)return;busy=true;good();acts();const m=P.byCode(c);if(m)return go(m,{});say('Looking it up');const x=ctl=new AbortController();
    try{const F=await P.product(c,x.signal);if(!on||x.signal.aborted)return;const none=!F||P.check(F).miss.length>=4;if(!none)return go(F,{});
      // the database can't help, so the label does. Without a profile it is typed in
      if(signed()&&can()){busy=false;had={code:c,n:F?F.n:'',b:F?F.b:''};face('label');return}
      go(F||{src:'own',n:'',code:c,u:'g',base:100,kcal:null,p:null,c:null,f:null},{note:F?'':"This one isn't in the database yet. Type the numbers from the pack once, and Firn knows it the next time."})}
    catch(e){if(!on||x.signal.aborted)return;busy=false;el.classList.remove('got');say(e.code==='offline'?'No connection right now. Try again, or close this and type it in.':e.code==='busy'?'The food database is busy. Try again in a minute.':'That took too long. Try again.','bad');later(()=>{if(!busy)hint()},4200)}}
  const go=(F,o)=>{on=false;off();closeSheet(me);open(F,Object.assign({k,from:'code'},o))};

  // ---- the label
  // three pictures in a row of what is in the frame and a little around it, and the sharpest one counts
  async function best(){const W=v.videoWidth,H=v.videoHeight,b=v.getBoundingClientRect(),z=Math.max(b.width/W,b.height/H)||1,f=$('.cfr.big',el).getBoundingClientRect(),m=16,x=Math.max(0,(f.left-m-b.left-(b.width-W*z)/2)/z),y=Math.max(0,(f.top-m-b.top-(b.height-H*z)/2)/z),w=Math.min(W-x,(f.width+2*m)/z),h=Math.min(H-y,(f.height+2*m)/z),s=Math.min(1,2000/Math.max(w,h));let top=null,most=-1;
    for(let i=0;i<3;i++){if(i)await new Promise(r=>setTimeout(r,80));const c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(v,x,y,w,h,0,0,c.width,c.height);const q=crisp(c);if(q>most){most=q;top=c}}return top}
  async function shoot(){if(busy)return;if(!signed()){hint();return}if(ice){thaw();hint();return}if(!live||!v.videoWidth){pick.click();return}busy=true;el.classList.add('snap');setTimeout(()=>el.classList.remove('snap'),260);try{const c=await best();v.pause();if(on)read(c)}catch(e){busy=false;hint()}}
  async function read(c){busy=true;ice=c;el.classList.remove('iced');el.classList.add('read');say('Reading the label');acts();const x=ctl=new AbortController();let late=false;const tm=setTimeout(()=>{late=true;x.abort()},60000),stop=()=>!on||x.signal.aborted&&!late,again=(s,...L)=>{busy=false;el.classList.remove('read');el.classList.add('iced');say(s,'bad');acts(...L)};
    try{const[r,code]=await Promise.all([root.Cloud.label(c.toDataURL('image/jpeg',.86).split(',')[1],x.signal),had&&had.code||codeOn(c).catch(()=>'')]);if(stop())return;const F=r&&r.food;if(F&&F.kcal>=10)F.kcal=Math.round(F.kcal);
      if(!F){busy=false;thaw();say('I found no nutrition table I can read there. Go closer, hold it straight and keep the shine off.','bad');acts('hand');later(()=>{if(!busy)hint()},6500);return}
      good();go(Object.assign({},F,{src:'label',n:F.n||had&&had.n||'',b:F.b||had&&had.b||''},code?{code}:{}),{from:'photo'})}
    catch(e){if(stop())return;const q=late?'slow':e.code;
      if(q==='signed_out'||q==='sign_in'){busy=false;thaw();hint()}
      else if(q==='day_limit')again('That was the last label for today. Tomorrow you can go on.','hand');
      else if(q==='no_key')again('Reading labels is not switched on yet.','hand');
      else if(q==='offline')again('No connection right now. Your photo is still here.','again','hand');
      else again('That did not work. Your photo is still here.','again','fresh','hand')}
    finally{clearTimeout(tm)}}
  const typeIn=()=>{if(had)go({src:'own',n:had.n||'',b:had.b||'',code:had.code,u:'g',base:100,kcal:null,p:null,c:null,f:null},{from:'code',note:'Type the numbers from the pack once, and Firn knows it the next time.'});else{on=false;off();closeSheet(me);hand(k)}};
  ax.addEventListener('click',e=>{const b=e.target.closest('[data-ax]');if(!b||busy)return;const a=b.dataset.ax;if(a==='hand')typeIn();else if(a==='join')root.Account.start();else if(a==='again'&&ice)read(ice);else if(a==='fresh'){thaw();hint()}});
  $('[data-c=shoot]',el).onclick=shoot;

  const bc=$('#bc',el);let bt=0;const typed=now=>{const raw=bc.value.replace(/\D/g,''),c=P.code(raw);clearTimeout(bt);if(c&&(now||raw.length===13))found(c);else if(c)bt=setTimeout(()=>{if(on)found(c)},900);else if(now&&raw)say('That is not a full barcode number. Check the digits.','bad')};bc.addEventListener('input',()=>typed(false));bc.addEventListener('keydown',e=>{if(e.key==='Enter')typed(true)});bc.addEventListener('blur',()=>{if(!lab())typed(true)});
  pick.addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f||busy)return;
    if(lab()){if(!signed()){hint();return}try{busy=true;const c=await still(f,2000);if(!on)return;still_.innerHTML='';still_.append(c);v.pause();read(c)}catch(x){busy=false;if(on)say('I could not open that picture.','bad')}return}
    say('Looking for a barcode');try{const R=await reader(),V={};let c='';for(const m of[1600,2400,900,1200]){const p=await still(f,m);for(const s of[false,true]){for(const x of await R(p,s))if((V[x]=(V[x]||0)+1)>1)c=c||x;if(c||!on)break}if(c||!on)break}if(!on)return;c=c||Object.keys(V)[0];if(c)found(c);else say('I found no barcode in that picture. Try one that is closer and sharp.','bad')}catch(x){if(on)say('I could not open that picture.','bad')}});
  bolt.onclick=async()=>{const n=bolt.getAttribute('aria-pressed')!=='true';try{await tr.applyConstraints({advanced:[{torch:n}]});bolt.setAttribute('aria-pressed',n)}catch(e){bolt.hidden=true}};
  $('.cam',el).addEventListener('click',e=>{if(!live&&!busy&&!ice&&!e.target.closest('button'))start()});face(mode);start();return me}

Object.assign(root.Sheets,{food:open,addfood:hand,eatfood:eaten,scan});root.FoodUI={reader,still,D,can};
})(window);

;/* First start: a few pages, the figure answers along, then the real algorithm builds the week. */
(function(root){
const A=root.App,E=root.Engine,G=root.GYM,{$,$$,esc,ic,th,tabs,segs,ruler,wireRulers}=root.UI;
let p,k=0,again=false,smp=true;
const ORDER=['hello','goal','you','time','focus','gear','lifts','build','plan'];
const GOAL={recomp:['Build muscle, get leaner','A small food gap, all the work goes into muscle'],muscle:['Build muscle','A little more food, a little more size'],strength:['Get stronger','Heavier sets, longer rests'],lean:['Lose fat, keep muscle','A bigger gap, just enough sets to hold on']};
const GP={recomp:'incline-db',muscle:'bb-bench',strength:'squat',lean:'cable-row'};
const LV=[['new','New'],['mid','6 months to 2 years'],['adv','Longer']];
const FC=[['upper','Upper body'],['chest','Chest'],['back','Back'],['shoulders','Shoulders'],['arms','Arms'],['legs','Legs'],['glutes','Glutes'],['abs','Abs'],['calves','Calves']];
const LIFTS=[['bb-bench','Bench press'],['lat-pulldown','Lat pulldown'],['squat','Squat'],['db-press','Dumbbell press'],['leg-press','Leg press']];
const fa=()=>{const a={};p.focus.flatMap(f=>E.FOCUS[f]||[]).forEach(m=>a[m]=1);return a};
const cap=t=>`<p class="c m" style="padding-top:20px">${t}</p>`,wide=h=>`<div class="wide">${h}</div>`;
const pick=(a,L,on)=>`<div class="pick">${L.map(([v,n])=>`<button data-${a}="${v}" aria-pressed="${on(v)}">${n}</button>`).join('')}</div>`;
const Q={
 goal:()=>['What are you training for?',`<div class="opts" role="radiogroup">${Object.keys(GOAL).map(g=>`<button class="opt" role="radio" aria-checked="${p.goal===g}" data-o="goal" data-v="${g}">${th(GP[g])}<span class="f"><span class="w">${GOAL[g][0]}</span><br><span class="c m">${GOAL[g][1]}</span></span><i class="rd">${ic('check')}</i></button>`).join('')}</div>`],
 you:()=>['Your numbers',wide(tabs('sex',[['m','Male'],['f','Female'],['x','Other']],p.sex))+`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 0;margin:16px calc(-1*var(--g)) 0">${ruler('height',{min:140,max:215,step:1,val:p.height,unit:'cm',label:'Height'})}${ruler('weight',{min:40,max:160,step:.5,val:p.weight,every:10,unit:'kg',label:'Weight'})}</div><div style="margin:18px calc(-1*var(--g)) 0">${ruler('age',{min:14,max:80,step:1,val:p.age,unit:'years old',label:'Age'})}</div>`],
 time:()=>['Your training',cap('How long you have been lifting')+wide(tabs('level',LV,p.level))+cap('Days a week')+wide(tabs('days',[2,3,4,5,6].map(n=>[n,n]),p.days))+cap('Minutes each time')+wide(tabs('minutes',[30,45,60,75,90].map(n=>[n,n]),p.minutes))+`<div class="s2"></div><button class="r" role="switch" aria-checked="${p.supersets}" data-sw="supersets"><span class="f">Supersets<br><span class="c m">Two exercises back to back save about a third of the time</span></span><span class="sw"></span></button>`],
 focus:()=>['What should grow most?',`<p class="m" style="padding-bottom:12px">Up to three. They get more sets, the rest gets enough to keep growing.</p>${pick('f',FC,f=>p.focus.includes(f))}`],
 gear:()=>['What you have, what hurts',`<div class="row" style="gap:8px;padding-bottom:16px">${[['all','Full gym'],['db','Dumbbells'],['none','Nothing']].map(([v,n])=>`<button class="go q sm" style="flex:1;font-size:15px;padding:0 6px" data-g="${v}">${n}</button>`).join('')}</div>${pick('e',Object.entries(G.equipment),e=>p.equipment.includes(e))}${cap('Painful joints. Exercises that stress them stay out. For real pain, see a doctor first.')}${pick('j',[['','None'],...Object.entries(G.joints)],j=>j?p.avoid.includes(j):!p.avoid.length)}`],
 lifts:()=>['Weights you know',`<p class="m" style="padding-bottom:8px">Optional. One is enough to set all the others better.</p><div class="list">${LIFTS.map(([id,n])=>{const v=p.known[id]||{};return`<div class="r"><span class="f">${n}</span><input class="fi n" style="width:64px;text-align:right" id="k-${id}" data-k="${id}" data-q="w" inputmode="decimal" placeholder="kg" aria-label="${n} weight in kg" value="${v.w||''}"><span class="m">×</span><input class="fi n" style="width:52px;text-align:right" id="r-${id}" data-k="${id}" data-q="r" inputmode="numeric" placeholder="reps" aria-label="${n} reps" value="${v.r||''}"></div>`}).join('')}</div>`]};
// swiped away half way: the answers wait here, the plan stays as it was
let left=null,base='';
function open(redo){again=!!redo;base=JSON.stringify(A.S.profile);p=JSON.parse(base);if(redo){delete p.split;k=1;if(left&&left.base===base){p=left.p;k=left.k}}else k=0;left=null;const o=$('#onb');o.hidden=false;o.classList.add('off');void o.offsetWidth;o.classList.remove('off');$('#view').classList.add('off');$('#tabs').classList.add('away');draw()}
function close(now){const o=$('#onb'),end=()=>{if(o.classList.contains('off')){o.hidden=true;o.innerHTML=''}};clearInterval(wt);o.classList.add('off');$('#view').classList.remove('off');$('#tabs').classList.remove('away');if(now===true)end();else setTimeout(end,300);UI.restage()}
function leave(now){if(ORDER[k]==='plan'){A.S.onb=true;A.save();close(now);root.Main.tab('today',true);return}const q=JSON.parse(base);delete q.split;const f=document.activeElement;if(f&&$('#onb').contains(f)&&f.blur)f.blur();if(JSON.stringify(q)!==JSON.stringify(p)){left={p,k,base};UI.toast('Your answers are kept. The plan changes when you finish.',{ms:3600})}close(now)}
const HAND='<button class="grab" data-x aria-label="Close"></button>',can=()=>again&&!$('#onb').hidden&&ORDER[k]!=='build';
const joint=()=>{const M={shoulder:['frontDelt','sideDelt'],elbow:['forearms'],wrist:['forearms'],lowback:['lowerBack'],hip:['glutes'],knee:['quads']},a={};p.avoid.flatMap(j=>M[j]).forEach(m=>a[m]=1);return a};
const RM={goal:['plan','Goal'],you:['progress','You'],time:['food','Time'],focus:['today','Focus'],gear:['plan','Gym'],lifts:['progress','Lifts']},room=(a,b)=>{$('#onb')._room=[a,b];UI.room(a,b)};
const SHOW={goal:{cycle:['incline-db','lat-pulldown','squat']},you:{acts:{},yaw:-24},time:{cycle:['cable-row','db-lateral','bb-curl']},gear:{cycle:['bb-bench','cable-fly','db-press','leg-press']},lifts:{cycle:['bb-bench','lat-pulldown','squat']}};
function stageFor(id){const s=$('#onb [data-stage]');if(s)UI.setStage(s,Object.assign({at:[0,.125,1,.265],zoom:id==='you'||id==='focus'||(id==='gear'&&p.avoid.length)?.84:.94},id==='focus'?{acts:fa(),spin:18,yaw:-24}:id==='gear'&&p.avoid.length?{acts:joint(),spin:18,yaw:-24}:SHOW[id]||{}))}
let wt=0;
function draw(){clearInterval(wt);const id=ORDER[k],o=$('#onb');
  if(id==='hello'){room('today','Firn');o.innerHTML=`<div class="ob"><div data-stage style="flex:1;min-height:0"></div><div class="pad st" style="flex:none;padding-bottom:calc(10px + var(--sb))"><h1 class="h" style="padding-bottom:8px">A plan worked out for you</h1><p class="m" style="margin:0 0 22px">From your numbers and from research. Every set has a reason you can read.</p><button class="go" data-n="1">Build my plan</button><button class="go q glass" style="margin-top:10px" data-look>Look around first</button>${root.Account&&!root.Cloud.me?'<div style="display:flex;justify-content:center;padding-top:4px"><button class="t" data-have>I have a profile or an invite</button></div>':''}</div></div>`;UI.setStage($('[data-stage]',o),{cycle:['incline-db','lat-pulldown','db-press','squat','cable-row','db-lateral'],fit:[24,-24,.4],zoom:.94,home:1});return}
  if(id==='build')return build();if(id==='plan')return reveal();
  const[t,h]=Q[id](),n=ORDER.indexOf('lifts');room(...RM[id]);
  // the page changes, the figure stays and moves on to the next pose
  if(!$('.ost',o)){o.innerHTML=`<div class="ob">${again?HAND:''}<div class="wtop"><button class="gb glass" data-n="-1" aria-label="Back">${ic('left')}</button><div class="pr" role="progressbar" aria-valuemax="${n}" aria-label="Progress"><i></i></div><span style="width:44px"></span></div><div class="ost" data-stage></div><div class="q slab"></div><div class="ft"><button class="go" data-n="1"></button></div></div>`}
  $('.wtop .gb',o).style.visibility=again&&k===1?'hidden':'';$('.pr i',o).style.width=k/n*100+'%';$('.pr',o).setAttribute('aria-valuenow',k);const q=$('.q',o);q.classList.remove('in');void q.offsetWidth;q.innerHTML=`<h1 class="h" style="padding-bottom:12px">${t}</h1><div>${h}</div>`;q.classList.add('in');q.scrollTop=0;const u=$('.tabs [aria-checked=true]',q);if(u&&u.scrollIntoView)u.scrollIntoView({block:'nearest',inline:'center'});
  wireRulers(q,(n,v)=>{p[n]=v});next();stageFor(id)}
const next=()=>{const b=$('#onb .ft .go');if(b)b.textContent=ORDER[k]==='lifts'?(Object.values(p.known).some(x=>x.w)?'Build my plan':'Skip and build my plan'):'Continue'};
function build(){const o=$('#onb');A.S.profile=p;const sets=()=>A.sum(A.S.plan.days.map(d=>A.sum(d.items.map(i=>i.sets)))),keepWeek=A.S.week,had=!!A.S.plan;A.makePlan();if(again&&had)A.S.week=keepWeek;root.Screens.st.day=null;const P=A.S.plan,ne=G.exercises.filter(e=>E.usable(e,p)).length,ns=Object.keys(G.studies).length;
  const L=[`${ne} exercises fit your equipment and joints`,`${P.options.length} ways to split your week compared`,`${sets()} sets placed where they add the most`,`First weights from ${Object.values(p.known).some(x=>x.w)?'your lifts':'your body weight'}`,`Checked against ${ns} studies`];
  room('work','Building');o.innerHTML=`<div class="ob"><div data-stage style="flex:1;min-height:0"></div><div class="pad" style="flex:none;padding-bottom:calc(24px + var(--sb))"><ul class="bl glass"><h1 class="h2" style="padding-bottom:10px">Building your week</h1>${L.map(x=>`<li><span class="f">${x}</span>${ic('check')}</li>`).join('')}</ul></div></div>`;UI.setStage($('[data-stage]',o),{acts:{},spin:40,yaw:-30,fit:[-2,-4],zoom:.86});
  const it=P.days.flatMap(d=>d.items);let i=0;const T=UI.still()?60:520;const step=()=>{if(o.hidden)return;const l=$$('.bl li',o)[i];if(l){l.classList.add('on');UI.setActs(A.acts(it.slice(0,Math.ceil(it.length*(i+1)/5))));i++;setTimeout(step,T)}else setTimeout(()=>{k++;draw()},T*.9)};setTimeout(step,T*.7)}
function reveal(){const o=$('#onb'),P=A.S.plan,W=A.weekly(P.days),T=P.targets,ms=Object.keys(G.muscles).filter(m=>T[m]>=4).sort((a,b)=>W.all[b]-W.all[a]).slice(0,8),mx=Math.max(...ms.map(m=>Math.max(W.all[m],T[m])))*1.05;
  room('today','Ready');o.innerHTML=`<div class="ob">${again?HAND:''}<div class="q" style="padding:0"><div data-stage style="height:50cqh"></div><div class="slab" style="padding-bottom:24px"><div class="pad"><h1 class="h">${esc(P.split)}</h1><p class="m" style="margin:4px 0 14px">${P.days.length} days, about ${Math.round(A.sum(P.days.map(d=>A.minutes(d.items)))/P.days.length)} minutes each${P.options.length>1?`, the best of ${P.options.length} splits`:''}</p>
   <div class="list">${P.days.map((d,i)=>`<div class="r"><span class="num1">${i+1}</span><span class="f"><span style="font-weight:600">${esc(d.name)}</span><br><span class="c m">${esc(d.items.slice(0,3).map(i=>G.byId[i.id].name).join(', '))}${d.items.length>3?`, ${d.items.length-3} more`:''}</span></span><span class="v">${A.minutes(d.items)} min</span></div>`).join('')}</div>
   <h2 class="h2" style="padding:26px 0 6px">Sets a week</h2>${ms.map(m=>UI.mbar(m,W.all[m],T[m],mx,'disabled style="opacity:1"')).join('')}
   <div class="s2"></div><div class="plate stats" style="margin:0 -8px;padding:16px 4px"><div><b>${P.nutrition.kcal.toLocaleString('en-US')}</b><span class="c m">kcal a day</span></div><div><b>${P.nutrition.protein} g</b><span class="c m">protein</span></div><div><b>${P.nutrition.diff<0?'−':'+'}${Math.abs(P.nutrition.diff)}</b><span class="c m">to what you burn</span></div></div>
   ${again?'':`<div class="s2"></div><button class="r" role="switch" aria-checked="${smp}" data-smp><span class="f">Fill it with sample training<br><span class="c m">Four weeks, so the charts have something to show</span></span><span class="sw"></span></button>`}</div></div></div>
   <div class="ft" style="background:var(--slab2)"><button class="go" data-end>${again?'Use this plan':'Start'}</button></div></div>`;UI.setStage($('[data-stage]',o),{acts:A.acts(P.days.flatMap(d=>d.items)),spin:14,yaw:-26,at:[0,.13,1,.37],zoom:.84})}
function end(){A.S.onb=true;if(!again&&smp&&!A.S.log.length)A.sampleData();A.save();close();root.Main.tab('today',true)}
function init(){const o=$('#onb');UI.pull(o,{can,gone(){leave(true)}});o.addEventListener('click',e=>{const c=s=>e.target.closest(s);let b;
    if(c('.tabs button'))return;
    if(b=c('[data-n]')){UI.wake();if(again&&k===1&&b.dataset.n==='-1'){close();return}k=Math.max(again?1:0,k+ +b.dataset.n);draw();return}
    if(c('[data-have]'))return root.Account.start();if(c('[data-look]')){A.S.profile=p;A.makePlan();smp=true;end();return}
    if(c('[data-end]'))return end();if(c('[data-x]')){leave();return}
    if(b=c('[data-smp]')){smp=!smp;b.setAttribute('aria-checked',smp);return}
    if(b=c('[data-o]')){p[b.dataset.o]=b.dataset.v;$$('[data-o]',o).forEach(x=>x.setAttribute('aria-checked',x===b));return}
    if(b=c('[data-sw]')){p.supersets=!p.supersets;b.setAttribute('aria-checked',p.supersets);return}
    if(b=c('[data-f]')){const f=b.dataset.f,i=p.focus.indexOf(f),up=['chest','back','shoulders','arms'];if(i>=0)p.focus.splice(i,1);else{if(f==='upper')p.focus=p.focus.filter(x=>!up.includes(x));if(up.includes(f))p.focus=p.focus.filter(x=>x!=='upper');p.focus.push(f);if(p.focus.length>3)p.focus.shift()}$$('[data-f]',o).forEach(x=>x.setAttribute('aria-pressed',p.focus.includes(x.dataset.f)));UI.setActs(fa());return}
    if(b=c('[data-g]')){p.equipment=b.dataset.g==='all'?A.ALL.slice():b.dataset.g==='db'?['dumbbell','bench']:[]}else if(b=c('[data-e]')){const i=p.equipment.indexOf(b.dataset.e);i>=0?p.equipment.splice(i,1):p.equipment.push(b.dataset.e)}
    if(c('[data-g]')||c('[data-e]')){$$('[data-e]',o).forEach(x=>x.setAttribute('aria-pressed',p.equipment.includes(x.dataset.e)));return}
    if(b=c('[data-j]')){const j=b.dataset.j;if(!j)p.avoid=[];else{const i=p.avoid.indexOf(j);i>=0?p.avoid.splice(i,1):p.avoid.push(j)}$$('[data-j]',o).forEach(x=>x.setAttribute('aria-pressed',x.dataset.j?p.avoid.includes(x.dataset.j):!p.avoid.length));stageFor('gear')}});
  segs(o,(n,v)=>{p[n]=n==='sex'||n==='level'?v:+v});
  o.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){const v=parseFloat(t.value.replace(',','.'));const q=p.known[t.dataset.k]=p.known[t.dataset.k]||{};if(v>0&&v<600)q[t.dataset.q]=v;else delete q[t.dataset.q];if(!q.w)delete p.known[t.dataset.k];next()}})}
root.Onb={open,close,leave,can,init,state:()=>({k,p})};
})(window);

;/* The coach: a calm chat. Claude answers with the plan, the history and the study list in hand, word by word, and can put live pieces of the app into an answer.
   It can suggest changes, only a tap applies them. Without a profile the app answers simple questions from the person's own numbers. */
(function(root){
const A=root.App,E=root.Engine,G=root.GYM,U=A.U,UI=root.UI,{$,$$,esc,ic,mark,sheet,th}=UI;
const calm=()=>UI.still(),now=()=>performance.now(),uid=()=>root.crypto&&crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const signed=()=>!!(root.Cloud&&root.Cloud.me);

// ---------- what the coach knows ----------
const planText=()=>A.S.plan.days.map((d,i)=>`Day ${i+1} ${d.name} (${A.minutes(d.items)} min${i===A.S.nextDay?', next':''}): `+d.items.map(x=>{const e=G.byId[x.id],t=A.target(x.id);return`${x.id} ${x.sets}x${x.range[0]}-${x.range[1]}${e.time?'s':` @${E.fmt(t.w)}kg`}`}).join('; ')).join('\n');
function doing(){const a=A.S.active;if(!a)return'';const it=a.items[(a.cur||[0])[0]],e=it&&G.byId[it.id];return`\nIN THE GYM RIGHT NOW: ${a.name}, ${a.items.reduce((n,i)=>n+i.sets.filter(s=>s.done).length,0)} sets done${e?`, at ${e.id}`:''}.`}
function facts(){const S=A.S,p=S.profile,N=S.plan.nutrition,W=A.weekly(S.plan.days).all,f=A.foodToday();const tr=[...new Set(S.log.flatMap(w=>w.items.map(i=>i.id)))].map(id=>{const t=A.trendOf(id),r=A.records(id);return t===null?null:`${id}: est. max ${E.fmt(Math.round(r.one))} kg, ${t>=0?'+':''}${(t*100).toFixed(1)}%`}).filter(Boolean).slice(0,24);
  return`PERSON: ${p.sex}, ${p.age} y, ${p.height} cm, ${p.weight} kg. Goal ${E.GOALS[p.goal].label}. Experience ${E.LEVEL[p.level].label}. ${p.days} days, ${p.minutes} min. Focus: ${p.focus.join(', ')||'none'}. Avoid joints: ${p.avoid.join(', ')||'none'}. Freshness today: ${A.readyToday()||'not given'} of 5.${S.sample?' The training history is sample data.':''}${doing()}
TODAY: ${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}, ${new Date().toTimeString().slice(0,5)}.
PLAN (${S.plan.split}, week ${S.week} of 6, stop with ${E.WEEKS[S.week-1].rir} reps left on big lifts):
${planText()}
WEEKLY SETS (done by plan / target): ${Object.keys(W).filter(m=>W[m]||S.plan.targets[m]>3).map(m=>`${m} ${Math.round(W[m]*2)/2}/${S.plan.targets[m]}`).join(', ')}
PROGRESS: ${tr.join('; ')||'no sessions yet'}
FOOD: target ${N.kcal} kcal, ${N.protein} g protein; today ${Math.round(f.kcal)} kcal, ${Math.round(f.p)} g. Burns about ${N.tdee}.
STUDIES: ${Object.values(G.studies).map(s=>`${s.t} (${s.a}): ${s.s}`).join(' | ')}
EXERCISE IDS: ${G.exercises.map(e=>e.id).join(', ')}`}
const context=()=>`You are the coach inside a gym app called Firn. Answer in simple everyday English, short: two to five sentences, or a list of at most five short lines. You may use **bold** for the one thing that matters, lines that start with "- " or "1. ", and a small table with | between the cells when numbers are compared. No headings, no emoji, no dashes as punctuation. Be warm and direct. Use the person's own numbers below. A line that holds only {{exercise:ID}}, {{sets:ID}} or {{graph:ID}} shows a live piece of the app: the exercise with the moving figure, its planned sets, or its strength over time. Use at most two, and only ids from the list. The plan comes from the app's algorithm; explain it with the rules and studies listed and say when evidence is weak. Never invent a study or a number. You are not a doctor: for sharp pain, injury, dizziness or an eating disorder, say so kindly and point to a professional. If the person wants the plan changed, call the matching propose tool; the app then shows a button and nothing changes until they tap it. Never claim that you changed something.
`+facts();

// ---------- changes it may suggest ----------
let props=[];
const find=id=>{for(const d of A.S.plan.days){const i=d.items.find(x=>x.id===id);if(i)return{d,i}}return null};
const known=id=>{if(!G.byId[id])throw new Error('unknown exercise id');return id},OK='shown to the person, not applied yet';
const TOOLS=()=>[
 {name:'exercise_history',description:'The last sessions of one exercise with every set.',inputSchema:{type:'object',properties:{exercise_id:{type:'string'}},required:['exercise_id']},execute:({exercise_id:id})=>A.hist(known(id)).slice(-6).map(h=>({date:h.date,sets:h.sets.map(s=>`${s.w}kg x ${s.r}, ${s.rir} left`)}))},
 {name:'alternatives',description:'Best replacements for an exercise with this person\'s equipment and joints.',inputSchema:{type:'object',properties:{exercise_id:{type:'string'}},required:['exercise_id']},execute:({exercise_id:id})=>A.similar(known(id),A.S.profile.equipment).slice(0,5).map(x=>({id:x.ex.id,name:x.ex.name,why:A.swapReason(id,x.ex.id)}))},
 {name:'propose_swap',description:'Suggest replacing one planned exercise by another. Shows a button to the person.',inputSchema:{type:'object',properties:{from_id:{type:'string'},to_id:{type:'string'}},required:['from_id','to_id']},execute:({from_id:a,to_id:b})=>{const f=find(a);if(!f||!G.byId[b])throw new Error('not in the plan or unknown id');props.push({k:'swap',a,b,s:f.d.name});return OK}},
 {name:'propose_sets',description:'Suggest a new number of sets (1 to 6) for a planned exercise. Shows a button.',inputSchema:{type:'object',properties:{exercise_id:{type:'string'},sets:{type:'integer'}},required:['exercise_id','sets']},execute:({exercise_id:id,sets})=>{const f=find(id),n=Math.round(+sets);if(!f||!(n>=1&&n<=6))throw new Error('not in the plan or sets out of range');props.push({k:'sets',a:id,n,w:f.i.sets,s:f.d.name});return OK}},
 {name:'propose_new_plan',description:'Suggest rebuilding the whole plan with other days per week (2 to 6), minutes (20 to 120) or focus (upper, chest, back, shoulders, arms, legs, glutes, abs, calves). Shows a button.',inputSchema:{type:'object',properties:{days:{type:'integer'},minutes:{type:'integer'},focus:{type:'array',items:{type:'string'}}}},execute:o=>{const c={};if(o.days>=2&&o.days<=6)c.days=Math.round(o.days);if(o.minutes>=20&&o.minutes<=120)c.minutes=Math.round(o.minutes);if(Array.isArray(o.focus))c.focus=o.focus.filter(f=>E.FOCUS[f]).slice(0,3);if(!Object.keys(c).length)throw new Error('nothing valid to change');props.push({k:'plan',c,s:'Replaces your current days'});return OK}}];
const LOOK={exercise_history:x=>`Looking at your ${name(x.exercise_id)}`,alternatives:()=>'Looking for what fits you',propose_swap:()=>'Preparing the change',propose_sets:()=>'Preparing the change',propose_new_plan:()=>'Preparing the change'};
const name=id=>G.byId[id]?G.byId[id].name.toLowerCase():'sets';
function run(p){const S=A.S;if(p.k==='plan'){const w=S.week;Object.assign(S.profile,p.c);delete S.profile.split;A.makePlan();S.week=w;return true}const f=find(p.a);if(!f)return false;
  if(p.k==='sets')f.i.sets=p.n;else{A.unmate(f.d.items,p.a);const n=A.item(p.b);n.sets=f.i.sets;n.why=[{t:'You and the coach swapped it in.',s:null}];f.d.items[f.d.items.indexOf(f.i)]=n}return true}

// ---------- the chats: the open one, and the ones before ----------
const cur=()=>A.S.chat,info=()=>A.S.talk||(A.S.talk={id:uid(),t:'',at:Date.now()});
const title=q=>{const w=q.replace(/\s+/g,' ').replace(/[?!.\s]+$/,'').split(' ');let t='';for(const x of w){if((t+' '+x).length>34)break;t+=(t?' ':'')+x}t=t||q.slice(0,30);return t[0].toUpperCase()+t.slice(1)};
function put(){const S=A.S;if(!S.chat.length)return;const i=info();if(!i.t){const q=S.chat.find(m=>m.r==='user');i.t=q?title(q.t):'Chat'}S.chats=[{id:i.id,t:i.t,at:i.at,m:S.chat},...(S.chats||[]).filter(c=>c.id!==i.id)].slice(0,20)}
function fresh(){put();A.S.chat=[];A.S.talk={id:uid(),t:'',at:Date.now()};A.save()}
function back(id){const S=A.S,c=(S.chats||[]).find(x=>x.id===id);if(!c)return;put();S.chat=c.m;S.talk={id:c.id,t:c.t,at:c.at};S.chats=S.chats.filter(x=>x.id!==id);A.save()}

// ---------- text that is set well: paragraphs, lists, bold, small tables, live pieces ----------
const PIECE=/^\s*\{\{(exercise|sets|graph):\s*([\w-]+)\s*\}\}\s*$/;
function blocks(t){const B=[],L=t.replace(/\r/g,'').split('\n');let b=null;const end=()=>{b=null};
  for(const l of L){let m;if(!l.trim()){end();continue}
    if(m=PIECE.exec(l)){end();if(G.byId[m[2]]&&!(m[1]==='sets'&&!find(m[2]))&&!B.some(x=>x.k==='piece'&&x.w===m[1]&&x.id===m[2]))B.push({k:'piece',w:m[1],id:m[2]});continue}
    if(/^\s*\{\{[^}]*\}?\}?\s*$/.test(l)){end();continue}
    if(m=/^\s*(?:[-•*]|(\d+)[.)])\s+(.*)$/.exec(l)){const k=m[1]?'ol':'ul';if(!b||b.k!==k){b={k,L:[],n:+m[1]||1};B.push(b)}b.L.push(m[2]);continue}
    if(/^\s*\|/.test(l)){if(!b||b.k!=='table'){b={k:'table',L:[]};B.push(b)}if(!/^[\s|:-]+$/.test(l))b.L.push(l.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim()));continue}
    if(m=/^#+\s+(.*)$/.exec(l)){end();B.push({k:'p',L:['**'+m[1].replace(/\*\*/g,'')+'**']});continue}
    if(b&&(b.k==='ul'||b.k==='ol')&&/^\s{2,}/.test(l)){b.L[b.L.length-1]+=' '+l.trim();continue}
    if(!b||b.k!=='p'){b={k:'p',L:[]};B.push(b)}b.L.push(l.trim())}
  return B}
const plain=t=>t.replace(/\r/g,'').split('\n').filter(l=>!/^\s*\{\{.*\}\}\s*$/.test(l)).join('\n').replace(/\*\*/g,'').replace(/\n{3,}/g,'\n\n').trim();
// one line of words; words that only just came fade in
function words(t,W){if((t.match(/\*\*/g)||[]).length%2)t+='**';let bold=false,o='';for(const part of t.replace(/`/g,'').split('**')){if(part){let h='';if(W)for(const w of part.split(/(\s+)/)){if(!w)continue;if(!w.trim()){h+=' ';continue}const i=W.i++,b=W.b[i]===undefined?(W.b[i]=W.t):W.b[i],a=W.t-b;h+=a<280?`<span class="wnw" style="animation-delay:${(-a).toFixed(0)}ms">${esc(w)}</span>`:esc(w)}else h=esc(part);o+=bold?`<b>${h}</b>`:h}bold=!bold}return o}
const isNum=s=>/^[\s+\-−]?[\d.,]+\s*(kg|lb|%|g|s|kcal|min|reps|sets)?$/i.test(s);
function html(b,W){if(b.k==='ul')return`<ul>${b.L.map(x=>`<li>${words(x,W)}</li>`).join('')}</ul>`;if(b.k==='ol')return`<ol start="${b.n}">${b.L.map(x=>`<li>${words(x,W)}</li>`).join('')}</ol>`;
  if(b.k==='table'){const n=Math.min(4,Math.max(...b.L.map(r=>r.length)));return`<div class="tb"><table>${b.L.map((r,i)=>`<tr>${Array.from({length:n},(_,j)=>{const c=r[j]||'',t=i?'td':'th';return`<${t}${isNum(b.L[1]&&b.L[1][j]||'')?' class="n"':''}>${words(c,W)}</${t}>`}).join('')}</tr>`).join('')}</table></div>`}
  return`<p>${b.L.map(x=>words(x,W)).join('<br>')}</p>`}
function write(el,t,W,live){const B=blocks(t);if(!el._k)el._k=[];B.forEach((b,i)=>{const last=i>=B.length-2&&W,k=JSON.stringify(b);if(el._k[i]===k&&!(last||el._soft===i)){if(W)W.i+=count(b);return}let n=el.children[i];const d=document.createElement('div');d.className='bk '+b.k;if(b.k==='piece'){if(el._k[i]===k)return;d.append(piece(b,live))}else d.innerHTML=html(b,W);if(n)n.replaceWith(d);else el.append(d);el._k[i]=k});el._soft=W?B.length-1:-1;while(el.children.length>B.length){el.lastChild.remove();el._k.pop()}}
const count=b=>(b.L||[]).flat().join(' ').replace(/\*\*/g,'').split(/\s+/).filter(Boolean).length;

// ---------- live pieces of the app ----------
const mus=e=>Object.keys(e.m).filter(k=>e.m[k]>=.5).slice(0,3).map(k=>G.muscles[k]).join(', ');
const kg=()=>A.S.set.units==='kg',LB=2.20462;
function piece(b,live){const e=G.byId[b.id],f=find(b.id),d=document.createElement('div');
  if(b.w==='exercise'){d.className='pc pe';const t=f&&A.target(b.id);d.innerHTML=`<button class="pct" data-open="${esc(b.id)}" aria-label="Open ${esc(e.name)}"><span class="ps">${th(b.id)}</span><span class="pn"><b class="nm">${esc(e.name)}</b><span class="c m">${esc(mus(e))}</span>${f?`<span class="c n pcr">${f.i.sets} × ${f.i.range[0]} to ${f.i.range[1]}${e.time?' s':''}${t&&t.w&&!e.time?`, ${U.show(t.w)} ${U.unit()}`:''}</span>`:''}</span></button>`;d._ex=b.id;return d}
  if(b.w==='sets'){d.className='pc';const i=f.i,t=A.target(b.id),rir=t.rir;d.innerHTML=`<button class="pct ph" data-open="${esc(b.id)}"><span class="f nm el">${esc(e.name)}</span><span class="c m">${esc(f.d.name)}</span></button><div class="tk"><u>${'<i></i>'.repeat(i.sets)}</u></div><div class="cols pq"><div><b class="n">${i.sets}</b><span class="c m">sets</span></div><div><b class="n">${i.range[0]} to ${i.range[1]}</b><span class="c m">${e.time?'seconds':'reps'}</span></div>${e.time?'':`<div><b class="n">${t.w?U.show(t.w):'Body'}</b><span class="c m">${t.w?U.unit()+(e.hand?' each':''):'weight'}</span></div>`}<div><b class="n">${rir===undefined?'':rir}</b><span class="c m">reps left</span></div></div>`;return d}
  d.className='pc pcg';d.innerHTML=`<button class="pct ph" data-open="${esc(b.id)}"><span class="f nm el">${esc(e.name)}</span><span class="c m">Strength</span></button><div class="ax"></div>`;
  const draw=()=>{const c=A.curve(b.id),q=e.time||kg()?1:LB,t=A.trendOf(b.id);UI.line($('.ax',d),c.map(x=>({d:x.d,v:x.v*q})),{unit:e.time?'seconds':`${U.unit()} estimated max`,fmt:x=>e.time?Math.round(x):x.toFixed(1),label:e.name,inset:76,h:150,note:t===null?'':`${t>=0?'+':''}${(t*100).toFixed(0)}%`})};d._draw=()=>{d._draw=null;draw()};requestAnimationFrame(()=>d._draw&&d._draw());return d}
const graphs=()=>$$('.pcg',box).forEach(d=>d._draw&&d._draw());
// the newest exercise in the chat moves, the others are pictures: one figure is all a phone should draw here
function alive(){if(!box)return;const L=$$('.pe',box),n=L[L.length-1];L.forEach(x=>{const s=$('.ps',x);if(x===n){if(!s._s&&!calm()){s.classList.add('live');UI.setStage(s,{ex:x._ex,zoom:1.04})}}else if(s._s){s._s=null;s._up=0;s.classList.remove('live','shown');const c=$('canvas',s);if(c)c.remove()}});UI.thumbs()}

// ---------- a change it suggests: what is, what would be, one tap ----------
function card(p){const d=document.createElement('div');d.className='pc pk';const a=G.byId[p.a],b=G.byId[p.b];let top='';
  if(p.k==='swap')top=`<div class="csw"><span>${th(p.a)}<span class="c m">${esc(a.name)}</span></span>${ic('right')}<span>${th(p.b)}<span class="c w">${esc(b.name)}</span></span></div>`;
  else if(p.k==='sets')top=`<div class="row"><span class="f lk"><b class="nm">${esc(a.name)}</b><span class="c m">${esc(p.s)}</span></span><span class="big n">${p.w}</span>${ic('right')}<span class="big n cup">${p.n}</span><span class="c m">sets</span></div>`;
  else top=`<b class="nm">A new plan</b><p class="m">${esc([p.c.days&&`${p.c.days} days a week`,p.c.minutes&&`${p.c.minutes} minutes`,p.c.focus&&(p.c.focus.map(f=>(E.FOCUS[f].label||f).toLowerCase()).join(', ')||'no')+' focus'].filter(Boolean).join(', '))}</p>`;
  const say=()=>{const f=$('.pf',d);f.innerHTML=p.done?`<span class="ok">${ic('check')}Your plan is updated</span>${p._u?'<button class="t" data-u>Undo</button>':''}`:`<button class="go gsm" data-do>Change my plan</button>`;const g=$('[data-do]',f),u=$('[data-u]',f);
    if(g)g.onclick=()=>{const S=A.S,was=JSON.stringify({plan:S.plan,profile:S.profile,nextDay:S.nextDay,week:S.week});if(!run(p)){UI.toast('This is no longer in your plan');return}S.plan.edited=true;p.done=1;Object.defineProperty(p,'_u',{value:was,configurable:true,enumerable:false});A.save();root.Main.render();say()};
    if(u)u.onclick=()=>{Object.assign(A.S,JSON.parse(p._u));p.done=0;delete p._u;A.save();root.Main.render();say()}};
  d.innerHTML=top+'<div class="pf"></div>';say();return d}

// ---------- the page ----------
let me=null,box=null,busy=null,edit=-1,unkb=null;
const part=()=>{const h=new Date().getHours();return h<5?'Still up':h<12?'Good morning':h<18?'Good afternoon':'Good evening'};
function starters(){const S=A.S,d=S.plan.days[S.nextDay],first=d&&d.items[0]&&G.byId[d.items[0].id],f=A.foodToday(),N=S.plan.nutrition,L=[];
  if(S.active){const it=S.active.items[(S.active.cur||[0])[0]],e=it&&G.byId[it.id];L.push('How long should I rest now?');if(e)L.push(`How do I do the ${e.name.toLowerCase()} well?`);L.push('This weight feels too heavy today','Something hurts, what now?');return{s:`You are in the middle of ${S.active.name}.`,L}}
  if(first)L.push(`Why do I start with the ${first.name.toLowerCase()}?`);if(S.log.length>2)L.push('Am I getting stronger?');else L.push('How hard should a set be?');L.push(N.protein-f.p>25?'What should I eat tonight?':'I only have three days this week');L.push('My shoulder feels off, what now?');
  const done=S.log.some(w=>w.date===A.dayKey());return{s:done?`You trained today. ${d?d.name+' comes next.':''}`:d?`${d.name} is next, about ${A.minutes(d.items)} minutes.`:'',L:L.slice(0,4)}}
function start(){const s=starters(),n=(A.S.name||'').split(' ')[0],d=document.createElement('div');d.className='hello';d.innerHTML=`${mark('xl',1)}<h2 class="h">${part()}${n?', '+esc(n):''}</h2><p class="m">${esc(s.s)} What do you want to know?</p><div class="asks">${s.L.map((q,i)=>`<button data-ask style="--i:${i}"><span class="f">${esc(q)}</span>${ic('right')}</button>`).join('')}</div>`;return d}
const SAY={off:'No internet right now. Until it is back I answer from your own numbers.',out:'You have used your questions for today. New ones come tomorrow, and simple ones I still answer from your own numbers.',sign:'Without a profile I answer simple questions from your own numbers.'};
// the last question of the day may be tried again: the server counts it once
const spent=m=>{const l=A.S.asked;return!!l&&l.d===A.dayKey()&&l.n<=0&&!(m&&m.q&&l.q===m.q)};
function note(){if(!me)return;const n=$('[data-note]',me.el),l=A.S.asked,cl=!!root.Cloud;let t='',b='';if(cl&&!signed()){t=SAY.sign;b='<button class="t" data-c="sign">Sign in</button>'}else if(root.navigator.onLine===false)t=SAY.off;else if(cl&&spent())t=SAY.out;else if(cl&&l&&l.d===A.dayKey()&&l.n<4)t=`${l.n} question${l.n>1?'s':''} left today.`;const h=t?`<span>${esc(t)}</span>${b}`:'';if(n._h!==h){n._h=h;n.innerHTML=h;n.hidden=!t}}
// one question with its answer. The newest one is as tall as the page, so the answer grows downwards and nothing jumps.
function turn(m,i){const s=document.createElement('section');s.className='tn';s._i=i;const u=document.createElement('div');u.className='me';u.textContent=m.t;s.append(u);const k=document.createElement('div');k.className='mk';k.innerHTML=`<button class="ib" data-c="edit" aria-label="Edit this question">${ic('pen')}</button>`;s.append(k);return s}
function answer(s,m){const a=document.createElement('div');a.className='ca'+(m.bad?' bad':'');s.append(a);if(m.t)write(a,m.t);return foot(s,a,m)}
function foot(s,a,m){a._m=m;const y=m.stop?'You stopped this answer.':m.w;if(y){const p=document.createElement('p');p.className='c m wy';p.textContent=y;s.append(p)}(m.ch||[]).forEach(p=>s.append(card(p)));const r=document.createElement('div');r.className='cr';r.innerHTML=(m.bad?'':`<button class="ib" data-c="copy" aria-label="Copy this answer">${ic('copy')}</button>`)+`<button class="ib crt" data-c="again" aria-label="Answer again">${ic('again')}${m.bad?'<span>Try again</span>':''}</button>`;s.append(r);return a}
function turns(C,a,b){const f=document.createDocumentFragment();let s=null;for(let i=a;i<b;i++){const m=C[i];if(m.r==='user'||!s){s=turn(m.r==='user'?m:{t:''},i);if(m.r!=='user')s.firstChild.remove();f.append(s)}if(m.r!=='user')answer(s,m)}return f}
// a long chat opens with its last page. What was said before is put above it when everything stands still, or when somebody scrolls up to it.
let early=null;
function build(ms=0){clearTimeout(build.a);clearTimeout(build.e);early=null;box.textContent='';box.classList.remove('run');const C=cur();if(!C.length)box.append(start());let from=0;const Q=C.map((m,i)=>m.r==='user'?i:-1).filter(i=>i>=0);if(Q.length>4)from=Q[Q.length-3];box.append(turns(C,from,C.length));graphs();head();note();
  const b=box;if(from){early=()=>{if(box!==b||cur()!==C||!early)return;clearTimeout(build.e);early=null;const h=b.scrollHeight,y=b.scrollTop;b.prepend(turns(C,0,from));graphs();b.scrollTop=y+b.scrollHeight-h;UI.thumbs()};const go=()=>{if(box!==b||!early)return;if(busy||b._hand){build.e=setTimeout(go,300);return}early()};build.e=setTimeout(go,ms+180)}
  if(ms)build.a=setTimeout(()=>{if(box===b)alive()},ms);else alive()}
function head(){if(!me)return;const i=A.S.talk,h=$('[data-name]',me.el);h.textContent=cur().length&&i&&i.t||'Coach';$('[data-c=new]',me.el).disabled=!cur().length;$('.hm',me.el).hidden=!cur().length;const n=(A.S.chats||[]).length;$('[data-c=list]',me.el).hidden=!n}
// a graph is drawn one frame later and makes the page longer, so the end is looked up again
const end=()=>{const f=()=>{if(box&&!busy)box.scrollTop=box.scrollHeight};f();requestAnimationFrame(()=>requestAnimationFrame(f))};
// how far the last line is below the edge
const below=()=>{const l=box&&box.querySelector('.tn:last-of-type');if(!l||!l.lastElementChild)return 0;return l.lastElementChild.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom};
let dq=0;const down=()=>{if(!dq)dq=requestAnimationFrame(()=>{dq=0;if(!me||!box)return;$('[data-c=down]',me.el).classList.toggle('on',below()>70);me.el.classList.toggle('past',box.scrollTop>6)})};
const lift=(el,d)=>{if(d&&!calm()&&el.animate)el.animate([{transform:`translate3d(0,${d}px,0)`},{transform:'none'}],{duration:280,easing:'cubic-bezier(.32,.72,0,1)'})};
const go2=(y,soft)=>{if(box.scrollTo&&soft&&!calm())box.scrollTo({top:y,behavior:'smooth'});else box.scrollTop=y};

// a question that was typed but not sent
let typed='';
function open(q){if(me&&!me.dead){if(q)send(q);return}const b=document.querySelector('#tabs .coach'),app=$('#app').getBoundingClientRect(),r=b&&b.getBoundingClientRect(),from=r&&r.width&&!document.querySelector('#wo:not([hidden]):not(.off)');
  me=sheet(`<div class="shd chd"><button class="ib" data-c="list" aria-label="Chats before">${ic('chats')}</button><span class="hm" hidden>${mark()}</span><h2 class="w f el" data-name>Coach</h2><button class="ib" data-c="new" aria-label="New chat">${ic('pen')}</button></div>
   <div class="sc pad talk" data-m></div><div class="cft"><button class="cdn glass" data-c="down" aria-label="To the last line" tabindex="-1">${ic('down')}</button><p class="cnt c m" data-note hidden></p><div class="cb glass"><textarea class="fi f" id="cq" rows="1" placeholder="Ask your coach" aria-label="Message to the coach" enterkeyhint="${matchMedia('(pointer:coarse)').matches?'enter':'send'}"></textarea><button class="ib snd" data-go aria-label="Send"><span class="s1x">${ic('send')}</span><i class="csq"></i></button></div></div>`,
   {full:true,raw:true,nofocus:1,label:'Coach',cls:'chat'+(from&&!calm()?' grown':''),onclose(){if(busy)busy.stop(true);box=null;me=null;edit=-1;if(unkb)unkb();unkb=null}});
  const el=me.el,mine=me;box=$('[data-m]',el);
  // it grows out of its button in one single movement that belongs to it from its first picture on: nothing is taken off or swapped when it ends, so nothing can start twice
  const soft=from&&!calm();me.sc.classList.add('csh');if(soft){el.style.setProperty('--bx',(r.left+r.width/2-app.left).toFixed(0)+'px');el.style.setProperty('--by',(r.top+r.height/2-app.top-(el.offsetTop||0)).toFixed(0)+'px')}
  build(soft?480:420);end();
  const t=$('#cq'),grow=()=>{typed=t.value;UI.Pop.busy=performance.now();t.style.height='44px';t.style.height=Math.min(146,Math.max(44,t.scrollHeight))+'px';el.classList.toggle('has',!!t.value.trim())};
  const send1=()=>{if(busy){busy.stop();return}const v=t.value.trim();if(!v)return;t.value='';grow();if(edit>=0){const i=edit;edit=-1;el.classList.remove('ed');cut(i)}send(v)};
  if(typed&&!q){t.value=typed;requestAnimationFrame(grow)}
  $('[data-go]',el).onclick=send1;t.addEventListener('input',grow);t.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();if(!busy)send1()}});
  box.addEventListener('scroll',()=>{UI.Pop.hold=performance.now()+160;if(early&&box.scrollTop<500)early();down()},{passive:true});for(const[n,k]of[['touchstart',1],['touchend',0],['touchcancel',0]])box.addEventListener(n,()=>{if(box)box._hand=k},{passive:true});
  el.addEventListener('click',e=>{const k=e.target.closest('[data-c]'),a=e.target.closest('[data-ask]'),o=e.target.closest('[data-open]');if(a&&!busy){send(a.textContent);return}if(o){root.Sheets.exercise(o.dataset.open);return}if(!k)return;const s=k.closest('.tn');
    ({new(){if(busy)busy.stop(true);fresh();turnover();t.focus&&!matchMedia('(pointer:coarse)').matches&&t.focus()},list:past,down:()=>go2(box.scrollTop+below()+24,true),sign(){UI.closeSheet(mine);root.Sheets.profile()},
      copy(){const m=$('.ca',s)._m;copy(plain(m.t))},again(){if(!busy)again(s._i)},edit(){if(busy)return;edit=s._i;el.classList.add('ed');t.value=cur()[s._i].t;grow();t.focus()}})[k.dataset.c]()});
  // the text field stays on the keyboard, and nothing is pushed out of the page
  const vv=root.visualViewport;if(vv){const f=()=>{if(!me||me!==mine)return;const h=Math.max(0,Math.round(root.innerHeight-vv.height-vv.offsetTop)),on=h>90,at=box.scrollHeight-box.scrollTop-box.clientHeight,kb=on?h:0;if(kb!==(el._kb||0)){el._kb=kb;const c=$('.cft',el),y=c.getBoundingClientRect().top;el.style.setProperty('--kb',kb+'px');el.classList.toggle('chkb',on);lift(c,y-c.getBoundingClientRect().top)}if(on&&(vv.offsetTop>0||root.scrollY>0))root.scrollTo(0,0);if(on&&at<120)requestAnimationFrame(()=>{if(box&&!busy)go2(box.scrollTop+Math.max(0,below()+16))});down()};vv.addEventListener('resize',f);vv.addEventListener('scroll',f);unkb=()=>{vv.removeEventListener('resize',f);vv.removeEventListener('scroll',f)}}
  if(q)send(q)}
addEventListener('online',()=>note());addEventListener('offline',()=>note());
function turnover(){if(!box)return;build();box.scrollTop=0;if(!calm()&&box.animate)box.animate([{opacity:0,transform:'translate3d(0,10px,0)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.32,.72,0,1)'})}
async function copy(t){try{await navigator.clipboard.writeText(t);UI.toast('Copied')}catch(e){const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}x.remove();UI.toast(ok?'Copied':'Copying is not allowed here')}}
function cut(i){const C=cur();C.splice(i);$$('.tn',box).forEach(s=>{if(s._i>=i)s.remove()})}
function past(){const S=A.S;put();const d=t=>{const n=Math.round((new Date(A.dayKey())-new Date(A.dayKey(new Date(t))))/864e5);return n<=0?'Today':n===1?'Yesterday':n<7?new Date(t).toLocaleDateString('en-GB',{weekday:'long'}):new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
  const rows=()=>S.chats.map(c=>`<div class="r"><button class="f lk" data-id="${esc(c.id)}"><span class="nm el">${esc(c.t)}</span><span class="c m">${d(c.at)}${S.talk&&c.id===S.talk.id&&S.chat.length?', open now':''}</span></button><button class="ib end" data-del="${esc(c.id)}" aria-label="Delete ${esc(c.t)}">${ic('x')}</button></div>`).join('')||'<p class="m" style="padding:10px 0 24px">No chats yet.</p>';
  const p=sheet(`<div class="list pad chl">${rows()}</div>`,{title:'Chats',label:'Chats'});p.el.addEventListener('click',e=>{const o=e.target.closest('[data-id]'),x=e.target.closest('[data-del]');if(o){UI.closeSheet(p);if(busy)busy.stop(true);if(!S.talk||o.dataset.id!==S.talk.id||!S.chat.length){back(o.dataset.id);turnover();end()}}
    if(x){const id=x.dataset.del,was=S.chats,wc=S.chat,wt=S.talk;S.chats=S.chats.filter(c=>c.id!==id);if(S.talk&&S.talk.id===id){if(busy)busy.stop(true);S.chat=[];S.talk=null;turnover()}A.save();$('.chl',p.el).innerHTML=rows();head();UI.toast('Chat deleted',{act:'Undo',f:()=>{S.chats=was;S.chat=wc;S.talk=wt;A.save();if(p.el.isConnected)$('.chl',p.el).innerHTML=rows();turnover()}})}})}

// ---------- asking ----------
let sample,asked=false;async function get(){if(asked)return sample;asked=true;try{sample=root.claude&&root.claude.use?await Promise.race([root.claude.use('sample'),new Promise(r=>setTimeout(()=>r(null),20000))]):null}catch(e){sample=null}if(!sample)asked=false;return sample}
function again(i){const C=cur(),m=C[i];if(!m||m.r!=='user')return;C.splice(i+1);const s=$$('.tn',box).find(x=>x._i===i);if(!s)return;while(s.children.length>2)s.lastChild.remove();$$('.tn',box).forEach(x=>{if(x._i>i)x.remove()});ask(m,s)}
function send(q){if(busy||!box)return;const C=cur(),m={r:'user',t:q.slice(0,3900),q:uid()};if(!C.length){const h=$('.hello',box);if(h)h.remove();const i=info();i.t=title(q);i.at=Date.now()}C.push(m);const s=turn(m,C.length-1);box.append(s);head();ask(m,s)}
const lines=()=>{const M=cur().filter(m=>!m.bad&&m.t).slice(-9).map(m=>({role:m.r,content:m.t.slice(0,3900)}));while(M.length&&M[0].role!=='user')M.shift();const J=[];M.forEach(m=>{const x=J[J.length-1];if(x&&x.role===m.role)x.content=(x.content+'\n'+m.content).slice(0,3900);else J.push(m)});return J};
async function ask(m,s){const C=cur(),b=box,el=me.el,ac=new AbortController(),out={r:'assistant',t:''};props=[];
  box.classList.add('run');el.classList.add('busy');$('[data-go]',el).setAttribute('aria-label','Stop');
  s.style.setProperty('--h',Math.max(0,box.clientHeight-26)+'px');$$('.tn.last',box).forEach(x=>x.classList.remove('last'));s.classList.add('last');
  const a=document.createElement('div');a.className='ca';a.setAttribute('aria-live','polite');a.setAttribute('aria-busy','true');const w=document.createElement('p');w.className='tw2 m';w.innerHTML=mark('go1')+'<span></span>';s.append(a,w);let wt=setTimeout(()=>{const x=$('span',w);if(x&&!x.textContent)x.textContent='Thinking'},900);
  requestAnimationFrame(()=>{if(box===b)go2(box.scrollTop+s.getBoundingClientRect().top-box.getBoundingClientRect().top-8,true)});
  // the words come evenly, however the network delivers them
  let want='',n=0,shown='',last=now(),done=false,fin;const W={b:[],i:0,t:0},all=new Promise(r=>fin=r),alive0=()=>box===b&&s.isConnected;
  const paint=(t,f)=>{if(!alive0())return;W.i=0;W.t=now();write(a,t,f?null:W,true);if($('.pe .ps:not(.live)',a))alive()};
  const step=()=>{if(!alive0()){fin();return}const t=now(),dt=Math.min(.1,(t-last)/1000);last=t;const left=want.length-n;if(left>0)n=Math.min(want.length,n+Math.max(1,(55+left*(done?5:2.4))*dt));let c=Math.floor(n);if(c<want.length||!done){const k=Math.max(want.lastIndexOf(' ',c),want.lastIndexOf('\n',c));c=k<0?0:k}const v=want.slice(0,c);if(v!==shown){shown=v;if(v)w.classList.add('out');paint(v);down()}
    if(done&&n>=want.length){setTimeout(fin,calm()||stopped?0:260);return}requestAnimationFrame(step)};
  const text=t=>{if(stopped)return;want=t.replace(/^\s+/,'');if(calm()){const k=Math.max(want.lastIndexOf(' '),want.lastIndexOf('\n')),v=want.slice(0,Math.max(0,k));if(v&&v!==shown){shown=v;w.classList.add('out');paint(v,true);down()}}},look=t=>{const x=$('span',w);if(x){w.classList.remove('out');x.textContent=t}};
  let stopped=false;const halt=new Promise((_,no)=>ac.signal.addEventListener('abort',()=>no({code:'stopped'})));halt.catch(()=>{});busy={stop(quiet){stopped=true;ac.abort();if(quiet)n=want.length}};
  if(!calm())requestAnimationFrame(step);
  try{let r;const net=root.navigator.onLine!==false,left=k=>{if(k>=0&&k!==null)A.S.asked={d:A.dayKey(),n:k,q:m.q}};
    if(signed()&&net&&!spent(m)){r=await Promise.race([root.Cloud.coach({context:facts(),messages:lines(),tools:TOOLS(),signal:ac.signal,onText:text,onTool:(k,x)=>look(LOOK[k]?LOOK[k](x):''),onLeft:left,turn:m.q}),halt]);left(r.left)}
    else{if(signed())out.w=net?'From your own numbers, because your questions for today are used up.':'From your own numbers, because there is no internet right now.';const sm=signed()||root.Cloud?null:await get();if(sm){const M=lines();M[0]={role:'user',content:context()+'\n\nFIRST MESSAGE FROM THE PERSON:\n'+M[0].content};r=await sm(M,{model:'claude-haiku-5-5',modelTier:'default',cache:false,signal:ac.signal,tools:TOOLS(),onText:({text:t})=>{if(t)text(t)}});if(stopped)throw{code:'stopped'}}else{await new Promise(z=>setTimeout(z,calm()?0:480));r={text:offline(m.t)}}}
    text(r.text||'I have no good answer to that. Try asking it another way.');out.t=want}
  catch(e){const c=stopped?'stopped':e&&e.code;
    if(c==='stopped'||(e&&e.name==='AbortError')){out.t=shown||'';out.stop=1;if(calm())out.t=want;want=out.t;n=want.length}
    else if(c==='day_limit'){A.S.asked={d:A.dayKey(),n:0};text(offline(m.t));out.t=want;out.w='From your own numbers, because your questions for today are used up.'}
    else if(c==='offline'){text(offline(m.t));out.t=want;out.w='From your own numbers, because there is no internet right now.'}
    else if(['no_key','server','claude'].includes(c)){text(offline(m.t));out.t=want;out.w='From your own numbers, the full coach does not answer right now.'}
    else{text(e&&e.text?e.text:c==='signed_out'||c==='sign_in'?'Please sign in again under your profile.':c==='not_granted'?'The coach needs your OK to use Claude. Everything else in the app works without it.':c==='rate_limited'?'Too many questions right now. Try again in a few minutes.':'I could not answer just now.');out.t=want;out.bad=1}}
  done=true;if(!calm())await all;clearTimeout(wt);
  const ch=stopped?[]:props.splice(0).slice(0,3);if(ch.length)out.ch=ch;if(!out.t&&ch.length)out.t='Here is the change.';
  if(C===A.S.chat&&C.includes(m)&&(out.t||out.stop)){C.push(out);if(C.length>40)C.splice(0,C.length-40)}
  busy=null;const i=A.S.talk;if(i)i.at=Date.now();A.save();
  if(alive0()){w.remove();a.removeAttribute('aria-busy');a.classList.toggle('bad',!!out.bad);if(out.t)write(a,out.t);foot(s,a,out);s._i=C.indexOf(m);$$('.tn',box).forEach(x=>{const u=$('.me',x);if(u&&x!==s){const j=C.findIndex((q,z)=>q.r==='user'&&q.t===u.textContent);if(j>=0)x._i=j}});box.classList.remove('run');alive();note();head();down()}
  if(el.isConnected){el.classList.remove('busy');const g=$('[data-go]',el);if(g)g.setAttribute('aria-label','Send')}}

// ---------- without Claude the app still answers from the person's own numbers and the studies ----------
function offline(q){const s=' '+q.toLowerCase(),S=A.S,has=(...w)=>w.some(x=>s.includes(' '+x)),src=(id,b='')=>{const t=G.studies[id];return t?(b?b+' ':'')+t.s+` (${t.a})`:b};
  const d=S.plan&&S.plan.days[S.nextDay],pc=x=>Math.round(Math.abs(x)*100)+'%',named=G.exercises.filter(e=>s.includes(' '+e.name.toLowerCase())).sort((a,b)=>b.name.length-a.name.length)[0];
  if(has('hurt','pain','feels off','sore joint','injur'))return'**Stop what hurts and swap it.** The app shows the closest exercise that does not hurt.\n\n- Under your profile, in pain, you can leave out a joint and the plan is written without it.\n- If it stays or gets worse, let a doctor or physio look at it.';
  if(has('progress','stronger','stall','am i getting')){const up=[...new Set(S.log.flatMap(w=>w.items.map(i=>i.id)))].map(id=>[G.byId[id]&&G.byId[id].name,A.trendOf(id),id]).filter(x=>x[0]&&x[1]!==null).sort((a,b)=>b[1]-a[1]);if(!up.length)return src('progress','After three sessions of an exercise I can tell you.');
    const good=up.filter(x=>x[1]>.005),best=up[0],bad=up[up.length-1];return(good.length?`**${good.length*2>=up.length?'Yes':'In part'}.** ${good.length} of ${up.length} exercises are up since you started, ${best[0]} the most with ${pc(best[1])}.`:`**Not yet.** None of your ${up.length} exercises with enough sessions is up.`)+(bad[1]<-.005?` ${bad[0]} is down ${pc(bad[1])}.`:'')+`\n\n{{graph:${best[2]}}}`}
  if(has('eat','food','protein','kcal','calorie','meal','dinner','tonight')&&S.plan){const N=S.plan.nutrition,f=A.foodToday(),k=N.kcal-Math.round(f.kcal),p=N.protein-Math.round(f.p);if(p<=0)return k>0?`Your protein is done for today. **${k.toLocaleString('en')} kcal** are left, eat what you like.`:'You have reached your protein and your calories for today.';
    const o=root.FOODS.filter(x=>x.p>=15).sort((a,b)=>Math.abs(a.p-p)-Math.abs(b.p-p)).slice(0,3);return`You have **${Math.max(0,k).toLocaleString('en')} kcal** and **${p} g protein** left today.`+(o.length?` These come close:\n\n| Food | Protein | kcal |\n${o.map(x=>`| ${x.n}, ${x.q} | ${Math.round(x.p)} g | ${Math.round(x.kcal)} |`).join('\n')}`:'')}
  if(has('start with','first exercise','why this exercise','order')&&d&&d.items[0]){const e=G.byId[d.items[0].id],m=Object.keys(e.m).filter(k=>e.m[k]===1).map(k=>G.muscles[k].toLowerCase());return`**${e.name}** comes first because ${e.type==='compound'?'it works several joints and you lift it best while you are fresh':'it is what this day is built around'}.`+(m.length?` It trains your ${m.join(' and ')}.`:'')+`\n\n{{exercise:${e.id}}}`}
  if(named&&has('how do i','how to','technique','form','well','show')){return`Three things make the ${named.name.toLowerCase()} good:\n\n${(named.cues||[]).slice(0,3).map((c,i)=>`${i+1}. ${c}`).join('\n')}\n\n{{exercise:${named.id}}}`}
  if(has('days this week','only have','less time','miss','busy'))return src('split','Change your days under your profile and the plan spreads your sets over them.');
  const T=[['rest',['rest','pause','break between']],['superset',['superset']],['refalo',['fail','how hard','effort']],['deload',['deload','tired','lighter']],['load',['heavy','light weight']],['spot',['belly','abs']],['machines',['machine','free weight']],['breaks',['holiday','vacation','time off']],['split',['split','full body']],['volume',['sets','volume','how much']]],hit=T.find(t=>G.studies[t[0]]&&has(...t[1]));
  if(named)return`This is the ${named.name.toLowerCase()} in your plan.\n\n{{exercise:${named.id}}}${find(named.id)?`\n{{sets:${named.id}}}`:''}`;
  return hit?src(hit[0]):"I can tell you about:\n\n- your progress and today's food\n- the order of your exercises\n- sets, rest and effort\n- lighter weeks and days off"}
root.Coach={open,context,TOOLS,get props(){return props},blocks,plain,title,offline,run,get busy(){return!!busy}};
})(window);

;/* What makes the page an app of its own: the page that explains how to add it, full screen, offline, updates and the screen staying on during a workout. */
(function(root){
const d=document,H=d.documentElement,nav=navigator,ua=nav.userAgent,$=(s,r=d)=>r.querySelector(s);
const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&nav.maxTouchPoints>1),android=/Android/.test(ua);
const mq=q=>{try{return matchMedia(q).matches}catch(e){return false}};
const app=nav.standalone===true||mq('(display-mode: standalone)')||mq('(display-mode: fullscreen)');
let born=performance.now(),slept=0,touched=false,boot=null,reg=null,fresh=null,saved=0,checked=0,state='';
if(app)H.classList.add('app');
addEventListener('pointerdown',()=>{touched=true},{capture:true,passive:true});

// ---------- the strip behind the clock has the colour of the room ----------
let last='';
function tint(){const r=$('#bar-tint');if(!r)return;const m=(getComputedStyle(r).backgroundColor.match(/[\d.]+/g)||[]).map(Number);if(m.length<3)return;const k=/^color/.test(getComputedStyle(r).backgroundColor)?255:1,c='#'+m.slice(0,3).map(v=>Math.round(Math.max(0,Math.min(255,v*k))).toString(16).padStart(2,'0')).join('');
  if(c===last)return;last=c;d.querySelectorAll('meta[name=theme-color]').forEach(x=>x.remove());const t=d.createElement('meta');t.name='theme-color';t.content=c;d.head.append(t);H.style.backgroundColor=c;d.body.style.backgroundColor=c;try{localStorage.setItem('firn.bar',c)}catch(e){}}
// Some iOS versions already start the page below the clock and still report its height as free space on top. Then nothing is added twice.
function fit(){if(!app)return;const p=d.createElement('div');p.style.cssText='position:fixed;top:0;height:env(safe-area-inset-top,0px);width:1px;visibility:hidden';d.body.append(p);const top=p.offsetHeight;p.remove();const tall=Math.max(screen.width,screen.height),up=innerHeight>=innerWidth;H.classList.toggle('cut',up&&top>10&&tall-innerHeight>=top-6)}
addEventListener('resize',fit);
// after typing, iOS can leave the page pushed up
d.addEventListener('focusout',()=>setTimeout(()=>{if(app&&!/^(INPUT|TEXTAREA)$/.test((d.activeElement||{}).tagName||''))scrollTo(0,0)},60));

// ---------- the page that explains how to add it ----------
const I={share:'<svg viewBox="0 0 24 24"><path d="M12 15V3.4M8.2 7 12 3.2 15.8 7M8 10.4H6.6A1.6 1.6 0 0 0 5 12v7.4A1.6 1.6 0 0 0 6.6 21h10.8a1.6 1.6 0 0 0 1.6-1.6V12a1.6 1.6 0 0 0-1.6-1.6H16"/></svg>',add:'<svg viewBox="0 0 24 24"><rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.4"/><path d="M12 8.4v7.2M8.4 12h7.2"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="m5 12.6 4.6 4.6L19 7.4"/></svg>',more:'<svg viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/></svg>'};
const STEPS=ios?[[I.share,'Tap <b>Share</b>','In the bar at the bottom. If it is not there, open the menu next to the address first.'],[I.add,'Tap <b>Add to Home Screen</b>','Under View More, or further down in the list.'],[I.ok,'Tap <b>Add</b>','Leave Open as Web App switched on.']]:[[I.more,'Open the <b>browser menu</b>','The three dots at the top.'],[I.add,'Tap <b>Add to Home screen</b>','Or Install app.'],[I.ok,'Tap <b>Install</b>','']];
function help(){const s=d.createElement('section');s.id='get';s.innerHTML=`<div class="gr"><div class="word" aria-hidden="true">Firn</div><img src="icon-512.png" alt="Firn icon" width="120" height="120"></div><div class="gs"><h1 class="h">${ios?"Add Firn to your iPhone":"Add Firn to your phone"}</h1><p class="m">It opens like an app, without the browser around it, and works without internet.</p><ol>${STEPS.map(x=>`<li><span class="gi">${x[0]}</span><span class="f"><span class="gt">${x[1]}</span>${x[2]?`<span class="c m">${x[2]}</span>`:''}</span></li>`).join('')}</ol><p class="c m gn">Start there, not here. Safari and the Home Screen keep separate data.</p><div class="gb2"><button class="t" id="here">Look at it here first</button></div></div>`;d.body.append(s);tint();
  $('#here').onclick=()=>{try{sessionStorage.setItem('firn.here','1')}catch(e){}s.classList.add('go');go();setTimeout(()=>s.remove(),420)}}
function go(){if(!boot)return;const b=boot;boot=null;b();after()}
function start(f){boot=f;fit();let here=false;try{here=sessionStorage.getItem('firn.here')==='1'}catch(e){}if((ios||android)&&!app&&!here){help();return}go()}

// ---------- offline and new versions ----------
const FILES=root.FILES||{},sw=nav.serviceWorker;
async function fill(){if(!root.caches||(nav.connection&&nav.connection.saveData))return;const c=await caches.open('firn-files'),L=Object.values(FILES);let n=0;saved=0;
  for(const u of L){try{if(!await c.match(u)){while(d.hidden||(root.UI&&(performance.now()-root.UI.Main.busy<500||(root.Liquid&&root.Liquid.busy()))))await new Promise(r=>setTimeout(r,400));const r=await fetch(u);if(r.ok)await c.put(u,r)}n++;saved=n/L.length;show()}catch(e){state='wait';show();return}}state='done';show()}
function offer(w){fresh=w;show();const A=root.App;if(!touched&&performance.now()-born<9000&&!(A&&A.S.active)&&!($('#sheets')&&$('#sheets').children.length))return apply();if(root.UI)root.UI.toast('A new version is ready',{act:'Load it',f:apply,ms:9000})}
function apply(){if(!fresh)return;if(root.App)root.App.flush();let once=false;sw.addEventListener('controllerchange',()=>{if(once)return;once=true;location.reload()});fresh.postMessage('go')}
async function check(){if(!reg)return false;checked=Date.now();try{await reg.update()}catch(e){return false}return!!(reg.waiting||reg.installing)}
async function after(){
  addEventListener('pagehide',()=>root.App.flush());d.addEventListener('visibilitychange',()=>{if(d.hidden){root.App.flush();slept=Date.now()}else{if(slept&&Date.now()-slept>6e5){born=performance.now();touched=false}awake();if(Date.now()-checked>6e4)check()}});
  try{if(nav.storage&&nav.storage.persist&&!await nav.storage.persisted())await nav.storage.persist()}catch(e){}
  const wo=$('#wo');if(wo)new MutationObserver(awake).observe(wo,{attributes:true,attributeFilter:['hidden','class']});
  if(!sw)return;try{reg=await sw.register('sw.js',{updateViaCache:'none'});checked=Date.now();if(reg.waiting&&sw.controller)offer(reg.waiting);reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&sw.controller)offer(w)})})}catch(e){}
  setTimeout(fill,app?4000:15000)}

// ---------- the screen stays on while a workout is open ----------
let lock=null,asking=false;
async function awake(){const w=$('#wo'),on=!!w&&!w.hidden&&!w.classList.contains('off')&&!d.hidden;if(!on){if(lock){const l=lock;lock=null;try{await l.release()}catch(e){}}return}if(lock||asking||!nav.wakeLock)return;asking=true;try{lock=await nav.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}catch(e){}asking=false}

// ---------- what the settings show ----------
const off=()=>state==='done'?'Everything is on this phone':saved?`${Math.round(saved*100)}% saved`:state==='wait'?'Waits for internet':'Saves in the background';
const fps=()=>{const m=root.UI&&root.UI.Main,t=m&&m.ms;return t?`${Math.min(120,Math.round(1000/t))} pictures a second${m.lv?`, step ${m.lv+1} of 4`:''}`:'Not drawn yet'};
const rows=()=>`<div class="r" style="min-height:56px"><span class="f">Version</span><span class="m n">${root.VERSION||''}</span></div><div class="r" style="min-height:56px"><span class="f">Without internet</span><span class="m" data-off>${off()}</span></div><div class="r" style="min-height:56px"><span class="f">3D figure</span><span class="m n">${fps()}</span></div><button class="r" data-p="upd" style="min-height:56px"><span class="f">${fresh?'Load the new version':'Look for a new version'}</span></button>`;
function show(){const x=$('[data-off]');if(x)x.textContent=off()}
async function update(){if(fresh)return apply();const t=root.UI.toast;t('Looking');const y=await check();if(!y)setTimeout(()=>{if(!fresh)t('You have the newest version')},900)}
root.Site={start,tint,rows,update,app,offer,apply,get fresh(){return fresh}};
})(window);

;/* Profiles, the copy of everything in Supabase, friends and the line to the coach. The app works fully without any of it. */
(function(root){
const BASE='https://jgyystoypppadybmrmnw.supabase.co',KEY='sb_publishable_5t10103qCa1s_EmsbJhkhg_PqSQSKKv'; // public by design, the database decides what each person may read
const A=root.App,G=root.GYM,box=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
let me=box('firn.me'),mark=box('firn.sync')||{},out=box('firn.out')||{},account=box('firn.account');
const C={people:[],feed:[],code:null,invites:[],loaded:false,busy:false,trouble:'',get me(){return me},get account(){return account||{}},get at(){return mark.when||0},get dirty(){return!!mark.dirty}};
const subs=[];const tell=()=>subs.forEach(f=>f());C.on=f=>subs.push(f);
class Trouble extends Error{constructor(code,status){super(code);this.code=code;this.status=status||0}}
C.Trouble=Trouble;

// ---------- talking to the server ----------
async function ask(path,o={}){const h={apikey:KEY,'Content-Type':'application/json'};if(o.signed!==false)h.Authorization='Bearer '+await token();if(o.prefer)h.Prefer=o.prefer;let r;
  try{r=await fetch(BASE+path+(o.query?'?'+new URLSearchParams(o.query):''),{method:o.method||(o.body===undefined?'GET':'POST'),headers:h,body:o.body===undefined?undefined:JSON.stringify(o.body),signal:o.signal||(root.AbortSignal&&AbortSignal.timeout?AbortSignal.timeout(o.ms||20000):undefined),cache:'no-store'})}catch(e){throw new Trouble(e&&e.name==='AbortError'?'stopped':'offline')}
  if(o.raw&&r.ok)return r;const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
  if(!r.ok){if(r.status===401&&o.signed!==false)lost();throw new Trouble(j&&(j.error_code||j.error||j.code||j.msg)||'server',r.status)}return j}
const keep=t=>{if(!t||!t.access_token||!t.user)throw new Trouble('server');me={a:t.access_token,r:t.refresh_token,until:Date.now()+(t.expires_in-60)*1000,id:t.user.id,email:t.user.email||''};box('firn.me',me);C.trouble=''};
let renew=null;
async function token(){if(!me)throw new Trouble('signed_out');if(me.until>Date.now())return me.a;
  if(!renew)renew=(async()=>{const was=me;try{keep(await ask('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:was.r},signed:false}))}catch(e){if([400,401,403].includes(e.status))lost();throw e}})().finally(()=>{renew=null});
  await renew;if(!me)throw new Trouble('signed_out');return me.a}
// The sign-in ended by itself. Everything stays on the phone and waits for the next one.
function lost(){if(!me)return;me=null;box('firn.me',null);C.people=[];C.feed=[];C.loaded=false;C.trouble='again';tell()}

// ---------- getting in ----------
C.join=async o=>{const r=await ask('/functions/v1/account',{body:Object.assign({do:'join'},o),signed:false,ms:30000});if(r&&r.ready)return C.signIn(o.email,o.password);return'code'};
C.signIn=async(email,password)=>{keep(await ask('/auth/v1/token?grant_type=password',{body:{email:email.trim().toLowerCase(),password},signed:false}));return'in'};
C.confirm=async(email,code,type)=>{keep(await ask('/auth/v1/verify',{body:{type,email:email.trim().toLowerCase(),token:code.replace(/\D/g,'')},signed:false}));return'in'};
C.forgot=email=>ask('/functions/v1/account',{body:{do:'forgot',email},signed:false,ms:30000});
C.password=async p=>{await ask('/auth/v1/user',{method:'PUT',body:{password:p}});try{await ask('/auth/v1/logout?scope=others',{body:{}})}catch(e){}};
// Is the password in a known list of stolen ones? Only the first five characters of its fingerprint leave the phone.
C.leaked=async p=>{try{const h=[...new Uint8Array(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(p)))].map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase(),r=await fetch('https://api.pwnedpasswords.com/range/'+h.slice(0,5),{headers:{'Add-Padding':'true'},signal:AbortSignal.timeout(5000)});if(!r.ok)return false;return(await r.text()).split('\n').some(l=>{const[a,n]=l.trim().split(':');return a===h.slice(5)&&+n>0})}catch(e){return false}};
C.signOut=async()=>{if(mark.dirty)await push();try{await ask('/auth/v1/logout?scope=local',{body:{}})}catch(e){}forget()};
C.remove=async()=>{await ask('/rest/v1/rpc/delete_my_account',{body:{}});forget()};
function forget(){me=null;account=null;mark={};out={};['firn.me','firn.account','firn.sync','firn.out'].forEach(k=>box(k,null));Object.assign(C,{people:[],feed:[],code:null,invites:[],loaded:false,trouble:''});tell()}

// ---------- Face ID ----------
const bin=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),txt=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
// Such a key belongs to one web address for good, so it is only offered at the final one.
C.face=()=>!/(^|\.)github\.io$|^localhost$/.test(location.hostname)&&!!(root.PublicKeyCredential&&navigator.credentials);
const ids=L=>(L||[]).map(x=>Object.assign({},x,{id:bin(x.id)}));
C.faceAdd=async()=>{const o=await ask('/auth/v1/passkeys/registration/options',{body:{}}),k=o.options.publicKey||o.options,c=await navigator.credentials.create({publicKey:Object.assign({},k,{challenge:bin(k.challenge),user:Object.assign({},k.user,{id:bin(k.user.id)}),excludeCredentials:ids(k.excludeCredentials)})});if(!c)throw new Trouble('stopped');
  await ask('/auth/v1/passkeys/registration/verify',{body:{challenge_id:o.challenge_id,credential:{id:c.id,rawId:txt(c.rawId),type:'public-key',response:{attestationObject:txt(c.response.attestationObject),clientDataJSON:txt(c.response.clientDataJSON),transports:c.response.getTransports?c.response.getTransports():undefined},clientExtensionResults:c.getClientExtensionResults(),authenticatorAttachment:c.authenticatorAttachment||undefined}}})};
C.faceIn=async()=>{const o=await ask('/auth/v1/passkeys/authentication/options',{body:{},signed:false}),k=o.options.publicKey||o.options,c=await navigator.credentials.get({publicKey:Object.assign({},k,{challenge:bin(k.challenge),allowCredentials:ids(k.allowCredentials)})});if(!c)throw new Trouble('stopped');const r=c.response;
  const s=await ask('/auth/v1/passkeys/authentication/verify',{body:{challenge_id:o.challenge_id,credential:{id:c.id,rawId:txt(c.rawId),type:'public-key',response:{authenticatorData:txt(r.authenticatorData),clientDataJSON:txt(r.clientDataJSON),signature:txt(r.signature),userHandle:r.userHandle?txt(r.userHandle):undefined},clientExtensionResults:c.getClientExtensionResults(),authenticatorAttachment:c.authenticatorAttachment||undefined}},signed:false});keep(s.session||s);return'in'};
C.faces=async()=>(await ask('/auth/v1/passkeys'))||[];
C.faceDrop=id=>ask('/auth/v1/passkeys/'+encodeURIComponent(id),{method:'DELETE'});

// ---------- the iPhone app's own format, so both apps share one copy ----------
const EPOCH=978307200,uuid=()=>crypto.randomUUID?crypto.randomUUID().toUpperCase():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)).toUpperCase();
const isId=s=>/^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(s||''),int=(v,d=0)=>Number.isFinite(+v)?Math.round(+v):d,num=(v,d=0)=>Number.isFinite(+v)?+v:d,str=v=>v===undefined||v===null?'':String(v);
const flat=o=>Object.entries(o||{}).flatMap(([k,v])=>[k,v]),pairs=a=>{if(!Array.isArray(a))return a||{};const o={};for(let i=0;i+1<a.length;i+=2)o[a[i]]=a[i+1];return o};
const setOut=s=>{const o={w:num(s.w),r:int(s.r),type:['norm','warm','drop','fail'].includes(s.type)?s.type:'norm'};if(s.rir!==undefined&&s.rir!==null)o.rir=int(s.rir);return o},whyOut=L=>(L||[]).map(x=>x.s?{t:str(x.t),s:x.s}:{t:str(x.t)});
const itemOut=i=>Object.assign({id:i.id,note:str(i.note),sets:i.sets.map(setOut)},i.mate?{mate:i.mate}:{});
const dayOut=d=>({id:isId(d.key)?d.key:(d.key=uuid()),name:d.name,items:d.items.map(i=>Object.assign({id:i.id,sets:int(i.sets,1),low:int(i.range[0]),high:int(i.range[1]),rest:int(i.rest),why:whyOut(i.why)},i.mate?{mate:i.mate}:{}))});
const exOut=e=>({id:e.id,name:e.name,motion:e.motion,variant:e.variant,equipment:e.eq,muscles:Object.entries(e.m).map(([muscle,share])=>({muscle,share})),reps:e.reps,compound:e.type==='compound',load:e.w,step:e.inc,stretch:e.len,stability:e.stab,joints:e.jt||[],cues:e.cues||[],perHand:!!e.hand,bodyweight:!!e.bw,bodyShare:e.bwf||1,timed:!!e.time,axial:!!e.axial,upper:!!e.upper,slow:e.slow||1,custom:true});
function toApp(S){const p=S.profile,x=S.more||{},P=S.plan;return{version:1,started:!!S.onb,name:str(S.name),
  profile:Object.assign({goal:p.goal,level:p.level,sex:p.sex,age:num(p.age,25),height:num(p.height,180),weight:num(p.weight,80),days:int(p.days,4),minutes:num(p.minutes,60),focus:p.focus,avoid:p.avoid,equipment:p.equipment,supersets:!!p.supersets,known:Object.fromEntries(Object.entries(p.known||{}).filter(([,v])=>v&&v.w).map(([k,v])=>[k,v.r?{w:num(v.w),r:int(v.r)}:{w:num(v.w)}])),excluded:p.excluded,pinned:p.pinned},p.split?{split:p.split}:{}),
  plan:P?{split:P.split,options:(P.options||[]).map(o=>({name:o.name||o.split,score:num(o.score)})),targets:flat(Object.fromEntries(Object.entries(P.targets).map(([k,v])=>[k,int(v)]))),weight:flat(P.weight),focus:P.focus||[],nutrition:Object.fromEntries(['tdee','kcal','protein','fat','carbs','diff'].map(k=>[k,int(P.nutrition[k])])),days:P.days.map(dayOut),edited:!!P.edited}:null,
  week:int(S.week,1),block:int(S.block,1),nextDay:int(S.nextDay),deload:!!S.deload,
  log:S.log.filter(w=>!w.sample).map(w=>Object.assign({id:w.id,at:w.at/1000-EPOCH,date:w.date,name:w.name,minutes:int(w.dur),items:w.items.map(itemOut),bests:(w.prs||[]).map(b=>({id:b.id,v:num(b.v),was:num(b.was)})),note:str(w.note),audience:w.vis||'friends',energy:int(w.energy),sample:false},w.day===null||w.day===undefined?{}:{day:w.day})),
  weights:S.weights.filter(w=>!w.sample).map(w=>({d:w.d,v:num(w.v),sample:false})),measures:S.measures.filter(w=>!w.sample).map(m=>{const o={d:m.d,sample:false};['chest','arm','waist','thigh'].forEach(k=>{if(m[k])o[k]=num(m[k])});return o}),
  food:Object.fromEntries(Object.entries(S.food).map(([k,L])=>[k,L.filter(f=>!f.sample).map(f=>({id:isId(f.key)?f.key:(f.key=uuid()),name:f.n,portion:str(f.q),kcal:num(f.kcal),protein:num(f.p),carbs:num(f.c),fat:num(f.f),sample:false,...(f.b?{brand:str(f.b)}:{}),...(isId(f.fid)?{food:f.fid}:{}),...(f.amt>0?{amount:num(f.amt)}:{})}))]).filter(([,L])=>L.length)),
  // a number that is not known stays unknown there too
  foods:(S.mine||[]).filter(f=>isId(f.key)).map(f=>{const o={id:f.key,name:str(f.n),brand:str(f.b),code:str(f.code),unit:f.u==='ml'?'ml':'g',per:f.base===100?100:1,source:str(f.src)};[['kcal','kcal'],['p','protein'],['c','carbs'],['f','fat'],['g','weight'],['pk','pack'],['amt','amount']].forEach(([a,b])=>{if(typeof f[a]==='number'&&isFinite(f[a]))o[b]=f[a]});return o}),
  energy:Object.fromEntries(Object.entries(S.ready).map(([k,v])=>[k,int(v)])),custom:S.custom.map(c=>c._app||exOut(G.byId[c.id]||c)),notes:Object.fromEntries(Object.entries(S.notes||{}).map(([k,v])=>[k,str(v)])),
  gyms:S.gyms.map(g=>({id:g.id,name:g.name,equipment:g.eq})),gym:S.gym,minutesToday:int(S.mins),
  settings:Object.assign({health:false},x.settings,{units:S.set.units,look:S.set.theme,tone:S.set.accent,sound:!!S.set.sound,askLeft:!!S.set.rir,rest:int(S.set.rest),warmups:!!S.set.warm,bar:num(S.set.bar,20),audience:S.set.share}),
  chat:S.chat.slice(-40).map(m=>({id:isId(m.key)?m.key:(m.key=uuid()),mine:m.r==='user',text:str(m.t)})),plans:(x.top&&x.top.plans)||[],gone:S.gone||{},sample:false,changedAt:(S.changed||0)/1000-EPOCH}}
function fromApp(B){const S=A.fresh(),p=B.profile||{},s=B.settings||{},P=B.plan;const o={v:1,onb:!!B.started,name:str(B.name),
  profile:Object.assign({},S.profile,Object.fromEntries(Object.keys(S.profile).concat('split').filter(k=>p[k]!==undefined&&p[k]!==null).map(k=>[k,p[k]]))),
  plan:P?{split:P.split,options:(P.options||[]).map(q=>({name:q.name,split:q.name,score:q.score})),targets:pairs(P.targets),weight:pairs(P.weight),focus:P.focus||[],nutrition:P.nutrition,edited:!!P.edited,days:P.days.map(d=>({key:d.id,name:d.name,items:d.items.map(i=>({id:i.id,sets:i.sets,mate:i.mate||null,range:[i.low,i.high],rest:i.rest,why:(i.why||[]).map(w=>({t:w.t,s:w.s||null}))}))}))}:null,
  week:B.week||1,block:B.block||1,nextDay:B.nextDay||0,deload:!!B.deload,
  log:(B.log||[]).filter(w=>!w.sample).map(w=>({id:w.id,at:Math.round((w.at+EPOCH)*1000),date:w.date,name:w.name,day:w.day===undefined?null:w.day,dur:w.minutes,items:w.items.map(i=>({id:i.id,mate:i.mate||null,note:i.note||'',sets:i.sets.map(q=>({w:q.w,r:q.r,rir:q.rir===null?undefined:q.rir,type:q.type||'norm'}))})),prs:w.bests||[],note:w.note||'',vis:w.audience||'friends',energy:w.energy||0,ready:(B.energy||{})[w.date]||0})).sort((a,b)=>a.at-b.at),
  weights:(B.weights||[]).map(w=>({d:w.d,v:w.v})),measures:(B.measures||[]).map(m=>{const q=Object.assign({},m);delete q.sample;return q}),
  food:Object.fromEntries(Object.entries(B.food||{}).map(([k,L])=>[k,L.map(f=>({key:f.id,n:f.name,q:f.portion||'',kcal:f.kcal,p:f.protein,c:f.carbs,f:f.fat,...(f.brand?{b:f.brand}:{}),...(f.food?{fid:f.food}:{}),...(f.amount>0?{amt:f.amount}:{})}))])),ready:B.energy||{},
  mine:(B.foods||[]).map(f=>{const n=x=>typeof x==='number'&&isFinite(x)?x:null,o={key:f.id,n:f.name||'My food',src:f.source||'own',u:f.unit==='ml'?'ml':'g',base:f.per===100?100:1,kcal:n(f.kcal),p:n(f.protein),c:n(f.carbs),f:n(f.fat)};if(f.brand)o.b=f.brand;if(f.code)o.code=f.code;[['g','weight'],['pk','pack'],['amt','amount']].forEach(([a,b])=>{if(f[b]>0)o[a]=f[b]});return o}),
  custom:(B.custom||[]).map(e=>({id:e.id,name:e.name,motion:e.motion,variant:e.variant,m:Object.fromEntries((e.muscles||[]).map(x=>[x.muscle,x.share])),eq:e.equipment,cues:e.cues,_app:e})),notes:B.notes||{},
  gyms:(B.gyms&&B.gyms.length?B.gyms.map(g=>({id:g.id,name:g.name,eq:g.equipment})):S.gyms),gym:B.gym||'main',mins:B.minutesToday||0,
  set:Object.assign({},S.set,{units:s.units||'kg',theme:s.look||'auto',accent:s.tone||'petrol',sound:s.sound!==false,rir:s.askLeft!==false,rest:s.rest||0,warm:s.warmups!==false,bar:s.bar||20,share:s.audience||'friends'}),
  chat:(B.chat||[]).map(m=>({key:m.id,r:m.mine?'user':'assistant',t:m.text})),sample:false,gone:B.gone||{},changed:Math.round(((B.changedAt||0)+EPOCH)*1000),
  more:{top:{plans:B.plans||[]},settings:{health:!!s.health}}};
  if(o.plan&&!o.plan.days[o.nextDay])o.nextDay=0;delete S.chats;return Object.assign(S,o)}
// Two phones changed something while they were apart: nothing that was logged gets lost, the newer one decides the rest.
function merge(a,b){const[n,o]=(a.changed||0)>=(b.changed||0)?[a,b]:[b,a],r=Object.assign({},n),by=(L,M,k)=>{const m=new Map(M.map(x=>[x[k],x]));L.forEach(x=>m.set(x[k],x));return[...m.values()]};
  r.gone=Object.assign({},o.gone,n.gone);r.log=by(n.log,o.log,'id').filter(w=>!r.gone[w.id]).sort((x,y)=>x.at-y.at);r.weights=by(n.weights,o.weights,'d').sort((x,y)=>x.d<y.d?-1:1);r.measures=by(n.measures,o.measures,'d').sort((x,y)=>x.d<y.d?-1:1);r.food=Object.assign({},o.food,n.food);for(const k in o.food)if(n.food[k]&&o.food[k].length>n.food[k].length)r.food[k]=o.food[k];r.ready=Object.assign({},o.ready,n.ready);r.notes=Object.assign({},o.notes,n.notes);r.custom=by(n.custom,o.custom,'id');r.mine=(n.mine||[]).concat((o.mine||[]).filter(x=>!(n.mine||[]).some(y=>y.key===x.key||y.code&&y.code===x.code)));if(!r.plan)r.plan=o.plan;r.onb=n.onb||o.onb;return r}
Object.assign(C,{toApp,fromApp,merge});

// ---------- keeping both copies the same ----------
let timer=0,running=null,hush=false;
const note=o=>{Object.assign(mark,o);box('firn.sync',mark)};
const real=()=>A.S.onb&&!!A.S.plan&&!A.S.sample;
A.onSave(()=>{if(hush)return;A.S.changed=Date.now();if(!me){if(mark.id&&!mark.dirty)note({dirty:true});return}if(!mark.dirty)note({dirty:true});clearTimeout(timer);timer=setTimeout(()=>C.sync(),4000)});
async function push(){if(!me||!real())return;const body=toApp(A.S),had=mark.at,rev=A.rev;let r;
  if(had)r=await ask('/rest/v1/states',{method:'PATCH',query:{user_id:'eq.'+me.id,updated_at:'eq.'+had,select:'updated_at'},body:{body},prefer:'return=representation',ms:40000});
  else r=await ask('/rest/v1/states',{query:{select:'updated_at',on_conflict:'user_id'},body:{user_id:me.id,body},prefer:'return=representation,resolution=ignore-duplicates',ms:40000});
  if(!r||!r.length)return false;note({at:r[0].updated_at,id:me.id,when:Date.now(),dirty:A.rev!==rev});return true}
function take(S){hush=true;try{const a=A.S.active;S.active=a||null;if(S.chats===undefined){S.chats=A.S.chats||[];S.talk=A.S.talk||null;S.asked=A.S.asked||null}A.replace(S)}finally{hush=false}}
async function pull(first){const[row]=await ask('/rest/v1/states',{query:{user_id:'eq.'+me.id,select:'updated_at'}});if(!row)return'none';if(!first&&row.updated_at===mark.at)return'same';
  const[full]=await ask('/rest/v1/states',{query:{user_id:'eq.'+me.id,select:'updated_at,body'},ms:40000});if(!full)return'none';const there=fromApp(full.body);let both=false;
  if(real()&&(first?A.S.log.length>0&&mark.id===undefined:mark.dirty)){both=true;if(!first||await C.askMix(there))take(merge(A.S,there));else{both=false;take(there)}}else take(there);
  note({at:full.updated_at,id:me.id,when:Date.now(),dirty:both});return both?'mixed':'new'}
C.askMix=async()=>true; // the pages ask the person here
C.sync=()=>{clearTimeout(timer);if(!me||running)return running||Promise.resolve();C.busy=true;tell();running=(async()=>{try{
    const mine=mark.id===me.id,g=await pull(!mine);if((g==='none'||mark.dirty)&&real()){if(g==='none')note({at:null});if(await push()===false){await pull(false);await push()}}
    if(!mine||!account){account=await ask('/rest/v1/rpc/my_account',{body:{}});box('firn.account',account);await rename();if(!mine)A.S.log.forEach(w=>queue(w))}
    await send();C.trouble=''}catch(e){C.trouble=e.code==='offline'?'offline':e.code==='signed_out'||!me?'again':'server'}finally{running=null;C.busy=false;tell();if(me&&mark.dirty&&!C.trouble){clearTimeout(timer);timer=setTimeout(()=>C.sync(),4000)}}})();return running};
C.entered=async()=>{tell();if(mark.id&&me&&mark.id!==me.id){/* someone else used this phone before */mark={};out={};box('firn.sync',{});box('firn.out',{});account=null;const had=A.S;if(real())box('firn.before',had);take(A.fresh())}await C.sync();await C.load()};
async function rename(){const n=str(A.S.name).slice(0,40);if(n)await ask('/rest/v1/profiles',{method:'PATCH',query:{id:'eq.'+me.id},body:{name:n},prefer:'return=minimal'});else{const[p]=await ask('/rest/v1/profiles',{query:{id:'eq.'+me.id,select:'name'}});if(p&&p.name){A.S.name=p.name;A.save()}}}
C.rename=()=>me?rename().catch(()=>{}):Promise.resolve();

// ---------- workouts for friends ----------
// What friends see has no body weight in it: the volume only counts the weight that was lifted.
function shared(w){let sets=0,v=0;w.items.forEach(i=>{const e=G.byId[i.id];i.sets.filter(A.work).forEach(s=>{sets++;if(e&&!e.time)v+=s.w*(e.hand?2:1)*s.r})});return{id:w.id.toLowerCase(),user_id:me.id,done_at:new Date(w.at).toISOString(),name:str(w.name).slice(0,60)||'Workout',note:str(w.note).slice(0,1000),minutes:Math.min(1440,Math.max(0,int(w.dur))),sets:Math.min(500,sets),volume:Math.round(v),body:w.items.map(i=>({id:i.id,note:'',sets:i.sets.map(setOut)})),visibility:w.vis==='me'?'me':'friends'}}
function queue(w,gone){if(w.sample||!isId(w.id))return;out[w.id]=gone||w.vis==='me'?0:1;box('firn.out',out)}
async function send(){const all=Object.keys(out);if(!all.length)return;const go=all.filter(id=>out[id]).map(id=>A.S.log.find(w=>w.id===id)).filter(Boolean).map(shared),no=all.filter(id=>!out[id]);
  for(let i=0;i<go.length;i+=50)await ask('/rest/v1/workouts',{query:{on_conflict:'id'},body:go.slice(i,i+50),prefer:'resolution=merge-duplicates,return=minimal',ms:40000});
  if(no.length)await ask('/rest/v1/workouts',{method:'DELETE',query:{id:`in.(${no.map(x=>x.toLowerCase()).join(',')})`},prefer:'return=minimal'});all.forEach(id=>delete out[id]);box('firn.out',out)}
C.share=w=>{queue(w);if(me)C.sync()};C.shared=shared;
C.unshare=w=>{(A.S.gone=A.S.gone||{})[w.id]=Date.now();A.save();queue(w,true);if(me)C.sync()};
C.wipe=()=>{A.S.log.forEach(w=>queue(w,true))};

// ---------- friends ----------
C.load=async()=>{if(!me)return;try{const id=me.id,[f,c,w,inv]=await Promise.all([
    ask('/rest/v1/friendships',{query:{select:'id,status,requester:profiles!friendships_requester_fkey(id,name),addressee:profiles!friendships_addressee_fkey(id,name)'}}),
    C.code?null:ask('/rest/v1/friend_codes',{query:{select:'code'}}),
    ask('/rest/v1/workouts',{query:{select:'id,user_id,done_at,name,note,minutes,sets,volume,body,profiles!workouts_user_id_fkey(name),likes(user_id),comments(id,user_id,text,profiles!comments_user_id_fkey(name))',user_id:'neq.'+id,visibility:'eq.friends',order:'done_at.desc','comments.order':'created_at.asc',limit:'40'}}),
    account&&account.owner?ask('/rest/v1/rpc/my_invites',{body:{}}):[]]);
  C.people=f.map(x=>{const o=x.requester.id===id?x.addressee:x.requester;return{id:o.id,name:o.name||'No name yet',link:x.id,state:x.status==='accepted'?'friend':x.requester.id===id?'asked':'asks'}}).sort((a,b)=>a.name<b.name?-1:1);
  if(c)C.code=c[0]&&c[0].code;C.feed=w.map(x=>({id:x.id,who:x.user_id,name:x.profiles&&x.profiles.name||'No name yet',at:Date.parse(x.done_at),title:x.name,note:x.note,min:x.minutes,sets:x.sets,vol:+x.volume,items:(x.body||[]).filter(i=>G.byId[i.id]),likes:x.likes.length,liked:x.likes.some(l=>l.user_id===id),talk:x.comments.map(m=>({id:m.id,mine:m.user_id===id,name:m.user_id===id?'You':m.profiles&&m.profiles.name||'No name yet',text:m.text}))}));C.invites=inv||[];C.loaded=true}catch(e){if(e.code!=='signed_out')C.trouble=e.code==='offline'?'offline':C.trouble||'server'}tell()};
C.add=async code=>{const r=await ask('/rest/v1/rpc/add_friend',{body:{friend_code:code}});await C.load();return{friends:'You are friends now.',asked:'Asked. Your friend has to say yes.',too_many:'Too many open requests. Wait for some answers first.'}[r]||'Nobody has this code. Check it once more.'};
C.accept=async p=>{await ask('/rest/v1/friendships',{method:'PATCH',query:{id:'eq.'+p.link},body:{status:'accepted'},prefer:'return=minimal'});await C.load()};
C.end=async p=>{await ask('/rest/v1/friendships',{method:'DELETE',query:{id:'eq.'+p.link},prefer:'return=minimal'});await C.load()};
C.like=async w=>{const on=!w.liked;w.liked=on;w.likes+=on?1:-1;try{if(on)await ask('/rest/v1/likes',{body:{workout_id:w.id,user_id:me.id},prefer:'return=minimal'});else await ask('/rest/v1/likes',{method:'DELETE',query:{workout_id:'eq.'+w.id,user_id:'eq.'+me.id},prefer:'return=minimal'})}catch(e){w.liked=!on;w.likes+=on?-1:1;throw e}};
C.comment=async(w,t)=>{await ask('/rest/v1/comments',{body:{workout_id:w.id,user_id:me.id,text:t.slice(0,500)},prefer:'return=minimal'});await C.load()};
C.uncomment=async id=>{await ask('/rest/v1/comments',{method:'DELETE',query:{id:'eq.'+id},prefer:'return=minimal'});await C.load()};
C.invite=async who=>{const c=await ask('/rest/v1/rpc/new_invite',{body:{for_whom:who||''}});await C.load();return c};
C.uninvite=async c=>{await ask('/rest/v1/rpc/drop_invite',{body:{invite:c}});await C.load()};
C.nice=c=>c?c.length===10?c.slice(0,5)+' '+c.slice(5):c.slice(0,4)+' '+c.slice(4):'';

// ---------- the coach: one question, with the look ups on the phone in between ----------
C.coach=async({context,messages,tools,signal,onText,onTool,onLeft,turn})=>{const M=messages.slice();let text='',left=null;
  for(let k=0;k<6;k++){const r=await ask('/functions/v1/coach',{body:{context,messages:M,turn,ahead:-new Date().getTimezoneOffset()},raw:true,signal});if(k===0){const n=r.headers.get('x-questions-left');left=n?+n:null;if(n&&onLeft)onLeft(left)}
    const B={},d=new TextDecoder(),rd=r.body.getReader();let buf='',why='';const line=l=>{if(!l.trim())return;const e=JSON.parse(l),i=e.index||0;if(e.type==='content_block_start')B[i]={type:e.content_block.type,id:e.content_block.id,name:e.content_block.name,t:''};else if(e.type==='content_block_delta'){if(e.delta.text){B[i].t+=e.delta.text;text+=e.delta.text;onText&&onText(text)}if(e.delta.partial_json)B[i].t+=e.delta.partial_json}else if(e.type==='message_delta')why=e.delta.stop_reason||why;else if(e.type==='error')throw new Trouble('server')};
    try{for(;;){const{done,value}=await rd.read();buf+=done?d.decode():d.decode(value,{stream:true});const L=buf.split('\n');buf=done?'':L.pop();L.forEach(line);if(done)break}}catch(e){throw e instanceof Trouble?e:new Trouble(e&&e.name==='AbortError'?'stopped':'offline')}
    if(!why)throw new Trouble('offline');if(why==='refusal')return{text:"I can't help with that one. Ask me anything about your training or food.",left};
    const blocks=Object.keys(B).sort((a,b)=>a-b).map(i=>B[i]).filter(b=>b.type==='tool_use'||b.t).map(b=>{if(b.type!=='tool_use')return{type:'text',text:b.t};let x={};try{x=JSON.parse(b.t||'{}')}catch(e){}return{type:'tool_use',id:b.id,name:b.name,input:x}}),calls=why==='tool_use'?blocks.filter(b=>b.type==='tool_use'):[];
    if(!calls.length)break;if(onTool)onTool(calls[0].name,calls[0].input);M.push({role:'assistant',content:blocks},{role:'user',content:calls.map(c=>{let v,bad=false;try{const t=tools.find(t=>t.name===c.name);if(!t)throw new Error('unknown');v=t.execute(c.input);v=typeof v==='string'?v:JSON.stringify(v)}catch(e){bad=true;v='This did not work: '+(e&&e.message||'the id or number does not fit')}return{type:'tool_result',tool_use_id:c.id,content:String(v).slice(0,12000)||'Nothing found.',is_error:bad}})});if(text){text+='\n\n'}}
  return{text:text.trim(),left}};

// ---------- a nutrition table: one photo out, its numbers back. Nobody keeps the photo in between ----------
C.label=(photo,signal)=>ask('/functions/v1/label',{body:{photo,ahead:-new Date().getTimezoneOffset()},signal,ms:60000});

// ---------- when to look ----------
C.wake=()=>{if(me)C.sync().then(()=>C.load())};
document.addEventListener('visibilitychange',()=>{if(!me)return;if(document.hidden){if(mark.dirty)C.sync()}else C.sync()});
addEventListener('online',()=>C.wake());
root.Cloud=C;
})(window);

;/* The pages around your profile: join with an invite, sign in, a new password, friends and invites. */
(function(root){
const A=root.App,G=root.GYM,U=A.U,C=root.Cloud,UI=root.UI,{$,$$,esc,ic,sheet,closeSheet,menu,toast}=UI;
const TONES=['#b4583a','#8a5636','#4d7f63','#2f4f86','#7a4a6b','#1b6175'],tone=id=>TONES[[...String(id)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%TONES.length];
const face=(n,c,z=48)=>`<span class="fc" style="--fc:${c};width:${z}px;height:${z}px;font-size:${Math.round(z*.4)}px">${esc((n||'?').trim()[0].toUpperCase())}</span>`;
const SAY={offline:'No internet right now. Please try again.',invite:'This invite code does not work. It may be used already or older than two weeks. Ask for a new one.',exists:'There is already a profile with this email. Sign in instead.',email:'Please check the email address.',password:'This password is too simple. Take a longer one.',wait:'Too many mails for now. Please try again in an hour.',mail:'The mail could not be sent. Please check the address.',no_mail:'Mails are not switched on yet. Please try again later.',invalid_credentials:'Email or password is not right.',email_not_confirmed:'This email is not confirmed yet. Use your invite code once more to get a new code.',otp_expired:'This code is not right or too old. Ask for a new one.',same_password:'That is your old password. Choose a new one.',weak_password:'This password is too simple. Take a longer one.',over_request_rate_limit:'Too many tries. Please wait a few minutes.',signed_out:'Please sign in again.',webauthn_credential_not_found:'This Face ID key is not known here any more. Sign in with your password.',webauthn_credential_exists:'This phone already has Face ID for your profile.'};
const say=e=>e&&SAY[e.code]||(e&&e.status===429?SAY.over_request_rate_limit:'That did not work. Please try again.');
const field=(id,label,o='')=>`<label class="ac" for="${id}"><span class="c m">${label}</span><input class="fi" id="${id}" ${o}></label>`;
const EM='type="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" maxlength="200"',NEW='type="password" autocomplete="new-password" minlength="10" maxlength="72" passwordrules="minlength: 12; allowed: unicode;"',CODE='inputmode="numeric" autocomplete="one-time-code" maxlength="12" class="fi cd"';
// what was typed in a form that was swiped away, only until the app is closed. Never a password or a code.
const kept={},open_=i=>i.id&&i.type!=='password'&&i.id!=='cd';
// One form in a sheet. run() gets the values and may throw; its words show under the fields.
function form(title,html,button,run,o={}){const me=sheet(`<form class="pad af" novalidate>${html}<p class="ae" role="alert" hidden></p><button class="go" type="submit"><span>${button}</span></button>${o.under||''}</form>`,{title,label:title});const f=$('form',me.el),er=$('.ae',f),b=$('.go',f);let on=false;const K=kept[title];if(K)$$('input',f).filter(open_).forEach(i=>{if(K[i.id]&&!(i.id==='iv'&&i.value))i.value=K[i.id]});me.keep=()=>{kept[title]=Object.fromEntries($$('input',f).filter(open_).map(i=>[i.id,i.value]))};
  const err=t=>{er.textContent=t||'';er.hidden=!t};f.addEventListener('submit',async e=>{e.preventDefault();if(on)return;err('');const v=Object.fromEntries($$('input',f).map(i=>[i.id,i.value]));on=true;b.classList.add('wt');b.setAttribute('aria-busy','true');try{await run(v,me);kept[title]=null}catch(x){if(!me.dead){err(typeof x==='string'?x:say(x))}}on=false;b.classList.remove('wt');b.removeAttribute('aria-busy')});
  if(o.more)f.addEventListener('click',e=>{const q=e.target.closest('[data-m]');if(q)o.more[q.dataset.m](me,f)});const i=$$('input',f).find(i=>!i.value);if(i)setTimeout(()=>{if(!me.dead)i.focus({preventScroll:true})},380);return me}
const mail=v=>{v=(v||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))throw'Please check the email address.';return v};
async function pass(p){if((p||'').length<10)throw'Take at least 10 characters. Your iPhone can suggest and keep one for you.';if(await C.leaked(p))throw'This password is on a list of stolen ones. Please take another.';return p}
let page=null;const refresh=()=>{if(!page||!page.el.isConnected)return;const i=document.activeElement;if(i&&i.tagName==='INPUT'&&i.value&&page.el.contains(i)&&i.closest('[data-cf]'))return;page.go()};C.on(()=>refresh());
async function entered(text){UI.closeAll();toast(text);await C.entered();root.UI.paint();if(A.S.onb&&A.S.plan){if(!$('#onb').hidden)root.Onb.close();root.Main.tab('today',true)}else root.Onb.open()}

function join(code=''){form('Join Firn',field('iv','Invite code',`autocapitalize="characters" autocorrect="off" autocomplete="off" spellcheck="false" maxlength="16" value="${esc(code)}"`)+field('nm','Your name',`autocomplete="given-name" maxlength="24" value="${esc(A.S.name||'')}"`)+field('em','Email',EM)+field('pw','Password',NEW)+`<p class="c m an">Your training and food are saved in your profile. Friends only see the workouts you share, never your weight or your food. You and the person who invited you are friends right away.</p>`,'Make my profile',async v=>{const invite=v.iv.replace(/[^a-z0-9]/gi,'');if(invite.length!==10)throw'The invite code has 10 letters and numbers.';const email=mail(v.em),password=await pass(v.pw),name=v.nm.trim();const r=await C.join({invite,email,password,name});if(name){A.S.name=name;A.save()}if(r==='in')return entered('Your profile is ready');check(email,'signup')},{under:'<p class="au"><button class="t" type="button" data-m="in">I already have a profile</button></p>',more:{in:me=>{closeSheet(me);signIn()}}})}
function check(email,type){form('Type the code',`<p class="m">We sent a code to <span class="w">${esc(email)}</span>. It works for one hour. Look in spam too.</p>`+`<label class="ac" for="cd"><span class="c m">Code</span><input id="cd" ${CODE}></label>`,'Continue',async v=>{if(v.cd.replace(/\D/g,'').length<6)throw'Type all the numbers from the mail.';await C.confirm(email,v.cd,type);await entered('Your profile is ready')})}
function signIn(){const f=C.face();form('Sign in',field('em','Email',EM+` value="${esc(last())}"`)+field('pw','Password','type="password" autocomplete="current-password" maxlength="72"'),'Sign in',async v=>{const e=mail(v.em);if(!v.pw)throw'Type your password.';await C.signIn(e,v.pw);last(e);await entered('Welcome back')},{under:`${f?`<button class="go q" type="button" data-m="face" style="margin-top:10px">${FACE}<span>Use Face ID</span></button>`:''}<p class="au"><button class="t" type="button" data-m="lost">Forgot password</button><button class="t" type="button" data-m="join">I have an invite</button></p>`,more:{join:me=>{closeSheet(me);join()},lost:(me,f)=>{const e=$('#em',f).value;closeSheet(me);forgot(e)},async face(me,f){const er=$('.ae',f);er.hidden=true;try{await C.faceIn();await entered('Welcome back')}catch(e){if(e.name==='NotAllowedError'||e.code==='stopped')return;er.textContent=say(e);er.hidden=false}}}})}
const FACE='<svg class="i" viewBox="0 0 24 24"><path d="M4 8.500V6.500A2.500 2.500 0 0 1 6.500 4h2M15.500 4h2A2.500 2.500 0 0 1 20 6.500v2M20 15.500v2a2.500 2.500 0 0 1-2.500 2.500h-2M8.500 20h-2A2.500 2.500 0 0 1 4 17.500v-2M8.700 9.300v1.400M15.300 9.300v1.400M12.200 9.300v3.500h-1M9.200 15.400c1.700 1.300 3.900 1.300 5.600 0"/></svg>';
const last=v=>{try{if(v){localStorage.setItem('firn.email',v)}else return localStorage.getItem('firn.email')||''}catch(e){return''}};
function forgot(email=''){form('New password','<p class="m">We send a code to your email. With it you choose a new password.</p>'+field('em','Email',EM+` value="${esc(email)}"`),'Send the code',async v=>{const e=mail(v.em);await C.forgot(e);reset(e)})}
function reset(email){form('New password',`<p class="m">If <span class="w">${esc(email)}</span> has a profile, a code is on its way. It works for one hour. Look in spam too.</p><input type="email" autocomplete="username" value="${esc(email)}" hidden><label class="ac" for="cd"><span class="c m">Code</span><input id="cd" ${CODE}></label>`+field('pw','New password',NEW),'Save and sign in',async v=>{if(!C.me||C.me.email!==email){if(v.cd.replace(/\D/g,'').length<6)throw'Type all the numbers from the mail.'}const p=await pass(v.pw);if(!C.me||C.me.email!==email.toLowerCase())await C.confirm(email,v.cd,'recovery');await C.password(p);last(email);await entered('Your new password is saved')})}
function change(){form('New password',`<input type="email" autocomplete="username" value="${esc(C.me.email)}" hidden>`+field('pw','New password',NEW),'Save',async(v,me)=>{await C.password(await pass(v.pw));closeSheet(me);toast('Your new password is saved')})}

// ---------- the Friends side of the profile page ----------
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<2?'just now':m<60?m+' minutes ago':m<1440?Math.round(m/60)+(m<90?' hour ago':' hours ago'):UI.nice(A.dayKey(new Date(t))).toLowerCase()};
const best=(items)=>{let b=null;items.forEach(i=>{const e=G.byId[i.id];if(!e||e.time||e.bw)return;i.sets.filter(A.work).forEach(s=>{const v=A.E.e1rm(s.w,s.r,s.rir===undefined?1:s.rir);if(!b||v*(1/(e.w||1))>b.k)b={k:v*(1/(e.w||1)),e,s}})});return b?`${b.e.name} ${A.setText(b.e,b.s)}`:''};
const btn=(q,id,t,flat)=>`<button class="chg ${flat?'flat':''} cb2" data-q="${q}" data-id="${esc(id)}">${t}</button>`;
function out(){return`<div style="padding:16px 12px 0"><div class="night" style="padding:24px 20px 20px"><h3 class="h2" style="padding-bottom:8px">Your own profile</h3><p class="m">Your training is safe when you change your phone, friends see the workouts you share, and the full coach answers.</p><button class="go" style="margin-top:20px" data-q="join">I have an invite</button><button class="go q" style="margin-top:10px" data-q="in">Sign in</button></div>${C.trouble==='again'?'<p class="c m" style="padding:14px 8px 0">You were signed out. Everything is still on this phone.</p>':''}</div>`}
function feed(){if(!C.me)return out();const P=C.people,asks=P.filter(p=>p.state==='asks'),fr=P.filter(p=>p.state!=='asks'),own=C.account.owner,vis={me:'Only me',friends:'Friends',all:'Friends'}[A.S.set.share];
  return(asks.length?`<div class="pad"><div class="list" style="padding-top:6px">${asks.map(p=>`<div class="r">${face(p.name,tone(p.id))}<span class="f"><span style="font-weight:600">${esc(p.name)}</span><br><span class="c m">wants to be your friend</span></span>${btn('no',p.id,'No',1)}${btn('yes',p.id,'Yes')}</div>`).join('')}</div></div>`:'')+
  `<div class="pad"><div class="list" style="padding-top:6px">${fr.map(p=>`<button class="r" data-q="who" data-id="${esc(p.id)}">${face(p.name,tone(p.id))}<span class="f"><span style="font-weight:600">${esc(p.name)}</span>${p.state==='asked'?'<br><span class="c m">has not answered yet</span>':''}</span>${ic('right')}</button>`).join('')||(C.loaded?`<p class="m" style="padding:14px 0 16px">${own?'Nobody here yet. Invite your first friend.':'Nobody here yet. Add a friend with their code.'}</p>`:`<p class="m" style="padding:14px 0 16px">${C.trouble==='offline'?'No internet right now.':'Loading'}</p>`)}</div>
   <div style="display:grid;grid-template-columns:${own?'1fr 1fr':'1fr'};gap:10px;padding-top:6px">${own?`<button class="go" data-q="inv">${ic('plus')}Invite</button>`:''}<button class="go q" data-q="add">Add by code</button></div></div>
  <div style="padding:20px 12px 0;display:grid;gap:12px">${C.feed.map(card).join('')}<div class="plate" style="padding:0 18px"><button class="r" data-q="vis"><span class="f">Who sees your workouts</span><span class="m">${vis}</span>${ic('right')}</button></div></div>`}
function card(w){const b=best(w.items);return`<article class="plate" style="padding:16px 18px 8px"><button class="row" style="width:100%;text-align:left" data-q="wk" data-id="${esc(w.id)}">${face(w.name,tone(w.who),38)}<span class="f"><span style="font-weight:600;line-height:20px;display:block">${esc(w.title)}</span><span class="c m">${esc(w.name)}, ${ago(w.at)}</span></span></button><p class="c m n" style="padding-top:10px">${w.min} min, ${w.sets} sets, ${U.big(w.vol)} ${U.unit()}</p>${w.note?`<p style="margin-top:4px">${esc(w.note)}</p>`:''}${b?`<p style="padding-top:8px"><span class="chg" style="white-space:normal;height:auto;padding:4px 10px">${esc(b)}</span></p>`:''}<div class="row m" style="gap:24px;padding-top:4px"><button class="row" style="gap:6px;min-height:44px" data-q="like" data-id="${esc(w.id)}" aria-pressed="${w.liked}" aria-label="Like"><svg class="i ht" viewBox="0 0 24 24" style="width:22px;fill:${w.liked?'currentColor':'none'}"><path d="M12 19S5 15 5 9.800A3.700 3.700 0 0 1 12 8a3.700 3.700 0 0 1 7 1.800C19 15 12 19 12 19z"/></svg><span class="n">${w.likes}</span></button><button style="min-height:44px" data-q="com" data-id="${esc(w.id)}">${w.talk.length?`${w.talk.length} comment${w.talk.length>1?'s':''}`:'Comment'}</button></div>${w.talk.map(c=>`<p class="c" style="padding-bottom:6px"><span class="w">${esc(c.name)}</span> ${esc(c.text)}${c.mine?` <button class="m" data-q="unc" data-id="${esc(c.id)}" style="text-decoration:underline">Delete</button>`:''}</p>`).join('')}<div class="row" style="padding-bottom:10px" data-cf="${esc(w.id)}" hidden><input class="fi f" aria-label="Comment" placeholder="Say something nice" maxlength="500"><button class="t" data-q="send" data-id="${esc(w.id)}">Send</button></div></article>`}
function theirs(id){const w=C.feed.find(x=>x.id===id);if(!w)return;sheet(`<div class="pad"><p class="m" style="margin:-4px 0 14px">${esc(w.name)}, ${ago(w.at)}${w.note?'. '+esc(w.note):''}</p><div class="list">${w.items.map(i=>{const e=G.byId[i.id];return`<button class="r" data-a="ex" data-id="${esc(i.id)}">${UI.th(i.id)}<span class="f">${esc(e.name)}<br><span class="c m n">${i.sets.map(s=>(s.type==='warm'?'W ':'')+A.setText(e,s).replace(' reps','')).join(', ')}</span></span></button>`}).join('')}</div></div>`,{title:esc(w.title),label:w.title}).el.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)root.Sheets.exercise(b.dataset.id)})}
// You and a friend, from the workouts your friend shares. Exercises with your own body weight are left out, so nobody can work out a weight.
function who(id){const p=C.people.find(x=>x.id===id);if(!p)return;const m={};C.feed.filter(w=>w.who===id).forEach(w=>w.items.forEach(i=>{const e=G.byId[i.id];if(!e||e.time||e.bw)return;i.sets.filter(A.work).forEach(s=>{const v=A.E.e1rm(s.w,s.r,s.rir===undefined?1:s.rir);if(!(m[i.id]>v))m[i.id]=v})}));
  const L=Object.keys(m).map(k=>({e:k,b:m[k],a:A.records(k).one})).sort((x,y)=>(y.a>0)-(x.a>0)||y.b-x.b).slice(0,6);
  const me=sheet(`<div class="pad">${L.length?L.map(x=>{const t=Math.max(x.a,x.b);return`<div style="padding:10px 0"><p style="padding-bottom:4px;font-weight:600">${esc(G.byId[x.e].name)}</p>${[['You',x.a,1],[p.name,x.b,0]].map(([n,v,mine])=>`<div class="row" style="min-height:28px"><span class="c m" style="width:64px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(n)}</span><span class="f"><span class="kb" style="--kb:var(--${mine?'tone':'cog'})"><i style="width:${v?(v/t*100).toFixed(1):0}%"></i></span></span><span class="n" style="width:52px;text-align:right">${v?U.max(v):'–'}</span></div>`).join('')}</div>`}).join('')+`<p class="m c" style="padding-top:8px">Estimated max in ${U.unit()}, from shared workouts.</p>`:`<p class="m">${p.state==='friend'?esc(p.name)+' has not shared a workout yet.':esc(p.name)+' has not answered yet.'}</p>`}<div class="s2"></div><button class="t red" data-end>${p.state==='friend'?'End friendship':'Take the request back'}</button></div>`,{title:p.state==='friend'?'You and '+esc(p.name):esc(p.name)});
  $('[data-end]',me.el).onclick=()=>menu(p.state==='friend'?`End the friendship with ${p.name}?`:'Take the request back?',[{t:p.state==='friend'?'End it':'Take it back',s:'You no longer see each other\'s workouts',red:1,f:async()=>{try{await C.end(p);closeSheet(me)}catch(e){toast(say(e))}}}])}
const big=(t)=>`<div class="night" style="padding:26px 10px;margin:4px 0 16px;text-align:center"><p class="d n" style="letter-spacing:.05em;font-size:32px;line-height:40px;user-select:all;-webkit-user-select:all">${esc(t)}</p></div>`;
const home=()=>location.origin+location.pathname;
async function give(text){try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==='AbortError')return}root.Sheets.clip(text)}
function inv(){const o=C.invites.filter(i=>!i.used);form('Invite a friend',`<p class="m">Every code works once, for two weeks. You are friends as soon as they have joined.</p>`+field('fw','Who is it for','autocomplete="off" maxlength="40" placeholder="Name"')+(o.length?`<div class="list" style="padding:2px 0 14px">${o.map(i=>`<div class="r"><span class="f"><span style="font-weight:600">${esc(i.note||'Someone')}</span><br><span class="c m n">${C.nice(i.code)}, until ${UI.day(A.dayKey(new Date(i.expires_at)),{day:'numeric',month:'short'})}</span></span><button class="chg flat cb2" type="button" data-c="${esc(i.code)}">Options</button></div>`).join('')}</div>`:''),'Make a code',async(v,me)=>{const c=await C.invite(v.fw.trim());closeSheet(me);code(c,v.fw.trim())}).el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)pick(UI.sheets[UI.sheets.length-1],b.dataset.c)})}
function pick(me,c){if(!c)return;const i=C.invites.find(x=>x.code===c)||{};menu(i.note||'Invite',[{t:'Send it again',f:()=>code(c,i.note)},{t:'Take it back',s:'The code stops working',red:1,f:async()=>{try{await C.uninvite(c);closeSheet(me);toast('This code no longer works')}catch(e){toast(say(e))}}}])}
function code(c,name){const me=sheet(`<div class="pad">${big(C.nice(c))}<p class="m">${name?esc(name)+' opens':'Your friend opens'} Firn on the phone, adds it to the Home Screen and joins there with this code.</p><button class="go" data-send style="margin-top:20px">Send it</button></div>`,{title:name?'For '+esc(name):'New invite'});$('[data-send]',me.el).onclick=()=>give(`Train with me in Firn.\n\n1. Open ${home()} in Safari and add it to your Home Screen.\n2. Open Firn there, tap the round button at the top, then "I have an invite".\n3. Your code: ${C.nice(c)}`)}
function add(){form('Add a friend',field('fc','Your friend\'s code','autocapitalize="characters" autocorrect="off" autocomplete="off" spellcheck="false" maxlength="12"')+(C.code?`<p class="m" style="padding:2px 0 8px">Or give your friend your own code.</p>${big(C.nice(C.code))}`:''),'Ask',async(v,me)=>{const c=v.fc.replace(/[^a-z0-9]/gi,'');if(c.length!==8)throw'A friend code has 8 letters and numbers.';const t=await C.add(c);if(/^Nobody/.test(t))throw t;closeSheet(me);toast(t)})}

// ---------- the Settings side ----------
const box=(h,t)=>`<h3 class="h2 pad" style="padding-top:26px;padding-bottom:10px">${t}</h3><div style="padding:0 12px"><div class="plate" style="padding:6px 18px"><div class="list">${h}</div></div></div>`,row=(q,t,v='',red)=>`<button class="r ${red?'red':''}" data-q="${q}" style="min-height:56px"><span class="f">${t}</span><span class="m">${v}</span>${ic('right')}</button>`;
const saved=()=>A.S.sample?'Not the sample training':C.busy?'Saving':C.trouble==='offline'?'Waits for internet':C.trouble?'Could not save':C.dirty?'Saves in a moment':C.at?ago(C.at)[0].toUpperCase()+ago(C.at).slice(1):'';
function settings(){return C.me?box(`<div class="r" style="min-height:56px"><span class="f" style="overflow:hidden;text-overflow:ellipsis">${esc(C.me.email)}</span></div>${row('sync','Saved in your profile',saved())}${C.face()?row('face','Sign in with Face ID'):''}${row('pass','New password')}${row('out','Sign out')}${row('gone','Delete my profile','',1)}`,'Your profile'):box(`${row('join','I have an invite')}${row('in','Sign in')}`,'Your profile')}
async function faces(){let L=[];try{L=await C.faces()}catch(e){toast(say(e));return}const me=sheet(`<div class="pad"><p class="m">Your iPhone keeps the key. You sign in with your face instead of the password.</p>${L.length?`<div class="list" style="padding-top:10px">${L.map(f=>`<div class="r"><span class="f">${esc(f.friendly_name||'Face ID')}<br><span class="c m">since ${UI.day(A.dayKey(new Date(f.created_at)),{day:'numeric',month:'short'})}</span></span><button class="chg flat cb2" data-drop="${esc(f.id)}">Remove</button></div>`).join('')}</div>`:''}<button class="go" data-ok style="margin-top:20px">${FACE}Set up Face ID</button></div>`,{title:'Face ID'});
  me.el.addEventListener('click',async e=>{const d=e.target.closest('[data-drop]');if(d){try{await C.faceDrop(d.dataset.drop);closeSheet(me);toast('Removed')}catch(x){toast(say(x))}}if(e.target.closest('[data-ok]')){try{await C.faceAdd();closeSheet(me);toast('Face ID is set up')}catch(x){if(x.name!=='NotAllowedError'&&x.code!=='stopped')toast(x.name==='InvalidStateError'?SAY.webauthn_credential_exists:say(x))}}})}

const act={join:()=>join(),in:()=>signIn(),inv,add,sync:()=>C.sync(),face:faces,pass:change,
  out(){menu('Sign out?',[{t:'Sign out',s:'Your training stays in your profile and leaves this phone',f:async()=>{toast('Signing out');await C.sync();if(C.dirty&&C.trouble){menu('Not everything is saved',[{t:'Sign out anyway',s:'What is not saved yet is lost',red:1,f:leave}]);return}leave()}}])},
  gone(){menu('Delete your profile?',[{t:'Delete it for good',s:'Everything in your profile: training, food, friends, comments. It also leaves this phone.',red:1,f:async()=>{try{await C.remove();clean('Your profile is deleted')}catch(e){toast(say(e))}}}])},
  vis(){menu('Who sees your workouts',[['me','Only me'],['friends','Friends']].map(([v,t])=>({t,on:(A.S.set.share==='me')===(v==='me'),f:()=>{A.S.set.share=v;A.save();refresh()}})))},
  yes:id=>C.accept(C.people.find(p=>p.id===id)),no:id=>C.end(C.people.find(p=>p.id===id)),who,wk:theirs,
  async like(id,b){const w=C.feed.find(x=>x.id===id),paint=()=>{b.setAttribute('aria-pressed',w.liked);$('svg',b).style.fill=w.liked?'currentColor':'none';$('span',b).textContent=w.likes};const p=C.like(w);paint();try{await p}catch(e){paint();throw e}},
  com(id,b,r){const f=$(`[data-cf="${CSS.escape(id)}"]`,r);f.hidden=!f.hidden;if(!f.hidden)$('input',f).focus()},async send(id,b,r){const i=$(`[data-cf="${CSS.escape(id)}"] input`,r),v=i.value.trim();if(!v)return;const say1=t=>{i.value=t;i.dispatchEvent(new Event('input',{bubbles:true}))};say1('');i.blur();try{await C.comment(C.feed.find(w=>w.id===id),v)}catch(e){say1(v);throw e}},unc:id=>C.uncomment(id)};
async function leave(){await C.signOut();clean('Signed out')}
function clean(t){UI.closeAll();A.reset();root.UI.paint();root.Onb.open();toast(t)}
function bind(el,go){page={el,go};el.addEventListener('click',async e=>{const b=e.target.closest('[data-q]');if(!b)return;try{await act[b.dataset.q](b.dataset.id,b,el)}catch(x){toast(say(x))}});if(C.me)C.load()}
const start=()=>menu('Your profile',[{t:'I have an invite',s:'Make a new profile',f:()=>join()},{t:'Sign in',s:'With email and password'+(C.face()?' or Face ID':''),f:()=>signIn()}]);
root.Account={feed,settings,bind,join,signIn,start};
C.askMix=()=>new Promise(r=>{let ok=false;const me=menu('This phone already has training on it',[{t:'Put both together',s:'Nothing is lost',f:()=>{ok=true;r(true)}},{t:'Only use my profile',s:'What is on this phone is replaced',f:()=>{ok=true;r(false)}}]);const c=me.o.onclose;me.o.onclose=()=>{if(c)c();setTimeout(()=>{if(!ok)r(true)},0)}});
setTimeout(()=>C.wake(),1500);
})(window);

;/* Starts everything and moves between tabs. */
(function(root){
const A=root.App,{$,$$,ic,mark:cmark}=root.UI,Sh=root.Sheets,W=root.Workout;
const TABS=[['today','Today'],['plan','Plan'],['progress','Progress'],['food','Food']];let tab='today';
function bar(){const n=$('#tabs');n.innerHTML=`<div class="bar glass" role="tablist"><u></u>${TABS.map(([k,t])=>`<button role="tab" data-t="${k}" aria-selected="${k===tab}">${ic(k)}<span>${t}</span></button>`).join('')}</div><button class="coach glass" data-a="coach" aria-label="Ask the coach">${cmark()}</button>`;$('u',n).style.setProperty('--k',TABS.findIndex(t=>t[0]===tab))}
// Every tab keeps its own page, so changing tabs only shows what is already there. A page is written again when something it shows has changed.
const page={},stamp=()=>A.rev+'|'+A.dayKey();
function place(k){if(page[k])return page[k];const first=!Object.keys(page).length,v=first?$('#view'):document.createElement('main');if(!first){v.className='view back';v.tabIndex=-1;$('#view').after(v)}
  let q=0;v.addEventListener('scroll',()=>{root.UI.Main.busy=performance.now();if(!q)q=requestAnimationFrame(()=>{q=0;if(v.id==='view')root.UI.glide(v)})},{passive:true});return page[k]=v}
function write(k){const v=place(k);v.onclick=null;v.onscroll=null;v._room=null;root.Screens.build(k,v);v._g=null;v._st=stamp();return v}
function show(k,force){const v=place(k),old=$('#view');if(force||v._st!==stamp())write(k);if(v!==old){old.id='';old.classList.add('back');old.classList.toggle('in',false);v.id='view';v.classList.toggle('back',false);v.classList.toggle('off',old.classList.contains('off'));old.classList.toggle('off',false)}return v}
function render(an){const v=show(tab,true);v.classList.toggle('in',false);if(an){void v.offsetWidth;v.classList.add('in')}root.UI.thumbs();root.UI.restage();ahead()}
// the other pages are made ready while nothing else happens
let wt=0,hand=0;function ahead(ms=700){clearTimeout(wt);wt=setTimeout(()=>{if(document.hidden||!A.S.onb||!A.S.plan)return;if(hand||root.Pager.busy()||root.Glass.busy()||root.Liquid.busy()||performance.now()-root.UI.Main.busy<400||!$('#wo').hidden||root.UI.sheets.length)return ahead(600);
  const t=TABS.map(x=>x[0]).find(k=>k!==tab&&(!page[k]||page[k]._st!==stamp()));if(!t){setTimeout(()=>{if(!hand&&!root.UI.sheets.length&&$('#wo').hidden&&!document.hidden)root.UI.Pop.warm()},1500);return}write(t);ahead(140)},ms)}
// what the swipe needs: where we are, the page beside it, and that we have arrived
const idx=t=>TABS.findIndex(x=>x[0]===t),mark=t=>{const n=$('#tabs');$$('[data-t]',n).forEach(x=>x.setAttribute('aria-selected',x.dataset.t===t));$('u',n).style.setProperty('--k',idx(t))};
const swipe={tabs:TABS,at:()=>idx(tab),ready(i){const k=TABS[i][0],v=place(k);if(v._st!==stamp())write(k);return v},land(i){tab=TABS[i][0];mark(tab);const v=show(tab);v._was=1;v.classList.remove('in','in2');root.UI.thumbs();root.UI.restage();root.UI.glide(v);W.mini();ahead()}};
function go(t,force){if(t!==tab&&!force&&root.Pager.slide(idx(t)))return;root.Pager.stop();if(t===tab&&!force){$('#view').scrollTo({top:0,behavior:'smooth'});return}tab=t;const n=$('#tabs');$$('[data-t]',n).forEach(x=>x.setAttribute('aria-selected',x.dataset.t===t));$('u',n).style.setProperty('--k',TABS.findIndex(x=>x[0]===t));const seen=!!page[t]&&page[t]._was,v=show(t,force);v._was=1;v.classList.toggle('in',false);v.classList.toggle('in2',false);if(force)v.scrollTop=0;void v.offsetWidth;v.classList.add(seen?'in2':'in');root.UI.thumbs();root.UI.restage();root.UI.glide(v);W.mini();ahead()}
const act={close:()=>root.UI.closeSheet(),profile:()=>Sh.profile(),coach:()=>root.Coach.open(),sample:()=>Sh.sample(),start(){if(A.S.active){W.open();return}A.begin(A.session());root.UI.wake();W.open()},empty(){if(A.S.active){W.open();return}A.begin(null);W.open()},resume:()=>W.open(),gym:()=>Sh.gymPick(),mins:()=>Sh.mins(),pickday:()=>Sh.pickday(),ex:b=>Sh.exercise(b.dataset.id),library:()=>Sh.library(),how:()=>Sh.how(),splits:()=>Sh.splits(),block:()=>Sh.block(),study:b=>Sh.study(b.dataset.id),muscle:b=>Sh.muscle(b.dataset.m),redo:()=>root.Onb.open(true),wk:b=>Sh.workout(b.dataset.id),weigh:()=>Sh.weigh(),measure:()=>Sh.measure(),addfood:b=>Sh.addfood(b.dataset.k),scan:b=>Sh.scan(b.dataset.k,b.dataset.m),eatfood:b=>Sh.eatfood(b.dataset.k,+b.dataset.i),
 rmfood(b){const L=A.S.food[b.dataset.k],f=L.splice(+b.dataset.i,1)[0];A.save();keep();root.UI.toast(f.n+' removed',{act:'Undo',f:()=>{L.splice(+b.dataset.i,0,f);A.save();keep()}})},
 swapday:b=>Sh.swapIn(+b.dataset.d,b.dataset.id),item:b=>Sh.planItem(+b.dataset.d,b.dataset.id),dayopt:b=>Sh.dayopt(+b.dataset.d),
 less:b=>sets(b,-1),moreset:b=>sets(b,1),addex(b){const d=A.S.plan.days[+b.dataset.d];Sh.library({taken:d.items.map(i=>i.id),pick:id=>{d.items.push(A.item(id));A.S.plan.edited=true;A.save();keep()}})},
 newday(){A.S.plan.days.push({name:'My day',items:[]});A.S.plan.edited=true;root.Screens.st.day=A.S.plan.days.length-1;A.save();keep();act.addex({dataset:{d:A.S.plan.days.length-1}})},
 accept(b){const p=A.proposals().find(x=>x.id===b.dataset.id);if(p){p.run();keep();root.UI.toast(p.t+', done')}},tab(b){if(b.dataset.t)go(b.dataset.t)},
 ins(b){const g=(A.insights()[+b.dataset.i]||{}).go;if(!g)return;if(g[0]==='ex')Sh.exercise(g[1]);if(g[0]==='why')Sh.study(g[1]);if(g[0]==='tab'){go(g[1]);if(g[2]){const b=$(`#view .tabs [data-v="${g[2]}"]`);if(b)b.click()}}}};
const keep=()=>{const v=$('#view'),y=v.scrollTop;render();v.scrollTop=y;root.UI.glide(v)};
function sets(b,d){const D=A.S.plan.days[+b.dataset.d],i=D.items.find(x=>x.id===b.dataset.id);i.sets=A.clamp(i.sets+d,1,8);A.S.plan.edited=true;A.save();keep()}
function boot(data){A.load(data);root.UI.paint();bar();W.init();root.Onb.init();
  $('#app').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&act[b.dataset.a])act[b.dataset.a](b)});
  $('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)go(b.dataset.t)});
  root.Liquid.init();root.Pager.init(swipe);for(const[n,k]of[['pointerdown',1],['pointerup',0],['pointercancel',0]])addEventListener(n,()=>{hand=k},{passive:true});A.onSave(()=>ahead());addEventListener('resize',()=>{for(const k in page)page[k]._g=null});
  $('#app').addEventListener('pointerdown',e=>{const g=e.target.closest('.glass');if(!g||g.matches('.dock,.sheet'))return;const r=g.getBoundingClientRect(),m=ev=>{g.style.setProperty('--mx',ev.clientX-r.left+'px');g.style.setProperty('--my',ev.clientY-r.top+'px')};m(e);g.classList.add('lit');if(!$(':scope>.lt',g))g.insertAdjacentHTML('beforeend','<span class="lt"></span>');const off=()=>{g.classList.remove('lit');removeEventListener('pointermove',m);removeEventListener('pointerup',off);removeEventListener('pointercancel',off)};addEventListener('pointermove',m);addEventListener('pointerup',off);addEventListener('pointercancel',off)});
  addEventListener('keydown',e=>{if(e.key==='Escape'){if(root.UI.sheets.length)root.UI.closeSheet();else if(!$('#onb').hidden){if(root.Onb.can())root.Onb.leave()}else if(!$('#wo').hidden)root.Workout.hide()}const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&!root.UI.sheets.length&&$('#wo').hidden&&$('#onb').hidden&&!/input|textarea/i.test(e.target.tagName)&&!e.target.closest('[role=slider]')){const t=TABS[idx(tab)+d];if(t){e.preventDefault();go(t[0])}}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)root.UI.restage()});
  try{matchMedia('(prefers-color-scheme:light)').addEventListener('change',()=>root.UI.paint())}catch(e){}
  try{new MutationObserver(()=>{const t=root.UI.theme();if(root.UI.Main.st&&root.UI.Main.st.theme!==t)root.UI.paint()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})}catch(e){}
  if(!A.S.onb||!A.S.plan)root.Onb.open();else{render(true);if(A.S.active)W.mini()}
  try{window.claude&&window.claude.hot&&window.claude.hot.snapshot&&window.claude.hot.snapshot(()=>A.S)}catch(e){}}
root.Main={render,tab:go,act,keep};
const hot=window.claude&&window.claude.hot;if(hot&&hot.ready)hot.ready(boot);else if(root.Site)root.Site.start(boot);else boot(hot&&hot.data);
})(window);

;