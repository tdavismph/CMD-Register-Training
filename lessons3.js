/* Parts 3 (Trainer) and 4 (Promoter). Each entry is merged into the lesson of the same number in lessons.js. */
const QA=o=>`(()=>{const a=UI.F&&UI.F.a;return !!a&&${Object.entries(o).map(([k,v])=>`a.${k}===${v}`).join("&&")}})()`;
const REST=kind=>`(()=>{const F=UI.F;for(const it of qItems("${kind}"))if(F.a[it[0]]==null)F.a[it[0]]=1;UI.keep=true;render();return null})()`;
const REFS=`const sc=scope(),seen=new Set(),rp=S.ref.filter(r=>refOpen(r)&&rOn(r)).map(r=>IX.p[r.p]).filter(p=>alive(p)&&sc.has(IX.hh[p.hh].ln)&&!seen.has(p.id)&&seen.add(p.id)),R1=(p,k)=>({[k]:p.id,[k+"name"]:p.name,[k+"first"]:p.name.split(" ")[0],[k+"ln"]:IX.w[IX.hh[p.hh].ln].name});`;
const FUOPEN=(k,extra)=>({t:"do",k:"fuopen:"+k,html:`On the <b>Referrals</b> tab, find <b>{${k}name}</b> and touch <b>Follow up</b>.`,ok:`UI.mode==="fu"&&!!UI.F&&UI.F.pid===V.${k}`,partial:`UI.tab==="refs"&&!UI.mode`,show:`button[data-act="fu"][data-id="{${k}}"]`,
  bad:[{when:`UI.mode==="fu"&&!!UI.F&&UI.F.pid!==V.${k}`,msg:`That is another person's referral. Touch ‹ Cancel and choose {${k}name}.`}],hint:`Touch the Referrals tab. Each person has a Follow up button. Find {${k}name}; the list is long, so use Show me where.`,...extra});

