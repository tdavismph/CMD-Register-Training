/* The course: parts, roles and lessons.
   A lesson with "steps" is built. One without is listed as planned.
   In a step, ok / bad / partial / setup are small expressions run inside the Register. V holds the values the lesson's setup returned;
   A is the action of the last button touched in the Register during the step. Text may use {name} to show a value from V. */
const PARTS={
 "1":{title:"Starting out",who:"Everyone",c:"var(--p1)"},
 "2":{title:"Home visits and group lessons",who:"Leader Neighbor",c:"var(--p2)"},
 "3":{title:"Supporting a Care Group",who:"Trainer",c:"var(--p3)"},
 "4":{title:"Screening, quality and reports",who:"Promoter (CHO)",c:"var(--p4)"},
 "5":{title:"Setting up and running the project",who:"Administrator",c:"var(--p5)"},
 "C":{title:"Clinic staff",who:"Clinic staff",c:"var(--pC)"},
 "E":{title:"Census",who:"Enumerators",c:"var(--pE)"}};
const ROLES={
 ln:{name:"Leader Neighbor",parts:["1","2"]},
 lnt:{name:"Leader Neighbor Trainer",parts:["1","2","3"]},
 prom:{name:"Promoter (CHO)",parts:["1","2","3","4"]},
 admin:{name:"Administrator",parts:["1","2","3","4","5"]},
 clinic:{name:"Clinic staff",parts:["1","C"],optional:["2","3","4"]},
 enum:{name:"Enumerator",parts:["1","E"]}};

const DANGER="a severe headache, chest pain, breathlessness, a sudden change in sight, weakness or numbness on one side, a drooping face, trouble speaking, or confusion";

