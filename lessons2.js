/* The rest of Part 2 (Leader Neighbor), and the start-to-finish tasks added to earlier lessons.
   Each entry is merged into the lesson of the same number in lessons.js. */
const PICK=`CFG.mods={tb:false,hiv:false};const used=new Set(),pick=(f,min)=>{for(const h of IX.lnH.l20)for(const p of IX.hhP[h.id]||[])if(!used.has(p.id)&&alive(p)&&p.age>=(min||35)&&!p.htn.dx&&!p.dm.dx&&!isSurv(p)&&!openRef(p).length&&!declinedRecently(p)&&!seenRecently(p)&&p.bp.every(r=>!elev(r))&&!S.v.some(v=>v.p===p.id&&v.d===TODAY)&&f(p)){used.add(p.id);return p;}return null;},
  O=(p,k)=>({[k]:p.id,[k+"name"]:p.name,[k+"first"]:p.name.split(" ")[0],[k+"hid"]:p.hh,[k+"head"]:IX.hh[p.hh].head,[k+"no"]:IX.hh[p.hh].no,[k+"age"]:p.age});`;
const NOHX=k=>`(()=>{const F=UI.F,p=IX.p[V.${k}];return !!F&&F.pid===V.${k}&&F.warn.length===1&&F.warn[0]==="__none"&&F.dxH==="n"&&F.dxD==="n"&&(!hxAsk(F,p,"st")||F.hxS==="n")&&(!hxAsk(F,p,"mi")||F.hxM==="n")})()`;
const BP=(a,b,c,d)=>`(()=>{const r=UI.F&&UI.F.r;return !!r&&+r[0][0]===${a}&&+r[0][1]===${b}&&+r[1][0]===${c}&&+r[1][1]===${d}})()`;
const OPEN=(k,extra)=>({t:"do",k:"open:"+k,html:`Open the household of <b>{${k}head}</b>, house number {${k}no}, and touch <b>Start visit</b> on the card of <b>{${k}name}</b>.`,ok:`UI.mode==="visit"&&!!UI.F&&UI.F.pid===V.${k}`,partial:`!UI.mode||UI.mode==="hh"`,
  bad:[{when:`UI.mode==="visit"&&!!UI.F&&UI.F.pid!==V.${k}`,msg:`That started a visit for someone else. Touch ‹ Cancel and choose {${k}name}.`}],hint:`Touch the Households tab, find {${k}head} (number {${k}no}), touch the row, then touch Start visit on the card of {${k}name}.`,...extra});
const HINTNO=`Under Step 1, touch None of these. Under Step 2, touch No for high blood pressure and No for diabetes, and No for a stroke and a heart attack if the Register asks.`;
const SAVE=(k,ok,extra)=>({t:"do",k:"save",html:`Touch <b>Save the visit</b>.`,ok,hint:`Save the visit is the last button on the page. If the Register shows "Please complete the items marked with *", scroll up, answer what is marked in red, and save again.`,...extra});