const MORE3={
"3.1":{role:"t3",setup:`({me:me().name,cg:me().cg,n:lnsOf(me()).length,ln:IX.w.l20.name})`,
 steps:[
  {t:"info",html:`<p>For Part 3 you are <b>{me}</b>, the Leader Neighbor Trainer of Care Group {cg}.</p><p>A Trainer supports the Leader Neighbors of one Care Group. She observes their home visits and group lessons with a checklist, follows up referrals, confirms new households, and reads the group's results.</p>`},
  {t:"do",k:"tab:coach",html:`Touch the <b>My Care Group</b> tab.`,ok:`UI.tab==="coach"&&!UI.mode`,hint:`My Care Group is the first tab.`},
  {t:"info",html:`<p>The page begins with <b>Priority supervision visits</b>: the observations that are due, the most pressing first. Under it, the table <b>Leader Neighbors</b> has one row for each Leader Neighbor, with her monthly visits done, screening up to date, group lesson, attendance, open referrals and latest checklist scores.</p><p>The <b>Area</b> box narrows every page to one Leader Neighbor.</p>`},
  {t:"ask",kind:"num",q:"Read the line under Priority supervision visits. How many are due in all?",ans:`+((/(\\d+) due in all/.exec(document.getElementById("app").innerText)||[0,0])[1])`,why:`The line reads "… due in all". If none is due it says so, and the answer is 0.`},
  {t:"ask",kind:"num",q:"How many Leader Neighbors are in the table?",ans:`lnsOf(me()).length`,why:"Each Leader Neighbor of your Care Group has one row."},
  {t:"do",k:"area:l20",html:`In the <b>Area</b> box, choose <b>{ln}</b>.`,ok:`UI.area==="l20"`,show:`#area`,hint:`The Area box is under the title. Open it and choose {ln}. The page then shows that Leader Neighbor alone.`},
  {t:"do",k:"area:all",html:`Set the Area box back to <b>All</b>.`,ok:`UI.area==="all"`,show:`#area`,hint:`Open the Area box and choose All.`}],
 quiz:[
  {q:"What does the Area box do?",opts:["It changes the map","It narrows the page to one Leader Neighbor, or back to all of them","It signs you out"],ans:1,why:"The Area box is on most of a Trainer's pages.",review:2},
  {q:"What comes first on the My Care Group page?",opts:["The observations that are due, the most pressing first","The list of all households","The census"],ans:0,why:"Priority supervision visits tells the Trainer where to go first.",review:2}]},

"3.3":{role:"t3",setup:`({me:me().name,ln:IX.w.l20.name,first:IX.w.l20.name.split(" ")[0],n0:S.q.length})`,
 steps:[
  {t:"info",html:`<p><b>QIVC</b> stands for Quality Improvement and Verification Checklist. The Trainer watches a Leader Neighbor at work and answers each step of the checklist: <b>Yes</b> if it was done, <b>No</b> if it was not, or <b>Not applicable</b> if it did not arise in that visit.</p><p>The score is the number of Yes answers out of the Yes and No answers together. Steps marked Not applicable are left out of the score.</p><p>Afterwards the Trainer talks it through with her: first praise what was done correctly, then recommend what to do better next time, and mention the score if it is 70% or higher.</p>`},
  {t:"do",k:"qivc:home",html:`On the <b>My Care Group</b> tab, find the row of <b>{ln}</b> and touch <b>Home visit</b>.`,ok:`UI.mode==="qivc"&&!!UI.F&&UI.F.wid==="l20"&&UI.F.kind==="home"`,partial:`UI.tab==="coach"&&!UI.mode`,show:`button[data-act="qivc"][data-id="l20"][data-kind="home"]`,
   bad:[{when:`UI.mode==="qivc"&&!!UI.F&&(UI.F.wid!=="l20"||UI.F.kind!=="home")`,msg:`That opened a different checklist. Touch ‹ Cancel, find the row of {ln} and touch Home visit.`}],hint:`In the table Leader Neighbors, each row ends with two buttons, Home visit and Group lesson. Touch Home visit in the row of {ln}.`},
  {t:"do",auto:false,k:"qa:start",chat:[["narr","You go with {ln} to a home visit and watch without speaking."],["narr","{first} greets the family warmly and says why the visit is being made. The right person's page is opened from the Today list and the visit is started."],["narr","{first} begins to speak about last month's readings while two neighbours are still sitting in the room. Nobody is asked who may stay."]],
   html:`Answer the three steps under <b>Start of the visit</b>. Then touch <b>Check my work</b>.`,ok:QA({c1:1,c2:0,c3:1}),hint:`Step 1, greeting and purpose: Yes. Step 2, asking who may stay before speaking about readings: No, it was not done. Step 3, opening the right person and starting the visit: Yes.`},
  {t:"do",auto:false,k:"qa:checks",chat:[["narr","{first} asks about each warning sign in turn before touching None of these, and asks the diagnosis questions without suggesting an answer."],["narr","A blood pressure check is due, and it is taken. But the person sits with legs crossed and talks during the reading."],["narr","Two readings are taken two minutes apart, and each is typed exactly as the machine shows it."]],
   html:`Answer steps 4 to 9, under <b>Checks</b>. Then touch <b>Check my work</b>.`,ok:QA({c4:1,c5:1,c6:1,c7:0,c8:1,c9:1}),hint:`Steps 4, 5, 6, 8 and 9: Yes. Step 7, blood pressure taken properly: No, because the legs were crossed and the person was talking.`},
  {t:"info",pre:REST("home"),html:`<p>A full checklist has 50 steps. To save time in this lesson, the manual has now marked the remaining steps <b>Yes</b> for you. In real work you answer every step yourself, while you watch.</p><p>Scroll to the last button on the page. It shows the score so far.</p>`},
  {t:"ask",kind:"num",q:"What score, in percent, does the Save button show?",ans:`qScore(UI.F.a).score`,why:"Two steps were answered No and 48 Yes, so the score is 48 out of 50."},
  {t:"do",auto:false,k:"qa:rate",html:`Under <b>Ratings</b>, choose a number from 1 to 10 for each of the three ratings. Then touch <b>Check my work</b>.`,ok:`!!UI.F&&!!UI.F.r.rc&&!!UI.F.r.rr&&!!UI.F.r.ro`,show:`select[data-qr="rc"]`,hint:`There are three boxes: whether the messages were correct, whether they were relevant, and the overall evaluation. Choose a number in each.`},
  {t:"do",k:"qa:save",html:`Touch <b>Save</b>.`,ok:`UI.mode!=="qivc"&&S.q.some(q=>q.wid==="l20"&&q.kind==="home"&&q.d===TODAY)`,hint:`Save is the last button on the page. If the Register marks a step with *, answer it and save again.`},
  {t:"ask",q:`You now talk with {ln}. What do you say first?`,opts:["The two steps that were not done","What was done correctly","The score"],ans:1,why:"Feedback starts with praise for what was done correctly, then what to do better next time, and the score if it is 70% or higher."}],
 quiz:[
  {q:"A step did not arise in the visit: no blood pressure check was due. How do you answer it?",opts:["Yes","No","Not applicable"],ans:2,why:"Not applicable keeps the step out of the score.",review:0},
  {q:"How is the score worked out?",opts:["Yes answers out of all 50 steps","Yes answers out of the Yes and No answers together","No answers out of all steps"],ans:1,why:"Steps marked Not applicable are left out.",review:0},
  {q:"The person sat with legs crossed and talked during the reading. Was blood pressure taken properly?",opts:["Yes","No"],ans:1,why:"Properly means seated, back supported, feet flat, bare arm at heart level, five minutes of rest and no talking.",review:3}]},

"3.4":{role:"t3",setup:`({ln:IX.w.l21.name,first:IX.w.l21.name.split(" ")[0]})`,
 steps:[
  {t:"info",html:`<p>The Trainer also observes each Leader Neighbor teaching her group lesson. That checklist has 42 steps and is answered and scored in the same way.</p>`},
  {t:"do",k:"qivc:group",html:`On the <b>My Care Group</b> tab, find the row of <b>{ln}</b> and touch <b>Group lesson</b>.`,ok:`UI.mode==="qivc"&&!!UI.F&&UI.F.wid==="l21"&&UI.F.kind==="group"`,partial:`UI.tab==="coach"&&!UI.mode`,show:`button[data-act="qivc"][data-id="l21"][data-kind="group"]`,
   bad:[{when:`UI.mode==="qivc"&&!!UI.F&&(UI.F.wid!=="l21"||UI.F.kind!=="group")`,msg:`That opened a different checklist. Touch ‹ Cancel, find the row of {ln} and touch Group lesson.`}],hint:`In the row of {ln}, touch the second button, Group lesson.`},
  {t:"do",auto:false,k:"qa:setup",chat:[["narr","{ln} has set the benches in a circle, so that everyone can see each other's faces, and sits on a bench among the group."],["narr","{first} asks whether someone would like to open with a prayer, and one of the women does. {first} is dressed as usual for a meeting."],["narr","There is a lesson plan for this month, but {first} leaves it in the bag and teaches from memory, in a different order."]],
   html:`Answer the five steps under <b>Set up</b>. Then touch <b>Check my work</b>.`,ok:QA({g1:1,g2:1,g3:1,g4:1,g5:0}),hint:`Steps 1 to 4 (seating, prayer, clothing, sitting at the same level): Yes. Step 5, following the lesson plan: No.`},
  {t:"info",pre:REST("group"),html:`<p>The manual has marked the remaining steps <b>Yes</b> for this lesson.</p>`},
  {t:"do",k:"qa:save",html:`Scroll to the last button and touch <b>Save</b>.`,ok:`UI.mode!=="qivc"&&S.q.some(q=>q.wid==="l21"&&q.kind==="group"&&q.d===TODAY)`,hint:`Save is the last button on the page.`}],
 quiz:[
  {q:"Which two things does a Trainer observe with a checklist?",opts:["A home visit and a group lesson","The census and the clinic","Only home visits"],ans:0,why:"Each Leader Neighbor is observed at a home visit and teaching her group lesson.",review:0},
  {q:"A Leader Neighbor teaches from memory and not from the lesson plan. How is the step on following the lesson plan answered?",opts:["Yes","No","Not applicable"],ans:1,why:"There was a lesson plan and it was not followed, so the answer is No.",review:2}]},

"3.5":{role:"t3",setup:`(()=>{${REFS}if(rp.length<3)return null;return Object.assign(R1(rp[0],"a"),R1(rp[1],"b"),R1(rp[2],"c"),{n:rp.length})})()`,
 steps:[
  {t:"info",html:`<p>The <b>Referrals</b> tab lists everyone who was referred and has not yet been recorded as seen at the facility. For each person it shows the reason, how long ago, and the follow-up entries so far.</p><p>A Trainer can do two things that a Leader Neighbor cannot. She can <b>close</b> a referral as <b>Declined</b>, when the person has decided not to go, or as <b>Seen elsewhere</b>, when the person reports care at another facility.</p><p>After a referral is closed as declined, a raised reading makes no new routine referral for some weeks, unless the person says he or she is now willing. A danger sign still always makes a new referral.</p>`},
  {t:"do",k:"tab:refs",html:`Touch the <b>Referrals</b> tab.`,ok:`UI.tab==="refs"&&!UI.mode`,hint:`Referrals is the second tab.`},
  FUOPEN("a",{chat:[["narr","{aln} tells you that {aname} says he has been to the clinic, but the clinic has not recorded it."]]}),
  {t:"do",auto:false,k:"fu:went",html:`Record that the person <b>went, but the clinic has not recorded it</b>. Then touch <b>Check my work</b>.`,ok:`!!UI.F&&UI.F.fst==="went"`,hint:`Under "Has the person been to the facility since the referral?", touch "Went, but the clinic has not recorded it".`},
  {t:"do",k:"fu:save",html:`Touch <b>Save the follow-up</b>. You will then ask the clinic to check its records.`,ok:`UI.mode!=="fu"&&(()=>{const r=S.ref.find(r=>r.p===V.a&&refOpen(r)),f=r&&lastFu(r);return !!f&&f.st==="went"&&f.d===TODAY})()`,hint:`Save the follow-up is the blue button under the questions.`},
  FUOPEN("b",{chat:[["narr","You visit {bname} yourself."],["you","We have talked several times about going to the clinic. What have you decided?"],["them","I have thought about it. I will not go. Please do not ask me again.","{bfirst}"]]}),
  {t:"do",auto:false,k:"close:declined",html:`Scroll to <b>Close the referral</b> and choose <b>Declined</b>. Then touch <b>Check my work</b>.`,ok:`!!UI.F&&UI.F.close==="declined"`,show:`button[data-f="close"][data-v="declined"]`,hint:`The card Close the referral is below the follow-up questions. Under "Close as", touch Declined.`},
  {t:"do",k:"close:save",html:`Touch the button that closes the referral.`,ok:`S.ref.some(r=>r.p===V.b&&r.closed&&r.closed.how==="declined"&&r.closed.d===TODAY)`,show:`button[data-act="closefu"]`,hint:`The button is in the card Close the referral, under the choice you made.`},
  {t:"task",k:"task:elsewhere",html:`<b>{cname}</b> tells her Leader Neighbor that she was seen last week at another hospital and was given medicine there. Close her referral as <b>seen elsewhere</b>. Then touch <b>Check my work</b>.`,ok:`S.ref.some(r=>r.p===V.c&&r.closed&&r.closed.how==="elsewhere")&&!openRef(IX.p[V.c]).length`,
   hint:[`The referral of {cname} is still open. Find her on the Referrals tab.`,`Referrals tab, Follow up for {cname}. In the card Close the referral, touch Seen elsewhere, then touch the button that closes the referral.`]}],
 quiz:[
  {q:"Who can close a referral as declined or seen elsewhere?",opts:["A Leader Neighbor","A Trainer or a Promoter","Only the Administrator"],ans:1,why:"A Leader Neighbor records follow-up. A Trainer or a Promoter closes.",review:0},
  {q:"A person whose referral was closed as declined has a danger sign next month. What happens?",opts:["Nothing, because he declined","A new referral is made: a danger sign always makes one","The Trainer decides"],ans:1,why:"Declining stops routine referrals for a time. A danger sign or an emergency reading always makes a new referral.",review:0},
  {q:"A person says she went to the clinic, but the clinic has not recorded it. What do you record?",opts:["Close the referral as declined","Went, but the clinic has not recorded it","Nothing"],ans:1,why:"The referral stays open until the clinic records the visit, so you record what she reports and ask the clinic to check.",review:3}]},

"3.6":{role:"t3",setup:`({ln:IX.w.l20.name,cg:me().cg})`,
 steps:[
  {t:"do",k:"tab:cmap",html:`Touch the <b>Map</b> tab.`,ok:`UI.tab==="cmap"&&!UI.mode`,hint:`Map is the fourth tab.`},
  {t:"info",html:`<p>A Trainer's map shows the households of her whole Care Group area, with the outline of each Neighbor Group and its Leader Neighbor's name as you zoom in. The colours show the visit schedule, as on a Leader Neighbor's map.</p>`},
  {t:"ask",kind:"num",q:"Read the line under the title. How many households are in your Care Group area?",ans:`S.hh.filter(h=>scope().has(h.ln)).length`,why:`The line reads "… of … households have a location from the census". The second number is all your households.`},
  {t:"do",k:"area:l20",html:`In the <b>Area</b> box, choose <b>{ln}</b>. The map then shows that Neighbor Group alone.`,ok:`UI.area==="l20"`,show:`#area`,hint:`Open the Area box under the title and choose {ln}.`},
  {t:"do",k:"tab:reports",html:`Now touch the <b>Results</b> tab. The Area box is still set to {ln}.`,ok:`UI.tab==="reports"&&!UI.mode`,hint:`Results is the fifth tab.`},
  {t:"ask",kind:"num",q:`Read the line under the title. How many adults aged 35 or older are in {ln}'s households?`,ans:`calc(scope()).A`,why:`The line reads "… households, … adults on the register, … aged 35 or older".`},
  {t:"do",k:"area:all",html:`Set the Area box back to <b>All</b> to see the results for the whole Care Group.`,ok:`UI.area==="all"`,show:`#area`,hint:`Open the Area box and choose All.`}],
 quiz:[
  {q:"What does a Trainer's map show?",opts:["Every household in the project","The households of her own Care Group area, with each Neighbor Group outlined","Only the clinic"],ans:1,why:"Each Trainer sees her own area.",review:1},
  {q:"How do you see the results of one Leader Neighbor?",opts:["Ask her to show her tablet","Choose her name in the Area box on the Results tab","It is not possible"],ans:1,why:"The Area box narrows the Results page to one Leader Neighbor.",review:4}]},

"3.7":{role:"t3",setup:`(()=>{${REFS}if(!rp.length)return null;return Object.assign(R1(rp[rp.length-1],"a"),{n0:S.q.length,ln:IX.w.l19.name})})()`,
 steps:[
  {t:"info",html:`<p>This is the check for Part 3: one task without hints, then six questions.</p>`},
  {t:"task",w:3,k:"task:declined",html:`You have spoken with <b>{aname}</b>, whose Leader Neighbor is {aln}. After several visits the answer is clear: the person will not go to the health facility and asks not to be reminded. Close this referral in the right way. Then touch <b>Check my work</b>.`,ok:`S.ref.some(r=>r.p===V.a&&r.closed&&r.closed.how==="declined")&&!openRef(IX.p[V.a]).length`,
   bad:[{when:`S.ref.some(r=>r.p===V.a&&r.closed&&r.closed.how==="elsewhere")`,msg:`The referral was closed as seen elsewhere. This person has not been seen anywhere and has decided not to go, which is Declined. Touch "Start this lesson again" to try once more.`}],
   hint:[`The referral of {aname} is still open.`,`Referrals tab, Follow up for {aname}. In the card Close the referral, touch Declined, then touch the button that closes the referral.`]}],
 quiz:[
  {q:"What are the three possible answers to a checklist step?",opts:["Yes, No, Not applicable","Good, Fair, Poor","1, 2, 3"],ans:0,why:"Not applicable is for a step that did not arise."},
  {q:"After observing a visit, what does the Trainer mention first?",opts:["The steps not done","The steps done correctly","Nothing"],ans:1,why:"Praise first, then what to do better next time."},
  {q:"A new household lies in the Neighbor Group of another of your Leader Neighbors. What do you do?",opts:["Confirm it for the one who found it","Confirm it and pass it to the Leader Neighbor in whose group it lies","Remove it"],ans:1,why:"A household belongs to the Neighbor Group in which it lies."},
  {q:"When is Not a household here used?",opts:["When the family is out","When there is no such household in that place","When the family is new"],ans:1,why:"It removes the entry."},
  {q:"Who records follow-up of a referral?",opts:["Only the clinic","The Leader Neighbor, the Trainer or the Promoter","Only the Administrator"],ans:1,why:"All three record follow-up. Only a Trainer or a Promoter closes."},
  {q:"What does the Area box change?",opts:["Which Leader Neighbor's households and results the page shows","The size of the letters","Nothing"],ans:0,why:"It narrows a page to one Leader Neighbor, or shows all."}]},

"4.1":{role:"pr1",setup:`(()=>{const ps=inScope().filter(p=>p.age>=35&&!p.dm.dx&&!fingers(p).length&&!openRef(p).length).slice(0,3);if(ps.length<3)return null;const o={me:me().name,rand:CFG.glu.rand,fast:CFG.glu.fast.toFixed(1)};ps.forEach((p,i)=>{o["p"+i]=p.id;o["n"+i]=p.name;});return o})()`,
 steps:[
  {t:"info",html:`<p>For Part 4 you are <b>{me}</b>, a Promoter (Community Health Officer).</p><p>On a screening day the Promoter tests blood sugar by fingerstick for adults aged 35 or older who have no result yet. Before each test you ask about danger signs: vomiting, belly pain, being drowsy or confused, or deep fast breathing.</p><p>A result of <b>{rand} or more</b> when the person has eaten, or <b>{fast} or more</b> when fasting, sends the person to the clinic for a laboratory test. One fingerstick result does not show diabetes: the clinician decides.</p>`},
  {t:"do",k:"tab:screen",html:`Touch the <b>Screening day</b> tab.`,ok:`UI.tab==="screen"&&!UI.mode`,hint:`Screening day is the first tab.`},
  {t:"do",k:"fs:0",chat:[["narr","{n0} has eaten this morning and has no danger sign. The meter shows 5.4."]],html:`In the row of <b>{n0}</b>, type <b>5.4</b> and touch <b>Save</b>.`,ok:`fingers(IX.p[V.p0]).some(g=>g.d===TODAY&&g.v===5.4&&!g.fast)`,show:`[data-n="fs_{p0}"]`,partial:`!fingers(IX.p[V.p0]).length`,hint:`Type 5.4 in the box Result in the row of {n0}. Leave Fasting and Danger sign unticked. Touch Save, the last button in that row.`},
  {t:"info",html:`<p>The note that opens the page says the result is in the normal range for a screening test, and {n0} has left the list.</p>`},
  {t:"do",k:"fs:1",chat:[["narr","{n1} has also eaten, and has no danger sign. The meter shows 12.3."]],html:`In the row of <b>{n1}</b>, type <b>12.3</b> and touch <b>Save</b>.`,ok:`fingers(IX.p[V.p1]).some(g=>g.d===TODAY&&g.v===12.3)&&S.ref.some(r=>r.p===V.p1&&r.d===TODAY&&r.code==="glu")`,show:`[data-n="fs_{p1}"]`,partial:`!fingers(IX.p[V.p1]).length`,hint:`Type 12.3 in the box Result in the row of {n1} and touch Save in that row.`},
  {t:"info",html:`<p>12.3 is above {rand}, so the Register has referred {n1} to the clinic for a laboratory test. Tell the person plainly: this result needs a proper test at the clinic, and it does not yet mean diabetes.</p>`},
  {t:"do",k:"fs:2",chat:[["narr","{n2} has not eaten since last night. No danger sign. The meter shows 7.4."]],html:`In the row of <b>{n2}</b>, type <b>7.4</b>, tick <b>Fasting</b>, and touch <b>Save</b>.`,ok:`fingers(IX.p[V.p2]).some(g=>g.d===TODAY&&g.v===7.4&&g.fast)&&S.ref.some(r=>r.p===V.p2&&r.d===TODAY)`,show:`[data-n="fs_{p2}"]`,
   bad:[{when:`fingers(IX.p[V.p2]).some(g=>g.d===TODAY&&!g.fast)`,msg:`The result was saved without the Fasting tick, so the Register judged it as if the person had eaten. In real work, tick Fasting before you save. Touch "Start this lesson again" to try once more.`}],partial:`!fingers(IX.p[V.p2]).length`,hint:`Type 7.4 in the row of {n2}, tick the small box under Fasting in the same row, then touch Save.`},
  {t:"info",html:`<p>7.4 would be normal after a meal, but for a fasting person it is {fast} or more, so {n2} is also referred for a laboratory test.</p>`}],
 quiz:[
  {q:"What do you ask before each fingerstick test?",opts:["The person's income","Whether the person has danger signs: vomiting, belly pain, drowsy or confused, or deep fast breathing","Nothing"],ans:1,why:"A high result with a danger sign needs the facility the same day.",review:0},
  {q:"A person who has eaten has a result of 12.3. What happens?",opts:["The person is told she has diabetes","The person is referred to the clinic for a laboratory test","Nothing"],ans:1,why:"One fingerstick result does not show diabetes. The laboratory test and the clinician decide.",review:5},
  {q:"Why does the Fasting tick matter?",opts:["It does not","The line for a fasting result is lower than for a person who has eaten","It changes the person's name"],ans:1,why:"A fasting result of 7.0 or more is referred, while after a meal the line is 11.1.",review:7}]},

"4.2":{role:"pr1",setup:`(()=>{CFG.mods={tb:false,hiv:false};const cz=S.p.filter(p=>alive(p)&&(IX.w[IX.hh[p.hh].ln]||{}).role==="enum"),ps=inScope().concat(cz).filter(p=>raisedOnce(p)&&!openRef(p).length).sort((a,b)=>lastBP(b).s-lastBP(a).s).slice(0,30);
   const p=ps.find(p=>!declinedRecently(p)&&!seenRecently(p)&&(p.sex==="M"||p.age>=50)&&lastBP(p).d!==TODAY);if(!p)return null;const l=lastBP(p);return {a:p.id,aname:p.name,afirst:p.name.split(" ")[0],last:l.s+" over "+l.di,on:fmtD(l.d),n:ps.length}})()`,
 steps:[
  {t:"info",html:`<p>The <b>BP re-checks</b> tab lists people never diagnosed whose last reading was raised and who have no open referral. The Promoter checks them again. A second raised reading on another day leads to a referral.</p><p>People with a raised reading at the census are on this list too, so that they are checked in the weeks before the Leader Neighbors start their visits.</p>`},
  {t:"do",k:"tab:recheck",html:`Touch the <b>BP re-checks</b> tab.`,ok:`UI.tab==="recheck"&&!UI.mode`,hint:`BP re-checks is the second tab.`},
  {t:"do",k:"pbp",chat:[["narr","{aname} had a reading of {last} on {on}."]],html:`Find <b>{aname}</b> in the list and touch <b>Check</b>.`,ok:`UI.mode==="visit"&&!!UI.F&&UI.F.pid===V.a&&UI.F.kind==="prom"`,show:`button[data-act="pbp"][data-id="{a}"]`,bad:[{when:`UI.mode==="visit"&&!!UI.F&&UI.F.pid!==V.a`,msg:`That opened another person. Touch ‹ Cancel and choose {aname}.`}],hint:`Each row ends with a Check button. Find the row of {aname}; Show me where takes you to it.`},
  {t:"do",auto:false,k:"prom:fill",chat:[["them","No danger signs. Nobody has told me that I have high blood pressure or diabetes.","{afirst}"],["narr","After five minutes of rest the readings are 158 over 98, and then 156 over 96."]],html:`Record the answers and both readings. Then touch <b>Check my work</b>.`,ok:`(()=>{const F=UI.F,r=F&&F.r;return !!F&&F.warn.length===1&&F.warn[0]==="__none"&&F.dxH==="n"&&F.dxD==="n"&&+r[0][0]===158&&+r[0][1]===98&&+r[1][0]===156&&+r[1][1]===96})()`,hint:`Step 1: None of these. Step 2: No for high blood pressure and No for diabetes. Readings: 158 and 98, then 156 and 96.`},
  {t:"info",html:`<p>The note reads: <b>Refer to the facility for confirmation and treatment. The reading is raised on a second day.</b></p>`},
  {t:"do",k:"save",html:`Touch <b>Save the visit</b>.`,ok:`UI.mode!=="visit"&&S.ref.some(r=>r.p===V.a&&r.d===TODAY&&r.code==="confirm")`,hint:`Save the visit is the last button on the page.`}],
 quiz:[
  {q:"Who is on the BP re-checks list?",opts:["Everyone on medicine","People never diagnosed whose last reading was raised, with no open referral","Everyone aged 35 or older"],ans:1,why:"They need a second reading on another day.",review:0},
  {q:"The second reading, on another day, is also raised. What happens?",opts:["The person is referred to the facility for confirmation and treatment","A third check next month","Nothing"],ans:0,why:"Raised on a second day leads to a referral.",review:4}]},

"4.3":{role:"pr1",setup:`({me:me().name})`,
 steps:[
  {t:"do",k:"tab:coach",html:`Touch the <b>Quality</b> tab.`,ok:`UI.tab==="coach"&&!UI.mode`,hint:`Quality is the fifth tab.`},
  {t:"info",html:`<p>The Promoter supervises the Trainers. The page begins with the <b>Priority supervision visits</b> that are due. The table <b>Leader Neighbor Trainers</b> shows, for each Trainer, the latest checklist score for the Care Group meeting she leads and how many of her Leader Neighbors are below target. The button <b>Observe meeting</b> opens the checklist.</p><p>Below it are the Leader Neighbors of your Care Groups, and the steps most often not done, which show what to teach again.</p>`},
  {t:"ask",kind:"num",q:"How many Trainers are listed in the table Leader Neighbor Trainers?",ans:`document.querySelectorAll('button[data-act="qivc"][data-id^="t"]').length`,why:"Each of your Trainers has one row."},
  {t:"do",k:"area:cg3",html:`In the <b>Area</b> box, choose <b>Care Group 3</b>.`,ok:`UI.area==="cg3"`,show:`#area`,hint:`Open the Area box under the title and choose Care Group 3.`},
  {t:"do",k:"area:all",html:`Set the Area box back to <b>All</b>.`,ok:`UI.area==="all"`,show:`#area`,hint:`Open the Area box and choose All.`}],
 quiz:[
  {q:"Whom does the Promoter observe with the checklist?",opts:["The Trainers, at the Care Group meetings they lead","The clinic staff","The Enumerators"],ans:0,why:"The Promoter supervises the Trainers, and can also observe Leader Neighbors.",review:1},
  {q:"What do the steps most often not done tell you?",opts:["Who to dismiss","What to teach again","Nothing useful"],ans:1,why:"A step that many workers miss is a subject for the next training.",review:1}]},

"4.4":{role:"pr1",setup:`({me:me().name})`,
 steps:[
  {t:"do",k:"tab:reports",html:`Touch the <b>Reports</b> tab.`,ok:`UI.tab==="reports"&&!UI.mode`,hint:`Reports is the sixth tab.`},
  {t:"info",html:`<p>The Reports page has nine sections: hypertension from screening to control; diabetes from testing to control; blood pressure change; staying on treatment; referrals; habits and risk; events and deaths; work done; and quality of work.</p><p>Each row gives a number, what it is out of, the percentage and, where there is one, the target. The Area box narrows the report to one Care Group.</p>`},
  {t:"ask",kind:"num",q:"Read the line under the title. How many adults aged 35 or older are on the register in your Care Groups?",ans:`calc(scope()).A`,why:`The line reads "… households, … adults on the register, … aged 35 or older".`},
  {t:"ask",kind:"num",q:"In section 1, how many adults aged 35 or older have been screened for blood pressure? Give the number.",ans:`calc(scope()).screened`,why:"It is the first row of section 1, in the Number column."},
  {t:"do",k:"area:cg3",html:`In the <b>Area</b> box, choose <b>Care Group 3</b>.`,ok:`UI.area==="cg3"`,show:`#area`,hint:`Open the Area box under the title and choose Care Group 3.`},
  {t:"ask",kind:"num",q:"Now the report is for Care Group 3 alone. How many adults aged 35 or older does it have?",ans:`calc(scope()).A`,why:"The line under the title changes with the Area box."},
  {t:"do",k:"area:all",html:`Set the Area box back to <b>All</b>.`,ok:`UI.area==="all"`,show:`#area`,hint:`Open the Area box and choose All.`}],
 quiz:[
  {q:"What does each row of a report table give?",opts:["Only a percentage","A number, what it is out of, the percentage, and the target where there is one","Only names"],ans:1,why:"Reading the number and what it is out of guards against being misled by a percentage of a small group.",review:1},
  {q:"How do you see the report for one Care Group?",opts:["It is not possible","Choose the Care Group in the Area box","Ask the Administrator"],ans:1,why:"The Area box narrows every section.",review:1}]},

"4.5":{role:"pr1",
 steps:[
  {t:"do",k:"tab:compare",html:`Touch the <b>Care Groups compared</b> tab.`,ok:`UI.tab==="compare"&&!UI.mode`,hint:`Care Groups compared is the seventh tab.`},
  {t:"info",html:`<p>This page has one bar for each Care Group on each measure. The black mark is the target. A bar is red when the Care Group is below the target or, where there is no target, when it is the lowest.</p>`},
  {t:"ask",q:"Look at the first measure, adults aged 35 or older screened for blood pressure. Which Care Group has the highest percentage?",dyn:`(()=>{const T=S.w.filter(w=>w.role==="lnt").sort((a,b)=>a.cg-b.cg),v=T.map(t=>{const c=calc(new Set(S.w.filter(x=>x.lnt===t.id).map(x=>x.id)));return pct(c.screened,c.A)}),mx=Math.max(...v),top=v.indexOf(mx),others=T.map((t,i)=>i).filter(i=>v[i]<mx).slice(0,3),ix=[top].concat(others).sort((a,b)=>a-b);return {opts:ix.map(i=>"Care Group "+T[i].cg+" ("+T[i].name+")"),ans:ix.indexOf(top)}})()`,why:"Each bar ends with its percentage and the numbers behind it."},
  {t:"ask",q:"What does a red bar mean?",opts:["The Care Group is the best","The Care Group is below the target, or the lowest where there is no target","The data is missing"],ans:1,why:"Red draws the eye to the Care Group that needs support on that measure."}],
 quiz:[
  {q:"What is the black mark on each row?",opts:["The target","The average","Last year's result"],ans:0,why:"The black mark shows the target for that measure.",review:1}]},

"4.8":{role:"pr1",setup:`(()=>{CFG.mods={tb:false,hiv:false};const v=stkOpen().filter(stkForProm).sort((a,b)=>a.d<b.d?-1:1)[0];if(!v)return null;const p=IX.p[v.p];return {vid:v.id,a:p.id,aname:p.name,afirst:p.name.split(" ")[0],med:(v.stk.meds||[]).join("; ")||"not named",ln:wName(v.by),day:fmtD(addD(TODAY,5)),iso:addD(TODAY,5),me:me().name}})()`,
 steps:[
  {t:"info",html:`<p>For this lesson you are <b>{me}</b>, a Promoter.</p><p>At a home visit, a person may say that a medicine was missed because the facility or the pharmacy did not have it. The Leader Neighbor records that reason, and the Register sends you a report. Your task is to ask at the dispensary of the Salvation Army facility, within three working days, whether the medicine is in stock, and if not, when it is expected.</p><p>You never suggest another medicine or a change of dose. That is the clinician's decision.</p>`},
  {t:"do",k:"tab:stock",html:`Touch the <b>Out of stock</b> tab.`,ok:`UI.tab==="stock"&&!UI.mode`,hint:`Out of stock is the third tab.`},
  {t:"info",html:`<p>Each card is one report: the person, the Leader Neighbor, the medicine and the day it was reported. Stroke and heart attack survivors and people on insulin are listed first. Under the cards, a table counts the reports for each medicine by month. Three or more for one medicine in a month is a matter to raise with the person in charge of the facility.</p>`},
  {t:"do",k:"stk:open",chat:[["narr","{ln} reported that {aname} could not get {med}. You have been to the dispensary."]],html:`On the card of <b>{aname}</b>, touch <b>Record the answer</b>.`,ok:`UI.mode==="stk"&&!!UI.F&&UI.F.vid===V.vid`,hint:`Find the card with the name {aname}. The button is on the right of the card.`},
  {t:"do",auto:false,k:"stk:fill",chat:[["them","We have none today. The next delivery is due on {day}.","Dispenser"]],html:`Record what the dispenser said: <b>Expected by a date</b>, and the date <b>{day}</b>. Then touch <b>Check my work</b>.`,ok:`!!UI.F&&UI.F.st==="date"&&UI.F.date===V.iso`,bad:[{when:`!!UI.F&&UI.F.st==="in"`,msg:`The dispenser said that there is none today. Touch Expected by a date.`}],hint:`Touch Expected by a date. A date box opens: choose {day}.`},
  {t:"do",k:"stk:save",html:`Touch <b>Save the answer</b>.`,ok:`UI.mode!=="stk"&&(v=>!!v&&!!stkLast(v)&&stkLast(v).st==="date")(S.v.find(x=>x.id===V.vid))`,hint:`Save the answer is the button under the note box.`},
  {t:"info",html:`<p>The answer is now on {ln}'s Today list, as a card to pass on to {aname}. The report stays open on your page. On {day} the Register asks you to check again, and you record the new answer.</p><p>A report closes when the medicine is in stock and the person has been told, when the person already has the medicine, or when a later visit finds the medicine in the house and taken every day.</p>`}],
 quiz:[
  {q:"The dispensary has none of a medicine and does not know when more will come. What do you record?",opts:["In stock now","Not expected: the clinician has been asked what the person should do","Nothing, until it arrives"],ans:1,why:"You tell the clinician, who decides what the person should do meanwhile. You never suggest another medicine yourself.",review:0},
  {q:"After you save an answer, who tells the person?",opts:["The Leader Neighbor, who sees the answer on the Today list","Nobody","The Administrator"],ans:0,why:"The answer appears on the Leader Neighbor's Today list as a card to pass on.",review:6},
  {q:"The table shows four reports for the same medicine this month. What do you do?",opts:["Nothing: each person has been told","Raise it with the person in charge of the facility","Tell the patients to buy another medicine"],ans:1,why:"Three or more reports for one medicine in a month point to a supply problem at the facility.",review:2}]},

"4.7":{role:"pr1",setup:`(()=>{const p=inScope().filter(p=>p.age>=35&&!p.dm.dx&&!fingers(p).length&&!openRef(p).length)[4];if(!p)return null;return {a:p.id,aname:p.name,ln:IX.w[IX.hh[p.hh].ln].name}})()`,
 steps:[
  {t:"info",html:`<p>This is the check for Part 4: one task without hints, then seven questions.</p>`},
  {t:"task",w:3,k:"task:finger",html:`It is screening day. <b>{aname}</b> (Leader Neighbor: {ln}) has not eaten since last night and has no danger sign. The meter shows <b>6.2</b>. Record the result correctly. Then touch <b>Check my work</b>.`,ok:`fingers(IX.p[V.a]).some(g=>g.d===TODAY&&g.v===6.2&&g.fast&&!g.sick)`,
   bad:[{when:`fingers(IX.p[V.a]).some(g=>g.d===TODAY&&!g.fast)`,msg:`The result was saved without the Fasting tick. The person had not eaten, so Fasting should be ticked. Touch "Start this lesson again" to try once more.`}],
   hint:[`No fasting result of 6.2 has been saved for {aname}.`,`Screening day tab. In the row of {aname}, type 6.2, tick Fasting, leave Danger sign unticked, and touch Save in that row.`]}],
 quiz:[
  {q:"A fasting result of 6.2: is the person referred?",opts:["Yes","No: it is below 7.0"],ans:1,why:"A fasting result of 7.0 or more is referred for a laboratory test."},
  {q:"A result of 11.5 after a meal: is the person referred?",opts:["Yes, for a laboratory test","No"],ans:0,why:"11.1 or more after a meal is referred."},
  {q:"Does one high fingerstick result mean the person has diabetes?",opts:["Yes","No: the laboratory test and the clinician decide"],ans:1,why:"The fingerstick is a screening test."},
  {q:"Who is on the BP re-checks list?",opts:["People with one raised reading, never diagnosed, with no open referral","People on medicine","Children"],ans:0,why:"They need a second reading on another day."},
  {q:"Who may see the colours for hypertension and diabetes on the census map?",opts:["Everyone","The Administrator, the Promoters and the clinic staff"],ans:1,why:"The colours show a health condition."},
  {q:"On the Care Groups compared page, what is the black mark?",opts:["The target","The lowest result"],ans:0,why:"Each measure with a target shows it as a black mark."},
  {q:"Whom does the Promoter supervise directly?",opts:["The Trainers","The Enumerators only","Nobody"],ans:0,why:"The Promoter supervises the Trainers of her Care Groups."}]},
};
for(const l of LESSONS)if(MORE3[l.id])Object.assign(l,MORE3[l.id]);
