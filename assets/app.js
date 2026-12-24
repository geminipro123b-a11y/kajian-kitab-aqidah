(function(){"use strict";
const V=(document.currentScript.src.split("v=")[1]||"1");
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const isi=$("#isi"),esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const uPdf=p=>/^https/.test(p)?p:"https://drive.google.com/file/d/"+p+"/view";
const AD=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const W=["#5A3519","#1F5C4A","#6B2737","#2C4A6E","#7A5A16","#3E2C5A","#2F5D3A","#6E3B1E","#1E4E5C","#5C1F3A","#4A4A1A","#3A2A14","#2B3F7A"];
const I={rumah:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',buku:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',tema:'<path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"/>',cari:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
kiri:'<path d="m14.5 5-7 7 7 7"/>',kanan:'<path d="m9.5 5 7 7-7 7"/>',daftar:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',aa:'<path d="M3 18 8 6l5 12M4.7 14h6.6M15 18l3-7 3 7M16 15.8h4"/>',suara:'<path d="M4 10v4h3.5L12 18V6L7.500 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',stop:'<path d="M7 7h10v10H7z"/>',salin:'<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',tautan:'<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300"/>',pdf:'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>'};
const ik=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';
const ROSET='<svg class="roset" viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true"><path pathLength="1" style="--d:0.00s" d="M396.0 200.0L338.6 257.4L338.6 338.6L257.4 338.6L200.0 396.0L142.6 338.6L61.4 338.6L61.4 257.4L4.0 200.0L61.4 142.6L61.4 61.4L142.6 61.4L200.0 4.0L257.4 61.4L338.6 61.4L338.6 142.6z"/><path pathLength="1" style="--d:0.12s" d="M338.6 257.4L281.2 281.2L257.4 338.6L200.0 314.8L142.6 338.6L118.8 281.2L61.4 257.4L85.2 200.0L61.4 142.6L118.8 118.8L142.6 61.4L200.0 85.2L257.4 61.4L281.2 118.8L338.6 142.6L314.8 200.0z"/><path pathLength="1" style="--d:0.24s" d="M281.2 281.2L233.6 281.2L200.0 314.8L166.4 281.2L118.8 281.2L118.8 233.6L85.2 200.0L118.8 166.4L118.8 118.8L166.4 118.8L200.0 85.2L233.6 118.8L281.2 118.8L281.2 166.4L314.8 200.0L281.2 233.6z"/><path pathLength="1" style="--d:0.36s" d="M233.6 281.2L200.0 267.3L166.4 281.2L152.4 247.6L118.8 233.6L132.7 200.0L118.8 166.4L152.4 152.4L166.4 118.8L200.0 132.7L233.6 118.8L247.6 152.4L281.2 166.4L267.3 200.0L281.2 233.6L247.6 247.6z"/><path pathLength="1" style="--d:0.48s" d="M200.0 267.3L180.3 247.6L152.4 247.6L152.4 219.7L132.7 200.0L152.4 180.3L152.4 152.4L180.3 152.4L200.0 132.7L219.7 152.4L247.6 152.4L247.6 180.3L267.3 200.0L247.6 219.7L247.6 247.6L219.7 247.6z"/><path pathLength="1" style="--d:0.60s" d="M180.3 247.6L172.1 227.9L152.4 219.7L160.6 200.0L152.4 180.3L172.1 172.1L180.3 152.4L200.0 160.6L219.7 152.4L227.9 172.1L247.6 180.3L239.4 200.0L247.6 219.7L227.9 227.9L219.7 247.6L200.0 239.4z"/></svg>';
const LOGO='<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#4A2C17"/><g fill="none" stroke="#D9B45B" stroke-width="3.500"><rect x="17" y="17" width="30" height="30"/><rect x="17" y="17" width="30" height="30" transform="rotate(45 32 32)"/></g><circle cx="32" cy="32" r="5" fill="#D9B45B"/></svg>';
/* simpanan di peramban pembaca sendiri; tidak ada data yang dikirim */
const ls={g(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const SET=Object.assign({mode:"dua",fa:1.55,fi:1,tema:"",gaya:"kaca",nuansa:"cokelat",panjang:"lipat",catat:0},ls.g("kka_set",{}));
let SUDAH=ls.g("kka_sudah",{}),META=[],TEMA=null;const DB={};
const GLP=matchMedia("(prefers-color-scheme:dark)");GLP.addEventListener&&GLP.addEventListener("change",()=>terap());
function terap(){const r=document.documentElement;r.dataset.w=SET.tema||(GLP.matches?"gelap":"terang");r.dataset.g=SET.gaya;r.dataset.n=SET.nuansa;$("meta[name=theme-color]").content=getComputedStyle(r).getPropertyValue("--hero").trim();r.style.setProperty("--fa",SET.fa+"rem");r.style.setProperty("--fi",SET.fi+"rem");document.body.dataset.mode=SET.mode;ls.s("kka_set",SET)}
async function ambil(u){const r=await fetch(u);if(!r.ok)throw new Error(r.status);return r.json()}
function kitab(k){const m=META[k-1];return DB[k]||(DB[k]=ambil("data/K"+k+".json?v="+m.v).catch(e=>{delete DB[k];throw e}))}
let tT;function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>e.classList.remove("on"),2200)}

/* ---- kerangka ---- */
function bot(on){$("#bot").innerHTML=[["#/","rumah","الرَّئِيسِيَّةُ","Beranda"],["#/kitab","buku","الْكُتُبُ","Kitab"],["#/tema","tema","الْمَوَاضِيعُ","Tema"],["#/cari","cari","الْبَحْثُ","Cari"]].map((x,i)=>'<a href="'+x[0]+'"'+(on===i?' class="on" aria-current="page"':'')+'>'+ik(x[1])+'<span>'+x[3]+'</span><i lang="ar">'+x[2]+'</i></a>').join("")}
function top(on){$("#top").innerHTML='<div class="w"><a class="merek" href="#/">'+LOGO+'<span>Kajian Kitab Aqidah</span></a><nav aria-label="Menu">'+[["#/","Beranda"],["#/kitab","Kitab"],["#/tema","Tema"],["#/cari","Cari"]].map((x,i)=>'<a href="'+x[0]+'"'+(on===i?' class="on" aria-current="page"':'')+'>'+x[1]+'</a>').join("")+'</nav><button class="ib" data-aa aria-label="Pengaturan tampilan" style="margin-left:auto">'+ik("aa")+'</button></div>';if(innerWidth>760)$("#top [data-aa]").style.marginLeft="0"}
function topBaca(judul,sub,balik){$("#top").innerHTML='<div class="w"><a class="ib" href="'+balik+'" aria-label="Kembali ke daftar isi">'+ik("kiri")+'</a><div class="jd"><b>'+esc(judul)+'</b><small>'+esc(sub)+'</small></div><button class="ib" data-aa aria-label="Pengaturan tampilan">'+ik("aa")+'</button></div>'}
const kaki='<footer class="kaki"><div class="w"><p>Teks Arab disalin dari kitab cetak yang tercantum di halaman setiap kitab. Terjemahan Indonesia disusun dengan bantuan AI dan belum ditashih ulama. Untuk rujukan, cocokkan dengan kitab aslinya lewat tombol PDF.</p><p>Situs ini tidak meminta nama dan tidak mengumpulkan data pembaca.</p></div></footer>';
const umum=(j,k,s)=>{const b=/^(Teks kitab|Matan$|Matan & |Matan \(|Hadits \(takhrij|Catatan muhaqqiq)/.test(j)&&META[k-1].b.find(x=>x[0]===s);return b?b[2]:j};
const labelBab=(m,s)=>s==="0"?(m.w0||"Muqaddimah"):s===m.akhir?"Lampiran":m.lb+" "+s;
const persen=k=>{const m=META[k-1],n=m.b.filter(b=>SUDAH[k+"/"+b[0]]).length;return[n,m.b.length]};
function rak(){return'<ul class="rak">'+META.map(m=>{const[n,t]=persen(m.k);return'<li><a class="buku" href="#/k/'+m.k+'"><span class="pg" style="--c:'+W[m.k-1]+'" aria-hidden="true">'+AD(m.k)+'</span><span class="t"><span class="ar" lang="ar">'+esc(m.pa)+'</span><b class="i">'+esc(m.pi)+'</b><small>'+esc(m.ni.split(/[;(]/)[0])+'</small><small>'+(m.akhir?m.akhir-1:t)+' '+m.lb.toLowerCase()+(n?', '+n+' sudah dibaca':'')+'</small>'+(n?'<span class="bar" aria-hidden="true"><i style="width:'+Math.round(n/t*100)+'%"></i></span>':'')+'</span></a></li>'}).join("")+'</ul>'}
const formCari=q=>'<form class="cari" role="search"><input type="search" name="q" dir="auto" value="'+esc(q||"")+'" placeholder="Cari kata Arab atau Indonesia" aria-label="Kata yang dicari" enterkeyhint="search"><button>Cari</button></form>';

/* ---- halaman ---- */
async function beranda(){judul("");top(0);bot(0);
  const t=ls.g("kka_akhir",null),a=t&&META[t.k-1]&&META[t.k-1].b.find(b=>b[0]===t.b);
  isi.innerHTML='<div class="hero">'+ROSET+'<div class="w"><p class="ar" lang="ar">كُتُبُ الْعَقِيدَةِ</p><h1>Pelajari aqidah langsung dari kitabnya</h1><p class="s">Tiga belas kitab dengan teks Arab lengkap dan terjemahan Indonesia. Ketuk kata Arab mana pun untuk melihat artinya.</p>'+formCari()+'</div></div><div class="w">'+
   (a?'<a class="lanjut" href="#/k/'+t.k+'/'+t.b+'"><span><small>Lanjutkan membaca</small><b>'+esc(META[t.k-1].pi)+', '+labelBab(META[t.k-1],t.b)+'</b><small>'+esc(a[2])+'</small></span>'+ik("kanan")+'</a>':'')+
   '<section class="blok"><h2>Tiga belas kitab</h2>'+rak()+'</section><section class="blok" id="bt"><h2>Pelajari menurut tema</h2><div class="chips"></div></section></div>'+kaki;
  tema().then(T=>{const c=$("#bt .chips");if(c)c.innerHTML=T.map((x,i)=>[x,i]).filter(x=>x[1]>0).sort((p,q)=>q[0][2].length-p[0][2].length).slice(0,10).map(([x,i])=>'<a href="#/tema/'+i+'">'+esc(x[1])+'</a>').join("")+'<a href="#/tema"><b>Semua tema</b></a>'}).catch(()=>{const b=$("#bt");if(b)b.remove()})}
function halKitab(){judul("Kitab");top(1);bot(1);isi.innerHTML='<div class="w"><div class="kepala"><h1>Kitab</h1><p>Pilih satu kitab untuk melihat daftar isinya.</p></div>'+rak()+'</div>'+kaki}
function daftarIsi(m,kini){return'<ol class="di">'+m.b.map(b=>'<li><a href="#/k/'+m.k+'/'+b[0]+'" class="'+(SUDAH[m.k+"/"+b[0]]?"sd":"")+'"'+(kini===b[0]?' aria-current="page"':'')+'><span class="n">'+(b[0]==="0"?"•":b[0]===m.akhir?"+":b[0])+'</span><span class="t"><span class="ar" lang="ar">'+esc(b[1])+'</span><span class="i">'+esc(b[2])+'</span><small>'+(b[3]?'hlm. '+esc(b[3]):'')+(SUDAH[m.k+"/"+b[0]]?(b[3]?', ':'')+'sudah dibaca':'')+'</small></span></a></li>').join("")+'</ol>'}
function satuKitab(k){const m=META[k-1];if(!m)return salah();judul(m.pi);top(1);bot(1);
  const l=m.b.find(b=>!SUDAH[k+"/"+b[0]])||m.b[0],ada=persen(k)[0]>0;
  isi.innerHTML='<div class="w"><div class="kh"><span class="pg" style="--c:'+W[k-1]+'" aria-hidden="true">'+AD(k)+'</span><div><div class="ar" lang="ar">'+esc(m.ar)+'</div><h1>'+esc(m.id)+'</h1><p>'+esc(m.ni)+'</p></div></div><div class="baris"><a class="tb" href="#/k/'+k+'/'+l[0]+'">'+ik("buku")+(ada?"Lanjutkan: ":"Mulai dari ")+labelBab(m,l[0])+'</a></div>'+
  '<details class="k"><summary>Tentang kitab dan cetakannya</summary><div>'+m.pg.map(p=>'<p>'+esc(p)+'</p>').join("")+'<p>'+esc(m.ed)+'</p><p>'+m.pdf.map((p,i)=>'<a target="_blank" rel="noopener" href="'+uPdf(p)+'">Buka PDF kitab'+(m.pdf.length>1?' (berkas '+(i+1)+')':'')+'</a>').join("<br>")+'</p></div></details>'+
  '<section class="blok"><h2>Daftar isi</h2>'+daftarIsi(m)+'</section>'+(m.l.length?'<section class="blok"><h2>Lampiran kitab</h2><ol class="di">'+m.l.map(x=>'<li><a href="#/k/'+k+'/'+x[0]+'"><span class="n">+</span><span class="t"><span class="i">'+esc(x[1])+'</span><small>'+x[2]+' bagian</small></span></a></li>').join("")+'</ol></section>':'')+'</div>'+kaki}

/* ---- teks ---- */
function hias(t,ar,cat){let s=esc(t);
  s=s.replace(/\[((?:تتمة )?صفحة [٠-٩]+|ص [٠-٩]+|(?:Lanjutan )?hlm\. ?\d+)\]/g,(m,x)=>'<span class="hl">'+x.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/تتمة صفحة/,"lanjutan hlm.").replace(/صفحة|ص /,"hlm. ").replace(/\s+/g," ")+'</span>');
  if(ar)s=s.replace(/﴿[^﴾]*﴾/g,'<span class="ay">$&</span>');
  if(cat)s=s.replace(/\(([٠-٩]{1,2}|\d{1,2})\)/g,(m,n)=>{const v=n.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));return cat.has(v)?'<button class="fn" data-fn="'+v+'" aria-label="Catatan kaki '+v+'">'+m+'</button>':m});
  return s}
const angka=t=>{const m=/^(?:\[[^\]]+\] )?\(([٠-٩\d]{1,2})\)/.exec(t);return m?m[1].replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)):""};
const P=(a,ar,c)=>a.map(x=>'<p>'+hias(x,ar,c)+'</p>').join("");
function poin(p,i,m){const no=(p.n||[]).map(angka),cat=p.n&&p.m.length?new Set(no):null;
  const isiT=(p.m.length?'<div class="ar" lang="ar">'+P(p.m,1,cat)+'</div><div class="idn">'+P(p.i,0,cat)+'</div>':'<div class="ar" lang="ar">'+P(p.n,1)+'</div><div class="idn">'+P(p.z,0)+'</div>');
  const berkas=uPdf(m.pdf[p.u[0]]);
  return'<article class="poin'+(p.l?' l':'')+'" id="p'+(i+1)+'" data-i="'+i+'"><div class="ph"><span class="n">'+(i+1)+'</span><h2 class="pj">'+esc(p.j)+'</h2></div><div class="isi">'+isiT+'</div>'+
   (cat?'<details class="catat"'+(SET.catat?' open':'')+'><summary>Catatan kaki ('+p.n.length+')</summary><div class="ar" lang="ar">'+P(p.n,1)+'</div><div class="idn">'+P(p.z,0)+'</div></details>':'')+
   '<div class="alat"><button data-suara aria-label="Dengarkan teks Arab">'+ik("suara")+'<span>Dengar</span></button><button data-salin aria-label="Salin teks">'+ik("salin")+'<span>Salin</span></button><button data-tautan aria-label="Salin tautan ke bagian ini">'+ik("tautan")+'</button><a class="pdf" target="_blank" rel="noopener" href="'+berkas+'" title="Buka PDF, lalu tuju halaman '+p.u[1]+(m.pdf.length>1?' pada berkas '+(p.u[0]+1):'')+'">'+ik("pdf")+'<span>'+(/^hlm/.test(p.s)?esc(p.s.split(/[;,(]/)[0].trim()):'PDF')+'</span></a></div></article>'}
function lipat(r){$$(".isi",r).forEach(e=>{if(SET.panjang!=="lipat"||e.dataset.ok||e.classList.contains("lipat"))return;const mx=Math.max(620,innerHeight*.95);if(e.scrollHeight>mx*1.45){e.style.setProperty("--lp",Math.round(mx)+"px");e.classList.add("lipat");const b=document.createElement("button");b.className="bs";b.textContent="Baca selengkapnya";b.onclick=()=>{e.classList.remove("lipat");e.dataset.ok=1;b.remove()};e.after(b)}})}

/* ---- bacaan ---- */
let KINI=null;
async function baca(k,s,q){const m=META[k-1];if(!m)return salah();
  const lam=s[0]==="l",mb=(lam?m.l:m.b).find(b=>b[0]===s);if(!mb)return salah();
  const nama=lam?mb[1]:labelBab(m,s);judul(nama+" – "+m.pi);topBaca(m.pi,lam?"Lampiran: "+mb[1]:nama+(m.b.length>1&&s!=="0"&&s!==m.akhir?" dari "+(m.akhir?m.akhir-1:m.b[m.b.length-1][0]):""),"#/k/"+k);
  const ix=m.b.findIndex(b=>b[0]===s),pv=!lam&&m.b[ix-1],nx=!lam&&m.b[ix+1];
  $("#bot").innerHTML='<a '+(pv?'href="#/k/'+k+'/'+pv[0]+'"':'aria-disabled="true"')+'>'+ik("kiri")+'<span>Sebelumnya</span></a><button data-daftar>'+ik("daftar")+'<span>Daftar isi</span></button><button data-aa>'+ik("aa")+'<span>Tampilan</span></button><a '+(nx?'href="#/k/'+k+'/'+nx[0]+'"':'aria-disabled="true"')+'>'+ik("kanan")+'<span>Berikutnya</span></a>';
  if(!DB[k])isi.innerHTML='<p class="muat">Memuat '+esc(m.pi)+'…</p>';
  const D=await kitab(k);if(RUTE!==location.hash)return;
  const L=(lam?D.l:D.b).find(x=>x.s===s);KINI={k,s,L,D,m,lam};
  if(!lam)ls.s("kka_akhir",{k,b:s});
  const sisi='<aside class="sisi" aria-label="Daftar isi kitab"><h2>'+esc(m.pi)+'</h2>'+m.b.map(b=>'<a href="#/k/'+k+'/'+b[0]+'"'+(b[0]===s?' class="on" aria-current="page"':'')+'>'+(b[0]==="0"||b[0]===m.akhir?"":b[0]+". ")+esc(b[2])+'</a>').join("")+(m.l.length?'<h2>Lampiran</h2>'+m.l.map(b=>'<a href="#/k/'+k+'/'+b[0]+'"'+(b[0]===s?' class="on" aria-current="page"':'')+'>'+esc(b[1])+'</a>').join(""):'')+'</aside>';
  const pager=lam?'<div class="baris"><a class="tb g" href="#/k/'+k+'">Kembali ke daftar isi</a></div>':'<nav class="pager" aria-label="Pindah bab">'+(pv?'<a href="#/k/'+k+'/'+pv[0]+'"><small>Sebelumnya</small>'+esc(pv[2])+'</a>':'')+(nx?'<a class="r" href="#/k/'+k+'/'+nx[0]+'"><small>Berikutnya</small>'+esc(nx[2])+'</a>':'')+'</nav>';
  if(lam){isi.innerHTML='<div class="baca">'+sisi+'<div class="lamp"><div class="jb"><h1>'+esc(L.id)+'</h1><p>'+esc(m.pi)+'. Ketuk satu judul untuk membukanya.</p></div>'+L.p.map((p,i)=>'<details class="k" data-l="'+i+'"><summary>'+esc(p.j)+' <small>'+(/^hlm/.test(p.s)?esc(p.s):'')+'</small></summary><div></div></details>').join("")+pager+'</div></div>';
    $$("details[data-l]").forEach(d=>d.addEventListener("toggle",()=>{const b=$("div",d);if(d.open&&!b.innerHTML){const i=+d.dataset.l;b.innerHTML=poin(L.p[i],i,m);$(".ph",b).remove()}}));
    if(q.p){const d=$('details[data-l="'+(q.p-1)+'"]');if(d){d.open=true;setTimeout(()=>d.scrollIntoView(),60)}}
    naik();return}
  const T=[["baca","Baca"]];if(L.r||L.t.length||L.b.length)T.push(["ringkas","Ringkasan"]);if(L.v.length)T.push(["kata","Kosakata"]);if(L.k.length||L.q.length)T.push(["latih","Latihan"]);
  isi.innerHTML='<div class="baca">'+sisi+'<div><div class="jb"><div class="ar" lang="ar">'+esc(L.ar)+'</div><h1>'+esc(L.id)+'</h1><p>'+nama+(L.h?', hlm. '+esc(L.h):'')+'</p></div><div class="tabs" role="tablist">'+T.map((t,i)=>'<button role="tab" id="t-'+t[0]+'" aria-controls="pn" aria-selected="'+!i+'" data-tab="'+t[0]+'">'+t[1]+'</button>').join("")+'</div><div id="pn" role="tabpanel" aria-labelledby="t-baca"></div>'+pager+'</div></div>';
  tab("baca");const on=$(".sisi .on");if(on)on.parentNode.scrollTop=on.offsetTop-200;
  if(q.p){const e=$("#p"+q.p);if(e){e.classList.add("sorot");setTimeout(()=>e.scrollIntoView(),60);return}}
  naik()}
const naik=()=>scrollTo(0,0);
function tab(t){const{L,m}=KINI,e=$("#pn");$$("[data-tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===t));e.setAttribute("aria-labelledby","t-"+t);diam();
  if(t==="baca"){e.innerHTML=L.p.map((p,i)=>poin(p,i,m)).join("");lipat(e);if(document.fonts)document.fonts.ready.then(()=>lipat(e))}
  if(t==="ringkas")e.innerHTML=(L.r?'<div class="pan"><h2>Ringkasan</h2><p>'+esc(L.r)+'</p></div>':'')+(L.t.length?'<div class="pan"><h2>Poin penting</h2><div class="tw"><table>'+L.t.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join("")+'</tr>').join("")+'</table></div></div>':'')+(L.b.length?'<div class="pan"><h2>Faedah</h2><ul class="fd">'+L.b.map(b=>'<li>'+esc(b[0])+(b[1]==="S"?' <small>(disimpulkan, bukan teks kitab)</small>':'')+'</li>').join("")+'</ul></div>':'')+'<p class="muat" style="padding:0 10px 20px">Bagian ini susunan untuk belajar, bukan teks kitab.</p>';
  if(t==="kata"){let i=0,b=0;const kt=()=>{const v=L.v[i];$("#kt").innerHTML='<b lang="ar" dir="rtl">'+esc(v[0])+'</b>'+(b?'<span class="m" lang="ar" dir="rtl">'+esc(v[1])+'</span><strong>'+esc(v[2])+'</strong>':'<span>Ketuk untuk melihat arti</span>');$("#kn").textContent=(i+1)+" dari "+L.v.length};
    e.innerHTML='<div class="pan"><h2>Kartu hafalan</h2><button class="kt" id="kt" aria-live="polite"></button><div class="kv"><button class="ib" id="kp" aria-label="Kartu sebelumnya">'+ik("kiri")+'</button><span id="kn"></span><button class="ib" id="kl" aria-label="Kartu berikutnya">'+ik("kanan")+'</button></div></div><div class="pan"><h2>Daftar kosakata</h2><ul class="ks">'+L.v.map(v=>'<li><span>'+esc(v[2])+'</span><b lang="ar">'+esc(v[0])+'</b><span class="m" lang="ar">'+esc(v[1])+'</span></li>').join("")+'</ul></div>';
    $("#kt").onclick=()=>{b^=1;kt();const c=$("#kt");c.classList.remove("balik");void c.offsetWidth;c.classList.add("balik")};$("#kp").onclick=()=>{i=(i-1+L.v.length)%L.v.length;b=0;kt()};$("#kl").onclick=()=>{i=(i+1)%L.v.length;b=0;kt()};kt()}
  if(t==="latih"){let bn=0,jw=0;e.innerHTML=(L.k.length?'<div class="pan"><h2>Uji pemahaman</h2>'+L.k.map((q,n)=>{let o=q.length===3?q[1].map((x,j)=>[x,j===q[2]]):[["Benar",q[1]===1],["Salah",q[1]===0]];if(q.length===3)o=o.map(x=>[x,Math.random()]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);return'<div class="so"><p>'+(n+1)+'. '+esc(q[0])+'</p>'+o.map(x=>'<button class="op" data-b="'+(x[1]?1:0)+'"><span dir="auto">'+esc(x[0])+'</span></button>').join("")+'</div>'}).join("")+'<p class="skor" id="skor" aria-live="polite"></p></div>':'')+(L.q.length?'<div class="pan"><h2>Tanya jawab dari kitab</h2>'+L.q.map(q=>'<details class="k"><summary>'+esc(q[0])+'</summary><div>'+(q[1]?'<p class="ar" lang="ar" style="font-size:1.35rem">'+hias(q[1],1)+'</p>':'')+'<p>'+esc(q[2])+'</p></div></details>').join("")+'</div>':'');
    $$(".so",e).forEach(s=>$$(".op",s).forEach(o=>o.onclick=()=>{const ok=o.dataset.b==="1";jw++;if(ok)bn++;$$(".op",s).forEach(x=>{x.disabled=true;if(x.dataset.b==="1"){x.classList.add("b");x.insertAdjacentHTML("beforeend","<em>Jawaban benar</em>")}});if(!ok){o.classList.add("s");o.insertAdjacentHTML("beforeend","<em>Belum tepat</em>")}if(jw===L.k.length)$("#skor").textContent="Benar "+bn+" dari "+jw+"."}))}}

/* ---- tema ---- */
function tema(){return TEMA||(TEMA=ambil("data/tema.json?v="+V).catch(e=>{TEMA=null;throw e}))}
async function halTema(i){top(2);bot(2);const T=await tema();if(RUTE!==location.hash)return;
  if(i==null){judul("Tema");isi.innerHTML='<div class="w"><div class="kepala"><h1>Tema</h1><p>Satu tema dibahas di banyak kitab. Pilih tema untuk melihat semua pembahasannya.</p></div><div class="chips">'+T.map((t,j)=>'<a href="#/tema/'+j+'">'+esc(t[1])+' <small>'+t[2].length+'</small></a>').join("")+'</div></div>'+kaki;return}
  const t=T[i];if(!t)return salah();judul(t[1]);const g={};t[2].forEach(e=>(g[e[0]]=g[e[0]]||[]).push(e));
  isi.innerHTML='<div class="w" style="max-width:800px"><div class="kepala"><a href="#/tema">Semua tema</a><p class="ar" lang="ar" style="font-size:1.6rem;margin:.4rem 0 0;color:var(--utama)">'+esc(t[0])+'</p><h1>'+esc(t[1])+'</h1><p>'+t[2].length+' pembahasan di '+Object.keys(g).length+' kitab.</p></div>'+Object.keys(g).map((k,n)=>'<details class="k"'+(n?'':' open')+'><summary>'+esc(META[k-1].pi)+' ('+g[k].length+')</summary><div>'+g[k].map(e=>'<a class="hs" href="#/k/'+k+'/'+e[1]+'?p='+(e[2]+1)+'"><b>'+esc(umum(e[3],+k,e[1]))+'</b><small>'+labelBab(META[k-1],e[1])+(e[4]?', '+esc(e[4]):'')+'</small></a>').join("")+'</div></details>').join("")+'</div>'+kaki}

/* ---- cari ---- */
const polos=s=>s.replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u08f0-\u08f2]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[‘’'`ʼ“”]/g,"").toLowerCase();
/* cuplikan: cari posisi di teks asli dengan peta indeks */
function peta(s){let o="",m=[];for(let i=0;i<s.length;i++){const c=polos(s[i]);for(const x of c){o+=x;m.push(i)}}return[o,m]}
function cuplik(s,q){const[o,m]=peta(s),i=o.indexOf(q);if(i<0)return"";let a=Math.max(0,m[i]-70),b=Math.min(s.length,m[i+q.length-1]+110);while(a>0&&s[a-1]!==" ")a--;while(b<s.length&&s[b]!==" ")b++;let e=m[i+q.length-1]+1;while(e<s.length&&/[\u064b-\u065f\u0670\u06d6-\u06ed\u08f0-\u08f2]/.test(s[e]))e++;return(a?"… ":"")+esc(s.slice(a,m[i]))+"<mark>"+esc(s.slice(m[i],e))+"</mark>"+esc(s.slice(e,b))+(b<s.length?" …":"")}
async function halCari(q){top(3);bot(3);judul("Cari");const kata=(q.q||"").trim(),di=+q.k||0;
  isi.innerHTML='<div class="w" style="max-width:800px"><div class="kepala"><h1>Cari di semua kitab</h1><p>Harakat tidak perlu diketik. Contoh: الإيمان, tawakal, istighatsah.</p>'+formCari(kata)+'</div><div id="hasil" aria-live="polite"></div></div>'+kaki;
  if(!kata){if(innerWidth>760)$(".cari input").focus();return}
  const c=polos(kata),H=$("#hasil");if(c.length<2){H.innerHTML='<p>Ketik minimal dua huruf.</p>';return}
  const r=RUTE,per={},hs=[];let gagal=0,n=0;
  for(const m of META){H.innerHTML='<p class="muat" style="padding:20px">Mencari di kitab '+(++n)+' dari '+META.length+'…</p>';let D;try{D=await kitab(m.k)}catch(e){gagal++;continue}if(RUTE!==r)return;
    for(const L of D.b.concat(D.l))L.p.forEach((p,i)=>{if(!p._c)p._c=[p.m.join(" "),p.i.join(" "),(p.n||[]).join(" "),(p.z||[]).join(" ")].map(polos);const f=p._c.findIndex(x=>x.includes(c));if(f<0&&!polos(p.j).includes(c))return;per[m.k]=(per[m.k]||0)+1;if(!di||di===m.k)hs.push([m,L,i,p,f])})}
  let tampil=30;const tot=Object.values(per).reduce((a,b)=>a+b,0);
  const g=()=>{H.innerHTML=(gagal?'<p>'+gagal+' kitab gagal dimuat. Periksa internet lalu cari lagi.</p>':'')+(tot?'<p><b>'+tot+' bagian</b> memuat “'+esc(kata)+'”.</p><select class="pil" aria-label="Saring menurut kitab"><option value="0">Semua kitab ('+tot+')</option>'+META.filter(m=>per[m.k]).map(m=>'<option value="'+m.k+'"'+(di===m.k?" selected":"")+'>'+esc(m.pi)+' ('+per[m.k]+')</option>').join("")+'</select>':'<p>Tidak ditemukan. Coba kata lain, atau tulis kata dasarnya saja.</p>')+
    hs.slice(0,tampil).map(([m,L,i,p,f])=>{const s=f<0?"":[p.m,p.i,p.n,p.z][f].join(" ");return'<a class="hs" href="#/k/'+m.k+'/'+L.s+'?p='+(i+1)+'"><small>'+esc(m.pi)+', '+(L.lam?esc(L.id):labelBab(m,L.s))+(f>1?', catatan kaki':'')+'</small><b>'+esc(umum(p.j,m.k,L.s))+'</b>'+(f<0?'':f%2?'<p>'+cuplik(s,c)+'</p>':'<div class="ar" lang="ar">'+cuplik(s,c)+'</div>')+'</a>'}).join("")+(hs.length>tampil?'<button class="bs" id="lg">Tampilkan lagi ('+(hs.length-tampil)+')</button>':'');
    const lg=$("#lg");if(lg)lg.onclick=()=>{tampil+=30;g()};const s=$("#hasil select");if(s)s.onchange=()=>{location.hash="#/cari?q="+encodeURIComponent(kata)+(+s.value?"&k="+s.value:"")}};g()}

/* ---- makna kata ---- */
const SUF=["هما","هم","هن","ها","كم","كما","كن","نا","ه","ك","ي","ني"],END=["ون","ين","ات","ان","ة","ية","تم","وا","تا","ت"];
function inti(b){if(b.length>3&&"وف".includes(b[0]))b=b.slice(1);const m=/^(ب|ل|ك)?ال(.+)/.exec(b);if(m&&m[2].length>=2)b=m[2];else if(b.startsWith("لل")&&b.length>4)b=b.slice(2);return b}
function calon(b){const c=[b];if(b.length>3&&"وفبلك".includes(b[0]))c.push(b.slice(1));if(b.length>4&&"وف".includes(b[0])&&"بلك".includes(b[1]))c.push(b.slice(2));if(b.startsWith("ال")&&b.length>3)c.push(b.slice(2));c.push(inti(b));const o=c.slice();c.forEach(x=>{SUF.forEach(s=>{if(x.endsWith(s)&&x.length-s.length>=2){const y=x.slice(0,-s.length);o.push(y);if(y.endsWith("ت"))o.push(y.slice(0,-1)+"ة");if(y.endsWith("و"))o.push(y.slice(0,-1))}});END.forEach(e=>{if(x.endsWith(e)&&x.length-e.length>=3)o.push(x.slice(0,-e.length))});if(x.startsWith("ال"))o.push(x.slice(2))});if(b.length>4&&"سأنيت".includes(b[0]))o.push(b.slice(1));return o}
function kataDi(x,y){let n,o;if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(!p)return;n=p.offsetNode;o=p.offset}else if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);if(!r)return;n=r.startContainer;o=r.startOffset}if(!n||n.nodeType!==3)return;
  const t=n.data,h=/[\u0621-\u065f\u0670\u0671\u06d6-\u06ed\u08f0-\u08f2]/;let a=o,b=o;while(a>0&&h.test(t[a-1]))a--;while(b<t.length&&h.test(t[b]))b++;if(a===b)return;const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);const q=r.getBoundingClientRect();if(x<q.left-14||x>q.right+14||y<q.top-14||y>q.bottom+14)return;return t.slice(a,b)}
