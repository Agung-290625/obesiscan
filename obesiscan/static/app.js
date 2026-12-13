const KAGGLE_URL="https://www.kaggle.com/"; // GANTI dengan link notebook Kaggle Anda
const YN=[["yes","Ya"],["no","Tidak"]],FRQ=[["no","Tidak pernah"],["Sometimes","Kadang-kadang"],["Frequently","Sering"],["Always","Selalu"]];
const G=["👤 Profil","🍽️ Kebiasaan Makan","🏃 Aktivitas & Gaya Hidup"];
const F=[[0,"Gender","Jenis kelamin","Jenis kelamin",[["Female","Perempuan"],["Male","Laki-laki"]]],[0,"Age","Usia (tahun)","Usia"],
[0,"family_history_with_overweight","Riwayat keluarga kelebihan berat badan?","Riwayat keluarga",YN],[0,"SMOKE","Merokok?","Merokok",YN],
[1,"FAVC","Sering makan makanan tinggi kalori?","Makanan tinggi kalori",YN],[1,"FCVC","Konsumsi sayur","Konsumsi sayur",[[1,"Jarang"],[2,"Kadang-kadang"],[3,"Selalu"]]],
[1,"NCP","Makan utama per hari","Jumlah makan utama",[[1,"1–2 kali"],[3,"3 kali"],[4,"Lebih dari 3 kali"]]],[1,"CAEC","Ngemil di antara waktu makan","Ngemil",FRQ],
[1,"CH2O","Minum air per hari","Minum air",[[1,"Kurang dari 1 liter"],[2,"1–2 liter"],[3,"Lebih dari 2 liter"]]],[1,"SCC","Memantau kalori harian?","Pantau kalori",YN],[1,"CALC","Konsumsi alkohol","Alkohol",FRQ],
[2,"FAF","Frekuensi aktivitas fisik","Aktivitas fisik",[[0,"Tidak pernah"],[1,"1–2 hari/minggu"],[2,"2–4 hari/minggu"],[3,"4–5 hari/minggu"]]],
[2,"TUE","Waktu pakai gawai per hari","Waktu gawai",[[0,"0–2 jam"],[1,"3–5 jam"],[2,"Lebih dari 5 jam"]]],
[2,"MTRANS","Transportasi utama","Transportasi",[["Public_Transportation","Transportasi umum"],["Walking","Jalan kaki"],["Bike","Sepeda"],["Motorbike","Sepeda motor"],["Automobile","Mobil"]]]];
const D={Insufficient_Weight:["Berat Badan Kurang","#3b82c4","🥣","Asupan energi mungkin kurang. Perhatikan gizi seimbang."],Normal_Weight:["Berat Badan Normal","#1f9d55","😄","Kebiasaan Anda mengarah ke berat badan ideal. Pertahankan!"],Overweight_Level_I:["Kelebihan Berat Badan I","#c9a100","🙂","Mulai atur pola makan dan tambah aktivitas fisik."],Overweight_Level_II:["Kelebihan Berat Badan II","#e08a00","😐","Perbaiki pola makan dan tingkatkan frekuensi olahraga."],Obesity_Type_I:["Obesitas Tipe I","#e0621d","⚠️","Disarankan konsultasi gizi dan rutin berolahraga."],Obesity_Type_II:["Obesitas Tipe II","#d13b3b","🚨","Risiko kesehatan meningkat, sebaiknya periksa ke tenaga kesehatan."],Obesity_Type_III:["Obesitas Tipe III","#a3195b","🏥","Risiko tinggi. Segera konsultasikan ke dokter."]};
const ORD=["Insufficient_Weight","Normal_Weight","Overweight_Level_I","Overweight_Level_II","Obesity_Type_I","Obesity_Type_II","Obesity_Type_III"];
const PR=[{Gender:"Female",Age:22,family_history_with_overweight:"no",SMOKE:"no",FAVC:"no",FCVC:3,NCP:3,CAEC:"Sometimes",CH2O:3,SCC:"yes",CALC:"no",FAF:3,TUE:0,MTRANS:"Walking"},
{Gender:"Male",Age:30,family_history_with_overweight:"yes",SMOKE:"no",FAVC:"yes",FCVC:2,NCP:3,CAEC:"Frequently",CH2O:2,SCC:"no",CALC:"Sometimes",FAF:1,TUE:1,MTRANS:"Public_Transportation"},
{Gender:"Male",Age:38,family_history_with_overweight:"yes",SMOKE:"no",FAVC:"yes",FCVC:1,NCP:4,CAEC:"Always",CH2O:1,SCC:"no",CALC:"Frequently",FAF:0,TUE:2,MTRANS:"Automobile"}];
const $=i=>document.getElementById(i);
$("form").innerHTML=G.map((g,gi)=>`<h3>${g}</h3><div class="grid">`+F.filter(f=>f[0]==gi).map(([,k,t,,o])=>`<div><label for="${k}">${t}</label>`+(o?`<select id="${k}">${o.map(([v,n])=>`<option value="${v}">${n}</option>`).join("")}</select>`:`<input id="${k}" type="number" min="14" max="80" value="25">`)+`</div>`).join("")+`</div>`).join("");
const setV=v=>{for(const k in v)$(k).value=v[k]},getV=()=>Object.fromEntries(F.map(f=>[f[1],$(f[1]).value]));
document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{setV(PR[b.dataset.p]);run()});
function infer(v){const x=M.cols.map(c=>{if(c in v)return +v[c];for(const k in v)if(c.startsWith(k+"_")&&c.slice(k.length+1)==String(v[k]))return 1;return 0});
let n=M.tree;const path=[];while(n.length==4){const l=x[n[0]]<=n[1];path.push([n[0],n[1],l]);n=l?n[2]:n[3]}return{c:M.cls[n[0]],p:n[1],path}}
function nm(c){for(const f of F){if(c==f[1])return f[3];if(c.startsWith(f[1]+"_")){const v=c.slice(f[1].length+1),o=(f[4]||[]).find(a=>String(a[0])==v);return f[3]+": "+(o?o[1]:v)}}return c}
const pct=x=>Math.round(x*100)+"%";
function tips(v){const t=[];if(v.FAF<=1)t.push("Tingkatkan aktivitas fisik hingga 3–4 hari per minggu.");if(v.FCVC==1)t.push("Tambah porsi sayur di setiap waktu makan.");if(v.CH2O==1)t.push("Minum air putih minimal 2 liter per hari.");if(v.FAVC=="yes")t.push("Kurangi makanan tinggi kalori dan gorengan.");if(v.CAEC=="Frequently"||v.CAEC=="Always")t.push("Ganti camilan dengan buah atau kacang tanpa gula.");if(v.TUE==2)t.push("Batasi waktu layar dan selingi dengan bergerak ringan.");if(v.MTRANS=="Automobile")t.push("Sesekali berjalan kaki atau bersepeda untuk jarak dekat.");if(v.CALC=="Frequently"||v.CALC=="Always")t.push("Kurangi konsumsi alkohol yang tinggi kalori.");if(v.SMOKE=="yes")t.push("Pertimbangkan berhenti merokok demi kesehatan jangka panjang.");
return t.length?t.slice(0,5):["Kebiasaan Anda sudah baik. Pertahankan pola makan seimbang dan aktif bergerak."]}
let H=[];try{H=JSON.parse(localStorage.getItem("obs")||"[]")}catch(e){}
function hist(){$("hs").style.display=H.length?"block":"none";$("hl").innerHTML=H.map(h=>`<li>${h}</li>`).join("")}
function run(){const v=getV(),a=+v.Age;const r=$("res");
if(!(a>=14&&a<=80)){r.style.cssText="display:block;--c:#d13b3b";$("re").textContent="";$("rl").textContent="Usia harus 14–80 tahun";$("rd").textContent="";["sc","pr","pa","tp"].forEach(i=>$(i).innerHTML="");return}
const o=infer(v),d=D[o.c];r.style.cssText=`display:block;--c:${d[1]}`;r.style.animation="none";r.offsetHeight;r.style.animation="";
$("re").textContent=d[2];$("re").style.fontSize="44px";$("rl").textContent=d[0];$("rd").textContent=d[3];
$("sc").innerHTML=ORD.map(c=>`<div class="${c==o.c?"on":""}" style="background:${D[c][1]}"></div>`).join("");
$("pr").innerHTML=ORD.map(c=>{const p=o.p[M.cls.indexOf(c)];return `<div class="bar"><em>${D[c][0]}</em><span class="t"><i style="width:${p*100}%;background:${D[c][1]}"></i></span><span>${pct(p)}</span></div>`}).join("");
$("pa").innerHTML=o.path.slice(0,7).map(([f,t,l])=>{const c=M.cols[f];return `<li>${t==.5&&/_/.test(c)&&F.some(z=>c.startsWith(z[1]+"_"))?nm(c)+(l?" → bukan":" → ya"):nm(c)+(l?" ≤ ":" > ")+t.toFixed(1)}</li>`}).join("");
$("tp").innerHTML=tips(v).map(t=>`<li>${t}</li>`).join("");
H=[new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})+" · "+d[2]+" "+d[0]+" (usia "+a+")",...H].slice(0,5);try{localStorage.setItem("obs",JSON.stringify(H))}catch(e){}hist();r.scrollIntoView({behavior:"smooth",block:"nearest"})}
$("go").onclick=run;$("rs").onclick=()=>{setV(PR[1]);$("Age").value=25;$("res").style.display="none"};
$("bc").onclick=()=>{const h=+$("bh").value/100,w=+$("bw").value;if(!(h>.5&&w>10)){$("bv").textContent="Isi tinggi dan berat dengan benar";$("bo").style.display="block";return}const b=w/h/h,k=b<18.5?"Berat kurang":b<25?"Normal":b<30?"Kelebihan berat badan":b<35?"Obesitas I":b<40?"Obesitas II":"Obesitas III";
$("bo").style.display="block";$("bv").textContent="BMI "+b.toFixed(1).replace(".",",")+" · "+k;$("mk").style.left=Math.min(98,Math.max(0,(b-10)/30*100))+"%"};
$("acc").textContent=(M.acc*100).toFixed(1)+"%";
$("f1").innerHTML=ORD.map(c=>{const r=M.rep[M.cls.indexOf(c)];return `<div class="bar"><em>${D[c][0]}</em><span class="t"><i style="width:${r[2]*100}%;background:${D[c][1]}"></i></span><span>${r[2].toFixed(2)}</span></div>`}).join("");
const mx=M.imp[0][1];$("im").innerHTML=M.imp.map(([k,v])=>`<div class="bar"><em>${nm(k)}</em><span class="t"><i style="width:${v/mx*100}%"></i></span><span>${(v*100).toFixed(1)}%</span></div>`).join("");
const ix=ORD.map(c=>M.cls.indexOf(c));
$("cm").innerHTML="<tr><th></th>"+ix.map(i=>`<th>${D[M.cls[i]][0].replace("Berat Badan ","BB ").replace("Kelebihan BB","Lebih")}</th>`).join("")+"</tr>"+ix.map(i=>{const s=M.cm[i].reduce((a,b)=>a+b,0);return `<tr><th>${D[M.cls[i]][0].replace("Berat Badan ","BB ")}</th>`+ix.map(j=>{const n=M.cm[i][j];return `<td style="background:rgba(22,160,93,${(n/s*.85).toFixed(2)})">${n}</td>`}).join("")+"</tr>"}).join("");
$("kg").href=KAGGLE_URL;
$("th").onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme=="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=d?"light":"dark"};
document.querySelectorAll("[data-n]").forEach(e=>{const T=+e.dataset.n;let s=0;const iv=setInterval(()=>{s+=Math.ceil(T/40);if(s>=T){s=T;clearInterval(iv)}e.textContent=s.toLocaleString("id-ID")},30)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.08});document.querySelectorAll("section").forEach(s=>io.observe(s));
setTimeout(()=>document.querySelectorAll("section").forEach(s=>s.classList.add("in")),1500);
setV(PR[1]);hist();