const MORE={
"2.3":{role:"l20",
 setup:`(()=>{${PICK}const a=pick(p=>p.sex==="M"),b=pick(p=>p.sex==="M")||pick(p=>p.age>=50);if(!a||!b)return null;
   b.bp.push({d:addD(TODAY,-21),s:152,di:94,by:"l20",src:"visit"});b.bp.sort((x,y)=>x.d<y.d?-1:1);return Object.assign(O(a,"a"),O(b,"b"),{was:fmtD(addD(TODAY,-21)),me:me().name})})()`,
 steps:[
  {t:"info",html:`<p>One raised reading does not show that a person has high blood pressure. A reading counts as raised when the upper number is 140 or more, or the lower number is 90 or more.</p><p>The Register follows a simple rule for a person never told that he or she has high blood pressure. <b>Raised for the first time:</b> check again at the next visit, within one month. <b>Raised again on another day:</b> refer to the health facility, where the clinician decides.</p><p>You will do both visits now.</p>`},
  OPEN("a",{chat:[["narr","{aname}, aged {aage}, has never been told that he has high blood pressure. His earlier readings were normal."]]}),
  {t:"do",auto:false,k:"nohx:a",chat:[["you","Do you have any of the danger signs today? Has a health worker ever told you that you have high blood pressure, or diabetes, or that you had a stroke or a heart attack?"],["them","No danger signs. And no, nobody has told me any of those.","{afirst}"]],html:`Record his answers under <b>Step 1</b> and <b>Step 2</b>. Then touch <b>Check my work</b>.`,ok:NOHX("a"),hint:HINTNO},
  {t:"do",auto:false,k:"bp:152,94,150,96",chat:[["narr","He has rested for five minutes. The first reading is 152 over 94. Two minutes later the second is 150 over 96."]],html:`Type both readings. Then touch <b>Check my work</b>.`,ok:BP(152,94,150,96),hint:`Reading 1: 152 in the box marked upper and 94 in the box marked lower. Reading 2: 150 and 96.`},
  {t:"info",html:`<p>Read the note under the readings. The average is 151 over 95, and the Register says: <b>Raised today. One reading does not show a condition. Check again at the next visit, within one month.</b></p><p>The Register has also opened a counselling page about a raised reading under Step 4. No referral is made today.</p>`},
  {t:"ask",q:`What do you tell {aname}?`,opts:["You have high blood pressure and must start medicine","Your reading is raised today. One reading does not show a condition, so I will check it again within a month","Everything is fine"],ans:1,why:"Only a clinician diagnoses. After one raised reading you explain it calmly and check again within one month."},
  SAVE("a",`UI.mode!=="visit"&&S.v.some(v=>v.p===V.a&&v.d===TODAY&&v.act==="recheck")`),
  OPEN("b",{chat:[["narr","Now a second person. {bname}, aged {bage}, had a raised reading of 152 over 94 on {was}. Today you check again."]]}),
  {t:"do",auto:false,k:"nohx:b",chat:[["them","I feel well. No danger signs, and nobody has told me I have high blood pressure or diabetes, or a stroke or heart attack.","{bfirst}"]],html:`Record these answers under <b>Step 1</b> and <b>Step 2</b>. Then touch <b>Check my work</b>.`,ok:NOHX("b"),hint:HINTNO},
  {t:"do",auto:false,k:"bp:156,98,154,96",chat:[["narr","After five minutes of rest the readings are 156 over 98, and then 154 over 96."]],html:`Type both readings. Then touch <b>Check my work</b>.`,ok:BP(156,98,154,96),hint:`Reading 1: 156 and 98. Reading 2: 154 and 96.`},
  {t:"info",html:`<p>This time the note reads: <b>Refer to the facility for confirmation and treatment. The reading is raised on a second day.</b></p><p>When you save, the Register makes the referral. The clinic sees it on its Referrals list, and it stays on your Today list until the person has been seen.</p>`},
  SAVE("b",`UI.mode!=="visit"&&S.ref.some(r=>r.p===V.b&&r.d===TODAY&&r.code==="confirm")`,{chat:[["you","Your blood pressure is raised again today, as it was three weeks ago. I would like you to go to the clinic, so that a health worker can check it properly and decide what is needed."],["them","I will go on Thursday.","{bfirst}"]]})],
 quiz:[
  {q:"From what reading is blood pressure counted as raised?",opts:["120 over 80 or more","140 or more for the upper number, or 90 or more for the lower number","160 over 100 or more"],ans:1,why:"Raised means the upper number is 140 or more, or the lower number is 90 or more.",review:0},
  {q:"A man never diagnosed has a raised reading for the first time, with no danger sign. What happens?",opts:["He is referred at once","He is checked again at the next visit, within one month","Nothing until next year"],ans:1,why:"One reading does not show a condition. The Register asks for a second check within one month.",review:4},
  {q:"His reading is raised again on another day. What happens?",opts:["The Leader Neighbor gives him medicine","The Register refers him to the health facility for confirmation and treatment","He is checked a third time next month"],ans:1,why:"Raised on a second day leads to a referral. The clinician confirms and decides on treatment.",review:10}]},

"2.4":{role:"l20",
 setup:`(()=>{${PICK}const a=pick(p=>p.sex==="M"),b=pick(p=>p.sex==="M"||p.age>=50),c=pick(p=>p.sex==="F"&&p.age<45&&!p.preg,18);if(!a||!b||!c)return null;return Object.assign(O(a,"a"),O(b,"b"),O(c,"c"),{me:me().name})})()`,
 steps:[
  {t:"info",html:`<p>Three situations do not wait for a second reading.</p><p><b>A danger sign</b> (${DANGER}): the person goes to the health facility today. You help to arrange transport and call the Promoter.</p><p><b>180 over 110 or more</b>, with no danger sign: the person is referred promptly, to be seen within days, and you tell the Promoter today.</p><p><b>A raised reading in pregnancy:</b> one raised reading is enough to refer.</p><p>A danger sign always makes a new referral, whatever went before.</p>`},
  OPEN("a",{chat:[["narr","First visit. {aname}, aged {aage}, is sitting outside, rubbing his chest."]]}),
  {t:"do",auto:false,k:"warn:Chest pain",chat:[["you","Do you have any of these today: a severe headache, chest pain, breathlessness…"],["them","Yes. A pain here in my chest since this morning. No, nobody ever told me I have high blood pressure or diabetes, or a stroke or heart attack.","{afirst}"],["narr","The readings are 148 over 92, and then 146 over 90."]],
   html:`Record the danger sign, his answers under Step 2 and both readings. Then touch <b>Check my work</b>.`,ok:`(()=>{const F=UI.F,p=IX.p[V.a],r=F&&F.r;return !!F&&F.pid===V.a&&F.warn.length===1&&F.warn[0]==="Chest pain"&&F.dxH==="n"&&F.dxD==="n"&&(!hxAsk(F,p,"st")||F.hxS==="n")&&(!hxAsk(F,p,"mi")||F.hxM==="n")&&+r[0][0]===148&&+r[0][1]===92&&+r[1][0]===146&&+r[1][1]===90})()`,
   bad:[{when:`!!UI.F&&UI.F.warn.includes("__none")`,msg:`He has chest pain, which is on the list of danger signs. Touch Chest pain, not None of these.`}],hint:`Step 1: touch Chest pain. Step 2: No for each question. Readings: 148 and 92, then 146 and 90.`},
  {t:"info",html:`<p>The red note reads: <b>Emergency. Warning sign present. The person goes to the health facility today. Help to arrange transport and call the Promoter.</b></p><p>The danger sign decides this, not the reading.</p>`},
  SAVE("a",`UI.mode!=="visit"&&S.ref.some(r=>r.p===V.a&&r.d===TODAY&&r.code==="emerg")`),
  OPEN("b",{chat:[["narr","Second visit. {bname}, aged {bage}, feels well and has no danger sign."]]}),
  {t:"do",auto:false,k:"hi:b",chat:[["them","No, none of those signs. Nobody has told me I have high blood pressure or diabetes, or a stroke or heart attack.","{bfirst}"],["narr","The readings are 184 over 112, and then 182 over 110."]],html:`Record the answers and both readings. Then touch <b>Check my work</b>.`,ok:`${NOHX("b")}&&${BP(184,112,182,110)}`,hint:`Step 1: None of these. Step 2: No for each question. Readings: 184 and 112, then 182 and 110.`},
  {t:"info",html:`<p>The note reads: <b>Refer promptly. 180 over 110 or more with no warning sign: to be seen at the facility within days. Tell the Promoter today.</b></p>`},
  SAVE("b",`UI.mode!=="visit"&&S.ref.some(r=>r.p===V.b&&r.d===TODAY&&r.code==="prompt")`),
  OPEN("c",{chat:[["narr","Third visit. {cname} is {cage}. Because she is a woman under 50, the Register asks whether she is pregnant."]]}),
  {t:"do",auto:false,k:"preg:c",chat:[["you","Are you pregnant?"],["them","Yes, five months now. No danger signs, and nobody has told me I have high blood pressure or diabetes, or a stroke or heart attack.","{cfirst}"],["narr","The readings are 144 over 92, and then 142 over 90."]],html:`Record that she is pregnant, her other answers and both readings. Then touch <b>Check my work</b>.`,ok:`${NOHX("c")}&&UI.F.preg==="y"&&${BP(144,92,142,90)}`,
   bad:[{when:`!!UI.F&&UI.F.preg==="n"`,msg:`She said that she is five months pregnant. Under "Is she pregnant?", touch Yes.`}],hint:`Step 1: None of these, and Yes for pregnant. Step 2: No for each question. Readings: 144 and 92, then 142 and 90.`},
  {t:"info",html:`<p>The note reads: <b>Refer now. In pregnancy, one raised reading is enough.</b></p><p>With 160 over 110 or more in pregnancy, the Register treats it as an emergency: she goes to the facility today.</p>`},
  SAVE("c",`UI.mode!=="visit"&&S.ref.some(r=>r.p===V.c&&r.d===TODAY&&r.code==="preg")`)],
 quiz:[
  {q:"A man has chest pain and a reading of 148 over 92. What does the Register decide?",opts:["Check again within one month","Emergency: he goes to the health facility today","Refer within days"],ans:1,why:"A danger sign is an emergency whatever the reading. You help to arrange transport and call the Promoter.",review:4},
  {q:"A woman feels well. Her reading is 184 over 112. What happens?",opts:["She is referred promptly, to be seen within days, and you tell the Promoter today","She is checked again next month","Nothing, because she feels well"],ans:0,why:"180 over 110 or more is referred promptly even with no danger sign.",review:8},
  {q:"A pregnant woman has one raised reading of 144 over 92. What happens?",opts:["Check again within one month, as for anyone else","She is referred now: in pregnancy one raised reading is enough","Nothing until after the birth"],ans:1,why:"In pregnancy the Register does not wait for a second raised reading.",review:12},
  {q:"A person was referred last month and has a danger sign today. Does the Register make a new referral?",opts:["No, one referral is enough","Yes: a danger sign always makes a new referral"],ans:1,why:"A danger sign always creates a new referral, whatever went before.",review:0}]},

"2.5":{role:"l20",
 setup:`(()=>{CFG.mods={tb:false,hiv:false};for(const h of IX.lnH.l20)for(const p of IX.hhP[h.id]||[]){if(!alive(p)||!p.htn.dx||!p.htn.rx||p.dm.dx||isSurv(p)||openRef(p).length||seenRecently(p)||declinedRecently(p)||!allMeds(p).length||!(p.sex==="M"||p.age>=50)||S.v.some(v=>v.p===p.id&&v.d===TODAY))continue;
   p.review=addD(TODAY,30);   // for the lesson, the next review is still to come
   return {a:p.id,aname:p.name,afirst:p.name.split(" ")[0],ahid:h.id,ahead:h.head,ano:h.no,aage:p.age,med:allMeds(p)[0],sx:p.sex==="F"?"she":"he",me:me().name};}return null})()`,
 steps:[
  {t:"info",html:`<p>A person with high blood pressure or diabetes is visited every month. The visit has one more part, <b>Step 3. Medicine and the last commitment</b>.</p><p>You ask whether the medicine is taken every day, and if not, which medicine is missed and why. You ask to see the medicine in the house, and whether the NHIS card is active. You listen without scolding.</p><p>A Leader Neighbor never advises a person to start, stop or change a medicine. That is the clinician's decision.</p>`},
  OPEN("a",{chat:[["narr","{aname}, aged {aage}, has high blood pressure and takes medicine from the clinic."]]}),
  {t:"do",auto:false,k:"care1",chat:[["them","No danger signs today. Nobody has told me I have diabetes, or that I had a stroke or a heart attack.","{afirst}"],["narr","High blood pressure is already on record, so the Register does not ask that question again. The readings are 136 over 84, and then 134 over 82."]],
   html:`Record the answers under Step 1 and Step 2, and both readings. Then touch <b>Check my work</b>.`,ok:`(()=>{const F=UI.F,p=IX.p[V.a],r=F&&F.r;return !!F&&F.pid===V.a&&F.warn.length===1&&F.warn[0]==="__none"&&F.dxD==="n"&&(!hxAsk(F,p,"st")||F.hxS==="n")&&(!hxAsk(F,p,"mi")||F.hxM==="n")&&+r[0][0]===136&&+r[0][1]===84&&+r[1][0]===134&&+r[1][1]===82})()`,
   hint:`Step 1: None of these. Step 2: No for diabetes, and No for a stroke and a heart attack if asked. Readings: 136 and 84, then 134 and 82.`},
  {t:"do",auto:false,k:"care2",chat:[["you","Are you taking your medicine every day?"],["them","Most days. Some days I forget it, when I leave early for the market.","{afirst}"],["you","May I see the medicine? And is your NHIS card active?"],["them","Here it is. Yes, the card was renewed in June.","{afirst}"]],
   html:`Under <b>Step 3</b>, record: not taken every day; the medicine missed is <b>{med}</b>; the reason is <b>I forget</b>; the medicine is in the house; the NHIS card is active. Then touch <b>Check my work</b>.`,
   ok:`(()=>{const F=UI.F;return !!F&&F.med==="n"&&F.missed.includes(V.med)&&F.why.includes("I forget")&&F.medHome==="y"&&F.nhis==="y"})()`,
   bad:[{when:`!!UI.F&&UI.F.med==="y"`,msg:`"Most days" is not every day. Under "Are you taking your medicine every day?", touch No. The Register then asks which medicine is missed and why.`}],
   hint:`Taking the medicine every day: No. Which ones are being missed: touch {med}. Reasons: touch I forget. Medicine in the house today: Yes. NHIS card active: Yes.`},
  {t:"info",html:`<p>Look under the readings. Today's reading is below 140 over 90, but the note reads: <b>Refer back to the facility. The medicine is not being taken in a person already diagnosed.</b></p><p>Under Step 4 the Register has opened the counselling page for a person who forgets the medicine. Use it now: ask its question, listen, and help {aname} choose a way to remember.</p>`},
  SAVE("a",`UI.mode!=="visit"&&S.v.some(v=>v.p===V.a&&v.d===TODAY&&v.med==="n")&&S.ref.some(r=>r.p===V.a&&r.d===TODAY&&r.code==="relink")`)],
 quiz:[
  {q:`A person says "I take my medicine most days." What do you record for "Are you taking your medicine every day?"`,opts:["Yes","No"],ans:1,why:"Most days is not every day. Recording No lets the Register ask which medicine and why, and open the right counselling page.",review:3},
  {q:"A person with high blood pressure is not taking the medicine every day. What does the Register do?",opts:["Nothing, if today's reading is normal","It refers the person back to the health facility","It tells you to change the medicine"],ans:1,why:"A person already diagnosed who is not taking the medicine is referred back to the facility, unless he or she was seen there recently.",review:4},
  {q:"A patient asks you whether to stop a tablet that makes her cough. What do you do?",opts:["Tell her to stop it","Tell her to take half","Tell her not to stop on her own, and to tell the health worker, who decides"],ans:2,why:"A Leader Neighbor never advises starting, stopping or changing a medicine. The clinician decides.",review:0}]},

"2.6":{role:"l20",
 setup:`(()=>{${PICK}const c=pick(p=>p.sex==="M");if(!c)return null;c.bp.push({d:addD(TODAY,-40),s:150,di:94,by:"l20",src:"visit"},{d:addD(TODAY,-17),s:154,di:96,by:"l20",src:"visit"});c.bp.sort((x,y)=>x.d<y.d?-1:1);
   S.ref.push({id:uid("r"),p:c.id,d:addD(TODAY,-17),by:"l20",code:"confirm",urg:3});UI.tab="hhs";render();return Object.assign(O(c,"c"),{on:fmtD(addD(TODAY,-17))})})()`,
 steps:[
  {t:"info",html:`<p>A referral stays open until the clinic records the visit. Until then the person is on your <b>Today</b> list under Priority, with the button <b>Record follow-up</b>. An urgent referral appears there at once, and a routine one when it is more than two weeks old with no recent follow-up.</p><p>At each contact you ask whether the person has been to the facility. If not, you ask why, listen without scolding, and agree what will be done.</p><p>A Leader Neighbor records follow-up but cannot close a referral. Only a Trainer or a Promoter closes one, for example when the person has decided not to go.</p>`},
  {t:"do",k:"fu:open",chat:[["narr","{cname} was referred on {on} after two raised readings. The clinic has not recorded a visit."]],html:`Touch the <b>Today</b> tab, find <b>{chead}</b> among the first cards, and touch <b>Record follow-up</b>.`,ok:`UI.mode==="fu"&&!!UI.F&&UI.F.pid===V.c`,partial:`UI.tab==="today"&&!UI.mode`,show:`button[data-act="fu"][data-id="{c}"]`,
   bad:[{when:`UI.mode==="fu"&&!!UI.F&&UI.F.pid!==V.c`,msg:`That is another person's referral. Touch ‹ Cancel and choose the card of {chead}.`}],hint:`On the Today list, the card for {chead} has two buttons. Touch Record follow-up.`},
  {t:"do",auto:false,k:"fu:fill",chat:[["you","Have you been able to go to the clinic since we spoke?"],["them","Not yet. I have not had the lorry fare this month.","{cfirst}"],["you","I understand. The corps can send someone to go with you next Tuesday. Would that help?"],["them","Yes, I will go on Tuesday.","{cfirst}"]],
   html:`Record: he has <b>not yet gone</b>; the reason is <b>transport or distance</b>; the action agreed is a <b>return visit</b>. Then touch <b>Check my work</b>.`,ok:`(()=>{const F=UI.F;return !!F&&F.fst==="not"&&F.fwhy.includes("Transport or distance")&&F.fact==="ret"})()`,
   hint:`Has the person been to the facility: Not yet gone. Reasons: touch Transport or distance. Action agreed: Return visit.`},
  {t:"do",k:"fu:save",html:`Touch <b>Save the follow-up</b>.`,ok:`UI.mode!=="fu"&&(()=>{const r=S.ref.find(r=>r.p===V.c&&refOpen(r)),f=r&&lastFu(r);return !!f&&f.st==="not"})()`,hint:`Save the follow-up is the blue button under the questions.`}],
 quiz:[
  {q:"When does a referral stop being open?",opts:["When the Leader Neighbor says so","When the clinic records the visit, or a Trainer or Promoter closes it","After one week"],ans:1,why:"A clinic entry closes the referral. Otherwise only a Trainer or a Promoter can close it.",review:0},
  {q:"A man says he has not gone because he has no money for transport. What do you do?",opts:["Tell him he is careless","Record the reason, and agree what will be done","Close the referral"],ans:1,why:"You ask, listen without scolding, record the reason and agree an action. The reasons are added up in the reports, so the project can act on them.",review:2},
  {q:"Can a Leader Neighbor close a referral?",opts:["Yes","No: only a Trainer or a Promoter"],ans:1,why:"A Leader Neighbor records follow-up. Closing is for the Trainer or the Promoter.",review:0}]},

"2.7":{role:"l20",setup:`({title:PAGES.k_salt[1]})`,
 steps:[
  {t:"info",html:`<p>During a visit, the Register opens the counselling pages that fit what you found. The <b>Counselling pages</b> tab holds all of them, for use at any time, with one person or with a group.</p><p>Each page has a picture, a question to ask first, a few short messages, and small actions the person can choose. You ask the question and listen before you share the messages.</p><p>The pages never tell a person to start a medicine. A Leader Neighbor never advises starting aspirin or any other medicine: that is the clinician's decision.</p>`},
  {t:"do",k:"tab:pages",html:`Touch the <b>Counselling pages</b> tab.`,ok:`UI.tab==="pages"&&!UI.mode`,hint:`Counselling pages is the last tab in the row.`},
  {t:"do",k:"pg:k_salt",html:`Find the page <b>{title}</b> and touch it to show it on its own.`,ok:`UI.pg==="k_salt"`,show:`button[data-pg="k_salt"]`,bad:[{when:`!!UI.pg&&UI.pg!=="k_salt"`,msg:`That is a different page. Touch ‹ All pages and choose {title}.`}],hint:`The pages are listed in groups. {title} is in the group Food and drink.`},
  {t:"info",html:`<p>Read the page. The line in bold is the question you ask first. Under it are the messages, and then the small actions.</p>`},
  {t:"do",k:"pg:next",html:`Touch <b>Next ›</b> to see the page that follows.`,ok:`!!UI.pg&&UI.pg!=="k_salt"`,hint:`Next › is the blue button under the page.`},
  {t:"do",k:"pg:all",html:`Touch <b>‹ All pages</b> to return to the list.`,ok:`!UI.pg&&UI.tab==="pages"`,hint:`‹ All pages is the first line, above the picture.`}],
 quiz:[
  {q:"What do you do first with a counselling page?",opts:["Read all the messages aloud","Ask the question on the page, and listen to the answer","Show only the picture"],ans:1,why:"Ask, listen, and then share the messages that fit what the person said.",review:0},
  {q:"A stroke survivor asks whether he should start aspirin. What do you say?",opts:["Yes, one a day","No, never","That is for the clinician to decide, and you help him ask at the clinic"],ans:2,why:"A Leader Neighbor never advises starting aspirin or any other medicine.",review:0}]},

"2.8":{role:"l20",
 setup:`(()=>{const i=S.gm.findIndex(g=>g.ln==="l20"&&g.m===CUR);if(i>=0)S.gm.splice(i,1);UI.G=null;return {lesson:LESSONS[CUR][0],m:CUR+1}})()`,
 steps:[
  {t:"info",html:`<p>In the first half of each month you teach one group lesson to your <b>cohort</b>: the people in your Neighbor Group who have high blood pressure or diabetes, or are at risk, each with one household member. This month's lesson is number {m}, <b>{lesson}</b>.</p><p>After the meeting you record who attended. People who did not come are followed up at their home visit.</p>`},
  {t:"do",k:"tab:group",html:`Touch the <b>Group lesson</b> tab.`,ok:`UI.tab==="group"&&!UI.mode`,hint:`Group lesson is the fourth tab.`},
  {t:"ask",kind:"num",q:"Read the heading \"Who attended?\". How many people are in your cohort?",ans:`(IX.lnH.l20||[]).filter(hhMonthly).flatMap(h=>IX.hhP[h.id].filter(p=>alive(p)&&(inCare(p)||atRisk(p)))).length`,why:"The heading shows the number in your cohort in brackets."},
  {t:"do",auto:false,k:"gatt",chat:[["narr","Nine people came to the meeting under the mango tree."]],html:`Touch the names of any <b>nine</b> people to mark them present. Then touch <b>Check my work</b>.`,ok:`!!UI.G&&UI.G.att.length===9`,hint:`Touch a name to mark it; touch it again to unmark. The button under the names shows how many are marked present. It should say 9.`},
  {t:"do",k:"savegroup",html:`Touch <b>Save the meeting (9 present)</b>.`,ok:`S.gm.some(g=>g.ln==="l20"&&g.m===CUR&&g.att===9)`,hint:`The blue button is under the list of names.`}],
 quiz:[
  {q:"Who belongs to a Leader Neighbor's cohort for the group lesson?",opts:["Every adult in the Neighbor Group","People with high blood pressure or diabetes, and adults at risk, each with one household member","Only people on medicine"],ans:1,why:"The cohort is the patients and the adults at risk in your Neighbor Group.",review:0},
  {q:"When is the group lesson taught?",opts:["In the first half of each month","Once a year","Only when the Trainer visits"],ans:0,why:"The lesson comes in the first half of the month, and the home visits follow it up in the second half.",review:0}]},

"2.9":{role:"l20",
 setup:`(()=>{${PICK}const a=pick(()=>true),b=pick(p=>p.hh!==a.hh,18);if(!a||!b)return null;return Object.assign(O(a,"a"),O(b,"b"),{ev:EVENTS[2]})})()`,
 steps:[
  {t:"info",html:`<p>Some things are recorded outside a visit: a stroke, a heart attack, a hospital admission, a foot ulcer, an amputation, a death, or a move away. Each is recorded on the person's own page with the button <b>Record an event, a death or a move</b>.</p><p>A person who has moved away or died no longer appears on your lists.</p>`},
  {t:"do",k:"person:a",chat:[["narr","The daughter of {aname} tells you that he spent three nights in hospital last week because of his blood pressure."]],html:`Open the household of <b>{ahead}</b> (number {ano}) and touch <b>Health record</b> on the card of <b>{aname}</b>.`,ok:`UI.mode==="person"&&UI.pid===V.a`,partial:`!UI.mode||UI.mode==="hh"`,hint:`Households tab, then the row of {ahead}, then Health record on the card of {aname}.`},
  {t:"do",k:"event:a",html:`Touch <b>Record an event, a death or a move</b>.`,ok:`UI.mode==="event"&&!!UI.F&&UI.F.pid===V.a`,show:`button[data-act="event"]`,hint:`The button is just under the person's coloured labels.`},
  {t:"do",k:"evtype",html:`Under <b>What happened?</b>, touch <b>{ev}</b>. Then touch <b>Save</b>.`,ok:`S.ev.some(e=>e.p===V.a&&e.type===V.ev)`,partial:`UI.mode==="event"`,hint:`Touch {ev} so that it is highlighted, then touch the blue Save button.`},
  {t:"task",k:"task:moved",html:`A neighbour tells you that <b>{bname}</b>, of the household of {bhead} (number {bno}), has gone to live in Kumasi. Record that {bname} has moved away. Then touch <b>Check my work</b>.`,ok:`!!IX.p[V.b].out`,
   hint:[`Go to the page of {bname} and use the button Record an event, a death or a move.`,`Households tab, open {bhead} (number {bno}), touch Health record for {bname}, touch Record an event, a death or a move, touch Moved away, then Save.`]}],
 quiz:[
  {q:"Where do you record that a person has died or moved away?",opts:["In the home visit","On the person's own page, with Record an event, a death or a move","You tell the Trainer, who records it"],ans:1,why:"The button is on each person's page.",review:0},
  {q:"A patient was admitted to hospital for three nights because of his blood pressure. Do you record it?",opts:["No, the hospital does that","Yes, as an event on his page"],ans:1,why:"Events are counted in the project's reports, so each one a family tells you about is recorded.",review:0}]},

"2.10":{role:"l20",setup:`({n:(IX.lnH.l20||[]).length})`,
 steps:[
  {t:"do",k:"tab:cmap",html:`Touch the <b>Map</b> tab.`,ok:`UI.tab==="cmap"&&!UI.mode`,hint:`Map is the third tab.`},
  {t:"info",html:`<p>The outline is your <b>Neighbor Group</b>. Each square is one of your households. An <b>orange</b> square is visited every month. A <b>green</b> square is visited for screening about three times a year.</p><p>Use <b>+</b> and <b>−</b> to zoom, and drag the map to move it. Street names and landmarks appear as you zoom in: M is a mosque, C a church, S a school.</p>`},
  {t:"do",k:"map:open",html:`Touch any square on the map. A card appears under the map. Then touch <b>Open the household</b> on that card.`,ok:`UI.mode==="hh"`,partial:`!UI.mode`,hint:`Zoom in with + until the squares are apart, and touch one. Scroll down a little to the card under the map, and touch its blue button, Open the household.`},
  {t:"info",html:`<p>The household page shows the same house on a small map, with the words the census team wrote to help you find the door. <b>Open in a maps app</b> gives directions when the tablet has a connection to the internet.</p>`}],
 quiz:[
  {q:"What does the outline on your map show?",opts:["The whole project area","Your Neighbor Group: the households you visit","The clinic's land"],ans:1,why:"Each Leader Neighbor sees the outline of her own Neighbor Group.",review:1},
  {q:"What does an orange square mean on your map?",opts:["A household visited every month","A household with nobody at home","A household that refused"],ans:0,why:"Orange is monthly visits, green is screening visits about three times a year.",review:1}]},

"2.11":{role:"l20",setup:`(()=>{const g=PLAN.g.find(x=>x.ln==="l20");return {g:g.no,me:me().name}})()`,
 steps:[
  {t:"info",html:`<p>A family may arrive after the census. A Leader Neighbor or a Trainer adds it with <b>Add a household</b>. The place where the house stands decides which Neighbor Group it joins.</p><p>A household you add waits for your Trainer to confirm it. If the spot lies in another Leader Neighbor's group, the household is passed to that Leader Neighbor.</p>`},
  {t:"do",k:"addhh",html:`Touch the <b>Households</b> tab, then <b>Add a household</b>.`,ok:`UI.mode==="addhh"`,partial:`UI.tab==="hhs"&&!UI.mode`,hint:`Add a household is the blue button beside the heading Households.`},
  {t:"do",auto:false,k:"ah:head",chat:[["narr","A woman has moved into the room behind the tailor's shop. Her name is Akua Sarpong and she is 44."]],html:`Type the name of the head of the household, <b>Akua Sarpong</b>, choose <b>Woman</b> and type the age, <b>44</b>. Then touch <b>Check my work</b>.`,ok:`!!UI.AH&&UI.AH.head.trim().toLowerCase()==="akua sarpong"&&UI.AH.sex==="F"&&+UI.AH.age===44`,hint:`Three boxes head the page: the name, the sex and the age in years.`},
  {t:"do",k:"ah:map",html:`In real work you stand at the door and touch <b>Record the location of this house</b>. For practice, touch the map <b>inside your outline</b> to mark where the house is.`,ok:`!!UI.AH&&!!UI.AH.gps&&ahTarget(UI.AH).k==="mine"`,show:`#ahmap`,bad:[{when:`!!UI.AH&&!!UI.AH.gps&&ahTarget(UI.AH).k!=="mine"`,msg:`That spot is outside your Neighbor Group. Touch the map again, inside the outline round your own households.`}],hint:`Scroll to the small map on the page. Touch an empty spot inside the outline.`},
  {t:"info",html:`<p>Read the note under the map. It names the Neighbor Group the spot lies in, here Neighbor Group {g}, yours, and says that the household joins your group once your Trainer confirms it.</p>`},
  {t:"do",auto:false,k:"ah:lm",html:`In the box <b>How to find the house</b>, type: <b>Room behind the tailor's shop, green door</b>. Then touch <b>Check my work</b>.`,ok:`!!UI.AH&&UI.AH.lm.trim().length>=12`,hint:`The box is under the map. Describe the place so that another person could find the door.`},
  {t:"do",k:"ah:save",html:`Touch <b>Save and add the adults</b>.`,ok:`S.hh.some(h=>h.head.toLowerCase()==="akua sarpong"&&!!h.pend&&!h.pend.to&&!h.pend.adm)`,hint:`The blue button ends the page. If a red message appears, complete what it names.`},
  {t:"info",html:`<p>The Register opens the new household so that you can add its other adults. The yellow note reads <b>New household, waiting for the Trainer to confirm it.</b></p>`}],
 quiz:[
  {q:"What decides which Neighbor Group a new household joins?",opts:["Who found it","The place where the house stands","The family's choice"],ans:1,why:"The Register finds the Neighbor Group from the location of the house.",review:0},
  {q:"You add a household. What happens next?",opts:["It waits for your Trainer to confirm it","It is sent to the clinic","Nothing more"],ans:0,why:"A Leader Neighbor's additions wait for the Trainer's confirmation.",review:4}]},

"2.12":{role:"l20",
 steps:[
  {t:"do",k:"tab:reports",html:`Touch the <b>My results</b> tab.`,ok:`UI.tab==="reports"&&!UI.mode`,hint:`My results is the fifth tab.`},
  {t:"info",html:`<p>This page adds up your own work. The line under the title gives your households and adults. The large figures are the main results, and the tables below give each number with its target.</p>`},
  {t:"ask",kind:"num",q:"Read the line under the title. How many adults aged 35 or older are in your households?",ans:`calc(new Set(["l20"])).A`,why:`The line reads "… households, … adults on the register, … aged 35 or older".`},
  {t:"ask",kind:"num",q:"In the first table, how many adults aged 35 or older have been screened for blood pressure? Give the number, not the percentage.",ans:`calc(new Set(["l20"])).screened`,why:"The first row of table 1 shows the number screened, out of the adults aged 35 or older, and the percentage."},
  {t:"ask",kind:"num",q:"Look at the large figures. How many referrals are open?",ans:`+[...document.querySelectorAll(".card")].find(c=>/open referrals/i.test((c.querySelector("h3")||{}).textContent||"")).querySelector(".big").textContent`,why:"The figure under Open referrals counts people referred who have not yet been seen at the facility."}],
 quiz:[
  {q:"Whose work does the My results page show?",opts:["The whole project's","Your own households and visits","The clinic's"],ans:1,why:"A Leader Neighbor sees her own results. Trainers and Promoters see the results of those they support.",review:1}]},

"2.13":{role:"l20",
 setup:`(()=>{${PICK}const a=pick(p=>p.sex==="F"&&p.age>=50)||pick(p=>p.sex==="M");if(!a)return null;return O(a,"a")})()`,
 steps:[
  {t:"info",html:`<p>This is the check for Part 2. First you do one whole visit without hints. Then come eight questions.</p>`},
  {t:"task",w:4,k:"task:visit",html:`Visit <b>{aname}</b>, aged {aage}, in the household of {ahead} (number {ano}). There are no danger signs. Nobody has ever said that {aname} has high blood pressure or diabetes, or had a stroke or a heart attack. The readings are <b>118 over 76</b> and then <b>120 over 74</b>. If the Register asks about habits: no salt was added at the table, no sweet drinks, activity on 5 days, no tobacco, no family member with diabetes and sugar never found high. Agree one small action and save the visit. Then touch <b>Check my work</b>.`,
   ok:`S.v.some(v=>v.p===V.a&&v.d===TODAY&&v.s===119&&v.di===75&&!v.warn.length)`,
   hint:[`The visit for {aname} has not been saved with those readings. Open the household, start the visit, record the answers and the two readings, and save.`,`Households tab, {ahead} (number {ano}), Start visit for {aname}. Step 1: None of these. Step 2: No for each question; readings 118 and 76, then 120 and 74. Step 5: touch one action. Then Save the visit. If the Register marks a question in red, answer it and save again.`]}],
 quiz:[
  {q:"Which households do you visit every month?",opts:["All of them","Those with a patient or an adult at risk","Those nearest to you"],ans:1,why:"The others receive a screening visit about three times a year."},
  {q:"A person has a slight headache and no other problem. What do you record under the danger signs?",opts:["Severe headache","None of these"],ans:1,why:"Only a severe headache is a danger sign."},
  {q:"A first raised reading of 150 over 94, no danger sign, never diagnosed. What happens?",opts:["Referral today","Check again within one month","Start medicine"],ans:1,why:"One raised reading does not show a condition."},
  {q:"A reading of 186 over 114 with no danger sign. What happens?",opts:["Check again within one month","Referred promptly, to be seen within days","Nothing"],ans:1,why:"180 over 110 or more is referred promptly, and you tell the Promoter today."},
  {q:"A patient says she takes her medicine most days. What do you record?",opts:["Taken every day: Yes","Taken every day: No, with the reason"],ans:1,why:"The Register then opens the right counselling page and refers her back to the facility."},
  {q:"Who can close a referral?",opts:["The Leader Neighbor","A Trainer or a Promoter, or the clinic by recording the visit","Anyone"],ans:1,why:"A Leader Neighbor records follow-up only."},
  {q:"Who decides whether a person starts, stops or changes a medicine?",opts:["The Leader Neighbor","The clinician","The family"],ans:1,why:"A Leader Neighbor never advises on starting or stopping a medicine."},
  {q:"You add a new household. Who confirms it?",opts:["The clinic","Your Trainer","Nobody"],ans:1,why:"A Leader Neighbor's additions wait for the Trainer."}]},
};
for(const l of LESSONS)if(MORE[l.id])Object.assign(l,MORE[l.id]);