function makna(w){const o=w.replace(/ٱ/g,"ا"),bs=[o.replace(/وٰ/g,"ا").replace(/ىٰ/g,"ى").replace(/ـ?ٰ/g,"ا"),o,o.replace(/\u0654/g,"ئ")].map(x=>x.replace(/[^\u0621-\u063a\u0641-\u064a]/g,""));if(bs[1].length<2)return;if(/(?:[\u064b\u08f0]\u0651?ا|ا[\u064b\u08f0])$/.test(w))bs.push(bs[1].slice(0,-1));let d;L:for(const b of bs)for(const c of calon(b))if(KINI.D.d[c]){d=KINI.D.d[c];break L}
  lembar('<h2 class="ar" id="sheetT" lang="ar">'+esc(w)+'</h2>',d?'<p class="arti">'+esc(d[1])+'</p><p class="ar" lang="ar">'+esc(d[0])+'</p><p style="color:var(--lembut);font-size:.88rem">Arti umum kata. Makna dalam kalimat bisa berbeda, lihat terjemahannya.</p>':'<p>Kata ini belum ada di kamus. Lihat terjemahan di bawah teks.</p>')}

/* ---- lembar & pengaturan ---- */
let FOK;function lembar(j,b){const s=$("#sheet");if(s.hidden)FOK=document.activeElement;s.innerHTML='<div class="sh">'+j+'<button class="ib" data-tutup aria-label="Tutup">'+ik("x")+'</button></div>'+b;s.hidden=false;$("#sheetBg").hidden=false;s.scrollTop=0;$("[data-tutup]",s).focus({preventScroll:true})}
function tutup(){if($("#sheet").hidden)return;$("#sheet").hidden=true;$("#sheet").classList.remove("diam");$("#sheetBg").hidden=true;if(FOK&&FOK.isConnected)FOK.focus({preventScroll:true})}
const seg=(k,o)=>'<div class="seg">'+o.map(x=>'<button data-set="'+k+'" data-v="'+x[0]+'" aria-pressed="'+(String(SET[k])===String(x[0]))+'">'+x[1]+'</button>').join("")+'</div>';
const GAYA=[["kaca","Kaca"],["naskah","Naskah"],["polos","Polos"]],NU=[["cokelat","Cokelat","#6B4423","#D9B45B"],["hijau","Hijau","#1A5E44","#D9B45B"],["biru","Biru","#254C82","#DDBB6A"]];
function atur(){lembar('<h2 id="sheetT">Tampilan</h2>','<div class="at"><span>Gaya</span><div class="gy">'+GAYA.map(x=>'<button class="'+x[0]+'" data-set="gaya" data-v="'+x[0]+'" aria-pressed="'+(SET.gaya===x[0])+'"><i aria-hidden="true"></i>'+x[1]+'</button>').join("")+'</div></div><div class="at"><span>Nuansa</span><div class="gy">'+NU.map(x=>'<button class="wn" data-set="nuansa" data-v="'+x[0]+'" aria-pressed="'+(SET.nuansa===x[0])+'"><span style="background:'+x[2]+';--gg:'+x[3]+'"></span>'+x[1]+'</button>').join("")+'</div></div><div class="at"><span>Terang atau gelap</span>'+seg("tema",[["","Otomatis"],["terang","Terang"],["gelap","Gelap"]])+'</div><div class="at"><span>Bahasa</span>'+seg("mode",[["dua","Arab + Indonesia"],["ar","Arab"],["id","Indonesia"]])+'</div><div class="at"><span id="la">Ukuran huruf Arab</span><input type="range" min="1.2" max="2.6" step=".05" value="'+SET.fa+'" data-r="fa" aria-labelledby="la"><p class="ar contoh" lang="ar" style="margin:0">الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ</p></div><div class="at"><span id="li">Ukuran huruf Indonesia</span><input type="range" min=".9" max="1.5" step=".05" value="'+SET.fi+'" data-r="fi" aria-labelledby="li"></div><div class="at"><span>Teks panjang</span>'+seg("panjang",[["lipat","Dilipat"],["penuh","Tampil penuh"]])+'</div><div class="at"><span>Catatan kaki</span>'+seg("catat",[[0,"Tertutup"],[1,"Selalu terbuka"]])+'</div>')}

