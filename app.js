const KEY="karazhar_school_v2";
const defaults={
 schoolName:"Қаражар орта мектебі",heroTitle:"Қаражар орта мектебі",
 heroText:"Білімді ұрпақ — жарқын болашақ кепілі. Тарихымызды құрметтеп, болашаққа бірге қадам басамыз.",
 students:"100",teachers:"30",rooms:"15",awards:"120+",
 historyIntro:"Мектептің қалыптасу жолы мен маңызды кезеңдері.",
 history:[
  {year:"1957",title:"Мектептің негізі қаланды",text:"Қаражар елді мекенінде білім ордасының тарихы басталды."},
  {year:"2018",title:"Жаңару кезеңі",text:"Мектептің материалдық-техникалық базасы жаңарып, жаңа мүмкіндіктер қалыптасты."},
  {year:"2026",title:"VR және ЖИ дәуірі",text:"Мектептің жаңа цифрлық жобалары мен виртуалды гиді іске қосылды."}
 ],
 students:[
  {name:"Қаражар орта мектебінің оқушысы",role:"Оқушы",text:"Мектеп оқушыларының жетістіктері мен шығармашылық жұмыстары.",icon:"👨‍🎓",mediaPath:"media/student-1.jpg"}
 ],
 grads:[
  {name:"Жаңабай Саят Сағынбайұлы",role:"Түлек",text:"2017 - жылғы түлек. Қазіргі таңда ҚР Қаржылық Мониторинг агенттігінің қызметкері.",icon:"🎓",mediaPath:"media/grad-sayat.jpg"},
  {name:"Жаңабай Лаура Сағындыққызы",role:"Түлек",text:"Қаражар орта мектебінің 2006 жылдан бастап білім алушы шәкіртімін. 2016-2017 оқу жылында мектептен түлеп ұшып, алтын белгі алдым. Қазақ ұлттық қыздар педагогикалық университетінің математика мамандығына грант иегері болдым. 2022 жылдан бастап мамандығым бойынша еңбек етіп, бүгінгі күнге дейін ұстаздық жолымды жалғастырып келемін.",icon:"⭐",mediaPath:"media/grad-laura.jpg"},
  {name:"Бату Бөкенбай Серікұлы",role:"Үздік түлек",text:"Аударыспақ спортынан ҚР күміс жүлдегері.",icon:"🎓",mediaPath:"media/grad-batu.jpg"}
 ],
 staff:[
  {name:"Шатеева Лаура Муратовна",role:"Директор",text:"Мектеп ұжымының басшысы.",icon:"👨‍💼"},
  {name:"Мергенбаев Даулет Жаңабайұлы",role:"ҚО мектебінің оқу ісі жөніндегі орынбасары",text:"Оқушыларға сапалы білім мен тәрбие береді.",icon:"👩‍🏫"},
  {name:"Қартен Азамат Қайратұлы",role:"ҚО мектебінің тәрбие ісі жөніндегі орынбасары",text:"Оқушылардың дамуына бағыт-бағдар береді.",icon:"🧑‍🏫"},
  {name:"Түйебаева Дина Уахитқызы",role:"ҚО мектебінің информатика пәні мұғалімі",text:"",icon:"👩‍🏫",mediaPath:"media/staff-dina.jpg"},
  {name:"Ергалиева Гүлшара Абдирешовна",role:"ҚО мектебінің технология пәні мұғалімі",text:"",icon:"👩‍🏫",mediaPath:"media/staff-gulshara.jpg"},
  {name:"Қаражар орта мектебінің ұжымы",role:"",text:"",icon:"👩‍🏫",mediaPath:"media/staff-team.jpg"}
 ],
 ai:[{name:"AI жоба №1",role:"ЖИ жұмысы",text:"Жасанды интеллект көмегімен жасалған шығармашылық жоба.",icon:"🤖",mediaPath:"media/ai-project-1.jpg"}],
 pride:[
  {name:"Мектеп мақтанышы",role:"Оқушы",text:"Республикалық және облыстық байқаулардың жүлдегері.",icon:"🏆"},
  {name:"Жас зерттеуші",role:"Оқушы",text:"Ғылыми жобалар мен олимпиадалардың белсенді қатысушысы.",icon:"🔬"},
  {name:"Үздік ұстаз",role:"Мұғалім",text:"Білім мен тәрбиеге үлес қосып жүрген тәжірибелі ұстаз.",icon:"👩‍🏫"}
 ],
 vrTitle:"Мектепке виртуалды саяхат",vrText:"Мектеп ғимаратымен, кабинеттермен және негізгі орындармен танысыңыз.",
 vrPlaces:["Кітапхана","Спортзал","Акт залы","Информатика кабинеті"],vrPath:"media/vr-school.mp4"
};
let data=load();
function clone(x){return JSON.parse(JSON.stringify(x))}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||"null");return s?Object.assign(clone(defaults),s):clone(defaults)}catch(e){return clone(defaults)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function el(id){return document.getElementById(id)}
function esc(s){return String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function render(){
 el("schoolNameNav").textContent=data.schoolName.toUpperCase();el("schoolNameFooter").textContent=data.schoolName;
 el("heroTitle").textContent=data.heroTitle;el("heroText").textContent=data.heroText;
 el("statStudents").textContent=data.students;el("statTeachers").textContent=data.teachers;el("statRooms").textContent=data.rooms;el("statAwards").textContent=data.awards;
 el("historyIntro").textContent=data.historyIntro;el("vrTitle").textContent=data.vrTitle;el("vrText").textContent=data.vrText;el("year").textContent=new Date().getFullYear();
 renderHistory();renderCards("studentsGrid",data.students);renderCards("prideGrid",data.pride);renderCards("graduatesGrid",data.grads);renderCards("staffGrid",data.staff);renderCards("aiGrid",data.ai);
 el("vrPlaces").innerHTML=data.vrPlaces.map(x=>`<span class="chip">${esc(x)}</span>`).join("");
 el("pano").innerHTML=data.vrPath?`<video src="${data.vrPath}" controls playsinline preload="metadata"></video>`:`<div class="pano-placeholder">🎥<br><span>VR гид видеосы</span></div>`;
}
function renderHistory(){el("historyList").innerHTML=data.history.map(x=>`<div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-card"><strong>${esc(x.year)}</strong><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div></div>`).join("")}
function renderCards(id,arr){const box=el(id);if(!arr.length){box.innerHTML='<div class="empty">Әзірге ақпарат енгізілмеген.</div>';return}box.innerHTML=arr.map(x=>`<article class="card"><div class="card-media">${x.mediaPath?`<img src="${esc(x.mediaPath)}" alt="">`:esc(x.icon||"📚")}</div><div class="card-body"><span class="tag">${esc(x.role||"Мектеп")}</span><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div></article>`).join("")}
function openAdmin(){el("adminModal").classList.add("open");fillForms()}
function closeAdmin(){el("adminModal").classList.remove("open")}
function loginAdmin(){if(el("adminPass").value==="1234"){el("loginBox").classList.add("hidden");el("adminContent").classList.remove("hidden");fillForms()}else alert("Пароль қате. Демо пароль: 1234")}
function fillForms(){
 ["SchoolName","HeroTitle","HeroText","Students","Teachers","Rooms","Awards"].forEach(k=>{let key=k[0].toLowerCase()+k.slice(1);el("f"+k).value=data[key]||""});
 el("fHistoryIntro").value=data.historyIntro;el("fVrTitle").value=data.vrTitle;el("fVrText").value=data.vrText;el("fVrPlaces").value=data.vrPlaces.join(", ");
 renderHistoryAdmin();renderPeopleAdmin();renderPrideAdmin();renderAIAdmin();
}
function showTab(id,b){document.querySelectorAll(".tab").forEach(x=>x.classList.add("hidden"));el(id).classList.remove("hidden");document.querySelectorAll(".tabs button").forEach(x=>x.classList.remove("active"));b.classList.add("active")}
function saveGeneral(){data.schoolName=el("fSchoolName").value;data.heroTitle=el("fHeroTitle").value;data.heroText=el("fHeroText").value;data.students=el("fStudents").value;data.teachers=el("fTeachers").value;data.rooms=el("fRooms").value;data.awards=el("fAwards").value;save();alert("Сақталды!")}
function renderHistoryAdmin(){el("historyAdmin").innerHTML=data.history.map((x,i)=>`<div class="admin-item"><div class="row"><label>Жыл<input data-h="year" data-i="${i}" value="${esc(x.year)}"></label><label>Атауы<input data-h="title" data-i="${i}" value="${esc(x.title)}"></label></div><label>Мәтін<textarea data-h="text" data-i="${i}">${esc(x.text)}</textarea></label><button class="btn danger" onclick="removeHistory(${i})">Өшіру</button></div>`).join("")}
function addHistory(){data.history.push({year:"2026",title:"Жаңа кезең",text:"Мәтінді өзгертіңіз."});renderHistoryAdmin()}
function removeHistory(i){data.history.splice(i,1);renderHistoryAdmin()}
function saveHistory(){document.querySelectorAll("[data-h]").forEach(n=>data.history[+n.dataset.i][n.dataset.h]=n.value);data.historyIntro=el("fHistoryIntro").value;save();alert("Тарих сақталды!")}
function personHTML(arr,type){return arr.map((x,i)=>`<div class="admin-item"><div class="row"><label>Аты-жөні<input data-p="${type}" data-k="name" data-i="${i}" value="${esc(x.name)}"></label><label>Рөлі<input data-p="${type}" data-k="role" data-i="${i}" value="${esc(x.role)}"></label></div><label>Сипаттама<textarea data-p="${type}" data-k="text" data-i="${i}">${esc(x.text)}</textarea></label><label class="upload-box"><span class="upload-btn">📷 Фото таңдау</span><input type="file" accept="image/*" hidden onchange="replaceLocalImage(this,'${type}',${i})"><span> ${x.mediaPath?'Фото бар':'Фото таңдалмаған'}</span></label><button class="btn danger" onclick="removePerson('${type}',${i})">Өшіру</button></div>`).join("")}
function renderPeopleAdmin(){el("studentsAdmin").innerHTML=personHTML(data.students,"students");el("gradAdmin").innerHTML=personHTML(data.grads,"grad");el("staffAdmin").innerHTML=personHTML(data.staff,"staff")}
function addPerson(type){const arr=type==="students"?data.students:type==="grad"?data.grads:data.staff;arr.push(type==="staff"?{name:"Жаңа мұғалім",role:"Пән мұғалімі",text:"Ақпарат енгізіңіз.",icon:"👩‍🏫"}:type==="grad"?{name:"Жаңа түлек",role:"Үздік түлек",text:"Ақпарат енгізіңіз.",icon:"🎓"}:{name:"Жаңа оқушы",role:"Оқушы",text:"Ақпарат енгізіңіз.",icon:"👨‍🎓"});renderPeopleAdmin()}
function removePerson(type,i){(type==="students"?data.students:type==="grad"?data.grads:data.staff).splice(i,1);renderPeopleAdmin()}
function replaceLocalImage(input,type,i){const f=input.files[0];if(!f)return;const url=URL.createObjectURL(f);(type==="students"?data.students:type==="grad"?data.grads:data.staff)[i].mediaPath=url;renderPeopleAdmin();save()}
function savePeople(){document.querySelectorAll("[data-p]").forEach(n=>{const arr=n.dataset.p==="students"?data.students:n.dataset.p==="grad"?data.grads:data.staff;arr[+n.dataset.i][n.dataset.k]=n.value});save();renderPeopleAdmin();alert("Адамдар сақталды!")}
function renderPrideAdmin(){el("prideAdmin").innerHTML=data.pride.map((x,i)=>`<div class="admin-item"><div class="row"><label>Аты<input data-pride="name" data-i="${i}" value="${esc(x.name)}"></label><label>Рөлі<input data-pride="role" data-i="${i}" value="${esc(x.role)}"></label></div><label>Сипаттама<textarea data-pride="text" data-i="${i}">${esc(x.text)}</textarea></label><button class="btn danger" onclick="data.pride.splice(${i},1);renderPrideAdmin()">Өшіру</button></div>`).join("")}
function addPride(){data.pride.push({name:"Жаңа мақтаныш",role:"Оқушы",text:"Ақпарат енгізіңіз.",icon:"🏆"});renderPrideAdmin()}
function savePride(){document.querySelectorAll("[data-pride]").forEach(n=>data.pride[+n.dataset.i][n.dataset.pride]=n.value);save();alert("Мақтаныштар сақталды!")}
function renderAIAdmin(){el("aiAdmin").innerHTML=data.ai.map((x,i)=>`<div class="admin-item"><div class="row"><label>Атауы<input data-ai="name" data-i="${i}" value="${esc(x.name)}"></label><label>Түрі<input data-ai="role" data-i="${i}" value="${esc(x.role)}"></label></div><label>Сипаттама<textarea data-ai="text" data-i="${i}">${esc(x.text)}</textarea></label><label class="upload-box"><span class="upload-btn">📷 Фото таңдау</span><input type="file" accept="image/*" hidden onchange="replaceAIImage(this,${i})"></label><button class="btn danger" onclick="data.ai.splice(${i},1);renderAIAdmin()">Өшіру</button></div>`).join("")}
function addAI(){data.ai.push({name:"Жаңа ЖИ жұмысы",role:"ЖИ жұмысы",text:"Сипаттамасын енгізіңіз.",icon:"🤖"});renderAIAdmin()}
function replaceAIImage(input,i){const f=input.files[0];if(!f)return;data.ai[i].mediaPath=URL.createObjectURL(f);renderAIAdmin();save()}
function saveAI(){document.querySelectorAll("[data-ai]").forEach(n=>data.ai[+n.dataset.i][n.dataset.ai]=n.value);save();alert("ЖИ жұмыстары сақталды!")}
function previewVR(input){const f=input.files[0];if(!f)return;el("vrFileName").textContent=`${f.name} — ${(f.size/1024/1024).toFixed(1)} МБ`;el("vrAdminPreview").innerHTML=`<video src="${URL.createObjectURL(f)}" controls style="width:100%;max-height:260px;border-radius:12px"></video>`}
function saveVR(){data.vrTitle=el("fVrTitle").value;data.vrText=el("fVrText").value;data.vrPlaces=el("fVrPlaces").value.split(",").map(x=>x.trim()).filter(Boolean);const f=el("vrVideo").files[0];if(f)data.vrPath=URL.createObjectURL(f);save();alert("VR сақталды!")}
function resetSite(){if(confirm("Барлық енгізілген жергілікті өзгерістер өшіріліп, бастапқы онлайн деректер қалпына келеді ме?")){localStorage.removeItem(KEY);data=clone(defaults);render();fillForms()}}
function toggleMenu(){el("mainNav").classList.toggle("show")}
render();