/* start-to-finish tasks added after the walk-through in earlier lessons */
const ADD={
 "1.3":[{t:"task",k:"task:find",pre:`(()=>{const p=S.p.find(p=>IX.hh[p.hh].ln==="l20"&&alive(p)&&p.hh!==V.hid&&p.name!==IX.hh[p.hh].head),h=IX.hh[p.hh];return {p2:p.id,p2name:p.name,p2head:h.head,p2no:h.no}})()`,
   html:`Find the household of <b>{p2head}</b>, house number {p2no}, and open the health record of <b>{p2name}</b>, who lives there. Then touch <b>Check my work</b>.`,ok:`UI.mode==="person"&&UI.pid===V.p2`,
   hint:[`The health record of {p2name} is not open yet. Start from the Households tab.`,`Households tab, type {p2no} in the search box, touch the row of {p2head}, then touch Health record on the card of {p2name}.`]}],
 "5.5":[{t:"task",k:"task:movehh",pre:`(()=>{const g=PLAN.g[5],o=ngAdj(g)[0],h=S.hh.find(h=>h.ng===g.id);return {thid:h.id,thead:h.head,tno:h.no,tfrom:g.no,tto:o.no,toid:o.id}})()`,
   html:`The household of <b>{thead}</b>, house number {tno}, is in Neighbor Group {tfrom}. The family asks to be with the Leader Neighbor next door. Move this household to <b>Neighbor Group {tto}</b>, and fix the Neighbor Groups again. Then touch <b>Check my work</b>.`,ok:`PLAN.st==="fixed"&&IX.hh[V.thid].ng===V.toid`,
   bad:[{when:`PLAN.st==="draft"&&PLAN.asg&&PLAN.asg[V.thid]===V.toid`,msg:`The household is now in Neighbor Group {tto}, but the groups are still only a proposal. Touch Fix Neighbor Groups.`}],
   hint:[`The household of {thead} is not yet in Neighbor Group {tto} with the groups fixed. Unlock the groups first.`,`Touch Change the Neighbor Groups, type example and Unlock. In card 1, type {tno} in the box "Name or house number" and touch Find the household. In the card under the map, choose Neighbor Group {tto} in the Move to box and touch Move. Then touch Fix Neighbor Groups. Do not touch the reshuffle button.`]}],
 "5.6":[{t:"task",k:"task:moveng",pre:`(()=>{for(const g of PLAN.g)for(const o of ngAdj(g))if(o.ca!==g.ca&&PLAN.g.filter(x=>x.ca===g.ca).length>3){const t=IX.w[o.ca];return {gid:g.id,gno:g.no,tl:o.ca,tcg:t.cg,tname:t.name,fcg:IX.w[g.ca].cg};}return null})()`,
   html:`Neighbor Group <b>{gno}</b> is in Care Group {fcg}. It lies beside Care Group {tcg}, whose Trainer, {tname}, has fewer groups to support. Move Neighbor Group {gno} to <b>Care Group {tcg}</b> and fix the boundaries again. Then touch <b>Check my work</b>.`,ok:`PLAN.cst==="fixed"&&ngIx(V.gid).ca===V.tl`,
   bad:[{when:`PLAN.cst==="draft"&&ngIx(V.gid).ca===V.tl`,msg:`Neighbor Group {gno} is now with Care Group {tcg}, but the boundaries are still only a proposal. Touch Fix Care Group Boundaries.`}],
   hint:[`Neighbor Group {gno} is not yet in Care Group {tcg} with the boundaries fixed. Unlock the boundaries first.`,`In card 2 touch Change the Care Group boundaries, type example and Unlock. On the map, zoom in and touch inside Neighbor Group {gno} so that it turns dark. In card 2 choose the Trainer {tname} (Care Group {tcg}) and touch Assign LNT. Then touch Fix Care Group Boundaries. Do not touch Suggest areas.`]}]};
for(const l of LESSONS)if(ADD[l.id])l.steps.push(...ADD[l.id]);