/* ---- suara ---- */
let SU=null;function diam(){if("speechSynthesis"in window)speechSynthesis.cancel();if(SU){SU.classList.remove("on");SU.innerHTML=ik("suara")+"<span>Dengar</span>";SU=null}}
function suara(b,p){if(SU===b)return diam();diam();if(!("speechSynthesis"in window))return toast("Peramban ini tidak mendukung suara.");
  const vs=speechSynthesis.getVoices(),v=vs.find(x=>/^ar/i.test(x.lang));if(vs.length&&!v)return toast("Perangkat ini belum memiliki suara bahasa Arab.");
  SU=b;b.classList.add("on");b.innerHTML=ik("stop")+"<span>Berhenti</span>";
  const pt=(p.m.length?p.m:p.n).flatMap(t=>t.replace(/\([٠-٩]{1,2}\)|\[[^\]]*\]/g," ").match(/.{1,180}(?:[\s.،؛]|$)/g)||[]);pt.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang=v?v.lang:"ar-SA";if(v)u.voice=v;u.rate=.85;if(i===pt.length-1)u.onend=()=>{if(SU===b)diam()};speechSynthesis.speak(u)})}
async function salin(t,p){try{await navigator.clipboard.writeText(t);toast(p)}catch(e){toast("Tidak bisa menyalin di peramban ini.")}}