const LESSONS=[
/* ---------------- Part 1 ---------------- */
{id:"1.1",part:"1",title:"How this manual works",fmt:"Guided steps",mins:5,role:"l20",
 setup:`(()=>{const h=IX.lnH.l20[13];return {hid:h.id,head:h.head,no:h.no,sur:h.head.split(" ").pop(),me:me().name}})()`,
 steps:[
  {t:"info",html:`<p>The directions are on this side. The Register is on the other side, and it is the real Register, working on example data.</p><p>Drag the grey bar between the two sides to make either one wider.</p><p>For practice you are signed in as <b>{me}</b>, a Leader Neighbor in the example data. Nothing you enter during the training reaches the project's real records.</p>`},
  {t:"info",html:`<p><b>How your score works.</b> Each task in the Register is worth 10 points when you do it right the first time. Each wrong try takes 3 points off that task, down to 2. A wrong try is never the end: the manual explains what to do, and you try again.</p><p>Each lesson ends with a few questions. A right first answer earns 10 points and a right second answer 5.</p><p>A finished lesson earns one, two or three stars. You may repeat any lesson, and your best result is the one kept.</p>`},
  {t:"info",html:`<p><b>A friendly competition.</b> Your points are added up and kept, so you can stop and come back later. The <b>Leader board</b> button at the top shows your place among the other people taking the training.</p><p>Your Trainer and the Administrator can see which lessons you have finished and your score, so that they know who may need some help.</p><p>Now try your first task.</p>`},
  {t:"do",html:`Touch the <b>Households</b> tab in the Register.`,ok:`UI.tab==="hhs"&&!UI.mode`,hint:`The tabs are the row of words under the Register's title: Today, Households, Map and so on. Touch the word Households.`},
  {t:"do",html:`Type <b>{sur}</b> in the search box.`,ok:`UI.q.trim().toLowerCase()===V.sur.toLowerCase()`,hint:`The search box is just under the heading Households. Touch it and type {sur}. The list shortens as you type.`},
  {t:"do",html:`Open the household of <b>{head}</b>, house number {no}.`,ok:`UI.mode==="hh"&&UI.hh===V.hid`,bad:[{when:`UI.mode==="hh"&&UI.hh!==V.hid`,msg:`That is a different household. Touch ‹ Back, then open {head}, house number {no}.`}],hint:`Touch the row that shows {head} and the number {no}.`},
  {t:"do",html:`Go back to the list with <b>‹ Back</b>.`,ok:`!UI.mode&&UI.tab==="hhs"`,hint:`‹ Back is the first line of the household page, above the name.`}],
 quiz:[
  {q:"Where do the entries you make during this training go?",opts:["Into the project's real records","They stay in the example data on this device, and are cleared when a lesson starts again","To the clinic"],ans:1,why:"The training uses the Register's example data. Nothing reaches the project's records, so you can practise freely.",review:0},
  {q:"You do a step wrong the first time and right the second time. What happens to your score?",opts:["Nothing: only the final result counts","You earn fewer points for that step than if it had been right the first time","You lose all the points for the lesson"],ans:1,why:"Each task is worth 10 points when it is right the first time. Each wrong try takes 3 points off that task, down to 2.",review:1},
  {q:"Where can you see how your score compares with the others taking the training?",opts:["On the Leader board","In the Register's Reports tab","Nowhere: scores are secret"],ans:0,why:"The Leader board button is at the top of this side of the screen.",review:2}]},

{id:"1.2",part:"1",title:"Opening the Register",fmt:"Reading, then questions",mins:5,role:"l20",
 setup:`({me:me().name})`,
 steps:[
  {t:"info",html:`<p>When the Register opens for the first time it offers two choices.</p><p><b>Try it with example data</b> opens a practice copy. The people are fictitious and nothing is sent anywhere.</p><p><b>Sign in</b> opens your real work. You type your sign-in name and your PIN, a number of six or more digits that the Administrator gave you. After five wrong PINs the Register makes you wait 15 minutes.</p>`},
  {t:"info",html:`<p>Look at the small line under the Register's title on the other side. In this training it reads <b>Leader Neighbor: {me} · example data</b>, because you are using the practice copy.</p><p>When you are signed in for your real work, the same line shows instead whether your records have reached the server. You cannot see that during the training, so here is what it looks like:</p><div class="mock"><b>CBIO Cardiometabolic Disease Register</b><span>Leader Neighbor: {me} · Synced 10:40</span></div><div class="mock"><b>CBIO Cardiometabolic Disease Register</b><span>Leader Neighbor: {me} · Offline. 3 changes waiting.</span></div><p><b>Synced</b>, with a time, means everything was sent at that time. <b>Offline</b>, with a number, means that number of changes is saved on the tablet and will be sent the next time the tablet has a connection to the internet. Nothing is lost.</p>`},
  {t:"info",html:`<p>When you are signed in, your records are kept on the tablet. They are sent to the server when the tablet has a connection to the internet. You can do all your visits with no connection at all.</p><p>The tablet reaches the internet by Wi-Fi, for example from your Trainer's portable router when you meet, or, where that is possible, from a phone that shares its internet.</p><p>Now look at the row of tabs in the Register. In this training the last tab is <b>Counselling pages</b>.</p><p>When you are signed in for your real work there is one more tab after it, <b>Account</b>. You will not see it during the training, because the practice copy has nothing to send. This is how the row will look:</p><div class="mock tabs"><span>Today</span><span>Households</span><span>Map</span><span>Group lesson</span><span>My results</span><span>Counselling pages</span><span class="hi">Account</span></div><p>The Account tab has two buttons: <b>Sync now</b>, which sends your records at once, and <b>Sign out</b>.</p>`},
  {t:"info",html:`<p>The Register also has optional parts for tuberculosis and HIV. They are not taught in this version of the training.</p>`}],
 quiz:[
  {q:"You are visiting homes and your tablet has no connection to the internet. What should you do?",opts:["Stop work until you have a connection","Carry on: the records stay on the tablet and are sent when you have a connection to the internet","Write everything on paper and type it in later"],ans:1,why:"The Register keeps your records on the tablet and sends them when the tablet has a connection to the internet, for example by Wi-Fi from your Trainer's portable router.",review:2},
  {q:"When you are signed in, the line under the title says \"Offline. 3 changes waiting.\" What does it mean?",opts:["Three records have been lost","Three changes are saved on the tablet and not yet sent to the server","Three other workers are waiting for you"],ans:1,why:"Nothing is lost. The changes are on the tablet and go to the server the next time it has a connection to the internet.",review:1},
  {q:"What is a PIN?",opts:["The number of your house","A secret number of six or more digits that you type to sign in","The number of the tablet"],ans:1,why:"Your sign-in name and PIN together open your own work. Do not share the PIN.",review:0}]},

{id:"1.3",part:"1",title:"Finding a household and a person",fmt:"Guided steps, then questions",mins:10,role:"l20",
 setup:`(()=>{const p=S.p.find(p=>IX.hh[p.hh].ln==="l20"&&alive(p)&&p.htn.dx&&p.htn.rx&&!p.dm.dx);const h=IX.hh[p.hh];return {pid:p.id,pname:p.name,hid:h.id,head:h.head,no:h.no}})()`,
 steps:[
  {t:"do",html:`Open the household of <b>{head}</b>, house number {no}.`,ok:`UI.mode==="hh"&&UI.hh===V.hid`,partial:`UI.tab==="hhs"&&!UI.mode`,bad:[{when:`UI.mode==="hh"&&UI.hh!==V.hid`,msg:`That is a different household. Touch ‹ Back, then open {head}, house number {no}.`}],hint:`Touch the Households tab. Type part of the name or the number {no} in the search box, then touch the row.`},
  {t:"info",html:`<p>Look at the card <b>Where this house is</b>. It shows what the census team wrote about the place, a small map with the house marked, and the button <b>Open in a maps app</b> for directions.</p><p>Below it, each adult in the household has a card with coloured labels and two buttons. The labels tell you where the person stands, for example <b>BP normal</b>, or <b>On BP treatment</b>, which means that a health worker has diagnosed high blood pressure and the person has been given medicine for it.</p><p>To find a household you can type a name or a house number in the search box.</p>`},
  {t:"do",html:`Touch <b>Health record</b> on the card of <b>{pname}</b>.`,ok:`UI.mode==="person"&&UI.pid===V.pid`,bad:[{when:`UI.mode==="person"&&UI.pid!==V.pid`,msg:`That is another member of the household. Touch ‹ Back and choose {pname}.`},{when:`UI.mode==="visit"`,msg:`That started a visit. Touch ‹ Cancel, then touch Health record, the second button on the card.`}],hint:`Each person's card has two buttons: Start visit and Health record. Touch Health record on the card of {pname}.`},
  {t:"ask",q:`{pname} has the label "On BP treatment". What does it tell you?`,opts:["The blood pressure was normal at the last visit","A health worker has diagnosed high blood pressure and the person has been given medicine for it","The person must go to the clinic today"],ans:1,why:`"On BP treatment" means a diagnosis of high blood pressure, with medicine from a health facility. It says nothing about today's reading.`},
  {t:"do",html:`Go back, and then touch the <b>Map</b> tab.`,ok:`UI.tab==="cmap"&&!UI.mode`,partial:`UI.mode==="hh"||!UI.mode`,hint:`Touch ‹ Back until the tabs are active again, then touch Map.`},
  {t:"info",html:`<p>The map shows your own households. As a Leader Neighbor, the outline is your Neighbor Group, the households you visit.</p><p>An orange square is a household on monthly visits. A green square is a household visited for screening about three times a year. Touch a square to see whose house it is.</p><p>Your map shows how often each household is visited. It never shows by colour who has high blood pressure or diabetes.</p>`}],
 quiz:[
  {q:"What can you type in the search box on the Households tab?",opts:["Only the house number","A name or a house number","Only the name of the head of the household"],ans:1,why:"The search looks at the names of everyone in the household and at the house number.",review:1},
  {q:"On a Leader Neighbor's map, what do the colours of the squares show?",opts:["Which households have high blood pressure or diabetes","How often the household is visited: monthly, or for screening about three times a year","Which households are rich or poor"],ans:1,why:"A Leader Neighbor's map shows the visit schedule only. It never shows a person's condition by colour.",review:5}]},

/* ---------------- Part 2 ---------------- */
{id:"2.1",part:"2",title:"The Today list",fmt:"Guided steps, then questions",mins:5,role:"l20",
 setup:`(()=>{const ts=tasks("l20");return {first:ts[0].h.id,head:ts[0].h.head,n2:ts.filter(t=>t.p===2).length,n3:ts.filter(t=>t.p===3).length}})()`,
 steps:[
  {t:"do",k:"tab:today",html:`Touch the <b>Today</b> tab.`,ok:`UI.tab==="today"&&!UI.mode`,hint:`Today is the first tab.`},
  {t:"info",html:`<p>The first card is this month's group lesson, with a button that opens its flipchart. Under it are three numbers: <b>Priority</b> (people who need you first, such as an open referral), <b>Monthly visits left</b> and <b>Screening visits due</b>.</p><p>Two other kinds of Priority card can appear. <b>Re-check a high reading within 7 days</b> is for a person never diagnosed whose first raised reading was 160 over 100 or more. <b>Pass on the answer about a medicine</b> carries the Promoter's answer for a person whose medicine was out of stock.</p><p>A household with a person who has high blood pressure or diabetes, or an adult at risk, is visited <b>every month</b>. Every other household receives a <b>screening visit</b> about three times a year.</p><p>Below the numbers, the households are listed in the order to visit them, with Priority first.</p>`},
  {t:"ask",kind:"num",q:"Read the Register. How many monthly visits are left?",ans:`tasks("l20").filter(t=>t.p===2).length`,why:"The middle number, under Monthly visits left, is the count."},
  {t:"do",html:`Open the first household on the list, <b>{head}</b>.`,ok:`UI.mode==="hh"&&UI.hh===V.first`,bad:[{when:`UI.mode==="hh"&&UI.hh!==V.first`,msg:`That is not the first on the list. Touch ‹ Back and open {head}, the card nearest the three numbers.`}],hint:`Touch Open on the first card under the three numbers.`}],
 quiz:[
  {q:"Which households does a Leader Neighbor visit every month?",opts:["All of them","Those with a person who has high blood pressure or diabetes, or an adult at risk","Only those that ask for a visit"],ans:1,why:"Households with a patient or an adult at risk are visited monthly and belong to the group lesson. The others receive a screening visit about three times a year.",review:1},
  {q:"Which households should you visit first?",opts:["The ones nearest your house","The ones the Register lists first, starting with Priority","The ones you visited last month"],ans:1,why:"The Today list is already in order. Priority comes first.",review:1}]},

{id:"2.2",part:"2",title:"A screening visit from start to finish",fmt:"Dialogue",mins:15,role:"l20",
 setup:`(()=>{CFG.mods={tb:false,hiv:false};for(const strict of [true,false])for(const h of IX.lnH.l20)for(const p of IX.hhP[h.id]||[]){if(strict&&(p.riskD||!(S.v.filter(v=>v.p===p.id&&v.kind!=="census").length%3===0||!p.hab)))continue;   // first choice: a person for whom the Register asks every question in the lesson
   if(!alive(p)||p.sex!=="F"||p.age<50||p.age>72||p.htn.dx||p.dm.dx||isSurv(p)||openRef(p).length||onTB(p)||artLn(p)||atRisk(p))continue;
   if(S.v.some(v=>v.p===p.id&&v.d===TODAY))continue;const nV=S.v.filter(v=>v.p===p.id&&v.kind!=="census").length;
   return {pid:p.id,name:p.name,first:p.name.split(" ")[0],hid:h.id,head:h.head,no:h.no,age:p.age,hab:nV%3===0||!p.hab,risk:!p.riskD,me:me().name};}return null})()`,
 steps:[
  {t:"do",chat:[["narr","It is morning. You reach house {no}, the home of {head}. {name}, aged {age}, is due a screening visit."]],
   html:`Open the household of <b>{head}</b>, house number {no}.`,ok:`UI.mode==="hh"&&UI.hh===V.hid`,partial:`UI.tab==="hhs"&&!UI.mode`,bad:[{when:`UI.mode==="hh"&&UI.hh!==V.hid`,msg:`That is a different household. Touch ‹ Back and open {head}, house number {no}.`}],hint:`Touch the Households tab, find {head} (number {no}) and touch the row.`},
  {t:"do",chat:[["you","Good morning. I am {me}, your Leader Neighbor. May I check your blood pressure today? Who would you like to stay with us while we talk?"],["them","Good morning, come in. My daughter can stay."]],
   html:`Touch <b>Start visit</b> on the card of <b>{name}</b>.`,ok:`UI.mode==="visit"&&UI.F&&UI.F.pid===V.pid`,bad:[{when:`UI.mode==="visit"&&UI.F&&UI.F.pid!==V.pid`,msg:`That started a visit for another member of the household. Touch ‹ Cancel and choose {name}.`}],hint:`Find the card with the name {name} and touch its blue button, Start visit.`},
  {t:"do",chat:[["you",`Before I measure, do you have any of these today: ${DANGER}?`],["them","No, none of those. Only a little headache since yesterday. It is not strong."]],
   html:`Record her answer under <b>Does the person have any of these today?</b>`,ok:`UI.F&&UI.F.warn.length===1&&UI.F.warn[0]==="__none"`,
   bad:[{when:`UI.F&&UI.F.warn.includes("Severe headache")`,msg:`A little headache is not a danger sign. The sign on the list is a severe headache. Touch Severe headache again to take it off, then touch None of these.`},{when:`UI.F&&UI.F.warn.length>0&&!UI.F.warn.includes("__none")`,msg:`She said she has none of the signs on the list. Take off what you chose and touch None of these.`}],
   partial:`UI.F&&UI.F.warn.length===0`,hint:`She has none of the danger signs. Touch None of these, the last choice in the list under Step 1.`},
  {t:"do",auto:false,chat:[["you","Has a health worker ever told you that you have high blood pressure? Or diabetes, which some call sugar disease?"],["them","No, neither."],["you","Have you ever been told that you had a stroke, or a heart attack?"],["them","No, never."]],
   html:`Record her answers to the questions under <b>Step 2</b>. Then touch <b>Check my work</b> below.`,ok:`(()=>{const F=UI.F,p=IX.p[V.pid];return !!F&&F.dxH==="n"&&F.dxD==="n"&&(!hxAsk(F,p,"st")||F.hxS==="n")&&(!hxAsk(F,p,"mi")||F.hxM==="n")})()`,
   hint:`Under Step 2, touch No for high blood pressure and No for diabetes. If the Register also asks about a stroke and a heart attack, touch No for each.`},
  {t:"do",auto:false,chat:[["you","In the last 30 minutes, have you had coffee, tea, cola or kola nut, or used tobacco? And would you like to pass urine before we start?"],["them","No, none of those. And I am comfortable."],["narr","She sits on a chair with her back against it, feet flat on the floor, her arm resting on the table at the level of her heart. She has rested for five minutes, and nobody talks during the readings."],["narr","The first reading is 124 over 78. Two minutes later the second is 122 over 80."]],
   html:`Type both readings under <b>Blood pressure</b>. Then touch <b>Check my work</b>.`,ok:`(()=>{const r=UI.F&&UI.F.r;return !!r&&+r[0][0]===124&&+r[0][1]===78&&+r[1][0]===122&&+r[1][1]===80})()`,
   hint:`Reading 1: type 124 in the box marked upper and 78 in the box marked lower. Reading 2: 122 and 80. The upper number is always the larger one.`},
  {t:"info",html:`<p>Look just under the readings. The Register shows the average and what it means. Here the blood pressure is normal.</p><p>The Register asked for two readings only. It opens a <b>Third reading</b> when the first two differ by more than 10.</p>`},
  {t:"do",auto:false,when:`V.hab`,chat:[["you","Yesterday, was salt added to your food at the table? How many sweet drinks did you have? On how many of the last seven days did you walk briskly, or do other activity, for 30 minutes? Do you smoke or use tobacco?"],["them","Yes, I added a little salt to my soup. I had a malt in the afternoon and a mineral in the evening. I walked to the market and back on two days, about half an hour each time. I do not smoke or use tobacco."]],
   html:`Record her four answers under <b>Habits and risk</b>. Then touch <b>Check my work</b>.`,ok:`(()=>{const F=UI.F;return !!F&&F.salt==="y"&&F.drinks==="2"&&+F.act===2&&F.tob==="n"})()`,
   bad:[{when:`UI.F&&UI.F.drinks==="1"`,msg:`She had two sweet drinks, a malt and a mineral. Under sweet drinks, touch Two or more.`}],
   hint:`Salt added at the table: Yes. Sweet drinks: Two or more (a malt and a mineral). Days with 30 minutes of activity: type 2. Tobacco: No.`},
  {t:"do",auto:false,when:`V.risk`,chat:[["you","Does a parent, brother or sister of yours have diabetes? Has a health worker ever said that your sugar was high?"],["them","Nobody in my family, as far as I know. And no one has told me that."]],
   html:`Record these two answers, also under <b>Habits and risk</b>. Then touch <b>Check my work</b>.`,ok:`(()=>{const F=UI.F;return !!F&&F.fam==="n"&&F.prev==="n"})()`,hint:`Touch No for a family member with diabetes, and No for sugar ever found high.`},
  {t:"info",html:`<p>Under <b>Step 4</b> the Register has opened a counselling page that fits this visit. Read its question aloud, listen to her answer, and then share the messages on the page.</p><p>The waist is measured in private, by a woman for a woman. Leave the box empty if it is not measured today.</p>`},
  {t:"do",chat:[["you","Of the things we talked about, which one or two would you like to try before I come again?"],["them","I will try the first one."]],
   html:`Under <b>Step 5</b>, touch the action she agrees to.`,ok:`UI.F&&UI.F.commit.length>=1`,hint:`Step 5 lists small actions from the counselling page. Touch one of them so that it is highlighted.`},
  {t:"do",chat:[["you","Thank you. Your blood pressure is normal today. I will come again in a few months to check it."]],
   html:`Touch <b>Save the visit</b>.`,ok:`UI.mode!=="visit"&&S.v.some(v=>v.p===V.pid&&v.d===TODAY)`,hint:`Save the visit is the last button on the page. If the Register shows "Please complete the items marked with *", scroll up, answer the questions marked in red, and save again.`}],
 quiz:[
  {q:"Which of these must be in place before you take a blood pressure reading? Choose every one that applies.",multi:true,opts:["Seated, with the back supported","Feet flat on the floor","The arm at the level of the heart","Five minutes of rest first","Legs crossed","Talking during the reading"],ans:[0,1,2,3],why:"The person sits with the back supported, feet flat and the arm at heart level, after five minutes of rest. Crossed legs and talking can raise the reading.",review:4},
  {q:"A woman says she has a slight headache and no other problem. What do you record under the danger signs?",opts:["Severe headache","None of these","Confusion"],ans:1,why:"Only a severe headache is a danger sign. A slight headache is recorded as None of these.",review:2},
  {q:"When does the Register ask for a third blood pressure reading?",opts:["Always","When the first two readings differ by more than 10","When the person asks for one"],ans:1,why:"Two readings are taken one to two minutes apart. A third is needed only when they differ by more than 10.",review:5},
  {q:"At the end of the visit, what do you agree with the person?",opts:["A long list of everything to change","One or two small actions that the person chooses","Nothing: the visit is only for measuring"],ans:1,why:"Step 5 is to agree on one or two small actions. Ask what would make them hard, and help to solve it.",review:9}]},

{id:"2.3",part:"2",title:"A raised reading",fmt:"Dialogue",mins:10},
{id:"2.4",part:"2",title:"Danger signs and very high readings",fmt:"Dialogue",mins:10},
{id:"2.5",part:"2",title:"Visiting a person on treatment",fmt:"Dialogue",mins:20},
{id:"2.6",part:"2",title:"Following up a referral",fmt:"Dialogue",mins:10},
{id:"2.7",part:"2",title:"Counselling pages",fmt:"Guided steps",mins:10},
{id:"2.8",part:"2",title:"The group lesson",fmt:"Guided steps",mins:10},
{id:"2.9",part:"2",title:"An event, a death or a move",fmt:"Guided steps",mins:5},
{id:"2.10",part:"2",title:"The map",fmt:"Guided steps",mins:5},
{id:"2.11",part:"2",title:"Adding a new household",fmt:"Guided steps",mins:10},
{id:"2.12",part:"2",title:"My results",fmt:"Questions",mins:5},
{id:"2.13",part:"2",title:"Leader Neighbor check",fmt:"Check",mins:10},

/* ---------------- Part 3 ---------------- */
{id:"3.1",part:"3",title:"My Care Group page",fmt:"Guided steps, then questions",mins:5},
{id:"3.2",part:"3",title:"Confirming new households",fmt:"Guided steps",mins:5,role:"t3",
 setup:`(()=>{const g=PLAN.g.find(x=>x.ln==="l20"),o=ngAdj(g).find(x=>x.ca===g.ca&&x.ln),ll=x=>({lat:PLAN.o[0]+x.c[1]/1e5,lon:PLAN.o[1]+x.c[0]/1e5,acc:8,t:1}),was=UI.who;UI.who="l20";
   UI.AH={head:"Abena Koomson",sex:"F",age:"47",nhis:"",lm:"Green gate beside the tailor",ln:"",gps:ll(g),gpsMsg:""};saveHh();const a=S.hh[S.hh.length-1].id;
   UI.AH={head:"Yaw Badu",sex:"M",age:"58",nhis:"",lm:"Upstairs room over the phone shop",ln:"",gps:ll(o),gpsMsg:""};saveHh();const b=S.hh[S.hh.length-1].id;
   UI.who=was;UI.mode=null;UI.tab="refs";UI.note=null;render();return {a,b,ln:IX.w.l20.name,other:o.name,otherLn:o.ln,g:g.no,og:o.no,me:me().name}})()`,
 steps:[
  {t:"info",html:`<p>For this lesson you are <b>{me}</b>, a Leader Neighbor Trainer.</p><p>When a Leader Neighbor adds a household after the census, it waits for her Trainer. The Trainer checks that it is a real household in the place shown, and then confirms it.</p><p>Three rules guide the Trainer. A household belongs to the Neighbor Group in which it lies, so one that lies in another Leader Neighbor's group is passed to that Leader Neighbor. A household that lies in another Trainer's area goes to the Administrator to place. The button <b>Not a household here</b> removes an entry, so it is used only when there is no such household in that place.</p><p>{ln} has added two households this week.</p>`},
  {t:"do",html:`Touch the <b>My Care Group</b> tab.`,ok:`UI.tab==="coach"&&!UI.mode`,hint:`My Care Group is the first tab.`},
  {t:"do",html:`Find the card <b>New households to confirm</b>. <b>Abena Koomson</b> lives in {ln}'s own Neighbor Group. Confirm her household.`,ok:`!IX.hh[V.a].pend&&!!IX.hh[V.a].conf&&IX.hh[V.a].ln==="l20"`,
   bad:[{when:`IX.hh[V.a].pend&&IX.hh[V.a].pend.st==="no"`,msg:`That removed the household. Use "Not a household here" only when there is no such household. Touch "Start this lesson again" to try once more.`},{when:`!IX.hh[V.b].pend`,msg:`That was Yaw Badu's household. Abena Koomson's is the other one on the card. Touch Confirm beside her name.`}],
   hint:`On the card, find the name Abena Koomson and touch the blue button Confirm under it.`},
  {t:"ask",q:`Yaw Badu was recorded by {ln}, but the location is in Neighbor Group {og}, whose Leader Neighbor is {other}. What should the Trainer do?`,opts:[`Leave the household with {ln}, who found it`,`Pass the household to {other}, in whose Neighbor Group it lies`,"Remove the household"],ans:1,why:"A household belongs to the Neighbor Group in which it lies, so that each Leader Neighbor visits homes close together."},
  {t:"do",html:`Pass Yaw Badu's household to <b>{other}</b>.`,ok:`!IX.hh[V.b].pend&&IX.hh[V.b].ln===V.otherLn`,
   bad:[{when:`!IX.hh[V.b].pend&&IX.hh[V.b].ln==="l20"`,msg:`That kept the household with {ln}. It lies in {other}'s Neighbor Group. Touch "Start this lesson again" to try once more.`},{when:`IX.hh[V.b].pend&&IX.hh[V.b].pend.st==="no"`,msg:`That removed the household. Touch "Start this lesson again" to try once more.`}],
   hint:`Touch the blue button "Confirm and pass to {other}" under Yaw Badu's name.`}],
 quiz:[
  {q:`When should a Trainer use "Not a household here"?`,opts:["When the family is not at home","When there is no such household in that place","When the family has no adult aged 35 or older"],ans:1,why:"The button removes the household. Use it only when the entry is a mistake.",review:0},
  {q:"A new household lies in another Trainer's Care Group area. Who places it?",opts:["The Leader Neighbor who found it","The Administrator","The clinic"],ans:1,why:"A Trainer can pass a household only between her own Leader Neighbors. Anything outside her area goes to the Administrator."}]},
{id:"3.3",part:"3",title:"Observing a home visit (QIVC)",fmt:"Dialogue",mins:20},
{id:"3.4",part:"3",title:"Observing a group lesson (QIVC)",fmt:"Dialogue",mins:10},
{id:"3.5",part:"3",title:"Referrals",fmt:"Dialogue",mins:10},
{id:"3.6",part:"3",title:"The household map and Results",fmt:"Questions",mins:5},
{id:"3.7",part:"3",title:"Trainer check",fmt:"Check",mins:10},

/* ---------------- Part 4 ---------------- */
{id:"4.1",part:"4",title:"Screening day",fmt:"Dialogue",mins:15},
{id:"4.2",part:"4",title:"Blood pressure re-checks",fmt:"Dialogue",mins:10},
{id:"4.3",part:"4",title:"Quality of work",fmt:"Guided steps, then questions",mins:10},
{id:"4.4",part:"4",title:"Reports",fmt:"Questions",mins:15},
{id:"4.5",part:"4",title:"Care Groups compared",fmt:"Questions",mins:5},
{id:"4.6",part:"4",title:"The census map",fmt:"Guided steps, then questions",mins:5,role:"pr1",
 setup:`({me:me().name,cg:ngLnts().length,ng:PLAN.g.length})`,
 steps:[
  {t:"info",html:`<p>For this lesson you are <b>{me}</b>, a Promoter.</p>`},
  {t:"do",html:`Touch the <b>Census map</b> tab.`,ok:`UI.tab==="cmap"&&!UI.mode`,hint:`Census map is the third tab.`},
  {t:"info",html:`<p>Each square is a household recorded at the census. Read the two rows under the map.</p><p>The first row explains the colours of the squares: green for a household with no patient, blue for hypertension, red for diabetes, and purple for both. Because these colours show a health condition, only the Administrator, the Promoters and the clinic staff see them.</p><p>The second row lists the Care Group areas. Each has a boundary of its own colour and is served by one Trainer. The dashed outlines inside an area are its Neighbor Groups.</p><p>The solid <b>red line</b> is the boundary of the project area. The Survey supervisor or the Administrator sets it during the census, so that the Enumerator pairs know where the project ends.</p>`},
  {t:"ask",kind:"num",q:"Count the Care Group areas listed under the map. How many are there?",ans:`ngLnts().filter(t=>PLAN.g.some(g=>g.ca===t.id)).length`,why:"Each area is listed under the map with its colour and the name of its Trainer."},
  {t:"ask",q:"What does a purple square mean?",opts:["A household with nobody at home","A household with both hypertension and diabetes","A household that refused the census"],ans:1,why:"Blue is hypertension, red is diabetes and purple is both. Green is a censused household with no patient."}],
 quiz:[
  {q:"Who can see the colours for hypertension and diabetes on the map?",opts:["Everyone who uses the Register","The Administrator, the Promoters and the clinic staff","Leader Neighbors and Trainers"],ans:1,why:"These colours show a health condition, so only the Administrator, the Promoters and the clinic staff see them. Leader Neighbors and Trainers see the visit schedule instead.",review:2},
  {q:"What is a Neighbor Group?",opts:["A group of Trainers","The neighbouring households that one Leader Neighbor visits","All the households in the project"],ans:1,why:"One Leader Neighbor visits one Neighbor Group. Several Neighbor Groups make one Care Group area, served by one Trainer.",review:2}]},
{id:"4.7",part:"4",title:"Medicine out of stock",fmt:"Guided steps, then questions",mins:10},
{id:"4.8",part:"4",title:"Promoter check",fmt:"Check",mins:10},

/* ---------------- Part 5 ---------------- */
{id:"5.1",part:"5",title:"Workers, sign-in names and PINs",fmt:"Reading, then questions",mins:10},
{id:"5.2",part:"5",title:"Settings and the programme calendar",fmt:"Guided steps",mins:10},
{id:"5.3",part:"5",title:"Census progress",fmt:"Questions",mins:5},
{id:"5.4",part:"5",title:"The census map area",fmt:"Guided steps",mins:10},
{id:"5.5",part:"5",title:"Setting the Neighbor Groups",fmt:"Guided steps",mins:15,role:"adm",
 setup:`({n:PLAN.g.length})`,
 steps:[
  {t:"info",html:`<p>For this lesson you are the <b>Administrator</b>.</p><p>A Neighbor Group is the set of neighbouring households that one Leader Neighbor visits. The Register proposes the groups from the census locations, so that each has about the same number of adults aged 35 or older. A household that was marked <b>Not in the project</b> because it lies outside the boundary of the project area is left out when the groups are first set.</p><p>The best time to fix the groups is after the census and before the Leader Neighbors are chosen. Once Leader Neighbors are at work, a change moves households from one of them to another.</p><p>In the example the {n} groups are already fixed. You will unlock them, make a new proposal and fix it.</p>`},
  {t:"do",html:`Touch the <b>Neighbor Groups</b> tab.`,ok:`UI.tab==="ngs"&&!UI.mode`,hint:`Neighbor Groups is among the tabs, after Census map. Slide the row of tabs sideways if you cannot see it.`},
  {t:"do",html:`Scroll down to the card <b>1. Neighbor Groups</b> and touch <b>Change the Neighbor Groups</b>.`,ok:`!!UI.ng&&UI.ng.unlock==="ng"||PLAN.st==="draft"`,show:`button[data-act="ngaskpw"][data-v="ng"]`,hint:`The card is below the map. Its only button is Change the Neighbor Groups.`},
  {t:"do",html:`Only the Administrator can change fixed groups, and only after typing the sign-in PIN again. The Register records who made the change and when. In the example the password is the word <b>example</b>. Type it and touch <b>Unlock</b>.`,ok:`PLAN.st==="draft"`,show:`#ng_pw`,hint:`Type the word example in the box, in small letters, then touch the Unlock button beside it. In real use this is the Administrator's own sign-in PIN.`},
  {t:"do",html:`The groups are unlocked, and card 1 now shows the old groups as a proposal. Do <b>not</b> touch Fix yet. First make a new proposal: in the box <b>Balance by</b>, choose <b>adults aged 35 or older</b>, then touch the button beside it, <b>Set Neighbor Groups again (reshuffle)</b>.`,ok:`A==="ngset"&&PLAN.by==="adults"&&PLAN.st==="draft"`,show:`#ng_by`,
   bad:[{when:`PLAN.st==="fixed"`,msg:`That fixed the groups again before a new proposal was made, so they are locked once more. Touch Change the Neighbor Groups, type example and touch Unlock. Then choose "adults aged 35 or older" in the Balance by box and touch Set Neighbor Groups again (reshuffle).`},{when:`A==="ngset"&&PLAN.by!=="adults"`,msg:`The groups were set, but balanced by households. Choose "adults aged 35 or older" in the Balance by box and touch the button again.`}],partial:`PLAN.st==="draft"&&A!=="ngset"&&A!=="ngfix"&&A!=="ngrevert"||!!UI.ng&&UI.ng.unlock==="ng"`,hint:`In card 1, just above the line that counts the groups, find the box Balance by. Open it and choose adults aged 35 or older. Then touch the button beside it, Set Neighbor Groups again (reshuffle).`},
  {t:"ask",kind:"num",q:"Read the line under the button. What is the largest number of adults aged 35 or older in any one group?",ans:`(()=>{const m=ngMem();return Math.max(...PLAN.g.map(g=>m.get(g.id).a))})()`,why:`The line reads "Adults aged 35 or older in a group: X to Y". The second number, Y, is the largest.`},
  {t:"info",html:`<p>Each touch of the button gives a different proposal. To move a single household to the group next door, touch its square on the map and use the <b>Move to</b> box that appears under the map.</p><p>Now read the blue note in card 1. It says how many households would move to a different Leader Neighbor, and between whom. Their visit history and open referrals move with them.</p>`},
  {t:"do",html:`Touch <b>Fix Neighbor Groups</b>.`,ok:`PLAN.st==="fixed"&&A==="ngfix"`,show:`button[data-act="ngfix"]`,bad:[{when:`A==="ngrevert"`,msg:`That cancelled the changes and brought back the earlier groups. Touch "Start this lesson again" to try once more.`}],hint:`Fix Neighbor Groups is the blue button under the note in card 1.`}],
 quiz:[
  {q:"When is the best time to fix the Neighbor Groups?",opts:["After the Leader Neighbors have been visiting for some months","After the census, before the Leader Neighbors are chosen","Before the census"],ans:1,why:"The groups are made from census locations. Changing them after Leader Neighbors are at work moves households from one Leader Neighbor to another.",review:0},
  {q:"Who can change the Neighbor Groups after they are fixed?",opts:["Any Trainer","Only the Administrator, after entering the sign-in PIN again","Nobody"],ans:1,why:"The Administrator unlocks the groups with the PIN. The Register records who changed them and when.",review:3},
  {q:"What does the Register balance when it proposes the groups?",opts:["The number of adults aged 35 or older in each group","The number of children in each group","The distance to the clinic"],ans:0,why:"Adults aged 35 or older are the people the project screens and follows, so their number decides a Leader Neighbor's workload.",review:0}]},
{id:"5.6",part:"5",title:"Care Group areas",fmt:"Guided steps",mins:10,role:"adm",
 setup:`({n:PLAN.g.length,k:ngLnts().length})`,
 steps:[
  {t:"info",html:`<p>A Care Group area is the set of Neighbor Groups served by one Trainer. In the example, {n} Neighbor Groups are shared among {k} Trainers.</p>`},
  {t:"do",html:`Touch the <b>Neighbor Groups</b> tab, then in card <b>2. Care Group areas</b> touch <b>Change the Care Group boundaries</b>.`,ok:`!!UI.ng&&UI.ng.unlock==="ca"||PLAN.cst==="draft"`,partial:`UI.tab==="ngs"&&A!=="ngaskpw"`,bad:[{when:`!!UI.ng&&UI.ng.unlock==="ng"`,msg:`That is the button of card 1, for the Neighbor Groups. Touch Cancel beside the password box, then go down to card 2 and touch Change the Care Group boundaries.`}],hint:`Card 2 is below card 1. Its button is Change the Care Group boundaries.`},
  {t:"do",html:`Type the password <b>example</b> and touch <b>Unlock</b>.`,ok:`PLAN.cst==="draft"`,show:`#ng_pw`,hint:`Type the word example in the box, then touch the Unlock button beside it.`},
  {t:"do",html:`<b>Suggest areas</b> proposes one area for each Trainer, which you can then adjust. Nothing is fixed until you fix it. Touch <b>Suggest areas</b>.`,ok:`A==="ngsuggest"&&PLAN.cst==="draft"`,show:`button[data-act="ngsuggest"]`,bad:[{when:`PLAN.cst==="fixed"`,msg:`That fixed the boundaries again before anything was changed, so they are locked once more. Touch Change the Care Group boundaries, type example and touch Unlock. Then touch Suggest areas.`}],hint:`Suggest areas is the first button in card 2. It proposes one joined-up area for each Trainer.`},
  {t:"do",html:`Now build part of an area by hand. On the map, touch <b>two Neighbor Groups</b> that lie next to each other. A selected group turns dark.`,ok:`!!UI.ng&&UI.ng.sel.size>=2`,show:`#ngmap`,hint:`Scroll up to the map. Zoom in with + until the groups are easy to tell apart, then touch an empty spot inside one outline, and inside the one beside it.`},
  {t:"do",html:`In card 2, choose a <b>Trainer</b>, touch a <b>boundary colour</b>, and touch <b>Assign LNT</b>. Then look at the table of areas. Its last column, <b>Joined up</b>, says whether the Neighbor Groups of each area all touch one another. An area in separate pieces is harder for a Trainer to cover.`,ok:`A==="ngassign"&&UI.ng.sel.size===0`,show:`#ng_lnt`,partial:`A!=="ngfixca"&&A!=="ngsuggest"&&A!=="ngrevert"`,hint:`Card 2 shows "Selected: 2". Under it, open the Trainer box and choose a name, touch one of the round colour buttons, then touch Assign LNT.`},
  {t:"ask",q:`In the table of areas, one area may now show "No: in separate pieces" under Joined up. What does that mean?`,opts:["The Trainer has too many Leader Neighbors","The Neighbor Groups of that area do not all touch each other, so the Trainer's area is split","The area has no households"],ans:1,why:"An area works best when its Neighbor Groups are neighbours. If your change split an area, touch more groups and assign them until every area is joined up."},
  {t:"do",html:`Read the note about Leader Neighbors who would move to a different Care Group. Then touch <b>Fix Care Group Boundaries</b>.`,ok:`PLAN.cst==="fixed"&&A==="ngfixca"`,show:`button[data-act="ngfixca"]`,bad:[{when:`A==="ngrevert"`,msg:`That cancelled the changes. Touch "Start this lesson again" to try once more.`}],hint:`Fix Care Group Boundaries is the blue button at the foot of card 2.`}],
 quiz:[
  {q:"What does one Care Group area contain?",opts:["The Neighbor Groups served by one Trainer","All the households of one Leader Neighbor","One household"],ans:0,why:"Several Neighbor Groups, each with its Leader Neighbor, make up the area of one Trainer.",review:0},
  {q:"What does Suggest areas do?",opts:["It fixes the areas at once","It proposes one joined-up area for each Trainer, which you can then adjust","It deletes the Neighbor Groups"],ans:1,why:"The proposal is a starting point. Nothing is fixed until you touch Fix Care Group Boundaries.",review:3}]},
{id:"5.7",part:"5",title:"Recording the Leader Neighbors",fmt:"Guided steps, then questions",mins:10},
{id:"5.8",part:"5",title:"Changes after fixing",fmt:"Guided steps",mins:10},
{id:"5.9",part:"5",title:"Administrator check",fmt:"Check",mins:10},

/* ---------------- Clinic ---------------- */
{id:"C.0",part:"C",title:"What the community team does",fmt:"Reading, then questions",mins:10,role:"cl",
 steps:[
  {t:"info",html:`<p>Clinic staff meet the project's work mainly through referrals. This lesson explains who sends them.</p><p>A <b>Leader Neighbor</b> is a volunteer who visits the households of her own Neighbor Group, about 26 homes close to where she lives. She measures blood pressure, asks about danger signs and medicines, counsels with picture pages, and refers people to the clinic. She leads a monthly group lesson for patients and adults at risk.</p><p>She visits households with a patient or an adult at risk every month, and the others for screening about three times a year. She never advises a person to start aspirin or any other medicine. That is the clinician's decision.</p>`},
  {t:"info",html:`<p>A <b>Leader Neighbor Trainer</b> supports the Leader Neighbors of one Care Group, about seven of them. She observes their visits and lessons with a checklist, follows up people who were referred and have not gone, and confirms new households.</p><p>A <b>Promoter</b>, a Community Health Officer, supervises the Trainers. She tests blood sugar by fingerstick on screening days, re-checks raised blood pressure readings, and reads the project's reports.</p>`},
  {t:"info",html:`<p>When a Leader Neighbor or a Promoter refers a person, the referral appears on your <b>Referrals</b> tab. When you record the visit with <b>Clinic entry</b>, the Leader Neighbor sees the result at her next sync, and the referral is closed.</p><p>If you would like to see their work in detail, you can add the full lessons for Leader Neighbors, Trainers and Promoters from the list of lessons. They are optional for clinic staff.</p>`}],
 quiz:[
  {q:"Who measures blood pressure at home and refers people to the clinic?",opts:["The Administrator","The Leader Neighbor","The Enumerator"],ans:1,why:"Leader Neighbors visit homes, measure blood pressure and refer.",review:0},
  {q:"A patient says her Leader Neighbor told her to start taking aspirin. Is that part of the Leader Neighbor's role?",opts:["Yes","No: starting any medicine is the clinician's decision"],ans:1,why:"Leader Neighbors never advise starting aspirin or any other medicine.",review:0},
  {q:"Who tests blood sugar by fingerstick on screening days?",opts:["The Leader Neighbor","The Promoter (Community Health Officer)","The Trainer"],ans:1,why:"Fingerstick blood sugar is done by the Promoter.",review:1},
  {q:"How does the Leader Neighbor learn that a referred person came to the clinic?",opts:["The patient must tell her","You record the visit with Clinic entry, and she sees it after her next sync","She telephones the clinic"],ans:1,why:"Your Clinic entry closes the referral and reaches the Leader Neighbor's tablet at the next sync.",review:2}]},
{id:"C.1",part:"C",title:"A referred patient at the clinic",fmt:"Dialogue",mins:15},
{id:"C.2",part:"C",title:"The Patients list",fmt:"Guided steps, then questions",mins:10,role:"cl",
 setup:`(()=>{const ps=S.p.filter(p=>alive(p)&&inCare(p)&&(IX.w[IX.hh[p.hh].ln]||{}).role==="ln");const p=ps[7],w=IX.w[IX.hh[p.hh].ln],t=IX.w[w.lnt];const others=S.w.filter(x=>x.role==="ln"&&x.id!==w.id).slice(3,5).map(x=>x.name);
   return {pid:p.id,name:p.name,sur:p.name.split(" ").pop(),ln:w.name,lnt:t.name,o1:others[0],o2:others[1]}})()`,
 steps:[
  {t:"info",html:`<p>For this lesson you are a member of the <b>clinic staff</b>.</p>`},
  {t:"do",html:`Touch the <b>Patients</b> tab.`,ok:`UI.tab==="patients"&&!UI.mode`,hint:`Patients is the second tab.`},
  {t:"info",html:`<p>The list shows everyone on the register with hypertension or diabetes, or a past stroke or heart attack. Those whose review date is earliest come first. A review date that has passed is marked.</p>`},
  {t:"do",html:`Search for <b>{name}</b>.`,ok:`UI.q.trim().length>=3&&V.name.toLowerCase().includes(UI.q.trim().toLowerCase())`,hint:`Type the name, or part of it, in the box "Search any adult by name".`},
  {t:"ask",q:`Read the row for {name}. Who is the Leader Neighbor?`,dyn:`(()=>{const o=[V.o1,V.ln,V.o2];return {opts:o,ans:1}})()`,why:"The second column of the list shows the Leader Neighbor, with the Trainer under the name."},
  {t:"do",html:`Touch <b>Clinic entry</b> on the row of {name}.`,ok:`UI.mode==="clinic"&&UI.F&&UI.F.pid===V.pid`,bad:[{when:`UI.mode==="clinic"&&UI.F&&UI.F.pid!==V.pid`,msg:`That opened another patient. Touch ‹ Cancel and choose {name}.`}],hint:`Clinic entry is the button in the last column of the row.`},
  {t:"info",html:`<p>This page is where the clinic records the blood pressure, a laboratory test, the diagnosis, the medicines and the next review date. The line under the name shows the person's Leader Neighbor and Trainer. The same line is on each person's own page.</p><p>The lesson "A referred patient at the clinic" goes through this page. For now, touch <b>‹ Cancel</b>.</p>`}],
 quiz:[
  {q:"Which patients appear first in the Patients list?",opts:["Those with the earliest review dates","The oldest","Those who live nearest"],ans:0,why:"The list is sorted by review date, earliest first, so that people overdue for review are seen first.",review:2},
  {q:"Where can you see a patient's Leader Neighbor and Trainer?",opts:["Only by asking the Administrator","In the Patients list, on the person's page and on the Clinic entry page","Nowhere"],ans:1,why:"All three places show the Leader Neighbor and the Trainer.",review:6}]},
{id:"C.3",part:"C",title:"Referrals, the census map and Reports",fmt:"Questions",mins:10},

/* ---------------- Enumerators ---------------- */
{id:"E.1",part:"E",title:"At the door",fmt:"Dialogue",mins:10,role:"e1",
 steps:[
  {t:"info",html:`<p>For this lesson you are one of a pair of <b>Enumerators</b>. One of you asks and measures, the other types.</p>`},
  {t:"do",html:`Touch <b>Start a new household</b>.`,ok:`UI.mode==="cz"&&UI.F&&UI.F.step==="arrive"`,partial:`UI.tab==="census"&&!UI.mode`,hint:`Start a new household is the large button on the Census tab.`},
  {t:"info",html:`<p>At the door, before you knock, you record the location with the button <b>Record the location of this house</b>. In this training the tablet may not be able to give a location, so you will describe the place instead. Always describe it: many houses share one compound.</p><p>The Survey supervisor marks the edge of the project area, and it shows on your map as a red line. If the Register says <b>This house appears to be outside the project area</b>, check with your supervisor before you go on. You can still record the house.</p><p>Only an <b>adult</b> can answer for the household: a person aged 18 or older who lives there. A visitor, or a house help who does not live there, cannot.</p>`},
  {t:"do",auto:false,chat:[["narr","The house has a blue gate behind the mosque. It is the second door on the left."],["narr","You knock. A girl of about ten opens the door."],["you","Good afternoon. Is your mother or father at home?"],["them","No. My mother is at the market. She comes back this evening."]],
   html:`Describe the place, and record what you found. Then touch <b>Check my work</b>.`,ok:`UI.F&&UI.F.lm.trim().length>=8&&UI.F.out==="kids"`,
   bad:[{when:`UI.F&&UI.F.out==="cb"`,msg:`Somebody is home: a child. Choose "Only children are home", so that the reason is recorded.`},{when:`UI.F&&UI.F.out==="home"`,msg:`A child of ten is not an adult. An adult is a person aged 18 or older who lives here. Choose "Only children are home".`},{when:`UI.F&&UI.F.out==="kids"&&UI.F.lm.trim().length<8`,msg:`Now describe the place in the first box, for example: Blue gate behind the mosque, second door on the left.`}],
   hint:`In the box "Describe the place", type: Blue gate behind the mosque, second door on the left. Under "What did you find?", touch "Only children are home".`},
  {t:"info",html:`<p>Read the green instruction that has appeared: do not ask a child any of the questions, and do not go inside. Ask only when an adult will be home.</p>`},
  {t:"do",html:`Type <b>This evening</b> under <b>Best time to come back</b>, and touch <b>Save</b>.`,ok:`UI.mode!=="cz"&&S.hh.some(h=>h.ln===UI.who&&h.cen&&h.cen.st==="cb"&&h.cen.why==="kids"&&h.cen.d===TODAY)`,partial:`UI.mode==="cz"&&A!=="cznext"`,hint:`The box "Best time to come back" is near the end of the card. The Save button is under it.`},
  {t:"do",html:`The house is now on your list of call-backs. Touch the <b>Call-backs</b> tab to see it.`,ok:`UI.tab==="callbacks"&&!UI.mode`,hint:`Call-backs is the second tab.`}],
 quiz:[
  {q:"Only a child of ten is at home. What do you do?",opts:["Ask the child the questions","Ask only when an adult will be home, record a call-back and leave","Go inside and wait"],ans:1,why:"A child is never asked the questions, and you do not go inside. The house goes to your Call-backs list.",review:4},
  {q:"Who counts as an adult who can answer for the household?",opts:["Anyone who opens the door","A person aged 18 or older who lives there","A visiting relative"],ans:1,why:"A visitor, or a house help who does not live there, cannot answer for the household.",review:3},
  {q:"Why do you describe the place even when the tablet has recorded the location?",opts:["Because the tablet is often wrong by many kilometres","Because many houses share one compound, and the Leader Neighbor must find the right door","It is not needed"],ans:1,why:"The location shows the compound. Your words show which door.",review:2},
  {q:"After you record a location, the Register says the house appears to be outside the project area. What do you do first?",opts:["Check with your supervisor","Delete the household","Nothing: carry on as usual"],ans:0,why:"The supervisor decides whether the house belongs to the project. Lesson E.4 shows the red line that marks the edge.",review:2}]},
{id:"E.2",part:"E",title:"Interviewing each adult",fmt:"Dialogue",mins:20},
{id:"E.3",part:"E",title:"Call-backs, refusals and empty houses",fmt:"Guided steps",mins:10},
{id:"E.4",part:"E",title:"The edge of the project area",fmt:"Guided steps, then questions",mins:6,role:"e1",
 setup:`(()=>{const mine=S.hh.filter(h=>h.ln==="e1"&&h.cen&&h.cen.gps),g0=mine[0].cen.gps,a=BOUND.areas.filter(x=>x.closed).sort((x,y)=>bdDist(g0.lat,g0.lon,x)-bdDist(g0.lat,g0.lon,y))[0],la=a.p.reduce((s,q)=>s+q[0],0)/a.p.length,lo=a.p.reduce((s,q)=>s+q[1],0)/a.p.length,far=a.p.reduce((b,q)=>Math.hypot(q[0]-la,q[1]-lo)>Math.hypot(b[0]-la,b[1]-lo)?q:b,a.p[0]),f=1+60/(Math.hypot((far[0]-la)*110540,(far[1]-lo)*111320*Math.cos(la*Math.PI/180))||1),gps={lat:+(la+(far[0]-la)*f).toFixed(6),lon:+(lo+(far[1]-lo)*f).toFixed(6),acc:7,t:0};
   const lm="Kiosk beyond the big gutter, blue door",h={id:"hcE4",ln:"e1",no:"C-E1-"+String(S.hh.filter(x=>x.ln==="e1").length+1).padStart(3,"0"),head:"",nhis:false,topics:[],reg:TODAY,cen:{st:"cb",why:"cb",d:TODAY,by:"e1",gps,lm,ph:"",kids:0,tries:1,cbTime:"After 5 in the evening"}};
   S.hh.push(h);index();UI.tab="callbacks";UI.mode=null;render();return {lm,d:bdFar(gps),no:h.no}})()`,
 steps:[
  {t:"info",html:`<p>As an Enumerator, you record the households <b>inside the project area</b>. The Survey supervisor walks the edge of the area and marks it on the Register. On your map the edge is a <b>red line</b>.</p><p>You do not have to wait for the line. Your supervisor tells your pair where to begin, usually in the middle of the area, and marks the edge while you work. Until the line is finished it is drawn broken, and the Register gives no warning.</p>`},
  {t:"do",k:"tab:cmap",html:`Touch the <b>Map</b> tab.`,ok:`UI.tab==="cmap"&&!UI.mode`,hint:`Map is the fourth tab.`},
  {t:"info",html:`<p>The red line is the boundary of the project area. The squares are the houses your pair has recorded. One square lies outside the line: a kiosk where nobody was home this morning ({lm}).</p>`},
  {t:"ask",q:"At that kiosk, after you recorded the location, the Register said: \"This house appears to be outside the project area, about {d} m beyond the boundary.\" What do you do?",opts:["Leave the house out and say nothing","Check with your supervisor, and record the house if you are told it belongs to the project","Stop work until the red line is changed"],ans:1,why:"The Register warns you and does not stop you, because the tablet's location or the red line may be a little wrong. The supervisor decides. Either the line is moved to take the house in, or the house is marked as not in the project."},
  {t:"do",k:"tab:census",html:`Touch the <b>Census</b> tab.`,ok:`UI.tab==="census"&&!UI.mode`,hint:`Census is the first tab.`},
  {t:"info",html:`<p>The first card on your list is that kiosk, house {no}. It carries the orange label <b>Outside the project area: ask the supervisor</b>. The label stays until the supervisor has moved the line to take the house in.</p><p>Near the edge, look at the Map tab before you start a street. If the whole street lies beyond the red line, ask your supervisor before you knock on its doors.</p>`}],
 quiz:[
  {q:"Who marks the edge of the project area?",opts:["Each Enumerator pair","The Survey supervisor, or the Administrator","The Leader Neighbors"],ans:1,why:"The supervisor walks the edge and marks it. Your tablet receives the line when it next syncs.",review:0},
  {q:"The red line on your map is broken, not solid. What does that mean?",opts:["The project has been stopped","The supervisor has not finished marking the edge, so the Register gives no warning yet","Your tablet is broken"],ans:1,why:"Only a finished, closed line has an inside and an outside.",review:0},
  {q:"The Register warns that a house is outside the project area. Can you still record it?",opts:["Yes, once your supervisor says it belongs to the project","No, the Register refuses it"],ans:0,why:"The warning does not block the record. Check first, then carry on if the house belongs.",review:3}]},
];
