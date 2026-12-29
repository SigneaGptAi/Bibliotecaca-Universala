const books = [
["Geneza","old"],["Exodul","old"],["Leviticul","old"],["Numeri","old"],["Deuteronomul","old"],["Iosua","old"],["Judecători","old"],["Rut","old"],["1 Samuel","old"],["2 Samuel","old"],["1 Regi","old"],["2 Regi","old"],["1 Cronici","old"],["2 Cronici","old"],["Ezra","old"],["Neemia","old"],["Estera","old"],["Iov","old"],["Psalmii","old"],["Proverbele","old"],["Eclesiastul","old"],["Cântarea Cântărilor","old"],["Isaia","old"],["Ieremia","old"],["Plângerile","old"],["Ezechiel","old"],["Daniel","old"],["Osea","old"],["Ioel","old"],["Amos","old"],["Obadia","old"],["Iona","old"],["Mica","old"],["Naum","old"],["Habacuc","old"],["Țefania","old"],["Hagai","old"],["Zaharia","old"],["Maleahi","old"],
["Matei","new"],["Marcu","new"],["Luca","new"],["Ioan","new"],["Faptele Apostolilor","new"],["Romani","new"],["1 Corinteni","new"],["2 Corinteni","new"],["Galateni","new"],["Efeseni","new"],["Filipeni","new"],["Coloseni","new"],["1 Tesaloniceni","new"],["2 Tesaloniceni","new"],["1 Timotei","new"],["2 Timotei","new"],["Tit","new"],["Filimon","new"],["Evrei","new"],["Iacov","new"],["1 Petru","new"],["2 Petru","new"],["1 Ioan","new"],["2 Ioan","new"],["3 Ioan","new"],["Iuda","new"],["Apocalipsa","new"]
];
const languageNames={ro:"Română",en:"English",it:"Italiano",zh:"中文",ru:"Русский",ar:"العربية",sw:"Kiswahili",yo:"Yorùbá",am:"አማርኛ",zu:"isiZulu",ha:"Hausa"};
let edition={}, currentBook=null, chapter=1;
const $=id=>document.getElementById(id);
function renderBooks(){
 const q=$("search").value.toLocaleLowerCase();
 const testament=$("testament").value;
 const visible=books.filter(([name,type])=>(testament==="all"||testament===type)&&name.toLocaleLowerCase().includes(q));
 $("book-count").textContent=visible.length+" cărți";
 $("books").innerHTML="";
 visible.forEach(([name])=>{const b=document.createElement("button");b.className="book"+(name===currentBook?" active":"");b.textContent=name;b.onclick=()=>selectBook(name);$("books").appendChild(b)});
}
function selectBook(name){currentBook=name;chapter=1;renderBooks();renderPassage()}
function getChapter(){
 const lang=$("language").value;
 return edition?.[lang]?.[currentBook]?.[chapter] || null;
}
function renderPassage(){
 if(!currentBook){return}
 $("section-label").textContent=languageNames[$("language").value]+" · "+(books.find(b=>b[0]===currentBook)?.[1]==="old"?"VECHIUL TESTAMENT":"Noul Testament").toUpperCase();
 $("chapter-title").textContent=currentBook+" · Capitolul "+chapter;
 const content=getChapter();const area=$("passage");area.innerHTML="";
 if(Array.isArray(content)){content.forEach((v,i)=>{const p=document.createElement("p");p.textContent=(i+1)+". "+v;area.appendChild(p)})}
 else {const p=document.createElement("p");p.className="notice";p.textContent="Textul pentru această carte, capitol și limbă nu este încă importat. Încarcă o ediție autorizată în formatul JSON exemplificat mai jos.";area.appendChild(p)}
}
$("language").onchange=renderPassage;$("testament").onchange=renderBooks;$("search").oninput=renderBooks;
$("prev").onclick=()=>{if(chapter>1){chapter--;renderPassage()}};
$("next").onclick=()=>{chapter++;renderPassage()};
$("speak").onclick=()=>{speechSynthesis.cancel();const text=$("passage").innerText;if(!text)return;const u=new SpeechSynthesisUtterance(text);u.lang=({ro:"ro-RO",en:"en-US",it:"it-IT",zh:"zh-CN",ru:"ru-RU",ar:"ar-SA",sw:"sw-KE",yo:"yo-NG",am:"am-ET",zu:"zu-ZA",ha:"ha-NG"})[$("language").value]||"en-US";speechSynthesis.speak(u)};
$("stop").onclick=()=>speechSynthesis.cancel();
const example={ro:{"Geneza":{"1":["La început, Dumnezeu a creat cerurile și pământul."]}}};
$("export").onclick=()=>{const blob=new Blob([JSON.stringify(example,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="exemplu-editie-biblica.json";a.click();URL.revokeObjectURL(a.href)};
$("edition-file").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const data=JSON.parse(await f.text());edition={...edition,...data};localStorage.setItem("kyrie-edition",JSON.stringify(edition));$("import-status").textContent="Ediție importată și salvată local. Selectează limba și cartea.";renderPassage()}catch(err){$("import-status").textContent="Fișier JSON invalid. Verifică structura și încearcă din nou."}};
try{edition=JSON.parse(localStorage.getItem("kyrie-edition")||"{}")}catch(e){edition={}}
renderBooks();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