/* ---- kejadian ---- */
document.addEventListener("click",e=>{const t=e.target,c=s=>t.closest(s);let b;
  if(t.id==="sheetBg"||c("[data-tutup]"))return tutup();
  if(c("[data-aa]"))return atur();
  if(b=c("[data-set]")){const k=b.dataset.set,v=b.dataset.v;SET[k]=k==="catat"?+v:v;terap();const sh=$("#sheet"),st=sh.scrollTop;sh.classList.add("diam");atur();sh.scrollTop=st;const fk=$$("[data-set]",sh).find(x=>x.dataset.set===k&&x.dataset.v===String(v));if(fk)fk.focus({preventScroll:true});if(KINI&&$("[data-tab=baca][aria-selected=true]")&&(k==="panjang"||k==="catat")){const y=scrollY;tab("baca");scrollTo(0,y)}return}
  if(c("[data-daftar]")&&KINI){lembar('<h2 id="sheetT">'+esc(KINI.m.pi)+'</h2>',daftarIsi(KINI.m,KINI.s));const a=$("#sheet [aria-current]");if(a)a.scrollIntoView({block:"center"});return}
  if(c("#sheet a[href^='#/']"))return tutup();
  if(b=c("[data-tab]")){tab(b.dataset.tab);return}
  const a=c(".poin");if(a&&KINI){const p=KINI.L.p[+a.dataset.i];
    if(b=c("[data-fn]")){const n=b.dataset.fn,ada=p.n.map((x,i)=>[angka(x),i]).filter(x=>x[0]===n);if(ada.length===1){const i=ada[0][1],z=p.z.find(x=>angka(x)===n);return lembar('<h2 id="sheetT">Catatan kaki '+n+'</h2>','<div class="ar" lang="ar"><p>'+hias(p.n[i],1)+'</p></div>'+(z?'<p>'+hias(z,0)+'</p>':''))}const d=$(".catat",a);d.open=true;d.scrollIntoView({block:"center"});return}
    if(b=c("[data-suara]"))return suara(b,p);
    if(c("[data-salin]"))return salin([p.m.join("\n")||p.n.join("\n"),p.i.join("\n")||p.z.join("\n"),KINI.m.pi+", "+p.s].join("\n\n"),"Teks dan terjemahan disalin");
    if(c("[data-tautan]"))return salin(location.href.split("#")[0]+"#/k/"+KINI.k+"/"+KINI.s+"?p="+(+a.dataset.i+1),"Tautan disalin");
    if(c(".ar")&&!String(getSelection())){const w=kataDi(e.clientX,e.clientY);if(w)makna(w)}}});
