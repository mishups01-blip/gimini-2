const L=require('./lib');
const {FLOOR:F,line,box,text,ell,person:P,back,hand,desk,laptop,block,tower,phone,stand,plant,bench,clock,note,bubble,arrow,tag,spot,horizon,CY}=L;
const set=(spots)=>{horizon();for(const [x,w,a] of spots)spot(x,w,a)};
const home=(o={},ang=0,clk=0)=>{set([[300,'ikaw']]);clock(720,830,clk);desk(500,360);laptop(520,1270,ang);note(742,1182);P(300,o)};
const onBench=(x,o)=>P(x,{...o,sit:60});
const list=(x,y,w,h,title,n)=>{box(x,y,w,h,18,'#e9eaf2','#8a8a9e',4);text(title,x+w/2,y+44,w/17,'#14141a');for(let i=0;i<n;i++){const yy=y+92+i*((h-120)/n);box(x+34,yy,28,28,5,null,'#14141a',4);box(x+82,yy+7,w-140-(i%3)*50,14,7,'#9a9aab')}};
const bigLaptop=(y=690)=>{box(150,y,780,560,24,'#2b2b36','#8a8a9e',4);box(172,y+22,736,516,10,'#1b2b48');box(90,y+560,900,44,14,'#3a3a47','#6a6a7c')};
const S=[];const add=o=>S.push(o);
add({id:'S01',name:'Ang Kailangang Gawin (hook)',t:[0,3.2],nar:[[0,2.96,'May mga bagay ka bang alam mong kailangan mong gawin?']],cap:'May mga bagay ka bang alam mong kailangan mong gawin?',gold:['KAILANGAN','GAWIN'],
cam:{z:1.1,cx:470},shot:'Front · medium-full · static',
draw(){home({expr:'alanganin',l:[-200,-175],r:[222,-252],look:26,ly:8})},
ann(){L.X.save();L.X.globalAlpha=.4;hand(395,1250,'ikaw',38,[450,1165]);L.X.restore();arrow([[520,1190],[455,1130],[400,1215]],'hand pulls back',[520,1090])},
w:{purpose:'Put the viewer in IKAW’s place: the task is right there and he knows it.',setting:'Black studio, thin horizon line, dark oak desk, wall clock, sticky note reading “GAWIN NA!”.',
place:'IKAW left of centre (world x 300), feet on the floor. Desk to his right (x 500–860).',start:'Right hand resting on the closed laptop lid, left arm relaxed. This is also the last frame of the video (loop).',
act:['0.00–0.60: idle breathing; eyes on the laptop.','0.60–1.00: shoulders rise slightly; fingers press on the lid edge as if to lift.','1.00–1.90: he stops and draws the right hand back to his chest; lid stays closed.','1.90–2.50: head tilts 4° and the body settles back.','2.50–3.20: hand lowers to his side; eyes glance at the sticky note.'],
face:'Alanganin (hesitant): raised inner brows, small mouth.',eyes:'Laptop, then sticky note. Torso leans away a little after the hand retracts.',props:'Laptop CLOSED. Sticky note on the right end of the desk. Clock minute hand at 12.',
comp:'Caption top; IKAW and laptop on the lower two thirds; clock in the middle distance; contact shadows under feet and desk.',light:'One cool-white spotlight on IKAW.',trans:'Continuous: same set, he turns to face the viewer.'}});
add({id:'S02',name:'“Sisimulan ko na”',t:[3.2,6.47],nar:[[3.43,6.25,'Pero kahit ilang beses mong sabihin sisimulan mo na,']],cap:'Pero kahit ilang beses mong sabihin sisimulan mo na,',gold:['SISIMULAN'],
cam:{z:1.0,cx:500},shot:'Three-quarter (staged) · medium-full · static',
draw(){set([[300,'ikaw']]);clock(720,830,12);desk(500,360);laptop(520,1270,0);note(742,1182);P(300,{view:'34',expr:'nagsasalita',l:[-205,-190],r:[245,-470],point:[10,-50]});
 bubble(505,900,'Sisimulan ko na!');bubble(515,790,'Sisimulan ko na!',.65);bubble(450,690,'Sisimulan ko na!',.35)},
ann(){arrow([[800,950],[870,860],[850,700]],'bubbles stack up',[880,1000])},
w:{purpose:'Show the repeated promise: big talk, no action.',setting:'Same desk set.',place:'IKAW at x 300 turned three-quarter toward the desk side; desk unchanged.',start:'Standing, hands at sides.',
act:['3.20–3.45: small dip (anticipation).','3.45–3.90: right arm swings up, index raised; first bubble pops in.','3.90–5.20: two more bubbles appear, each higher and fainter; each with a small nod.','5.20–5.90: arm overshoots slightly and settles.','5.90–6.47: confident pose holds with breathing; clock hand keeps moving.'],
face:'Nagsasalita: raised brows, open mouth; mouth closes between bubbles.',eyes:'At viewer. Chest up.',props:'Laptop CLOSED (unchanged). Three speech bubbles (graphic, not physical). Clock at :12.',
comp:'Bubbles diagonal upward to the right, always below the caption zone.',light:'White spotlight on IKAW.',trans:'Push-in to S03.'}});
add({id:'S03',name:'Hindi Mo Pa Rin Magawa?',t:[6.47,7.93],nar:[[6.7,7.66,'Hindi mo pa rin magawa?']],cap:'Hindi mo pa rin magawa?',gold:['MAGAWA'],
cam:{z:1.3,cx:330,cy:1140},shot:'Front · medium close-up · push-in 1.0→1.3',
draw(){set([[300,'ikaw']]);desk(500,360);laptop(520,1270,0);note(742,1182);P(300,{expr:'nalilito',l:[-195,-170],r:[195,-170],hr:.12});bubble(455,790,'Sisimulan ko na!',.45,true)},
ann(){arrow([[100,1060],[100,1180]],'shoulders drop',[130,1010])},
w:{purpose:'Land the question on his face.',setting:'Same set, tighter framing.',place:'IKAW centre-left, head and torso fill the middle.',start:'Arm still raised from S02.',
act:['6.47–6.70: bubbles break into dashed outlines.','6.70–6.95: eyes drop first.','6.95–7.35: arm falls, shoulders follow.','7.35–7.65: head tilts 7°.','7.65–7.93: hold on the puzzled face, one blink.'],
face:'Nalilito: one brow higher, wavy mouth.',eyes:'Down, then to viewer. Body deflates.',props:'Last bubble fading. Laptop CLOSED.',comp:'Face is the focal point; desk edge at frame right.',light:'White spotlight, unchanged.',trans:'Cut on the hand moving toward the lid.'}});
add({id:'S04',name:'Binubuksan ang Laptop',t:[7.93,9.69],nar:[[8.19,9.43,'Binubuksan mo ang laptop.']],cap:'Binubuksan mo ang laptop.',gold:['LAPTOP'],
cam:{z:1},shot:'Insert · object detail (side of laptop) · static',
draw(){const g=L.X.createLinearGradient(0,1300,0,1500);g.addColorStop(0,'#6b4d38');g.addColorStop(1,'#2a1c12');box(-20,1290,1120,120,0,g);laptop(230,1290,62,560);
 const a=62*Math.PI/180,px=790-545*Math.cos(a),py=1276-545*Math.sin(a);line([[790,1270],[790-555*Math.cos(a),1270-555*Math.sin(a)]],26,'#4a4a5c');hand(px-10,py+6,'ikaw',62,[-60,1180]);hand(245,1268,'ikaw',54,[-60,1330])},
ann(){const c=(a)=>[790-560*Math.cos(a*Math.PI/180),1276-560*Math.sin(a*Math.PI/180)];L.X.save();L.X.globalAlpha=.3;for(const a of [3,100]){line([[790,1276],c(a)],16,'#c9c9d2')}L.X.restore();arrow([c(8),c(35),c(60),c(88)],'lid 0° → 100°',[360,640])},
w:{purpose:'The first action looks easy and promising.',setting:'Desk surface seen close, black behind.',place:'Only IKAW’s two white hands and forearms, entering from frame left.',start:'Lid closed, right hand under the front edge, left hand on the base.',
act:['7.93–8.19: hands settle onto the laptop.','8.19–8.35: thumb side dips under the lid edge (anticipation).','8.35–9.10: lid rotates 0°→100° about the hinge; hand stays in contact.','9.10–9.40: lid eases 3° past and returns; screen light fades in.','9.40–9.69: hand releases and lowers.'],
face:'Not visible.',eyes:'Not visible.',props:'Laptop on desk. It stays OPEN from here through S21.',comp:'Hinge lower right, lid sweeps through the centre.',light:'White key from upper left; cool screen glow grows.',trans:'Screen glow leads into S05.'}});
add({id:'S05',name:'Ang Mga Kailangang Tapusin',t:[9.69,12.25],nar:[[9.95,11.99,'Tinitingnan ang mga kailangan mong tapusin.']],cap:'Tinitingnan ang mga kailangan mong tapusin.',gold:['TAPUSIN'],
cam:{z:1},shot:'Over-the-shoulder · slow push-in 1.0→1.08',
draw(){bigLaptop(600);list(200,630,680,490,'MGA KAILANGANG TAPUSIN',7);back(230,1400,1.25)},
ann(){arrow([[930,720],[930,1080]],'list scrolls up',[800,560])},
w:{purpose:'Show the size of the workload from IKAW’s own view.',setting:'The open laptop screen filling the frame.',place:'Back of IKAW’s head and shoulders, lower left foreground; screen behind.',start:'Screen on, list just appearing.',
act:['9.69–9.95: screen fades up.','9.95–10.20: head lifts slightly to read.','10.20–11.40: seven unchecked rows slide in one by one.','11.40–11.90: head sinks a little.','11.90–12.25: hold.'],
face:'Back view; emotion shown by the head sinking.',eyes:'On the screen.',props:'Laptop OPEN, checklist with seven empty boxes.',comp:'Dark foreground shape frames the bright screen.',light:'Screen is the key light; white rim on head.',trans:'He reaches down for the phone (motivated cut).'}});
add({id:'S06',name:'Scroll, Nood',t:[12.25,15.3],nar:[[12.51,15.16,'Tapos, bigla kang nagsuscroll, nanonood']],cap:'Tapos, bigla kang nagsu-scroll, nanonood',gold:['NAGSU-SCROLL','NANONOOD'],
cam:{z:1.2,cx:360},shot:'Front · medium · static',
draw(){set([[300,'ikaw']]);desk(500,360);laptop(520,1270,100);P(300,{expr:'neutral',l:[-60,-205],r:[62,-205],ly:14,hr:.06});phone(300,1285,0,1.1);hand(250,1305);hand(355,1300)},
ann(){arrow([[375,1300],[380,1220]],'thumb swipes ×3',[520,1145]);L.X.save();L.X.globalAlpha=.4;phone(640,930,1.57,.95);L.X.restore();arrow([[330,1190],[470,940],[540,930]],'14.54: turns to watch',[600,840])},
w:{purpose:'Attention slides to the phone without a decision.',setting:'Desk set; laptop open and ignored behind.',place:'IKAW x 300, facing front.',start:'Hands at sides. The phone lies on the desk behind the laptop, hidden by it until now.',
act:['12.25–13.00: eyes leave the screen; right hand takes the phone from behind the laptop.','13.00–13.90: both hands close on it; head dips.','13.90–14.54: three upward thumb swipes, feed cards move with each.','14.54–15.00: wrists rotate the phone to landscape.','15.00–15.30: shoulders relax; tiny smile.'],
face:'Neutral, then a faint smile.',eyes:'Fixed on phone.',props:'Phone in both hands. Laptop OPEN.',comp:'Phone at chest is the focus; laptop glow is secondary at right.',light:'White spotlight plus phone light on the face.',trans:'He lowers the phone onto the side stand at left.'}});
add({id:'S07',name:'Ibang Pagkakaabalahan',t:[15.3,17.7],nar:[[15.41,17.43,'o naghahanap ng ibang pagkakaabalahan.']],cap:'o naghahanap ng ibang pagkakaabalahan.',gold:['PAGKAKAABALAHAN'],
cam:{z:.9,cx:470},shot:'Three-quarter (staged, facing left) · wide · pan left',
draw(){set([[330,'ikaw']]);desk(500,360);laptop(520,1270,100);stand(40,1300);plant(40,1300);phone(-20,1292,1.57,.6);P(330,{view:'34',look:-84,expr:'ngiti',l:[-225,-290],r:[150,-180],rot:-.05,walk:14});
 box(100,1150,84,68,12,'#7397d6');line([[100,1170],[58,1140]],13,'#7397d6');hand(168,1180);for(let i=0;i<4;i++)ell(54-i*3,1162+i*17,6,10,'#69c6ff')},
ann(){arrow([[620,1420],[470,1440]],'steps away from desk',[700,1460]);arrow([[640,1200],[800,1150]],'work left open',[780,1080])},
w:{purpose:'Any other chore suddenly looks attractive.',setting:'Side stand with a potted plant and small watering can at far left; desk at right.',place:'IKAW x 330, body turned toward the plant; laptop behind him.',start:'Phone in hands.',
act:['15.30–15.60: sets the phone flat on the side stand; hand releases.','15.60–15.90: weight shifts, picks up the watering can by its handle.','15.90–16.90: two short steps and a tilt of the can; drops fall into the pot.','16.90–17.30: can tips back level.','17.30–17.70: sets it down, satisfied.'],
face:'Ngiti: relieved, busy.',eyes:'On the plant, never at the laptop.',props:'Phone now resting on the side stand. Can goes back to the stand. Laptop OPEN.',comp:'He is literally between the plant and the abandoned work.',light:'White spotlight follows him; laptop glow stays on the desk.',trans:'0.44 s dip-to-black.'}});
add({id:'S08',name:'“Katamaran”?',t:[17.7,21.21],nar:[[17.98,18.61,'Minsan,'],[18.87,20.91,'tinatawag natin itong katamaran.']],cap:'Minsan, tinatawag natin itong katamaran.',gold:['KATAMARAN'],
cam:{z:1.15,cx:330},shot:'Front · medium · static',
draw(){set([[320,'ikaw']]);bench(320,540,1415);onBench(320,{expr:'dismayado',l:[-175,-170],r:[175,-170],hr:-.07});block(320,740,330,'KATAMARAN',84,44)},
ann(){arrow([[540,620],[540,750]],'drops onto head',[640,560])},
w:{purpose:'Name the harsh label people stick on themselves.',setting:'Low dark bench, black set.',place:'IKAW seated centre-left.',start:'Sitting, hands in lap.',
act:['17.70–18.30: lowers onto the bench.','18.30–18.87: looks up as a shadow appears.','18.87–19.60: purple block “KATAMARAN” drops and lands on his head.','19.60–20.10: head and torso compress, then recover 80%.','20.10–21.21: stays slumped under the weight.'],
face:'Dismayado: half-lidded, frown.',eyes:'Up to the block, then down.',props:'One purple label block (series device). Bench.',comp:'Vertical stack: caption, label, head, body.',light:'White spotlight, narrowed.',trans:'Gold light opens at frame right.'}});
add({id:'S09',name:'May Ibang Paliwanag',t:[21.21,25.18],nar:[[21.52,24.9,'Pero sa psychology, may ibang paliwanag sa procrastination.']],cap:'Pero sa psychology, may ibang paliwanag sa procrastination.',gold:['PSYCHOLOGY','PROCRASTINATION'],
cam:{z:.92,cx:500},shot:'Front · medium-full two-shot · static',
draw(){set([[320,'ikaw'],[800,'kai']]);bench(320,540,1415);onBench(320,{expr:'alanganin',l:[-175,-170],r:[175,-170],look:30,ly:-8});P(800,{who:'kai',expr:'ngiti',l:[-160,-690],r:[200,-175],look:-30,rot:-.04});block(500,730,330,'KATAMARAN',84,44);hand(645,785,'kai')},
ann(){arrow([[1000,1455],[850,1460]],'walks in from right',[880,1540]);arrow([[330,780],[450,800],[640,880]],'lifts label off',[300,680])},
w:{purpose:'KAIBIGAN MO offers a different explanation and removes the label.',setting:'Bench set with a second, gold spotlight.',place:'IKAW seated left (x 320); KAIBIGAN MO standing right (x 800).',start:'KAIBIGAN off frame right.',
act:['21.21–22.10: KAIBIGAN walks in with alternating steps, stops and settles.','22.10–22.60: leans toward IKAW; eyes on the label.','22.60–23.60: left hand grips the block’s right edge and lifts it off.','23.60–24.40: IKAW’s head rises as the weight leaves; he looks at KAIBIGAN.','24.40–25.18: KAIBIGAN carries the block back out of frame right.'],
face:'IKAW alanganin → curious. KAIBIGAN ngiti.',eyes:'They meet at 24.0.',props:'“KATAMARAN” block goes from IKAW’s head into KAIBIGAN’s hand and leaves with him.',comp:'Two equal spotlights; label bridges them.',light:'White on IKAW, gold on KAIBIGAN.',trans:'IKAW stands; camera tilts down to reveal the tower.'}});
add({id:'S10',name:'Stress, Takot, Overwhelm',t:[25.18,30.8],nar:[[25.45,30.53,'Kapag ang isang gawain ay nakaka-stress, nakakatakot o sobrang overwhelming,']],cap:'nakaka-stress, nakakatakot o sobrang overwhelming,',gold:['NAKAKA-STRESS','NAKAKATAKOT','OVERWHELMING'],
cam:{z:.85,cx:520,cy:1100},shot:'Low-angle feel (staged) · wide · pull-back 1.0→0.85',
draw(){set([[260,'ikaw']]);tower(800,10);P(240,{view:'34',expr:'kaba',l:[-120,-250],r:[170,-260],look:30,ly:-18,hr:-.14,s:.9},F,.9);
 [['STRESS',650],['TAKOT',740],['OVERWHELMING',830]].forEach(([w,y])=>block(500,y,290,w,70,32,['#e0a92e','#8a5c0c']))},
ann(){arrow([[1010,1400],[1010,900]],'tower grows',[900,720]);arrow([[180,1490],[80,1500]],'half step back',[200,1550])},
w:{purpose:'Make the task feel huge and intimidating.',setting:'Black set; a tower of ten task blocks rises from the floor at right.',place:'IKAW small at lower left (x 240), tower at x 800.',start:'Standing, looking right.',
act:['25.18–25.50: ground shudder; first block surfaces.','25.50–27.30: tower builds block by block.','27.38: gold word “STRESS” appears; 28.10: “TAKOT”.','29.11–30.00: “OVERWHELMING” appears; tower reaches full height, IKAW steps half back.','30.00–30.80: hold; small tremble in the hands.'],
face:'Kaba: wide eyes, wavy mouth, one sweat drop.',eyes:'Travel up the tower.',props:'Task tower (visual metaphor, stands on the floor). Three feeling tags.',comp:'Tower takes the right half and dwarfs him.',light:'Dim white on IKAW; tower edge-lit.',trans:'He turns away, left.'}});
add({id:'S11',name:'Pansamantalang Ginhawa',t:[30.8,35.65],nar:[[31.07,35.41,'Minsan, iniiwasan natin ito para pansamantalang gumaan ang pakiramdam natin.']],cap:'para pansamantalang gumaan ang pakiramdam natin.',gold:['PANSAMANTALANG','GUMAAN'],
cam:{z:1.0,cx:430},shot:'Side profile · medium-full · tracking left',
draw(){set([[330,'ikaw']]);tower(830,10,.35);stand(20,1300);P(330,{view:'side',expr:'hinga',l:[-150,-240],r:[-110,-215],walk:-20,rot:-.03,look:0,s:1});
 L.X.save();L.X.translate(660,0);L.X.scale(-1,1);L.X.restore();phone(150,1265,-.3,.9);hand(178,1285)},
ann(){arrow([[640,1520],[420,1540]],'walks away from tower',[660,1580]);arrow([[500,900],[500,810]],'shoulders lift = relief',[560,760])},
w:{purpose:'Avoidance really does feel lighter for a moment.',setting:'Same floor; tower dimmed behind at right; side stand at left.',place:'IKAW in profile walking left, back to the tower.',start:'Facing the tower.',
act:['30.80–31.30: eyes, head, then body turn left.','31.30–32.80: three walking steps, arms swinging.','32.80–33.40: picks the phone up from the side stand.','33.40–34.40: long exhale; shoulders rise then drop softly.','34.40–35.65: eyes close happily, then he sets the phone on the cushion on the side stand; tower stays, faded.'],
face:'Hinga: closed happy eyes, small smile.',eyes:'Away from the tower.',props:'Phone: side stand → right hand → cushion on the side stand (where S12 shows it). Tower remains.',comp:'Relief on the left, the unsolved tower still visible on the right.',light:'White spot moves with him; tower at 35% brightness.',trans:'Camera swings behind him into S12.'},
});
add({id:'S12',name:'Problema o Madali?',t:[35.65,40.81],nar:[[35.88,37.72,'Sa halip na harapin ang problema ngayon,'],[38.06,40.57,'pinipili natin ang bagay na mas madaling gawin.']],cap:'pinipili natin ang bagay na mas madaling gawin.',gold:['MADALING'],
cam:{z:1},shot:'Over-the-shoulder · wide · static',
draw(){horizon(1350);spot(230,'ikaw',.8,1350);stand(230,1180);box(150,1150,170,34,16,'#3a3a5a');phone(235,1125,1.57,1);tower(830,8,1,1350);text('MADALI',230,880,48,'#69e0a0','Anton');text('PROBLEMA',830,700,48,'#FFCB47','Anton');back(490,1500,1.05)},
ann(){arrow([[440,1290],[340,1230],[260,1215]],'he drifts left',[190,1420]);arrow([[520,1280],[640,1200]],'glance, then away',[800,1430])},
w:{purpose:'A clear picture of the choice: face it now, or take the easy thing.',setting:'Two islands: phone on a cushion at left, task tower at right.',place:'Back of IKAW in the centre foreground.',start:'Head centred between the two.',
act:['35.65–36.40: head turns right to the tower (“harapin ang problema”).','36.40–37.70: he starts a small step right, then stops.','38.06–38.60: head swings left to the phone.','38.60–39.80: body follows with one step left.','39.80–40.81: settles facing the easy option.'],
face:'Back view.',eyes:'Right, then left.',props:'Phone on the cushion (as he set it down), tower.',comp:'Symmetrical choice; the easy side is lower and softer, the hard side taller.',light:'Soft green-white on the phone; tower lit neutrally.',trans:'0.44 s dip-to-black.'}});
add({id:'S13',name:'Kuwento ng Iba (Reddit)',t:[40.81,46.52],nar:[[41.05,46.3,'May mga taong nagbahagi rin sa Reddit na kapag nakikita nila ang napakaraming kailangang tapusin,']],cap:'May mga taong nagbahagi rin sa Reddit',gold:['REDDIT'],
cam:{z:1},shot:'Front · wide ensemble · slow pan left→right',
draw(){horizon(1400);spot(290,'ikaw',.5,1400);spot(790,'kai',.3,1400);list(120,560,340,420,'ANG DAMI…',7);list(620,560,340,420,'ANG DAMI…',7);
 P(290,{who:'abo',expr:'kaba',l:[-190,-180],r:[190,-180],ly:-20,s:.6},1400,.6);P(790,{who:'asul',expr:'gulat',l:[-190,-180],r:[190,-180],ly:-20,s:.6},1400,.6);
 box(250,1450,580,130,26,'#22222e','#77778c',3);text('KOMENTO · ILUSTRASYON',540,1488,28,'#c9c9d2');box(300,1520,430,14,7,'#66667a');box(300,1548,300,14,7,'#66667a')},
ann(){arrow([[400,490],[700,490]],'camera pans',[540,440])},
w:{purpose:'Others describe the same experience; the viewer is not alone.',setting:'Two tall checklists, two small guest characters, one anonymous comment card.',place:'Gray character left (x 290), blue character right (x 790), both at 0.6 scale.',start:'Both standing under their lists.',
act:['40.81–41.30: comment card rises into place.','41.30–43.00: gray character looks up as its list unrolls.','43.00–44.80: blue character does the same, 0.3 s offset each row.','44.80–45.80: both lean back.','45.80–46.52: camera settles on the gray character.'],
face:'Kaba (gray), gulat (blue).',eyes:'Up at the lists.',props:'Lists and card are graphics. No real usernames, quotes or Reddit logo.',comp:'Mirrored pair; card anchors the bottom.',light:'Dim neutral spots.',trans:'Push-in on the gray character.'}});
add({id:'S14',name:'Nag-freeze',t:[46.52,48.39],nar:[[46.75,48.14,'parang nag-freeze na lang sila.']],cap:'Parang nag-freeze na lang sila.',gold:['NAG-FREEZE'],
cam:{z:1.3,cx:540,cy:1150},shot:'Front · medium close-up · hard stop on push-in',
draw(){horizon();spot(540,'ikaw',.5);P(540,{who:'abo',expr:'gulat',l:[-185,-260],r:[185,-260]});L.X.save();L.X.shadowColor='#9fe4ff';L.X.shadowBlur=30;L.X.strokeStyle='#bfeeff';L.X.lineWidth=7;L.X.setLineDash([26,34]);L.X.beginPath();L.X.arc(540,998,160,0,7);L.X.stroke();L.X.restore();
 for(const [x,y] of [[320,930],[760,900],[300,1180],[790,1150]])for(let i=0;i<3;i++){const a=i*Math.PI/3;line([[x-24*Math.cos(a),y-24*Math.sin(a)],[x+24*Math.cos(a),y+24*Math.sin(a)]],5,'#bfeeff')}},
ann(){tag('all motion stops 0.8 s',540,1420)},
w:{purpose:'Feel the sudden paralysis.',setting:'Gray character alone.',place:'Centre.',start:'Mid-breath from S13.',
act:['46.52–46.75: a last small inhale.','46.75–47.10: hands stop half raised; frost outline sweeps upward.','47.10–47.90: total stillness, no blink, no breathing (the only deliberate freeze).','47.90–48.15: frost thins.','48.15–48.39: one blink, motion returns.'],
face:'Gulat, held.',eyes:'Fixed ahead.',props:'Frost graphic only.',comp:'Centred and symmetrical.',light:'Cooler rim.',trans:'Cut to hands.'}});
add({id:'S15',name:'Sara, Saka Scroll',t:[48.39,51.29],nar:[[48.64,49.94,'Isinasara nila ang task,'],[50.31,51.09,'nagsuscroll,']],cap:'Isinasara nila ang task, nagsu-scroll,',gold:['ISINASARA','NAGSU-SCROLL'],
cam:{z:1},shot:'Insert · object detail · static',
draw(){box(-20,1290,1120,110,0,'#46311f');laptop(120,1290,38,460,.5);const a=38*Math.PI/180;hand(580-440*Math.cos(a),1262-440*Math.sin(a)-18,'abo',56,[-60,900]);phone(820,1060,.12,2);hand(900,1180,'abo',56,[1150,1420])},
ann(){arrow([[180,760],[150,900],[140,1150]],'1: lid closes',[240,690]);arrow([[900,1010],[900,900]],'2: scroll',[830,800])},
w:{purpose:'Show the escape as two quick, automatic moves.',setting:'Desk surface close-up.',place:'Gray hands only.',start:'Laptop open, phone lying at right.',
act:['48.39–48.64: left hand moves to the top of the lid.','48.64–49.60: pushes it shut; soft click at contact.','49.60–50.31: right hand slides to the phone and lifts it.','50.31–51.00: two thumb swipes.','51.00–51.29: hold.'],
face:'Not visible.',eyes:'Not visible.',props:'This is the GRAY character’s laptop, not IKAW’s.',comp:'Left: the closing lid; right: the phone, larger and brighter.',light:'Screen light dies, phone light takes over.',trans:'0.44 s dip-to-black back to IKAW.'}});
add({id:'S16',name:'Guilt',t:[51.29,55.34],nar:[[51.48,55.1,'at pagkatapos ay nakakaramdam ng guilt dahil wala silang nasimulan.']],cap:'at pagkatapos ay nakakaramdam ng guilt',gold:['GUILT'],
cam:{z:1.05,cx:400},shot:'Front · medium-full · slow push-in',
draw(){set([[320,'ikaw']]);clock(760,830,45);desk(560,360);laptop(580,1270,100,220,.5);bench(320,540,1415);onBench(320,{expr:'malungkot',l:[-175,-170],r:[95,-150],ly:16,hr:.1});phone(415,1360,1.45,.75);hand(415,1352);block(320,760,230,'GUILT',76,40)},
ann(){arrow([[870,740],[900,830],[850,910]],'time has passed',[730,670])},
w:{purpose:'After the relief comes guilt: nothing has been started.',setting:'IKAW’s desk again, clock far ahead.',place:'IKAW seated left, desk and open laptop right.',start:'Seated, phone lifted near his face (picked up again off screen during S13–S15).',
act:['51.29–52.00: phone lowers slowly to his lap, screen down.','52.00–52.60: eyes move to the clock.','52.60–53.40: purple block “GUILT” settles on his head.','53.40–54.30: eyes to the untouched laptop.','54.30–55.34: long sigh; shoulders drop.'],
face:'Malungkot.',eyes:'Lap → clock → laptop.',props:'Phone in right hand, face down. Laptop OPEN with nothing done. “GUILT” block.',comp:'The work waits at right, lit but unused.',light:'Dim white spot.',trans:'Gold light enters again.'}});
add({id:'S17',name:'Sa Susunod',t:[55.34,58.0],nar:[[55.58,57.81,'Kaya sa susunod na mahirapan kang magsimula,']],cap:'Kaya sa susunod na mahirapan kang magsimula,',gold:['MAGSIMULA'],
cam:{z:1.15,cx:450},shot:'Front · medium two-shot · static',
draw(){set([[290,'ikaw'],[660,'kai']]);bench(475,780,1415);onBench(290,{expr:'alanganin',l:[-175,-170],r:[160,-160],look:26});onBench(660,{who:'kai',expr:'ngiti',l:[-222,-340],r:[180,-170],look:-28,rot:-.06});phone(120,1402,1.57,.7);block(850,1440,130,'GUILT',46,22)},
ann(){arrow([[800,900],[720,980],[540,1140]],'hand to shoulder',[700,790])},
w:{purpose:'Warmth, not scolding, before the advice.',setting:'A longer bench, two spotlights.',place:'IKAW left (x 290), KAIBIGAN MO seated right (x 660).',start:'IKAW slumped with GUILT block.',
act:['55.34–56.00: KAIBIGAN enters, lifts the GUILT block off and sets it on the floor at the right end of the bench.','56.00–56.50: sits; bench takes his weight.','56.50–57.10: left hand reaches to IKAW’s shoulder and rests.','57.10–57.50: IKAW sets the phone on the bench end.','57.50–58.00: eye contact.'],
face:'IKAW alanganin, softening. KAIBIGAN ngiti.',eyes:'To each other.',props:'Phone leaves IKAW’s hand and stays on the bench.',comp:'Heads close, touching spotlights.',light:'White and gold overlap.',trans:'Both look right toward the tower; pull back.'}});
add({id:'S18',name:'Huwag ang Buong Trabaho',t:[58.0,60.42],nar:[[58.19,60.17,'Huwag mong isipin agad ang buong trabaho.']],cap:'Huwag mong isipin agad ang buong trabaho.',gold:['BUONG','TRABAHO'],
cam:{z:.85,cx:540,cy:1100},shot:'Three-quarter (staged, facing right) · wide · pan right',
draw(){set([[180,'ikaw'],[600,'kai']]);tower(900,10,.45);P(180,{expr:'ngiti',look:32,l:[-190,-175],r:[190,-175],s:.95},F,.95);P(590,{who:'kai',view:'34',expr:'determinado',l:[165,-300],r:[185,-375],rot:.1,walk:22,look:20});block(530,1426,110,'1',70,36)},
ann(){arrow([[800,700],[980,700],[1090,700]],'pushed out of the light',[880,620]);tag('one small block stays',540,1570)},
w:{purpose:'Stop staring at the whole mountain.',setting:'Tower of blocks, now being moved away.',place:'IKAW left, KAIBIGAN MO at the tower.',start:'Tower lit, KAIBIGAN approaching.',
act:['58.00–58.35: KAIBIGAN stands and walks to the tower.','58.35–58.60: plants feet, both hands flat on the blocks, leans.','58.60–59.60: pushes; tower slides right on the floor with slight sway.','59.60–60.00: it stops at the dark edge and fades to 45%.','60.00–60.42: one small block marked “1” remains on the floor.'],
face:'KAIBIGAN determinado; IKAW ngiti.',eyes:'IKAW follows the push.',props:'Tower (pushed, never floating). Small “1” block.',comp:'Negative space opens in the centre where the tower was.',light:'Tower light falls off; spots remain on both characters.',trans:'Camera follows the small block.'}});
add({id:'S19',name:'Unang Maliit na Hakbang',t:[60.42,63.7],nar:[[60.67,63.4,'Piliin mo lang ang pinakamaliit na unang hakbang.']],cap:'Piliin mo lang ang pinakamaliit na unang hakbang.',gold:['PINAKAMALIIT','HAKBANG'],
cam:{z:1.2,cx:490},shot:'Front · medium two-shot · push-in',
draw(){set([[300,'ikaw'],[720,'kai']]);P(300,{expr:'ngiti',l:[110,-245],r:[180,-235],look:26,ly:10});P(720,{who:'kai',expr:'ngiti',l:[-170,-245],r:[180,-175],look:-26,ly:10});block(515,1222,110,'1',70,36);hand(465,1270);hand(552,1275,'kai')},
ann(){arrow([[660,1150],[590,1110],[520,1180]],'hand-over',[620,1060])},
w:{purpose:'The first step is small enough to hold.',setting:'Clean black set, only the two characters and the block.',place:'IKAW left, KAIBIGAN right, facing each other.',start:'KAIBIGAN bent down holding the block.',
act:['60.42–61.00: KAIBIGAN picks the block from the floor.','61.00–61.60: straightens and offers it.','61.60–62.40: IKAW’s hands slide under it; both hold for 0.2 s.','62.40–63.00: KAIBIGAN releases; IKAW takes the weight.','63.00–63.70: IKAW turns right and places it on his desk.'],
face:'Both ngiti.',eyes:'On the block.',props:'“1” block: floor → KAIBIGAN → IKAW → desk, beside the laptop, where it stays through S22.',comp:'Block dead centre.',light:'Both spots.',trans:'Cut to the screen as he sits.'}});
add({id:'S20',name:'Buksan, Isulat',t:[63.7,66.93],nar:[[63.99,64.79,'Buksan ang file.'],[65.27,66.7,'Isulat ang unang sentence.']],cap:'Isulat ang unang sentence.',gold:['UNANG','SENTENCE'],
cam:{z:1},shot:'Over-the-shoulder · detail · push-in 1.0→1.1',
draw(){bigLaptop(600);box(195,650,690,450,10,'#f2f2f7');text('unang_gawain',540,690,30,'#55556a');line([[215,722],[865,722]],3,'#c9c9d2');text('Ang una kong ideya ay…',250,800,44,'#14141a','PopB','left');box(838,772,6,56,2,'#14141a');
 back(240,1420,1.2);hand(500,1200,'ikaw',42,[400,1520]);hand(690,1205,'ikaw',42,[470,1600])},
ann(){box(805,890,70,84,8,null,CY,4);text('FILE',840,934,22,CY);arrow([[840,885],[840,780],[640,740]],'tap file, then type',[730,570])},
w:{purpose:'Two concrete, tiny actions.',setting:'Laptop screen.',place:'Back of IKAW lower left, both hands on the keyboard edge.',start:'File icon on a blank desktop.',
act:['63.70–63.99: right hand hovers over the icon.','63.99–64.50: taps; ripple; the file window opens from the icon.','64.50–65.27: cursor blinks in the empty page.','65.27–66.40: hands type alternately; letters appear one by one.','66.40–66.93: hands pause; the sentence is complete on screen.'],
face:'Back view.',eyes:'On the screen.',props:'Laptop OPEN. Sentence text is an illustrative example, not narration.',comp:'One sentence on an otherwise empty page.',light:'Screen key light, white rim.',trans:'Pull out to the side of the desk.'}});
add({id:'S21',name:'Limang Minuto',t:[66.93,69.5],nar:[[67.16,69.23,'o magtrabaho kahit limang minuto lang.']],cap:'o magtrabaho kahit limang minuto lang.',gold:['LIMANG','MINUTO'],
cam:{z:1.0,cx:520},shot:'Side profile · medium-full · static',
draw(){set([[270,'ikaw'],[860,'kai']]);bench(270,380,1415);desk(440,380,1290);P(270,{view:'side',expr:'determinado',l:[180,-215],r:[230,-215],sit:60});laptop(460,1290,100);
 block(735,1234,62,'1',56,30);ell(560,900,110,110,'#2a2a34');ell(560,900,94,94,'#e9eaf2');L.X.fillStyle='#ffcb47';L.X.beginPath();L.X.moveTo(560,900);L.X.arc(560,900,86,-Math.PI/2,-Math.PI/6);L.X.fill();text('05:00',560,940,38,'#14141a','Anton');
 P(940,{who:'kai',expr:'ngiti',r:[-110,-330],thumb:1,l:[-170,-170],look:-34,s:.85},F,.85)},
ann(){arrow([[690,840],[710,900],[680,970]],'timer sweeps',[780,800])},
w:{purpose:'Five minutes is enough to begin.',setting:'Desk, bench, a floating 5-minute timer graphic.',place:'IKAW in profile seated at left, KAIBIGAN standing back right at 0.85.',start:'Seated, hands on the keys.',
act:['66.93–67.20: timer graphic pops in.','67.20–68.60: steady typing, small head bob.','68.00–68.60: KAIBIGAN raises a thumbs-up.','68.60–69.00: IKAW keeps going without looking up.','69.00–69.50: typing slows.'],
face:'Determinado; KAIBIGAN ngiti.',eyes:'IKAW on the screen.',props:'“1” block on the desk. Timer is a UI graphic.',comp:'Profile reads the work posture clearly.',light:'White on the desk, gold at back.',trans:'Push toward IKAW’s face.'}});
add({id:'S22',name:'Dahil Minsan',t:[69.5,71.0],nar:[[69.76,70.64,'Dahil minsan,']],cap:'Dahil minsan,',gold:['MINSAN'],
cam:{z:1.3,cx:300,cy:1140},shot:'Front · medium close-up · slow push-in',
draw(){set([[300,'ikaw']]);P(300,{expr:'ngiti',l:[-190,-175],r:[190,-175],hr:-.05})},
ann(){arrow([[540,1100],[540,990]],'eyes lift to viewer',[470,780])},
w:{purpose:'A quiet breath before the key insight.',setting:'Black set, soft.',place:'IKAW centred left.',start:'Looking down at the screen.',
act:['69.50–69.76: hands stop.','69.76–70.10: eyes lift.','70.10–70.45: head follows.','70.45–70.75: small smile grows.','70.75–71.00: hold, one blink.'],
face:'Ngiti, gentle.',eyes:'To the viewer.',props:'None in frame.',comp:'Face and short caption only.',light:'White spot, slightly warmer vignette.',trans:'Pull back to reveal the path.'}});
add({id:'S23',name:'Hindi ang Pagtatapos',t:[71.0,75.75],nar:[[71.11,75.47,'ang pinakamahirap na bahagi ng isang gawain ay hindi ang pagtatapos nito,']],cap:'ay hindi ang pagtatapos nito',gold:['PAGTATAPOS'],
cam:{z:.92,cx:540},shot:'High-angle feel (staged path) · wide · pan up then back',
draw(){horizon(1180);spot(230,'ikaw',.8,1480);for(let i=0;i<7;i++){const k=i/6,x=330+k*520,y=1500-k*300,w=200*(1-k*.75);box(x-w/2,y-w*.12,w,w*.24,w*.08,i?'#33334a':'#ffcb47','#8d7bbd',2)}
 line([[880,1200],[880,1040]],8,'#c9c9d2');box(884,1040,80,52,4,'#ffcb47');text('TAPOS',924,1066,22,'#14141a');P(170,{view:'34',expr:'isip',look:26,l:[-190,-175],r:[215,-330],s:.8},1480,.8);P(640,{who:'kai',expr:'ngiti',l:[-270,-190],r:[180,-175],look:-30,ly:14,s:.62},1650,.62)},
ann(){arrow([[420,1300],[640,1150],[800,1050]],'72–74 s: pan to finish',[520,900]);arrow([[860,980],[640,960],[420,1400]],'74–75.7 s: back to step 1',[780,840])},
w:{purpose:'The finish looks like the hard part, but it is not the point.',setting:'A path of floor tiles receding to a small finish flag.',place:'IKAW left, KAIBIGAN lower centre, just right of the first (gold) tile.',start:'IKAW looking at the flag.',
act:['71.00–72.00: path and flag are revealed by the pull-back.','72.00–74.00: IKAW points to the flag; camera pans up the path.','74.00–74.60: KAIBIGAN shakes his head gently (small yaw of the face).','74.60–75.40: KAIBIGAN points down at the first tile; camera returns.','75.40–75.75: first tile glows.'],
face:'IKAW isip; KAIBIGAN ngiti.',eyes:'Flag, then first tile.',props:'Seven flat tiles, flag on a pole standing on the floor.',comp:'Strong diagonal from first tile to flag.',light:'Gold glow on tile one.',trans:'0.44 s dip-to-black: “next time”, back at the desk.'}});
add({id:'S24',name:'Ang Pagsisimula (loop)',t:[75.75,77.87],nar:[[76.02,76.4,'kundi'],[76.75,77.6,'ang pagsisimula.']],cap:'Kundi ang pagsisimula.',gold:['PAGSISIMULA'],
cam:{z:1.1,cx:470},shot:'Front · medium-full · static, identical to S01',
draw(){home({expr:'determinado',l:[-200,-175],r:[222,-252],look:26,ly:8})},
ann(){tag('same pose + framing as S01',540,1600)},
w:{purpose:'End on the moment of starting.',setting:'Exactly the S01 desk set: closed laptop, note, clock at 12.',place:'IKAW x 300, as S01.',start:'Arms at sides.',
act:['75.75–76.02: fade in on IKAW looking at the laptop.','76.02–76.40: inhale, small lean forward.','76.75–77.20: right hand travels to the lid and makes contact.','77.20–77.55: determined nod, head settles.','77.55–77.87: expression eases toward S01’s hesitant face over the last 12 frames.'],
face:'Determinado, easing to alanganin on the last frames.',eyes:'On the laptop.',props:'Laptop CLOSED, hand on lid. No “1” block (a new occasion).',comp:'Matches S01 for a seamless replay.',light:'Same white spot.',trans:'Loops straight to S01 with no dip.'}});
module.exports=S;