document.addEventListener("input",e=>{const r=e.target.dataset.r;if(r){SET[r]=+e.target.value;terap()}});
document.addEventListener("submit",e=>{if(e.target.matches(".cari")){e.preventDefault();const q=e.target.q.value.trim(),h="#/cari?q="+encodeURIComponent(q);if(location.hash===h)rute();else location.hash=h}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")tutup();if(e.key==="Tab"&&!$("#sheet").hidden){const f=$$("button,a[href],input,summary",$("#sheet")),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
if(matchMedia("(hover:hover)").matches)document.addEventListener("pointermove",e=>{const c=SET.gaya==="kaca"&&e.target.closest&&e.target.closest(".buku");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}},{passive:true});
let yL=0;addEventListener("scroll",()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight,rd=KINI&&/^#\/k\/\d+\/\w/.test(location.hash);$("#top").classList.toggle("naik",!!rd&&y>yL&&y>140&&h-y>60);yL=y;$("#prog").style.width=rd&&h>0?Math.min(100,y/h*100)+"%":"0";
  if(rd&&!KINI.lam&&$("[data-tab=baca][aria-selected=true]")){const p=$(".poin:last-of-type");if(p&&p.getBoundingClientRect().bottom<innerHeight+80){const k=KINI.k+"/"+KINI.s;if(!SUDAH[k]){SUDAH[k]=1;ls.s("kka_sudah",SUDAH)}}}},{passive:true});
function judul(t){document.title=(t?t+" | ":"")+"Kajian Kitab Aqidah"}
function salah(){judul("Tidak ditemukan");top(-1);bot(-1);isi.innerHTML='<div class="muat"><p>Halaman ini tidak ada.</p><a class="tb" href="#/">Ke beranda</a></div>'}
let RUTE="";async function rute(){RUTE=location.hash;KINI=null;diam();tutup();$("#top").classList.remove("naik");$("#prog").style.width=0;
  const[h,qs]=(location.hash.slice(1)||"/").split("?"),q=Object.fromEntries(new URLSearchParams(qs||"")),s=h.split("/").filter(Boolean);
  try{if(!META.length)META=await ambil("data/meta.json?v="+V);
    if(!s.length){naik();await beranda()}else if(s[0]==="kitab"){naik();halKitab()}else if(s[0]==="k"&&s[2])await baca(+s[1],s[2],q);else if(s[0]==="k"){naik();satuKitab(+s[1])}else if(s[0]==="tema"){naik();await halTema(s[1])}else if(s[0]==="cari"){naik();await halCari(q)}else salah();
  }catch(e){console.error(e);isi.innerHTML='<div class="muat"><p>Gagal memuat. Periksa sambungan internet.</p><button class="tb" id="ulang">Coba lagi</button></div>';$("#ulang").onclick=rute}}
isi.classList.add("masuk");addEventListener("hashchange",rute);terap();rute();
})();
