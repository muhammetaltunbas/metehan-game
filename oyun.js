"use strict";
const W = 960, H = 540, ZEMIN = 430;
const cv = document.getElementById("c"), g = cv.getContext("2d");
let olcek = 1;
function boyutla() {
  const s = document.getElementById("sahne"), k = Math.min(s.clientWidth / W, s.clientHeight / H), d = devicePixelRatio || 1;
  cv.style.width = W * k + "px"; cv.style.height = H * k + "px";
  cv.width = Math.round(W * k * d); cv.height = Math.round(H * k * d);
  olcek = cv.width / W;
}
addEventListener("resize", boyutla); new ResizeObserver(boyutla).observe(document.getElementById("sahne")); boyutla(); // sahne: çentik ve tarayıcı çubukları dışında kalan alan

// ---------- Bölümler ----------
// d: düz yol, b: çukur, h: ortası platformlu çukur, p: platformlar, m: canavar, M: 2 soruluk canavar, B: dev canavar
// f: düşen kayalar, v: ateş toplu çukur, T...t: T-Rex kovalamacası, L: lazer geçidi, o: kara delik, z: turbo, y: yay
// j: denizanası, s: köpekbalığı, r: resif geçidi, c: çöken platformlar, a: anahtar ve kapı, K: Balkabağı Kralı
// k: yürüyen kirpi, H: hareketli platformlu çukur, q: iki basamaklı geniş çukur
const BOLUMLER = [
  { ad: "Yeşil Orman",  harita: "dmpbmdkmpbmhdmp",     gok: ["#8fdcff", "#e4f9ff"], tepe: ["#a5dba0", "#74c27a"], cim: "#4caf50", toprak: "#9a6b43", sus: ["🌳", "🌷", "🍄"] },
  { ad: "Güneşli Sahil", harita: "dbmkphmdHbmkpmbhmd",    gok: ["#5cc8f5", "#fff1c9"], tepe: ["#7fd6e8", "#45b5d3"], cim: "#f6d77c", toprak: "#d9a95b", sus: ["🌴", "🐚", "🦀"] },
  { ad: "Kristal Mağara", harita: "pmkbHMdqkmpbMhkHmd",   gok: ["#372a63", "#7a5fb0"], tepe: ["#5a478f", "#483878"], cim: "#9b7fe0", toprak: "#4d3a80", sus: ["💎", "🔮", "🍄"] },
  { ad: "Karlı Dağ",    harita: "bmqkHMpkbmdHqMkhmpM",   gok: ["#9cc9f0", "#f2f9ff"], tepe: ["#d3e6f7", "#b2d1ec"], cim: "#ffffff", toprak: "#86a9c9", sus: ["🌲", "⛄", "🌲"] },
  { ad: "Canavar Kalesi", harita: "dMkHqmpbMkhHmkqMpbkB", gok: ["#4b2354", "#f08a5d"], tepe: ["#7b3b63", "#5c2a50"], cim: "#c2596b", toprak: "#5b2f45", sus: ["🏰", "🔥", "🌵"] },
  // 2. Dünya
  { ad: "Denizaltı", su: true, harita: "djmrsMjrsmrjMsrjB", gok: ["#1291c4", "#0b3d74"], tepe: ["#1479ab", "#0e5c8f"], cim: "#e8cf8e", toprak: "#a98a55", sus: ["🪸", "🌿", "🐚"] },
  { ad: "Balkabağı Tarlası", bal: true, harita: "dMkcmaqMkHcMakmkK", gok: ["#2b1b4d", "#d9682b"], tepe: ["#5a2f5e", "#40224a"], cim: "#7a9440", toprak: "#4f3524", sus: ["🌾", "🍂", "🌾"], kralAd: "Balkabağı Kralı" },
  { ad: "Dinozor Vadisi", canavar: "dino", yuru: "🦖", harita: "dMkfbmTdbfkbtMvHmcfMK", gok: ["#ffb35c", "#ffe9b8"], tepe: ["#c9703f", "#8f4a2c"], cim: "#6f9e3f", toprak: "#6b4226", sus: ["🌴", "🌋", "🌿"], kralAd: "T-Rex" },
  { ad: "Uzay", su: true, uzay: true, canavar: "uzayli", harita: "djMLsorMjLmsoMrLjsMK", gok: ["#070b2b", "#2b1a5e"], tepe: ["#4a4478", "#35305c"], cim: "#b9b6d3", toprak: "#77739a", sus: ["🪐", "🛰️", "🔭"], kralAd: "Uzaylı Kral" },
  { ad: "Hız Pisti", hizli: true, canavar: "kirpi", harita: "dzkMbyzqmkzbMHyzkMcmzbqMK", gok: ["#38c6f4", "#d5f7c9"], tepe: ["#58cf8d", "#2fae74"], cim: "#ffd43b", toprak: "#d9480f", sus: ["🏁", "🚦", "🌴"], kralAd: "Şimşek Kirpi" },
];
const ESYA = [{ isim: "Okul Çantası", resim: "🎒", gorev: "Okul çantasını geri al!" }, { isim: "Okul Zili", resim: "🔔", gorev: "Okul zilini geri al!" },
  { isim: "Boya Kutusu", resim: "🎨", gorev: "Boya kutusunu geri al!" }, { isim: "Dünya Küresi", resim: "🌍", gorev: "Dünya küresini geri al!" }, { isim: "Okul Kupası", resim: "🏆", gorev: "Şimşek Kirpi'yi geç!" }];
const odul = i => i < 5 ? AYARLAR.arkadaslar[i] : ESYA[i - 5];
const GUC = [
  { ad: "Süper zıplama", ac: ["Daha yükseğe zıplar,", "suda hızlı yüzersin"] }, { ad: "Mıknatıs", ac: ["Çilekleri uzaktan", "kendine çeker"] },
  { ad: "Kalkan", ac: ["3 kez çarpmadan", "korur"] }, { ad: "Zekâ", ac: ["T tuşu: yanlış bir", "şıkkı siler (3 kez)"] }, { ad: "Çifte çilek", ac: ["Topladığın çilekler", "2 kat sayılır"] },
];
// Metehan'ın kendi çizimleri
const resim = ad => { const i = new Image(); i.src = "resimler/" + ad + ".png"; return i; };
const BALKABAGI = resim("balkabagi"), KILIC = resim("kilic");
const hazir = i => i.complete && i.naturalWidth > 0;
const CANAVAR_RENK = ["#ff7b7b", "#b57bff", "#ffa94d", "#4dc4c4", "#ff7bc0"];

// ---------- Oyuncular ve kayıt ----------
const TURLER = ["topla", "cikar", "carp", "bol", "eksik", "islem", "oruntu"], EN_COK = 6;
const KABUK = [["#b5713a", "#7c4a22", "#dba05e"], ["#3b82c4", "#1f4e7d", "#8cc3f0"], ["#c2557f", "#7d2d4d", "#f0a3bf"], ["#7a58c1", "#472e7d", "#b9a0ec"], ["#d9822b", "#8f4e10", "#ffc078"], ["#2b9a8a", "#13594f", "#7fd6c9"]];
const ALTIN = ["#fcc419", "#b07a00", "#fff3bf"]; // 10 bölümü de bitirenin ödülü
const oku = a => { try { return JSON.parse(localStorage.getItem(a)); } catch (e) { return null; } };
const yaz = (a, v) => { try { localStorage.setItem(a, JSON.stringify(v)); return true; } catch (e) { return false; } };
const yeniId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const isimDuzelt = t => String(t || "").replace(/\s+/g, " ").trim().slice(0, 12);
const yeniKayit = () => ({ surum: 3, acik: 0, puan: BOLUMLER.map(() => 0), zorluk: 1, ses: true, cilek: 0, alinan: [], takili: [0, 0, 0, 0], yoldas: 0, yanlislar: [], ist: {}, son: {}, enSeri: 0 });
function duzelt(h) { // eski, eksik ya da bozuk kaydı güvenli hale getirir
  const k = yeniKayit(); if (!h || typeof h !== "object") return k;
  const say = (v, a, b, yok = a) => Number.isFinite(v) ? Math.max(a, Math.min(b, Math.floor(v))) : yok, dizi = d => Array.isArray(d) ? d : [];
  k.acik = say(h.acik, 0, BOLUMLER.length); k.puan = k.puan.map((_, i) => say(dizi(h.puan)[i], 0, 3)); k.ses = h.ses !== false;
  k.zorluk = h.surum >= 2 ? say(h.zorluk, 0, 3, 1) : 1; if (!(h.surum >= 3) && !h.usta && k.acik >= 5) k.zorluk = Math.min(3, k.zorluk + 1);
  k.cilek = say(h.cilek, 0, 1e6); k.yoldas = say(h.yoldas, 0, 4); k.enSeri = say(h.enSeri, 0, 1e6);
  k.alinan = dizi(h.alinan).filter(a => /^[0-3]-[1-4]$/.test(a)); k.takili = k.takili.map((_, i) => { const j = dizi(h.takili)[i]; return k.alinan.includes(i + "-" + j) ? j : 0; });
  k.yanlislar = dizi(h.yanlislar).filter(y => y && typeof y.m === "string" && Number.isFinite(y.c) && TURLER.includes(y.tur)).slice(-30);
  for (const t of TURLER) {
    const a = dizi((h.ist || {})[t]), b = dizi((h.son || {})[t]);
    if (a.length) k.ist[t] = [say(a[0], 0, 1e6), say(a[1], 0, 1e6)]; if (b.length) k.son[t] = b.slice(-10).map(v => v ? 1 : 0);
  }
  return k;
}
const kayitAdi = id => "kaplumbaga-" + id;
let prof = oku("kaplumbaga-oyuncular"), kayit;
if (!prof || !Array.isArray(prof.liste) || !prof.liste.length) { // ilk açılış: eski tek kişilik kayıt ilk oyuncuya taşınır
  const id = yeniId(); prof = { aktif: id, liste: [{ id, isim: isimDuzelt(AYARLAR.kahraman) || "Metehan", renk: 0 }] };
  yaz(kayitAdi(id), duzelt(oku("kaplumbaga"))); yaz("kaplumbaga-oyuncular", prof);
}
const aktif = () => prof.liste.find(p => p.id === prof.aktif) || prof.liste[0];
kayit = duzelt(oku(kayitAdi(aktif().id)));
function kaydet() { yaz(kayitAdi(aktif().id), kayit); }

let profListe = [], profSec = 0, profMesaj = "", onay = null;
const el = id => document.getElementById(id);
function profileGit(m = "") {
  profListe = prof.liste.map(p => ({ p, k: duzelt(oku(kayitAdi(p.id))) })); profSec = prof.liste.indexOf(aktif()); profMesaj = m; durum = "profil";
}
function oyuncuSec(i) {
  if (i >= prof.liste.length) { isimSor(); return; }
  prof.aktif = prof.liste[i].id; yaz("kaplumbaga-oyuncular", prof); kayit = duzelt(oku(kayitAdi(prof.aktif))); sonSoru = ""; durum = "baslik";
}
function isimSor() { if (prof.liste.length >= EN_COK) return; el("isimKutu").hidden = false; el("isim").value = ""; el("isim").focus(); }
el("isimKutu").addEventListener("submit", e => {
  e.preventDefault(); const isim = isimDuzelt(el("isim").value); if (!isim) { el("isim").focus(); return; }
  const id = yeniId(); prof.liste.push({ id, isim, renk: prof.liste.length % KABUK.length }); yaz(kayitAdi(id), yeniKayit());
  el("isimKutu").hidden = true; el("isim").blur();
  if (durum === "ikili") { yaz("kaplumbaga-oyuncular", prof); ikiliBasla(id); } else oyuncuSec(prof.liste.length - 1);
});
el("isimVazgec").addEventListener("click", () => { el("isimKutu").hidden = true; });
// Sıfırlanan ya da silinen son oyuncu saklanır, yanlışlıkla basılırsa geri alınabilir
function sifirla() {
  const p = aktif();
  onay = { baslik: `${p.isim} sıfırlansın mı?`, satir: ["Bölümler, çilekler, kıyafetler ve karne silinir.", "Diğer oyunculara bir şey olmaz."], evet: "Evet, sıfırla", is: () => {
    yaz("kaplumbaga-cop", { p, k: kayit }); const s = kayit.ses; kayit = yeniKayit(); kayit.ses = s; kaydet(); profileGit(`${p.isim} baştan başlıyor!`);
  } };
}
function oyuncuSil() {
  const p = aktif(); if (prof.liste.length < 2) { profMesaj = "Tek oyuncu silinemez, Sıfırla'yı kullan."; return; }
  onay = { baslik: `${p.isim} silinsin mi?`, satir: ["Bu oyuncu ve bütün ilerlemesi silinir."], evet: "Evet, sil", is: () => {
    yaz("kaplumbaga-cop", { p, k: kayit }); prof.liste = prof.liste.filter(q => q !== p); try { localStorage.removeItem(kayitAdi(p.id)); } catch (e) {}
    oyuncuSec(0); profileGit(`${p.isim} silindi.`);
  } };
}
function geriAl() {
  const c = oku("kaplumbaga-cop"); if (!c || !c.p) return;
  if (!prof.liste.some(q => q.id === c.p.id)) { if (prof.liste.length >= EN_COK) { profMesaj = "Yer yok, önce bir oyuncu sil."; return; } prof.liste.push(c.p); }
  yaz(kayitAdi(c.p.id), duzelt(c.k)); try { localStorage.removeItem("kaplumbaga-cop"); } catch (e) {}
  oyuncuSec(prof.liste.findIndex(q => q.id === c.p.id)); profileGit(`${c.p.isim} geri geldi!`);
}
function yedekVerisi() { return { oyun: "kaplumbaga", tarih: new Date().toISOString(), liste: prof.liste.map(p => ({ ...p, kayit: duzelt(oku(kayitAdi(p.id))) })) }; }
function yedekle() {
  if (dokunmatik && navigator.canShare) { // telefonda paylaşım menüsü: "Dosyalara Kaydet"
    const f = new File([JSON.stringify(yedekVerisi(), null, 1)], `kaplumbaga-yedek-${new Date().toISOString().slice(0, 10)}.json`, { type: "application/json" });
    if (navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).then(() => profMesaj = "Yedek paylaşıldı.", () => profMesaj = "Yedekleme tamamlanmadı."); return; }
  }
  const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(yedekVerisi(), null, 1)], { type: "application/json" }));
  a.href = u; a.download = `kaplumbaga-yedek-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); profMesaj = "Yedek dosyası indirildi.";
}
function yedekOku(metin) {
  let v = null; try { v = JSON.parse(metin); } catch (e) {}
  if (!v || v.oyun !== "kaplumbaga" || !Array.isArray(v.liste) || !v.liste.length) { profMesaj = "Bu dosya oyunun yedeği değil."; return; }
  const gelen = v.liste.filter(p => p && isimDuzelt(p.isim)), ayni = gelen.filter(p => prof.liste.some(q => q.id === p.id));
  onay = { baslik: "Yedek yüklensin mi?", satir: [`Dosyada ${gelen.length} oyuncu var.`, ayni.length ? `Üzerine yazılacak: ${ayni.map(p => isimDuzelt(p.isim)).join(", ")}` : "Yeni oyuncu olarak eklenecek."], evet: "Evet, yükle", is: () => {
    let n = 0;
    for (const p of gelen) {
      let q = prof.liste.find(q => q.id === p.id);
      if (!q) {
        if (prof.liste.length >= EN_COK) continue;
        let isim = isimDuzelt(p.isim); for (let i = 2; prof.liste.some(x => x.isim === isim); i++) isim = isimDuzelt(p.isim).slice(0, 10) + " " + i;
        q = { id: /^p[a-z0-9]{4,24}$/.test(p.id) ? p.id : yeniId(), isim, renk: Number.isInteger(p.renk) && KABUK[p.renk] ? p.renk : 0 }; prof.liste.push(q);
      }
      yaz(kayitAdi(q.id), duzelt(p.kayit)); n++;
    }
    yaz("kaplumbaga-oyuncular", prof); kayit = duzelt(oku(kayitAdi(aktif().id)));
    profileGit(n < gelen.length ? `${n} oyuncu yüklendi, kalanlara yer yok.` : `${n} oyuncu yüklendi.`);
  } };
}
el("dosya").addEventListener("change", async e => { const f = e.target.files[0]; e.target.value = ""; if (f) yedekOku(await f.text()); });

// ---------- Dükkân ----------
const DUKKAN = [
  { ad: "Şapka", mal: [{ r: "", f: 0 }, { r: "🧢", f: 15 }, { r: "🎩", f: 30 }, { r: "🎓", f: 50 }, { r: "👑", f: 80 }] },
  { ad: "Gözlük", mal: [{ r: "", f: 0 }, { r: "👓", f: 15 }, { r: "🕶️", f: 30 }, { r: "🥽", f: 50 }] },
  { ad: "Pelerin", mal: [{ renk: ["#e03131"], f: 0 }, { renk: ["#1c7ed6"], f: 15 }, { renk: ["#9c36b5"], f: 30 }, { renk: ["#fcc419"], f: 50 }, { renk: ["#ff6b6b", "#ffd43b", "#51cf66", "#339af0", "#cc5de8"], f: 80 }] },
  { ad: "Kılıç", mal: [{ r: "", f: 0 }, { img: KILIC, f: AYARLAR.kilicFiyati || 500 }] },
];
const kilicVar = () => kayit.takili[3] === 1;
let dukSec = [0, 1], dukMesaj = "", dukDonus = "baslik";
const bende = (i, j) => DUKKAN[i].mal[j].f === 0 || kayit.alinan.includes(i + "-" + j);
function dukkanaGit() { dukDonus = durum; durum = "dukkan"; dukMesaj = "Topladığın çileklerle alışveriş yap!"; }
function malSec(i, j) {
  dukSec = [i, j]; const m = DUKKAN[i].mal[j];
  if (!bende(i, j)) {
    if (kayit.cilek < m.f) { dukMesaj = `${m.f - kayit.cilek} çilek daha toplamalısın!`; ses.yanlis(); return; }
    kayit.cilek -= m.f; kayit.alinan.push(i + "-" + j); dukMesaj = i === 3 ? (dokunmatik ? "Kılıç senin! Oyunda ⚔️ tuşuyla savur!" : "Kılıç senin! Oyunda X ile savur!") : "Çok yakıştı!"; ses.dogru();
  } else { dukMesaj = "Çok yakıştı!"; ses.topla(); }
  kayit.takili[i] = j; kaydet();
}

// ---------- Ses ----------
let ac = null;
function nota(f, t = 0, sure = 0.12, tip = "triangle", v = 0.12) {
  if (!kayit.ses) return;
  try {
    ac = ac || new AudioContext(); if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator(), a = ac.createGain(), z = ac.currentTime + t;
    o.type = tip; o.frequency.value = f; a.gain.setValueAtTime(v, z);
    a.gain.exponentialRampToValueAtTime(0.001, z + sure);
    o.connect(a).connect(ac.destination); o.start(z); o.stop(z + sure);
  } catch (e) {}
}
const ses = {
  zipla: () => { nota(330); nota(494, 0.06); },
  topla: () => { nota(880, 0, 0.08); nota(1320, 0.06); },
  dogru: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.08, 0.2)),
  yanlis: () => { nota(260, 0, 0.18); nota(210, 0.15, 0.25); },
  kazan: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.13, 0.28)),
};

// ---------- Sorular ----------
const rast = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
let sonSoru = "";
const sec1 = d => d[rast(0, d.length - 1)];
// Her tür: { m: soru metni, c: cevap, ip: ipucu yazısı, top: [a, b, art] (toplarla ipucu), y: çeldirici farkları }
const TUR = {
  topla(z) {
    if (z === 0) { const t = rast(8, 20), b = rast(2, t - 2); return { m: `${t - b} + ${b} = ?`, c: t, top: [t - b, b, true] }; }
    let a, b; const bas = z === 3 ? 100 : 10;
    do { a = z === 3 ? rast(125, 680) : rast(14, z === 1 ? 59 : 79); b = z === 3 ? rast(112, 295) : rast(12, z === 1 ? 39 : 79); }
    while (a + b > [0, 100, 150, 999][z] || a % 10 + b % 10 < 10 && Math.random() < 0.6);
    const on = b - b % bas;
    return { m: `${a} + ${b} = ?`, c: a + b, ip: b % bas ? `Önce ${a} + ${on} = ${a + on}, sonra ${b % bas} ekle` : `${on} ekle`, y: z === 3 ? [1, 10, 100, 20] : [1, 2, 10] };
  },
  cikar(z) {
    if (z === 0) { const a = rast(8, 20), b = rast(2, a - 1); return { m: `${a} − ${b} = ?`, c: a - b, top: [a, b, false] }; }
    let a, b; const bas = z === 3 ? 100 : 10;
    do { a = z === 3 ? rast(305, 900) : rast(31, z === 1 ? 80 : 100); b = z === 3 ? rast(112, 290) : rast(12, z === 1 ? 45 : 79); }
    while (a - b < 5 || a % 10 >= b % 10 && Math.random() < 0.6);
    const on = b - b % bas;
    return { m: `${a} − ${b} = ?`, c: a - b, ip: b % bas ? `Önce ${a} − ${on} = ${a - on}, sonra ${b % bas} çıkar` : `${on} çıkar`, y: z === 3 ? [1, 10, 100, 20] : [1, 2, 10] };
  },
  carp(z) {
    if (z === 3 && Math.random() < 0.5) { const a = rast(3, 6), b = rast(12, 25), on = b - b % 10; return { m: `${a} × ${b} = ?`, c: a * b, ip: b % 10 ? `${a} × ${on} = ${a * on}, üstüne ${a} × ${b % 10} ekle` : `${a} × ${b / 10} = ${a * b / 10}, sonra 10 katı`, y: [a, 10, 2] }; }
    const a = z === 0 ? rast(2, 5) : z === 1 ? sec1([2, 3, 4, 5, 10]) : z === 2 ? rast(3, 9) : rast(6, 9), b = z === 0 ? sec1([2, 5, 10]) : z === 3 ? rast(6, 12) : rast(2, z === 1 ? 9 : 10);
    return { m: `${a} × ${b} = ?`, c: a * b, ip: Array(a).fill(b).join(" + "), y: [a, b, 1] };
  },
  bol(z) {
    const b = z === 3 ? rast(4, 9) : z === 2 ? rast(2, 9) : sec1([2, 3, 4, 5]), c = z === 3 ? rast(6, 12) : rast(2, z === 2 ? 10 : 6);
    return { m: `${b * c} ÷ ${b} = ?`, c, ip: `${b} kere kaç, ${b * c} eder?`, y: [1, 2, 3] };
  },
  eksik(z) {
    if (z === 3 && Math.random() < 0.5) { const a = rast(4, 9), c = rast(4, 12); return { m: `${a} × ? = ${a * c}`, c, ip: `${a * c} ÷ ${a} kaç eder?`, y: [1, 2, 3] }; }
    const ust = [12, 20, 60, 200][z], c = rast(z === 3 ? 25 : 3, ust - (z === 3 ? 30 : 4)), b = rast(z === 3 ? 15 : 2, ust - c), y = [1, 2, z >= 2 ? 10 : 3];
    return Math.random() < 0.5 ? { m: `${b} + ? = ${b + c}`, c, ip: `${b + c} − ${b} kaç eder?`, y }
      : { m: `? − ${b} = ${c}`, c: b + c, ip: `${c} + ${b} kaç eder?`, y };
  },
  islem(z) {
    const a = rast(2, [3, 5, 6, 9][z]), b = rast(2, [5, 6, 9, 10][z]), k = a * b, art = Math.random() < 0.6 || k < 4, c = rast(1, art ? [5, 10, 20, 50][z] : Math.min(k - 1, [3, 10, 20, 40][z]));
    return { m: `${a} × ${b} ${art ? "+" : "−"} ${c} = ?`, c: art ? k + c : k - c, ip: `Önce ${a} × ${b} = ${k}, sonra ${c} ${art ? "ekle" : "çıkar"}`, y: [1, a, b, 10] };
  },
  oruntu(z) {
    const d = rast(...[[2, 3], [2, 6], [3, 9], [6, 15]][z]), azal = z >= 2 && Math.random() < 0.4, ilk = azal ? d * 4 + rast(2, 30) : rast(1, 20), k = azal ? -d : d;
    return { m: [0, 1, 2, 3].map(i => ilk + i * k).join(", ") + ", ?", c: ilk + 4 * k, ip: `Her seferinde ${d} ${azal ? "azalıyor" : "artıyor"}`, y: [1, 2, d] };
  },
};
// Bölüm konuları: toplama, çıkarma, çarpma, eksik sayı + bölme, hepsi karışık
const KONU = [["topla"], ["cikar", "cikar", "topla"], ["carp", "carp", "topla"], ["eksik", "bol", "carp"], ["topla", "cikar", "carp", "bol", "eksik"],
  ["cikar", "topla", "islem"], ["carp", "bol", "oruntu", "eksik", "islem"],
  ["cikar", "bol", "eksik"], ["carp", "oruntu", "bol"], TURLER];
// Zorlanılan konu daha sık gelir: ağırlık = 1 + 4 × (son 10 cevaptaki yanlış oranı)
function agirlik(t) {
  const s = kayit.son[t] || [], i = kayit.ist[t] || [0, 0], n = s.length || i[0] + i[1], y = s.length ? s.filter(v => !v).length : i[1];
  return 1 + 4 * (y + 0.6) / (n + 2);
}
function turSec(liste) {
  const w = liste.map(agirlik); let x = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < liste.length; i++) if ((x -= w[i]) <= 0) return liste[i];
  return liste[liste.length - 1];
}
// İkinci yanlışta gösterilen adım adım çözüm (son adımın cevabını çocuk bulur)
function acikla(s) {
  const n = s.m.match(/\d+/g).map(Number);
  const parca = (a, b, art) => { // b'yi yüzlük, onluk, birlik parçalara ayırır
    const p = [b - b % 100, b % 100 - b % 10, b % 10].filter(v => v), r = [];
    p.forEach((v, i) => { const y = art ? a + v : a - v; r.push(`${a} ${art ? "+" : "−"} ${v} = ${i === p.length - 1 ? "?" : y}`); a = y; }); return r;
  };
  const katlar = (a, t) => [`${a} ${a} say, kaç adımda ${t} olur?`, Array.from({ length: t / a }, (_, i) => a * (i + 1)).join(" → ")];
  const carp = (a, b) => {
    if (b > 12) return { satir: [`${a} × ${b - b % 10} = ${a * (b - b % 10)}`, ...(b % 10 ? [`${a} × ${b % 10} = ${a * (b % 10)}`, `${a * (b - b % 10)} + ${a * (b % 10)} = ?`] : ["Cevap bu!"])] };
    const k = a > 5 ? 5 : a > 2 ? 2 : 1; return { satir: a > 1 ? [`${k} × ${b} = ${k * b}`, `${a - k} × ${b} = ${(a - k) * b}`, `${k * b} + ${(a - k) * b} = ?`] : [`1 × ${b} = ?`], izgara: [a, b, k] };
  };
  if (s.tur === "topla") return { satir: parca(n[0], n[1], true) };
  if (s.tur === "cikar") return { satir: parca(n[0], n[1], false) };
  if (s.tur === "carp") return carp(n[0], n[1]);
  if (s.tur === "bol") return { satir: katlar(n[1], n[0]) };
  if (s.tur === "islem") return { satir: [`${n[0]} × ${n[1]} = ${n[0] * n[1]}`, `${n[0] * n[1]} ${s.m.includes("+") ? "+" : "−"} ${n[2]} = ?`], izgara: [n[0], n[1], n[0]] };
  if (s.tur === "oruntu") { const d = n[1] - n[0], f = `${d > 0 ? "+" : "−"}${Math.abs(d)}`; return { satir: [n.map(v => v).join(`  (${f})  `) + `  (${f})  ?`, `${n[3]} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = ?`] }; }
  if (s.m.includes("×")) return { satir: katlar(n[0], n[1]) };
  return { satir: s.m.startsWith("?") ? parca(n[1], n[0], true) : parca(n[1], n[0], false) };
}
function soruUret(bolum) {
  let s;
  do {
    let tur = turSec(bolum < 0 ? TURLER : KONU[bolum]); // -1 = antrenman
    if (kayit.zorluk === 0 && tur === "bol") tur = "eksik"; // Kolay'da bölme yok
    s = TUR[tur](kayit.zorluk); s.tur = tur;
  } while (s.m === sonSoru);
  // Daha önce yanlış yapılan soru, araya en az 2 soru girdikten sonra yeniden gelebilir
  for (const y of kayit.yanlislar) y.bekle--;
  const eski = kayit.yanlislar.filter(y => y.bekle < 0 && y.z === kayit.zorluk && y.m !== sonSoru);
  if (eski.length && Math.random() < 0.4) { const e = sec1(eski); s = { m: e.m, c: e.c, ip: e.ip, top: e.top, y: e.y, tur: e.tur, tekrar: true }; }
  sonSoru = s.m;
  const sec = [s.c], fark = s.y || [1, 2, 3];
  for (let i = 0; sec.length < (kayit.zorluk >= 2 ? 4 : 3); i++) {
    const y = s.c + (i < 30 ? sec1(fark) : i - 25) * (Math.random() < 0.5 ? -1 : 1);
    if (y >= 0 && !sec.includes(y)) sec.push(y);
  }
  for (let i = sec.length - 1; i > 0; i--) { const j = rast(0, i); [sec[i], sec[j]] = [sec[j], sec[i]]; }
  return Object.assign(s, { sec, elenen: [], ipucu: false, secili: 0, sure: 0 });
}

// ---------- Oyun durumu ----------
let durum = "baslik", zaman = 0, no = 0, dunya = null, o = null, kam = 0;
let soru = null, canavar = null, saldiri = 0, sarsinti = 0, mesaj = "", mesajSure = 0;
let parca = [], iz = [], yanlisSayi = 0, cilek = 0, bitis = 0, haritaSec = 0, dugmeler = [], sayfa = 0, hedefBolum = 5;
let dokunmatik = matchMedia("(pointer: coarse)").matches; // telefon ve tablette ekran tuşları görünür
const tus = {}, HIZLI = [8, 10, 12, 16]; // bu kadar saniyede cevap = hız bonusu
const ekle = n => { cilek += o.yoldas === 4 ? n * 2 : n; };

function kur(i) {
  const zemin = [], plat = [], cilekler = [], canavarlar = [], sus = [], kirpiler = [], kapilar = [], resif = [], lazer = [], turbo = [], yay = []; let kov = null;
  const kh = 1 + 0.25 * Math.max(0, kayit.zorluk - 1); // zorluk arttıkça tehlikeler hızlanır
  let x = 0, bas = 0;
  const kapat = () => zemin.push({ x: bas, w: x - bas });
  const cil = (cx, cy) => cilekler.push({ x: cx, y: cy, al: false });
  const tema = BOLUMLER[i];
  x = 360;
  for (const h of tema.harita) {
    if (h === "d") { for (let k = 0; k < 4; k++) cil(x + 60 + k * 55, ZEMIN - 35); x += 320; }
    if (h === "b") { x += 60; kapat(); cil(x + 60, ZEMIN - 125); x += 120; bas = x; x += 200; }
    if (h === "h") { x += 60; kapat(); plat.push({ x: x + 85, y: ZEMIN - 45, w: 130 }); cil(x + 125, ZEMIN - 85); cil(x + 175, ZEMIN - 85); x += 300; bas = x; x += 200; }
    if (h === "p") {
      plat.push({ x: x + 60, y: ZEMIN - 95, w: 140 }, { x: x + 270, y: ZEMIN - 175, w: 140 });
      cil(x + 105, ZEMIN - 130); cil(x + 155, ZEMIN - 130); cil(x + 315, ZEMIN - 210); cil(x + 365, ZEMIN - 210);
      x += 480;
    }
    if (h === "H") { x += 60; kapat(); plat.push({ x: x + 20, y: ZEMIN - 20, w: 130, bas: x + 20, son: x + 230, hiz: 60 + i * 10 }); cil(x + 150, ZEMIN - 110); cil(x + 230, ZEMIN - 110); x += 380; bas = x; x += 200; }
    if (h === "q") { x += 60; kapat(); plat.push({ x: x + 85, y: ZEMIN - 45, w: 115 }, { x: x + 280, y: ZEMIN - 95, w: 115 }); cil(x + 142, ZEMIN - 85); cil(x + 337, ZEMIN - 135); x += 480; bas = x; x += 200; }
    if (h === "k") { kirpiler.push({ x: x + 250, y: ZEMIN - 19, bas: x + 130, son: x + 380, yon: -1, hiz: Math.min(195, (55 + i * 12) * kh), r: tema.yuru || "🦔", bal: tema.bal, mavi: tema.hizli }); cil(x + 200, ZEMIN - 120); cil(x + 290, ZEMIN - 120); x += 460; }
    if (h === "j") { for (let k = 0; k < 2; k++) kirpiler.push({ x: x + 110 + k * 170, y: 240, orta: 240, gen: 130, faz: k * 2.5, hiz: 1.5 * kh, r: tema.uzay ? "🛸" : "🪼" }); for (let k = 0; k < 4; k++) cil(x + 25 + k * 85, k % 2 ? 180 : 320); x += 400; }
    if (h === "s") { const y = 170 + (kirpiler.length % 3) * 80; kirpiler.push({ x: x + 420, y, orta: y, gen: 35, faz: 0, sh: 2, bas: x + 60, son: x + 480, yon: -1, hiz: 130 * kh, r: tema.uzay ? "👾" : "🦈", b: tema.uzay ? 50 : 62 }); for (let k = 0; k < 4; k++) cil(x + 100 + k * 100, y + (k % 2 ? 70 : -70)); x += 540; }
    if (h === "r") { const c = resif.length % 4 < 2 ? 155 : 325; resif.push({ x: x + 180, y: -20, h: c - 70 }, { x: x + 180, y: c + 90, h: ZEMIN - c - 90 }); cil(x + 190, c); cil(x + 240, c); x += 420; }
    if (h === "f") { for (let k = 0; k < 3; k++) { kirpiler.push({ x: x + 130 + k * 125, y: -99, kaya: true, faz: k * 0.8, r: "🪨", b: 52 }); cil(x + 70 + k * 125, ZEMIN - 35); } x += 500; }
    if (h === "v") { x += 60; kapat(); kirpiler.push({ x: x + 65, y: ZEMIN, orta: ZEMIN + 70, gen: 190, faz: 0, hiz: 1.7, r: "🔥", b: 50 }); cil(x + 65, ZEMIN - 130); x += 130; bas = x; x += 220; }
    if (h === "T") kov = { bas: x + 60, x: 0 };
    if (h === "t") kov.son = x;
    if (h === "L") { const c = resif.length % 4 < 2 ? 170 : 310; resif.push({ x: x + 180, y: -20, h: c - 80 }, { x: x + 180, y: c + 100, h: ZEMIN - c - 100 }); lazer.push({ x: x + 215, y1: c - 100, y2: c + 100, faz: lazer.length * 0.7 }); cil(x + 90, c); cil(x + 330, c); x += 440; }
    if (h === "o") { const y = kirpiler.length % 2 ? 180 : 300; kirpiler.push({ x: x + 230, y, orta: y, gen: 1, faz: 0, hiz: 1, cek: true, r: "🌀", b: 84 }); for (let k = 0; k < 4; k++) cil(x + 60 + k * 110, y > 200 ? 120 : 350); x += 480; }
    if (h === "z") { turbo.push({ x: x + 70, w: 90 }); for (let k = 0; k < 5; k++) cil(x + 210 + k * 60, ZEMIN - 35); x += 540; }
    if (h === "y") { yay.push({ x: x + 90, w: 60 }); for (let k = 0; k < 4; k++) cil(x + 105 + k * 50, ZEMIN - [200, 265, 275, 225][k]); x += 420; }
    if (h === "c") { x += 60; kapat(); for (let k = 0; k < 3; k++) { plat.push({ x: x + 85 + k * 175, y: ZEMIN - 40 - (k % 2) * 40, w: 110, coken: true, sure: 0, dus: 0 }); cil(x + 140 + k * 175, ZEMIN - 125 - (k % 2) * 40); } x += 620; bas = x; x += 200; }
    if (h === "a") {
      plat.push({ x: x + 60, y: ZEMIN - 95, w: 140 }, { x: x + 270, y: ZEMIN - 175, w: 140 });
      kapilar.push({ x: x + 560, ax: x + 340, ay: ZEMIN - 215, al: false, acik: false }); cil(x + 130, ZEMIN - 130); x += 680;
    }
    if (h === "K") { canavarlar.push({ x: x + 260, can: tema.hizli ? 8 : 6, tam: tema.hizli ? 8 : 6, buyuk: true, kral: true, gizli: tema.hizli, renk: "#ff9226", yok: 0, vur: 0 }); x += tema.hizli ? 1820 : 1400; }
    if (h === "m" || h === "M" || h === "B") {
      const can = h === "B" ? 5 : h === "M" ? 2 : 1;
      canavarlar.push({ x: x + 260, can, tam: can, buyuk: h === "B", renk: CANAVAR_RENK[(i + canavarlar.length) % 5], yok: 0, vur: 0 });
      x += 420;
    }
  }
  const kafes = x + 260; x += 760; kapat();
  for (const z of zemin) for (let s = z.x + 40; s < z.x + z.w - 40; s += rast(130, 230)) sus.push({ x: s, r: tema.sus[rast(0, 2)] });
  dunya = { zemin, plat, cilekler, canavarlar, sus, kirpiler, kapilar, resif, lazer, turbo, yay, kov, rakip: tema.hizli ? { x: 160 } : null, kafes, son: x };
}
function basla(i) {
  const yol = kayit.yoldas; if (ikili) { ikili.p.forEach(p => Object.assign(p, { cilek: 0, yanlis: 0, seri: 0 })); oyuncuYukle(ikili.ilk); }
  no = i; kur(i);
  o = { x: 120, y: ZEMIN - 50, w: 54, h: 50, vx: 0, vy: 0, yerde: true, yon: 1, kojot: 0, tampon: 0, guvenli: 120, adim: 0, darbe: 0, korun: 0, ust: null, kabuk: false, kabukSure: 0, savur: 0, bekle: 0, yoldas: i >= 5 ? yol : -1, tilki: 3, kalkan: 3, turbo: 0, seri: 0 };
  kam = 0; parca = []; iz = []; yanlisSayi = 0; cilek = 0; soru = null; saldiri = 0; bitis = 0;
  for (const k in tus) tus[k] = false;
  durum = "oyun"; soyle(i < 5 ? `${odul(i).isim} seni bekliyor! Haydi!` : odul(i).gorev);
  if (ikili) siraBekle(() => durum = "oyun", true);
}
// ---------- İki kişilik sıralı oyun ----------
// Aynı bölümü iki oyuncu paylaşır, her doğru cevaptan sonra sıra değişir. Zorluk, kıyafet, çilek ve karne herkesin kendi kaydındandır.
let ikili = null; // { p: [{ id, isim, cilek, yanlis, seri, yildiz }], sira, ilk: bölüme başlayan, sonra, basi, sure }
function ikiliGit() { profileGit(); profListe = profListe.filter(v => v.p !== aktif()); profSec = 0; durum = "ikili"; }
function ikiliSec(i) { if (i < profListe.length) ikiliBasla(profListe[i].p.id); else isimSor(); }
function ikiliBasla(id) {
  const kisi = p => ({ id: p.id, isim: p.isim, cilek: 0, yanlis: 0, seri: 0, yildiz: 0 });
  ikili = { p: [kisi(aktif()), kisi(prof.liste.find(p => p.id === id))], sira: 0, ilk: 0, sonra: null, basi: false, sure: 0 }; haritayaGit();
}
function oyuncuYukle(i) { // seçili oyuncu listesi diske yazılmaz: sayfa yenilenirse 1. oyuncu kalır
  kaydet(); const s = kayit.ses; ikili.sira = i; prof.aktif = ikili.p[i].id; kayit = duzelt(oku(kayitAdi(prof.aktif))); kayit.ses = s; sonSoru = "";
}
function siraBekle(sonra, basi = false) { ikili.sonra = sonra; ikili.basi = basi; ikili.sure = 0; soru = null; for (const k in tus) tus[k] = false; durum = "sira"; }
const puanYaz = () => Object.assign(ikili.p[ikili.sira], { cilek, yanlis: yanlisSayi, seri: o.seri });
function siraGec(sonra) { // tek kişilikte doğrudan devam eder
  if (!ikili) { sonra(); return; }
  puanYaz(); oyuncuYukle(1 - ikili.sira); const p = ikili.p[ikili.sira]; cilek = p.cilek; yanlisSayi = p.yanlis; o.seri = p.seri; siraBekle(sonra);
}
function siraDevam() { if (durum !== "sira" || ikili.sure < 0.4) return; o.korun = Math.max(o.korun, 1); ikili.sonra(); }
function basligaGit() { if (ikili) { oyuncuYukle(0); ikili = null; } durum = "baslik"; }
const kahraman = () => ikili ? ikili.p.map(p => p.isim).join(" ve ") : aktif().isim;
// Zeynep'le antrenman: canavarsız, süresiz 10 soru
let antr = null;
function antrenman() {
  o = { yoldas: -1, seri: 0, tilki: 0, savur: 0 }; cilek = 0; saldiri = 0; parca = []; antr = { n: 1, dogru: 0, bitti: false };
  soru = soruUret(-1); durum = "antrenman";
}
function antrIleri() {
  if (antr.n < 10) { antr.n++; soru = soruUret(-1); return; }
  antr.bitti = true; soru = null; ekle(5); kayit.cilek += cilek; kaydet(); ses.kazan(); patlat(W / 2, 200, 50, KONFETI);
}
function bolumSec(i) { if (i < 5) basla(i); else { hedefBolum = i; durum = "yoldas"; } }
function yoldasSec(i) { kayit.yoldas = i; kaydet(); basla(hedefBolum); }
function savur() {
  if (!kilicVar() || o.bekle > 0 || o.kabuk) return;
  o.savur = 0.25; o.bekle = 0.4; nota(700, 0, 0.08, "sawtooth", 0.05); nota(420, 0.05, 0.1, "sawtooth", 0.05);
}
function tilkiSil() { // tilkinin gücü
  if (durum !== "soru" || saldiri > 0 || o.yoldas !== 3 || o.tilki <= 0) return;
  const y = soru.sec.map((v, i) => i).filter(i => soru.sec[i] !== soru.c && !soru.elenen.includes(i)); if (!y.length) return;
  o.tilki--; soru.elenen.push(sec1(y)); soru.secili = soru.sec.findIndex((v, i) => !soru.elenen.includes(i)); ses.topla();
}
function soyle(m) { mesaj = m; mesajSure = 2.6; }
function patlat(x, y, n, renkler) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 7, v = 80 + Math.random() * 260;
    parca.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, r: 4 + Math.random() * 6, om: 1, renk: renkler[i % renkler.length] });
  }
}
const KONFETI = ["#ffd43b", "#ff6b6b", "#4dabf7", "#69db7c", "#da77f2"];

function yeniSoru() { soru = soruUret(no); durum = "soru"; }
function cevapKaydet(s, dogru) { // yalnızca ilk deneme sayılır
  const k = kayit.ist[s.tur] = kayit.ist[s.tur] || [0, 0]; k[dogru ? 0 : 1]++;
  const e = kayit.yanlislar.find(y => y.m === s.m);
  if (dogru) { if (e && --e.kalan <= 0) kayit.yanlislar.splice(kayit.yanlislar.indexOf(e), 1); else if (e) e.bekle = 2; }
  else if (e) { e.kalan = 2; e.bekle = 2; }
  else { kayit.yanlislar.push({ m: s.m, c: s.c, ip: s.ip, top: s.top, y: s.y, tur: s.tur, z: kayit.zorluk, kalan: 2, bekle: 2 }); if (kayit.yanlislar.length > 30) kayit.yanlislar.shift(); }
  const l = kayit.son[s.tur] = kayit.son[s.tur] || []; l.push(dogru ? 1 : 0); if (l.length > 10) l.shift();
  kaydet();
}
function cevapla(i) {
  if (durum !== "soru" && durum !== "antrenman" || !soru || saldiri > 0 || soru.sure < 0.35 || i >= soru.sec.length || soru.elenen.includes(i)) return;
  soru.secili = i;
  const ilk = !soru.denendi; soru.denendi = true;
  if (ilk) cevapKaydet(soru, soru.sec[i] === soru.c);
  if (soru.sec[i] === soru.c) { soru.dogru = true; saldiri = 1; soru.hizli = durum === "soru" && ilk && soru.sure <= HIZLI[kayit.zorluk]; if (soru.hizli) ekle(2); ses.dogru();
    if (ilk) { // seri bonusu: üst üste ilk denemede doğru
      o.seri++; soru.seriBonus = Math.min(o.seri, 5) - 1; if (soru.seriBonus) ekle(soru.seriBonus); if (o.seri > kayit.enSeri) { kayit.enSeri = o.seri; kaydet(); }
      if (durum === "antrenman") { antr.dogru++; ekle(1); }
    }
  }
  else {
    soru.elenen.push(i); soru.ipucu = true; soru.yanlis = (soru.yanlis || 0) + 1; o.seri = 0; if (soru.yanlis === 2 && !soru.top) soru.acik = acikla(soru); sarsinti = 0.35; yanlisSayi++; ses.yanlis();
    soru.secili = soru.sec.findIndex((v, k) => !soru.elenen.includes(k));
  }
}
const yildizSay = y => y === 0 ? 3 : y <= 3 ? 2 : 1;
function bolumBitti() {
  if (ikili) {
    puanYaz();
    for (const i of [1, 0]) {
      oyuncuYukle(i); const q = ikili.p[i]; q.yildiz = yildizSay(q.yanlis); kayit.cilek += q.cilek;
      if (no <= kayit.acik) { kayit.puan[no] = Math.max(kayit.puan[no], q.yildiz); kayit.acik = Math.max(kayit.acik, no + 1); } // kilitli bölümler atlanmaz
      kaydet();
    }
    ikili.ilk = 1 - ikili.ilk; durum = "kurtardin"; return;
  }
  const p = yildizSay(yanlisSayi);
  kayit.puan[no] = Math.max(kayit.puan[no], p); kayit.acik = Math.max(kayit.acik, no + 1);
  kayit.cilek += cilek; kaydet(); durum = "kurtardin"; o.puan = p;
}

// ---------- Güncelleme ----------
function carpti(yon, su) { // tehlikeye çarpınca
  o.korun = 1.5;
  if (o.yoldas === 2 && o.kalkan > 0) { o.kalkan--; ses.topla(); soyle(`Kalkan korudu! Kalan: ${o.kalkan}`); return; }
  const kayip = Math.min(no >= 5 ? 5 : 3, cilek); cilek -= kayip; o.darbe = 0.3; o.darbeYon = yon; o.vy = su ? 0 : -300; o.turbo = 0;
  ses.yanlis(); patlat(o.x + 27, o.y + 10, 10, ["#ff6b6b", "#fff"]); soyle(kayip ? `Ayy! ${kayip} çilek düştü!` : "Ayy! Dikkat!");
}
const lazerAcik = l => (zaman + l.faz) % 2.4 < 1.1;
function guncelle(dt) {
  if (onay) return;
  zaman += dt; if (durum === "sira") ikili.sure += dt; else mesajSure -= dt; sarsinti = Math.max(0, sarsinti - dt);
  for (const p of parca) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.om -= dt * 0.9; }
  parca = parca.filter(p => p.om > 0);
  if (dunya) for (const c of dunya.canavarlar) { if (c.can <= 0) c.yok += dt; if (c.hedefX > c.x) c.x = Math.min(c.hedefX, c.x + 520 * dt); c.vur = Math.max(0, c.vur - dt); }
  if (durum === "final" && Math.random() < 0.12) patlat(rast(80, W - 80), rast(60, 220), 12, KONFETI);
  if (durum === "antrenman" && soru) {
    soru.sure += dt; if (saldiri > 0) { saldiri -= dt * 0.9; if (saldiri <= 0) { saldiri = 0; antrIleri(); } }
    return;
  }
  if (durum === "soru") {
    soru.sure += dt;
    if (saldiri > 0) {
      saldiri -= dt * 1.1;
      if (saldiri <= 0) {
        saldiri = 0; canavar.vur = 0.4;
        const once = Math.ceil(canavar.can / 2); canavar.can = Math.max(0, canavar.can - (soru.hizli && kilicVar() ? 2 : 1)); // kılıç + hızlı cevap = 2 vuruş
        patlat(canavar.x + 35, ZEMIN - 50, 24, [canavar.renk, "#ffd43b", "#fff"]);
        if (canavar.kral && canavar.can > 0 && Math.ceil(canavar.can / 2) < once) { // kral geri kaçar, balkabağı yuvarlar
          const c = canavar; c.hedefX = c.x + 420; durum = "oyun"; soru = null; for (const k in tus) tus[k] = false;
          dunya.kirpiler.push({ x: c.x + 330, y: ZEMIN - 19, bas: c.x + 40, son: c.x + 340, yon: -1, hiz: 190, ...(BOLUMLER[no].su ? { y: o.y + 28, orta: o.y + 28, gen: 40, faz: 0, sh: 2 } : {}), r: BOLUMLER[no].uzay ? "👾" : BOLUMLER[no].yuru || "🦔", bal: BOLUMLER[no].bal, mavi: BOLUMLER[no].hizli });
          soyle(`${BOLUMLER[no].kralAd} kaçıyor! Dikkat!`); siraGec(() => durum = "oyun");
        } else if (canavar.can > 0) siraGec(yeniSoru);
        else { durum = "oyun"; soru = null; for (const k in tus) tus[k] = false; soyle(canavar.kral ? `${BOLUMLER[no].kralAd} yenildi!` : canavar.buyuk ? "Dev canavarı yendin!" : "Canavarı geçtin!"); siraGec(() => durum = "oyun"); }
      }
    }
    return;
  }
  if (durum !== "oyun") return;
  if (bitis > 0) { bitis -= dt; if (bitis <= 0) bolumBitti(); }
  for (const p of dunya.plat) if (p.hiz) {
    const eski = p.x; p.x += p.hiz * dt;
    if (p.x > p.son || p.x < p.bas) { p.x = Math.max(p.bas, Math.min(p.x, p.son)); p.hiz *= -1; }
    if (o.ust === p) o.x += p.x - eski;
  }
  for (const p of dunya.plat) if (p.coken) { // üstüne basınca sallanır, düşer, sonra geri gelir
    if (p.sure > 0) { p.sure -= dt; if (p.sure <= 0) p.dus = 2.5; } else if (p.dus > 0) p.dus -= dt; else if (o.ust === p) p.sure = 0.75;
  }
  const su = BOLUMLER[no].su;
  for (const l of dunya.lazer) if (lazerAcik(l) && o.korun <= 0 && Math.abs(o.x + 27 - l.x) < 24 && o.y + 46 > l.y1 && o.y < l.y2) carpti(o.x + 27 < l.x ? -1 : 1, su);
  const kv = dunya.kov; // T-Rex kovalamacası
  if (kv && !kv.bitti && o.x > kv.bas) {
    if (!kv.aktif) { kv.aktif = true; kv.x = o.x - 520; soyle("T-REX GELİYOR! KOŞ!"); nota(90, 0, 0.6, "sawtooth", 0.15); }
    kv.x = Math.max(kv.x + 215 * dt, o.x - 640);
    if (kv.x + 95 > o.x && o.korun <= 0) { carpti(1, su); kv.x = o.x - 420; }
    if (o.x > kv.son) { kv.bitti = true; ekle(10); ses.dogru(); soyle("T-Rex'ten kaçtın! +10 🍓"); }
  }
  if (dunya.rakip) { // Şimşek Kirpi ile yarış; soru çözerken o da bekler
    const kral = dunya.canavarlar[dunya.canavarlar.length - 1]; dunya.rakip.x += 232 * dt;
    if (dunya.rakip.x >= kral.x) { dunya.rakip = null; kral.gizli = false; soyle("Şimşek Kirpi öne geçti!"); }
    else if (o.x + 320 > kral.x) { dunya.rakip = null; kral.gizli = false; kral.can = kral.tam = 6; ekle(20); ses.kazan(); soyle("Yarışı sen kazandın! +20 🍓"); }
  }
  o.darbe -= dt; o.korun -= dt; o.kabukSure -= dt; o.savur -= dt; o.bekle -= dt;
  o.kabuk = !su && !!tus.asagi && o.yerde && !bitis && o.darbe <= 0; if (o.kabuk) o.kabukSure = 0.5; // çıkınca kısa koruma
  for (const k of dunya.kirpiler) {
    if (k.kaya) { const t = (zaman + k.faz) % 2.6; k.t = t; k.y = t < 0.8 ? -99 : t < 1.5 ? -40 + (ZEMIN + 10) * ((t - 0.8) / 0.7) ** 2 : -99; if (t < 1.5) k.patladi = false; else if (!k.patladi) { k.patladi = true; if (Math.abs(k.x - o.x) < 600) patlat(k.x, ZEMIN - 10, 6, ["#868e96", "#adb5bd"]); } }
    if (k.cek) { const a = k.x - o.x - 27, b = k.y - o.y - 25, m = Math.hypot(a, b); if (m < 210 && m > 5 && o.korun <= 0) { o.vx += a / m * 480 * dt; o.vy += b / m * 480 * dt; } }
    if (k.bas !== undefined) { k.x += k.yon * k.hiz * dt; if (k.x < k.bas) k.yon = 1; if (k.x > k.son) k.yon = -1; }
    if (k.gen) k.y = k.orta + Math.sin(zaman * (k.sh || k.hiz) + k.faz) * k.gen;
    const fark = o.x + o.w / 2 - k.x, yakin = k.gen ? Math.abs(o.y + 28 - k.y) < 40 : o.y + o.h > k.y - 5 && o.y < k.y + 19;
    if (!k.uyari && Math.abs(fark) < 330) { k.uyari = true; if (k === dunya.kirpiler[0]) soyle(su ? (BOLUMLER[no].uzay ? (dokunmatik ? "Yön tuşlarıyla uç!" : "Ok tuşlarıyla uç!") + " UFO'lara çarpma!" : "Deniz canlılarına çarpma!") : `${k.bal ? "Balkabağının" : BOLUMLER[no].yuru ? "Dinozorun" : "Kirpinin"} üstünden zıpla ya da ⬇ ile saklan!`); }
    if (o.savur > 0 && !k.cek && !k.kaya && -fark * o.yon > -20 && -fark * o.yon < 105 && Math.abs(o.y + 28 - k.y) < 60) { k.sil = true; ekle(2); ses.topla(); patlat(k.x, k.y, 16, ["#ffd43b", "#fff", "#ff922b"]); continue; }
    if (o.korun <= 0 && o.kabukSure <= 0 && !bitis && Math.abs(fark) < 40 && yakin) {
      carpti(fark < 0 ? -1 : 1, su);
    }
  }
  dunya.kirpiler = dunya.kirpiler.filter(k => !k.sil);
  const tavsan = o.yoldas === 0, tema = BOLUMLER[no], hiz = su ? (tavsan ? 300 : 235) : o.turbo > 0 ? 500 : tema.hizli ? 300 : 260; o.turbo -= dt;
  const hedef = o.darbe > 0 ? o.darbeYon * 300 : bitis > 0 || o.kabuk ? 0 : ((tus.sag ? 1 : 0) - (tus.sol ? 1 : 0)) * hiz;
  if (hedef && o.darbe <= 0) o.yon = Math.sign(hedef);
  o.ust = null; const eskiX = o.x, eskiY = o.y;
  if (su) { // serbest yüzme
    const dik = bitis > 0 ? 60 : tus.yukari ? -hiz : tus.asagi ? hiz : tema.uzay ? 12 : 35, k = Math.min(1, dt * (tema.uzay ? 3.5 : 7)); // uzayda kayarak uçulur
    const carp = () => dunya.resif.some(q => o.x + o.w - 6 > q.x && o.x + 6 < q.x + 70 && o.y + o.h - 4 > q.y && o.y + 6 < q.y + q.h);
    o.vx += (hedef - o.vx) * k; o.vy += (dik - o.vy) * k;
    o.x = Math.max(0, Math.min(o.x + o.vx * dt, dunya.son - o.w)); if (carp()) { o.x = eskiX; o.vx = 0; }
    o.y = Math.max(62, Math.min(o.y + o.vy * dt, ZEMIN - o.h)); if (carp()) { o.y = eskiY; o.vy = 0; }
    o.yerde = o.y >= ZEMIN - o.h - 1; o.adim += Math.abs(o.vy) * dt * 0.5;
    if (Math.random() < dt * 3) parca.push({ x: o.x + 27 + o.yon * 35, y: o.y + 10, vx: 0, vy: -260, r: rast(2, 5), om: 0.8, renk: tema.uzay ? "#ffa94d" : "#d0f4ff" });
  } else {
    const cukurda = o.y + o.h > ZEMIN + 12;
    o.vx = cukurda ? 0 : o.vx + (hedef - o.vx) * Math.min(1, dt * 14);
    o.tampon -= dt; o.kojot -= dt;
    if (o.tampon > 0 && o.kojot > 0 && !bitis) { o.vy = tavsan ? -760 : -640; o.tampon = o.kojot = 0; ses.zipla(); }
    o.vy = Math.min(o.vy + 1700 * dt, 900);
    const alt = o.y + o.h;
    o.x = Math.max(0, Math.min(o.x + o.vx * dt, dunya.son - o.w)); o.y += o.vy * dt; o.yerde = false;
    const kon = (s, y) => {
      if (o.vy >= 0 && alt <= y + 2 && o.y + o.h >= y && o.x + o.w - 10 > s.x && o.x + 10 < s.x + s.w) {
        o.y = y - o.h; o.vy = 0; o.yerde = true; o.kojot = 0.1; return true;
      }
    };
    for (const z of dunya.zemin) if (kon(z, ZEMIN)) o.guvenli = Math.max(z.x + 15, Math.min(o.x, z.x + z.w - 120));
    for (const p of dunya.plat) if (!(p.dus > 0) && kon(p, p.y)) o.ust = p;
    if (o.y > H + 80) { o.x = o.guvenli; o.y = ZEMIN - 200; o.vy = o.vx = 0; o.turbo = 0; iz = []; if (kv && kv.aktif) kv.x = Math.min(kv.x, o.x - 450); soyle("Hop! Tekrar dene!"); }
    if (o.yerde && !bitis) {
      const ust = q => o.x + o.w - 12 > q.x && o.x + 12 < q.x + q.w;
      if (o.y === ZEMIN - o.h && o.turbo < 0.7 && dunya.turbo.some(ust)) { o.turbo = 1; nota(440, 0, 0.1); nota(880, 0.08, 0.2); }
      if (o.y === ZEMIN - o.h && dunya.yay.some(ust)) { o.vy = -970; o.yerde = false; o.kojot = 0; nota(300, 0, 0.1); nota(900, 0.07, 0.15); }
    }
  }
  for (const k of dunya.kapilar) {
    if (!k.al && Math.abs(k.ax - o.x - 27) < 42 && Math.abs(k.ay - o.y - 25) < 45) { k.al = true; ses.dogru(); soyle("Anahtarı buldun!"); patlat(k.ax, k.ay, 14, ["#ffd43b", "#fff"]); }
    if (!k.acik && o.x + o.w > k.x && o.x < k.x + 40) {
      if (k.al) { k.acik = true; ses.dogru(); soyle("Kapı açıldı!"); patlat(k.x + 20, ZEMIN - 60, 20, ["#ffd43b", "#a0622d"]); }
      else { o.x = k.x - o.w; o.vx = 0; if (mesajSure <= 0) soyle("Önce yukarıdaki anahtarı al!"); }
    }
  }
  o.adim += Math.abs(o.vx) * dt;
  if (o.yoldas === 1) for (const c of dunya.cilekler) { const a = o.x + 27 - c.x, b = o.y + 25 - c.y, m = Math.hypot(a, b); if (!c.al && m < 200 && m > 1) { c.x += a / m * 420 * dt; c.y += b / m * 420 * dt; } }
  for (const c of dunya.cilekler) if (!c.al && Math.abs(c.x - o.x - 27) < 38 && Math.abs(c.y - o.y - 25) < 40) { c.al = true; ekle(1); ses.topla(); patlat(c.x, c.y, 6, ["#ff6b6b", "#fff"]); }
  if (Math.abs(o.vx) > 20 || !o.yerde) { iz.unshift({ x: o.x, y: o.y, yon: o.yon }); if (iz.length > 120) iz.pop(); }
  // Canavarın üstünden atlanamaz: yanına gelince soru açılır
  const c = dunya.canavarlar.find(c => c.can > 0);
  if (c && o.x + o.w > c.x - (c.buyuk ? 70 : 35)) { o.x = c.x - (c.buyuk ? 70 : 35) - o.w; o.vx = 0; canavar = c; yeniSoru(); }
  if (!bitis && (o.yerde || su) && o.x + o.w > dunya.kafes - 30) {
    bitis = 1.8; ses.kazan(); patlat(dunya.kafes + 45, ZEMIN - 60, 50, KONFETI);
    soyle(`${no < 5 ? "Teşekkürler" : "Yaşasın"} ${kahraman()}!`);
  }
  kam += (Math.max(0, Math.min(o.x - 330, dunya.son - W)) - kam) * Math.min(1, dt * 7);
}

// ---------- Çizim yardımcıları ----------
function yazi(t, x, y, b, renk = "#fff", hiza = "center", kontur = null) {
  g.font = `800 ${b}px "Arial Rounded MT Bold","Trebuchet MS",sans-serif`; g.textAlign = hiza; g.textBaseline = "middle";
  if (kontur) { g.lineWidth = b / 5; g.lineJoin = "round"; g.strokeStyle = kontur; g.strokeText(t, x, y); }
  g.fillStyle = renk; g.fillText(t, x, y);
}
function emoji(t, x, y, b) { g.font = `${b}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#000"; g.fillText(t, x, y); }
function kutu(x, y, w, h, r, renk) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = renk; g.fill(); }
function oval(x, y, a, b, renk, aci = 0) { g.beginPath(); g.ellipse(x, y, a, b, aci, 0, 7); g.fillStyle = renk; g.fill(); }
function dugme(t, x, y, w, h, renk, is, b = 26, yr = "#fff") {
  kutu(x, y + 5, w, h, 18, "rgba(0,0,0,.25)"); kutu(x, y, w, h, 18, renk); yazi(t, x + w / 2, y + h / 2 + 1, b, yr);
  dugmeler.push({ x, y, w, h, is });
}
function sigdir(t, en, b) { g.font = `800 ${b}px "Arial Rounded MT Bold","Trebuchet MS",sans-serif`; return Math.min(b, Math.floor(b * en / g.measureText(t).width)); }
function yildizlar(n, x, y, b) { for (let i = 0; i < 3; i++) { g.globalAlpha = i < n ? 1 : 0.25; emoji("⭐", x + (i - 1) * b * 1.15, y, b); } g.globalAlpha = 1; }

let kabukRenk = null; // oyuncu ekranında başka oyuncuyu çizerken
function kaplumbaga(x, y, yon, adim, havada, k = 1, kabuk = false) {
  g.save(); g.translate(x + 27 * k, y + 50 * k); g.scale(yon * k, k);
  const s = Math.sin(adim / 11) * 6, zp = Math.abs(Math.cos(adim / 11)) * 2;
  // pelerin
  const pr = DUKKAN[2].mal[kayit.takili[2]].renk;
  if (pr.length > 1) { const d = g.createLinearGradient(0, -44, 0, -12); pr.forEach((c, i) => d.addColorStop(i / (pr.length - 1), c)); g.fillStyle = d; } else g.fillStyle = pr[0];
  if (kabuk) g.translate(0, 7);
  g.beginPath(); g.moveTo(12, -38);
  g.quadraticCurveTo(-22, -46, -44 - (havada ? 8 : 0), -22 + Math.sin(zaman * 8) * 4); g.quadraticCurveTo(-26, -20, -16, -12); g.fill();
  // ayaklar ve kuyruk
  if (!kabuk) {
  oval(-15 + (havada ? -5 : s), -5, 8, 6, "#5fa83f"); oval(14 + (havada ? 5 : -s), -5, 8, 6, "#5fa83f"); oval(-28, -12, 7, 4, "#7cc957", 0.4);
  g.translate(0, -zp); }
  // kafa
  if (!kabuk) {
  oval(24, -26, 8, 12, "#7cc957", 0.5); oval(32, -40, 14, 13, "#8ddb62");
  oval(36, -43, 5, 6, "#fff"); oval(38, -42, 2.6, 3.4, "#222"); oval(39, -43.5, 1, 1, "#fff"); oval(31, -34, 3.5, 2.2, "#ffa8a8");
  g.strokeStyle = "#2b6420"; g.lineWidth = 2; g.lineCap = "round"; g.beginPath(); g.arc(37, -37, 5, 0.3, 1.7); g.stroke();
  const gz = DUKKAN[1].mal[kayit.takili[1]].r, sp = DUKKAN[0].mal[kayit.takili[0]].r;
  if (gz) emoji(gz, 35, -42, 24);
  if (BOLUMLER[no].uzay && ["oyun", "soru", "sira", "kurtardin"].includes(durum)) { oval(32, -42, 21, 21, "rgba(190,230,255,.28)"); g.strokeStyle = "#e7f5ff"; g.lineWidth = 2; g.beginPath(); g.arc(32, -42, 21, 0, 7); g.stroke(); }
  if (sp) { g.save(); g.translate(30, -57); g.rotate(-0.12); emoji(sp, 0, 0, 26); g.restore(); }
  }
  // kabuk
  g.beginPath(); g.ellipse(-3, -11, 27, 27, 0, Math.PI, 0); g.closePath(); const kb = kayit.acik >= BOLUMLER.length ? ALTIN : KABUK[kabukRenk ?? aktif().renk] || KABUK[0]; g.fillStyle = kb[0]; g.fill(); g.strokeStyle = kb[1]; g.lineWidth = 3; g.stroke();
  for (const [a, b, r] of [[-3, -25, 7], [-17, -18, 5], [11, -18, 5]]) oval(a, b, r, r * 0.8, kb[2]);
  kutu(-31, -14, 56, 7, 4, "#f2d08b");
  // kılıç önde görünsün
  if (kilicVar() && !kabuk && hazir(KILIC)) { // Metehan'ın kılıcı
    const sv = durum === "oyun" ? Math.max(0, o.savur) / 0.25 : 0;
    g.save(); g.translate(24, -13); g.rotate(sv ? -2.9 + (1 - sv) * 2.2 : -2.0); g.drawImage(KILIC, -11, -13, 22, 69); g.restore();
    oval(22, -13, 6, 5, "#5fa83f");
    if (sv) { g.strokeStyle = `rgba(255,255,255,${sv})`; g.lineWidth = 6; g.beginPath(); g.arc(20, -14, 58, -1.4, 0.9); g.stroke(); }
  }
  g.restore();
}
function canCiz(c) {
  if (c.tam > 1 && c.can > 0) for (let i = 0; i < c.tam; i++) emoji(i < c.can ? "💜" : "🤍", c.x + 35 + (i - (c.tam - 1) / 2) * 30, ZEMIN + 48, 26);
}
const ucgen = (renk, ...n) => { g.fillStyle = renk; g.beginPath(); for (let i = 0; i < n.length; i += 2) g.lineTo(n[i], n[i + 1]); g.closePath(); g.fill(); };
function dinoCiz(renk, z) { // sola bakar, ayakları (0,0)
  const koyu = "#2b5d2a", adim = Math.sin(zaman * 9) * 4;
  g.fillStyle = renk; g.beginPath(); g.moveTo(8, -52); g.quadraticCurveTo(34, -30, 60, -46 + z); g.quadraticCurveTo(44, -6, 4, -12); g.fill();
  for (let i = 0; i < 4; i++) ucgen(koyu, 10 + i * 9, -56 + i * 7, 20 + i * 9, -60 + i * 9, 20 + i * 9, -46 + i * 7);
  oval(12 + adim, -9, 10, 12, koyu); oval(8 + adim, -3, 13, 5, koyu); oval(2, -34, 21, 27, renk); oval(-6, -29, 12, 19, "#e9f5c4");
  oval(-8 - adim, -9, 10, 12, renk); oval(-13 - adim, -3, 13, 5, renk);
  kutu(-22, -40, 14, 5, 2, koyu);
  g.save(); g.translate(0, z); kutu(-42, -64, 36, 13, 6, renk); g.save(); g.translate(-4, -66); g.rotate(0.06 + Math.sin(zaman * 5) * 0.06); kutu(-42, -26, 52, 27, 11, renk);
  for (let i = 0; i < 5; i++) ucgen("#fff", -38 + i * 8, 0, -31 + i * 8, 0, -34.5 + i * 8, 8);
  oval(-10, -17, 7, 7, "#fff"); oval(-12, -16, 3.5, 4.5, "#222"); g.strokeStyle = koyu; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, -27); g.lineTo(-2, -22); g.stroke(); oval(-37, -18, 2, 2, koyu); g.restore(); g.restore();
}
function uzayliCiz(renk, z, ufo) {
  g.strokeStyle = renk; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 10, -72 + z); g.quadraticCurveTo(s * 14, -88 + z, s * 22, -90 + z); g.stroke(); oval(s * 22, -90 + z, 5, 5, "#ffd43b"); }
  g.beginPath(); g.moveTo(-14, -28); g.lineTo(-28, -16 + z); g.moveTo(14, -28); g.lineTo(28, -16 - z); g.stroke();
  kutu(-15, -36, 30, 34, 12, renk); oval(0, -56 + z, 30, 25, renk); for (const s of [-1, 1]) { oval(s * 12, -56 + z, 8, 12, "#111", s * -0.5); oval(s * 12 - 3, -61 + z, 2.5, 3.5, "#fff"); }
  g.strokeStyle = "#1b4d2b"; g.lineWidth = 2.5; g.beginPath(); g.arc(0, -43 + z, 7, 0.2, 2.9); g.stroke();
  if (ufo) { oval(0, -10, 52, 15, "#adb5bd"); oval(0, -14, 44, 9, "#dee2e6"); for (let i = -2; i <= 2; i++) oval(i * 18, -6, 4, 4, (Math.floor(zaman * 4) + i) % 2 ? "#ff6b6b" : "#ffd43b"); } else { oval(-9, -2, 9, 4, renk); oval(9, -2, 9, 4, renk); }
}
function simsekCiz(z, kos) { // Şimşek Kirpi: bize özel mavi kirpi, sola bakar
  const a = Math.sin(zaman * (kos ? 24 : 6)) * (kos ? 9 : 2);
  for (let i = 0; i < 7; i++) { const t = -1.9 + i * 0.52; ucgen(i % 2 ? "#3b5bdb" : "#4263eb", 6 + Math.cos(t - 0.32) * 24, -40 + Math.sin(t - 0.32) * 24 + z, 6 + Math.cos(t) * 46, -40 + Math.sin(t) * 46 + z, 6 + Math.cos(t + 0.32) * 24, -40 + Math.sin(t + 0.32) * 24 + z); }
  oval(-9 + a, -4, 13, 6, "#212529"); oval(11 - a, -4, 13, 6, "#212529"); oval(2, -38 + z, 28, 31, "#4263eb"); oval(-9, -28 + z, 16, 18, "#d0ebff");
  ucgen("#ffd43b", -6, -40 + z, -16, -25 + z, -9, -25 + z, -13, -12 + z, 0, -30 + z, -7, -30 + z);
  oval(-14, -52 + z, 15, 11, "#ffe8cc"); oval(-29, -51 + z, 4, 4, "#212529"); g.strokeStyle = "#212529"; g.lineWidth = 2; g.beginPath(); g.arc(-17, -48 + z, 6, 0.3, 2.4); g.stroke();
  kutu(-28, -73 + z, 40, 14, 7, "#e8590c"); oval(-18, -66 + z, 8, 7, "#c5f6fa"); oval(-1, -66 + z, 8, 7, "#c5f6fa"); oval(-20, -65 + z, 3, 4, "#212529"); oval(-3, -65 + z, 3, 4, "#212529");
}
function canavarCiz(c) {
  if (c.gizli || c.can <= 0 && c.yok > 0.5) return;
  const k = (c.buyuk ? (durum === "baslik" ? 1.9 : { dino: 1.35, kirpi: 1.6, uzayli: 1.55 }[BOLUMLER[no].canavar] || 1.9) : 1) * (c.can <= 0 ? 1 - c.yok * 2 : 1), z = Math.sin(zaman * 4 + c.x) * 3;
  g.save(); g.translate(c.x + 35 + (c.vur ? Math.sin(zaman * 60) * 6 : 0), ZEMIN); g.scale(k, k);
  oval(0, 0, 36, 6, "rgba(0,0,0,.2)");
  const tip = durum === "baslik" ? "" : BOLUMLER[no].canavar;
  if (tip) {
    if (tip === "dino") dinoCiz(c.kral ? "#c0503a" : ["#6abf4b", "#e0a030", "#5aa9c9"][Math.floor(c.x) % 3], z); else if (tip === "uzayli") uzayliCiz(c.kral ? "#a9e34b" : ["#69db7c", "#66d9e8", "#e599f7"][Math.floor(c.x) % 3], z, c.kral); else simsekCiz(z, c.hedefX > c.x);
    if (c.kral) emoji("👑", tip === "dino" ? -20 : -4, tip === "kirpi" ? -84 + z : tip === "dino" ? -102 + z : -88 + z, 26); g.restore(); canCiz(c); return;
  }
  if (BOLUMLER[no].bal && durum !== "baslik" && hazir(BALKABAGI)) { // Metehan'ın balkabağı canavarı
    g.rotate(Math.sin(zaman * 3 + c.x) * 0.05); g.drawImage(BALKABAGI, -48, -86 + z * 0.4, 96, 89); if (c.kral) emoji("👑", -4, -92 + z * 0.4, 30); g.restore(); canCiz(c); return;
  }
  g.fillStyle = "#fff3bf"; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 10, -62 + z); g.lineTo(s * 27, -84 + z); g.lineTo(s * 28, -54 + z); g.fill(); }
  g.beginPath(); g.moveTo(-36, 0); g.bezierCurveTo(-44, -90 + z, 44, -90 + z, 36, 0);
  for (let i = 0; i < 3; i++) g.quadraticCurveTo(24 - i * 24, -13, 12 - i * 24, 0); g.closePath();
  g.fillStyle = c.renk; g.fill();
  for (const s of [-1, 1]) { oval(s * 13, -44 + z, 11, 12, "#fff"); oval(s * 13 - 4, -43 + z, 5, 6, "#222"); }
  g.fillStyle = "#4a1530"; g.beginPath(); g.arc(-2, -26 + z, 12, 0, Math.PI); g.fill();
  g.fillStyle = "#fff"; g.fillRect(-10, -26 + z, 6, 5); g.fillRect(2, -26 + z, 6, 5);
  g.restore();
  canCiz(c);
}
function arkaplan(t, k) {
  const gr = g.createLinearGradient(0, 0, 0, ZEMIN); gr.addColorStop(0, t.gok[0]); gr.addColorStop(1, t.gok[1]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(255,255,255,.55)";
  if (!t.su) for (let i = 0; i < 6; i++) { const x = ((i * 230 - k * 0.12 + zaman * 6) % 1300 + 1300) % 1300 - 150, y = 60 + (i * 53) % 110; g.beginPath(); g.ellipse(x, y, 50, 17, 0, 0, 7); g.ellipse(x + 8, y - 13, 27, 20, 0, 0, 7); g.fill(); }
  t.tepe.forEach((r, j) => {
    g.fillStyle = r; g.beginPath(); g.moveTo(0, H);
    for (let x = 0; x <= W + 20; x += 20) { const q = x + k * (0.2 + j * 0.2); g.lineTo(x, 300 + j * 55 + Math.sin(q / (150 - j * 30)) * 42 + Math.sin(q / 63) * 10); }
    g.lineTo(W, H); g.fill();
  });
}
function dunyaCiz() {
  const t = BOLUMLER[no]; arkaplan(t, kam);
  if (t.uzay) for (let i = 0; i < 70; i++) { g.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(zaman * 1.5 + i)); oval(((i * 137 - kam * (0.05 + i % 3 * 0.05)) % W + W) % W, (i * 71) % 330, 1 + i % 3 * 0.7, 1 + i % 3 * 0.7, "#fff"); g.globalAlpha = 1; }
  else if (t.su) for (let i = 0; i < 14; i++) { g.globalAlpha = 0.25; oval(((i * 97 - kam * 0.5) % W + W) % W, H - (zaman * (30 + i * 4) + i * 71) % H, 4 + i % 5, 4 + i % 5, "#fff"); g.globalAlpha = 1; }
  g.save(); g.translate(-kam, 0);
  const gor = (x, w) => x + w > kam - 100 && x < kam + W + 100;
  g.globalAlpha = 0.5; for (const s of dunya.sus) if (gor(s.x, 0)) emoji(s.r, s.x, ZEMIN - 22, 48); g.globalAlpha = 1;
  for (const z of dunya.zemin) if (gor(z.x, z.w)) { kutu(z.x, ZEMIN, z.w, H, 12, t.toprak); kutu(z.x - 4, ZEMIN - 4, z.w + 8, 26, 12, t.cim); }
  for (const q of dunya.resif) if (gor(q.x, 70)) { const [r1, r2, r3] = t.uzay ? ["#5c6770", "#adb5bd", "#ffd43b"] : ["#d6336c", "#f06595", "#a61e4d"]; kutu(q.x, q.y, 70, q.h, 20, r1); kutu(q.x + 10, q.y + 8, 14, Math.max(0, q.h - 16), 7, r2); for (let k = 24; k < q.h - 14; k += 36) oval(q.x + 46, q.y + k, 8, 8, r3); }
  for (const l of dunya.lazer) if (gor(l.x, 0)) { const a = lazerAcik(l); g.globalAlpha = a ? 1 : 0.18; kutu(l.x - (a ? 7 : 2), l.y1, a ? 14 : 4, l.y2 - l.y1, 5, "#ff2e4d"); if (a) kutu(l.x - 2, l.y1, 4, l.y2 - l.y1, 2, "#fff"); g.globalAlpha = 1; }
  for (const q of dunya.turbo) if (gor(q.x, q.w)) { kutu(q.x, ZEMIN - 9, q.w, 12, 5, "#e03131"); for (let i = 0; i < 3; i++) { const x = q.x + 12 + (i * 27 + zaman * 60) % 70; ucgen("#fff", x, ZEMIN - 8, x + 11, ZEMIN - 3, x, ZEMIN + 2); } }
  for (const q of dunya.yay) if (gor(q.x, q.w)) { g.strokeStyle = "#495057"; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(q.x + (i % 2 ? 46 : 14), ZEMIN - 2 - i * 3); g.stroke(); kutu(q.x, ZEMIN - 24, q.w, 9, 4, "#e03131"); }
  for (const p of dunya.plat) if (gor(p.x, p.w) && !(p.dus > 0)) { const x = p.x + (p.sure > 0 ? Math.sin(zaman * 60) * 3 : 0); kutu(x, p.y, p.w, 28, 13, t.toprak); kutu(x - 3, p.y - 3, p.w + 6, 16, 8, p.coken ? "#e8590c" : t.cim); }
  for (const k of dunya.kapilar) if (gor(k.x, 60)) {
    if (!k.al) emoji("🗝️", k.ax, k.ay + Math.sin(zaman * 4) * 5, 42);
    if (!k.acik) { kutu(k.x, 60, 40, ZEMIN - 60, 6, "#7c4a22"); for (let y = 80; y < ZEMIN - 20; y += 60) kutu(k.x, y, 40, 8, 2, "#495057"); emoji("🔒", k.x + 20, ZEMIN - 60, 32); }
  }
  for (const c of dunya.cilekler) if (!c.al && gor(c.x, 0)) emoji("🍓", c.x, c.y + Math.sin(zaman * 3 + c.x) * 4, 30);
  for (const c of dunya.canavarlar) if (gor(c.x, 80)) canavarCiz(c);
  for (const k of dunya.kirpiler) if (gor(k.x, 0)) {
    if (k.kaya) { if (k.t < 1.5) { g.globalAlpha = 0.5; oval(k.x, ZEMIN + 1, 14 + Math.min(k.t, 1) * 14, 5, "#e03131"); g.globalAlpha = 1; } if (k.y > -60) { g.save(); g.translate(k.x, k.y); g.rotate(k.t * 6); emoji(k.r, 0, 0, k.b); g.restore(); } continue; }
    if (k.cek) { oval(k.x, k.y, 60 + Math.sin(zaman * 4) * 4, 60 + Math.sin(zaman * 4) * 4, "rgba(120,80,255,.25)"); g.save(); g.translate(k.x, k.y); g.rotate(-zaman * 3); emoji(k.r, 0, 0, k.b); g.restore(); continue; }
    if (k.mavi) { g.save(); g.translate(k.x, ZEMIN); g.scale(-k.yon * 0.55, 0.55); simsekCiz(0, true); g.restore(); continue; }
    g.save(); g.translate(k.x, k.y - (k.gen || k.bal ? 0 : Math.abs(Math.sin(zaman * 9)) * 3));
    if (k.bal && hazir(BALKABAGI)) { g.rotate(k.x / 22); g.drawImage(BALKABAGI, -24, -22, 48, 45); } else { g.scale(-(k.yon || -1), 1); emoji(k.r, 0, 0, k.b || 44); }
    g.restore();
  }
  if (dunya.kov && dunya.kov.aktif && !dunya.kov.bitti) { g.save(); g.translate(dunya.kov.x + 20, ZEMIN); g.scale(-2.4, 2.4); dinoCiz("#c0503a", Math.sin(zaman * 14) * 3); g.restore(); }
  if (dunya.rakip) { g.save(); g.translate(dunya.rakip.x, ZEMIN - Math.abs(Math.sin(zaman * 5)) * 14); g.scale(-0.95, 0.95); simsekCiz(0, true); g.restore(); }
  // kafes ve arkadaş
  const a = odul(no), kx = dunya.kafes, acik = bitis > 0 || durum === "kurtardin";
  yazi(a.isim, kx + 45, ZEMIN - 135, 24, "#fff", "center", "#333");
  emoji(a.resim, kx + 45, ZEMIN - 42 - (acik ? Math.abs(Math.sin(zaman * 7)) * 35 : 0), 62);
  if (!acik) { kutu(kx - 8, ZEMIN - 112, 106, 12, 5, "#5c6770"); kutu(kx - 8, ZEMIN - 8, 106, 10, 5, "#5c6770"); for (let i = 0; i < 5; i++) kutu(kx - 4 + i * 23, ZEMIN - 104, 6, 98, 3, "#7d8a94"); emoji("🔒", kx + 45, ZEMIN - 104, 30); }
  // kurtarılan arkadaşlar peşinden gelir
  if (o.yoldas >= 0) { const q = iz[16] || { x: o.x - 60, y: o.y }; emoji(AYARLAR.arkadaslar[o.yoldas].resim, q.x + 20, q.y + 28, 42); if (o.yoldas === 2 && o.kalkan > 0) { g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 3; g.beginPath(); g.arc(o.x + 27, o.y + 24, 46, 0, 7); g.stroke(); } }
  else for (let i = no - 1; i >= 0; i--) { const q = iz[(i + 1) * 14]; if (q) emoji(AYARLAR.arkadaslar[i].resim, q.x + 20, q.y + 30, 36); }
  g.globalAlpha = o.korun > 0 && Math.sin(zaman * 30) > 0 ? 0.4 : 1; kaplumbaga(o.x, o.y, o.yon, o.adim, !o.yerde && !BOLUMLER[no].su, 1, o.kabuk); g.globalAlpha = 1;
  if (saldiri > 0) { const q = 1 - saldiri, x = o.x + 60 + (canavar.x - o.x - 30) * q; g.save(); const y0 = o.y + 5; g.translate(x, y0 + (ZEMIN - 45 - y0) * q - Math.sin(q * 3.14) * 60); g.rotate(q * 12); if (kilicVar() && hazir(KILIC)) g.drawImage(KILIC, -13, -40, 26, 81); else emoji("🌟", 0, 0, 44); g.restore(); }
  parcaCiz(); g.restore();
}
function parcaCiz() { for (const p of parca) { g.globalAlpha = Math.max(0, p.om); oval(p.x, p.y, p.r, p.r, p.renk); } g.globalAlpha = 1; }

function ipucuCiz(s, y) {
  if (!s.top) { yazi(s.ip, W / 2, y, sigdir(s.ip, 550, 28), "#e8590c"); return; }
  const [a, b, art] = s.top, en = n => Math.min(n, 10) * 25;
  const grup = (n, renk, sil, x) => {
    for (let i = 0; i < n; i++) {
      const cx = x + 11 + (i % 10) * 25, cy = y + (n > 10 ? (i < 10 ? -13 : 13) : 0); oval(cx, cy, 10, 10, renk);
      if (i >= n - sil) { g.strokeStyle = "#e03131"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 8, cy - 8); g.lineTo(cx + 8, cy + 8); g.moveTo(cx + 8, cy - 8); g.lineTo(cx - 8, cy + 8); g.stroke(); }
    }
  };
  const x = W / 2 - (en(a) + (art ? 40 + en(b) : 0)) / 2;
  grup(a, "#339af0", art ? 0 : b, x);
  if (art) { yazi("+", x + en(a) + 18, y, 28, "#495057"); grup(b, "#ff922b", 0, x + en(a) + 40); }
}
function soruCiz() {
  const s = soru, sx = sarsinti ? Math.sin(zaman * 70) * 8 : 0;
  g.save(); g.translate(sx, 0);
  kutu(180, 24, 600, 268, 28, "rgba(0,0,0,.25)"); kutu(180, 18, 600, 268, 28, "#fffdf5");
  yazi(s.dogru ? (s.hizli ? (kilicVar() ? "Şimşek hızı! ⚔️ Çift vuruş, +2 🍓" : "Şimşek hızı! ⚡ +2 🍓") : "Doğru! 🎉") + (s.seriBonus ? `  🔥 Seri ${o.seri}: +${s.seriBonus}` : "") : s.ipucu ? (!s.top ? "İpucu:" : s.top[2] ? "Hepsini birlikte say!" : "Çarpı olmayanları say!") : s.tekrar ? "Bunu hatırladın mı? 💪" : durum === "antrenman" ? `Soru ${antr.n} / 10` : "Canavarın sorusu:", W / 2, 46, 22, s.dogru ? "#2f9e44" : "#868e96");
  const sm = s.dogru ? s.m.replace("?", s.c) : s.m; yazi(sm, W / 2, s.ipucu ? 93 : 118, sigdir(sm, 540, s.ipucu ? 52 : 68), "#1c4966");
  const nb = s.sec.length, ara = nb > 3 ? 12 : 24, en = (516 - ara * (nb - 1)) / nb;
  if (s.ipucu) ipucuCiz(s, 152);
  s.sec.forEach((v, i) => {
    const x = 222 + i * (en + ara), y = 194, el = s.elenen.includes(i);
    if (i === s.secili && !el) kutu(x - 6, y - 6, en + 12, 82, 23, "#ffd43b");
    dugme(String(v), x, y, en, 70, s.dogru && i === s.secili ? "#2f9e44" : el ? "#ced4da" : ["#339af0", "#f76707", "#9c36b5", "#0c8599"][i], () => cevapla(i), nb > 3 ? 36 : 40);
    yazi(String(i + 1), x + 16, y + 16, 15, "rgba(255,255,255,.85)");
  });
  const kal = 1 - s.sure / HIZLI[kayit.zorluk]; // hız bonusu çubuğu
  if (durum === "soru" && !s.denendi && kal > 0) { emoji("⚡", 212, 277, 15); kutu(226, 273, 512 * kal, 7, 3, "#fab005"); }
  if (o.yoldas === 3 && o.tilki > 0 && !s.dogru) dugme(dokunmatik ? `🦊 ${o.tilki}` : `🦊 T: ${o.tilki}`, 676, 30, 90, 34, "#e8590c", tilkiSil, 17);
  if (s.acik && !s.dogru) { // ikinci yanlış: adım adım çözüm
    const { satir, izgara } = s.acik, x0 = izgara ? 545 : W / 2, gen = izgara ? 420 : 560; kutu(180, 294, 600, 96, 22, "#fff3bf");
    satir.forEach((t, i) => yazi(t, x0, 342 + (i - (satir.length - 1) / 2) * 28, sigdir(t, gen, 24), i === satir.length - 1 ? "#d9480f" : "#1c4966"));
    if (izgara) { const [a, b, k] = izgara, d = Math.min(9.5, 84 / a, 130 / b); for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) oval(255 + (j - (b - 1) / 2) * d, 342 + (i - (a - 1) / 2) * d, d * 0.4, d * 0.4, i < k ? "#339af0" : "#ff922b"); }
  }
  g.restore();
}
const ZORLUK = ["Kolay", "Orta", "Zor", "Usta"], ZACIK = ["20'ye kadar toplama, çıkarma ve kolay çarpma", "8 yaş: 100'e kadar işlemler, çarpma, bölme", "Çarpım tablosu, bölme ve büyük sayılar", "Üç basamaklı sayılar, 4 × 17, zor bölmeler"];

const TUR_AD = { topla: "Toplama", cikar: "Çıkarma", carp: "Çarpma", bol: "Bölme", eksik: "Eksik sayı", islem: "İki işlem", oruntu: "Örüntü" };
function dukkanCiz() {
  arkaplan(BOLUMLER[1], 100); g.fillStyle = BOLUMLER[1].cim; g.fillRect(0, ZEMIN, W, H);
  yazi("Çilek Dükkânı", W / 2, 46, 44, "#fff", "center", "#1c4966");
  kutu(W - 150, 20, 126, 50, 25, "rgba(0,0,0,.35)"); emoji("🍓", W - 118, 45, 30); yazi(String(kayit.cilek), W - 68, 46, 28);
  kaplumbaga(70, ZEMIN - 135, 1, zaman * 60, false, 2.7);
  DUKKAN.forEach((d, i) => {
    const y = 84 + i * 95; yazi(d.ad, 335, y + 44, 23, "#fff", "left", "#1c4966");
    d.mal.forEach((m, j) => {
      const x = 440 + j * 100, takili = kayit.takili[i] === j;
      if (dukSec[0] === i && dukSec[1] === j) kutu(x - 5, y - 5, 98, 98, 21, "#f76707");
      kutu(x, y, 88, 88, 17, takili ? "#d3f9d8" : "#fffdf5");
      if (m.renk) m.renk.forEach((c, k) => { g.fillStyle = c; g.fillRect(x + 20, y + 12 + k * 38 / m.renk.length, 48, 38 / m.renk.length + 0.5); });
      else if (m.img) { if (hazir(m.img)) { g.save(); g.translate(x + 44, y + 32); g.rotate(-2.3); g.drawImage(m.img, -10, -32, 20, 63); g.restore(); } }
      else if (m.r) emoji(m.r, x + 44, y + 32, 40); else yazi("Yok", x + 44, y + 32, 22, "#868e96");
      if (takili) yazi("Takılı", x + 44, y + 73, 17, "#2f9e44"); else if (bende(i, j)) yazi("Senin", x + 44, y + 73, 17, "#1c7ed6");
      else { emoji("🍓", x + 24, y + 72, 20); yazi(String(m.f), x + 56, y + 73, 20, kayit.cilek >= m.f ? "#e03131" : "#adb5bd"); }
      dugmeler.push({ x, y, w: 88, h: 88, is: () => malSec(i, j) });
    });
  });
  yazi("Metehan'ın kılıcı", 650, 388, 21, "#fff", "left", "#1c4966"); yazi("X: tehlikeleri keser, +2 🍓", 650, 415, 16, "#fff", "left", "#1c4966"); yazi("Hızlı cevap: çift vuruş ⚔️", 650, 438, 16, "#fff", "left", "#1c4966");
  dugme("Geri", 30, 474, 120, 50, "#1c7ed6", () => durum = dukDonus, 22); yazi(dukMesaj, W / 2 + 60, 499, 25, "#fff", "center", "#1c4966");
}
function yoldasCiz() {
  arkaplan(BOLUMLER[hedefBolum], 200); yazi("Yanına kimi alacaksın?", W / 2, 66, 44, "#fff", "center", "#1c4966");
  AYARLAR.arkadaslar.forEach((a, i) => {
    const x = 40 + i * 178, y = 130; if (kayit.yoldas === i) kutu(x - 7, y - 7, 182, 284, 29, "#ffd43b");
    kutu(x, y, 168, 270, 24, "#fffdf5"); emoji(a.resim, x + 84, y + 62, 74); yazi(a.isim, x + 84, y + 128, 25, "#1c4966"); yazi(GUC[i].ad, x + 84, y + 164, 20, "#e8590c");
    GUC[i].ac.forEach((t, k) => yazi(dokunmatik ? t.replace("T tuşu", "🦊 düğmesi") : t, x + 84, y + 200 + k * 22, 15, "#495057")); yazi(String(i + 1), x + 18, y + 20, 16, "#adb5bd");
    dugmeler.push({ x, y, w: 168, h: 270, is: () => yoldasSec(i) });
  });
  dugme("Geri", 30, 468, 120, 50, "#1c7ed6", haritayaGit, 22); yazi(dokunmatik ? "Bir arkadaşına dokun" : "Seç ve ENTER'a bas", W / 2, 493, 23, "#fff", "center", "#1c4966");
}
function karneCiz() {
  arkaplan(BOLUMLER[0], 300); kutu(60, 24, 840, 430, 28, "#fffdf5"); yazi(`${aktif().isim} - Karne`, W / 2, 62, 34, "#1c4966");
  yazi(`🔥 En uzun seri: ${kayit.enSeri}`, 150, 62, 17, "#e8590c"); yazi(ZORLUK[kayit.zorluk], 850, 62, 17, "#862e9c");
  yazi("İlk denemede doğru", 300, 106, 19, "#868e96"); yazi("Tekrar gelecek sorular", 725, 106, 19, "#868e96");
  Object.keys(TUR_AD).forEach((t, i) => {
    const [d, y] = kayit.ist[t] || [0, 0], n = d + y, y0 = 144 + i * 45, o1 = n ? d / n : 0;
    yazi(TUR_AD[t], 90, y0, 21, "#1c4966", "left"); kutu(220, y0 - 12, 200, 24, 12, "#e9ecef");
    if (d) kutu(220, y0 - 12, Math.max(24, 200 * o1), 24, 12, o1 >= 0.8 ? "#40c057" : o1 >= 0.5 ? "#fab005" : "#fa5252");
    yazi(n ? `${d} / ${n}` : "henüz yok", 436, y0, 19, "#495057", "left");
  });
  g.fillStyle = "#dee2e6"; g.fillRect(560, 100, 2, 320);
  const l = kayit.yanlislar.slice(-7).reverse();
  l.forEach((y, i) => yazi(y.m, 725, 146 + i * 40, 24, "#e8590c"));
  if (!l.length) { emoji("🎉", 725, 210, 60); yazi("Bekleyen soru yok", 725, 270, 21, "#2f9e44"); }
  if (kayit.yanlislar.length > 7) yazi(`ve ${kayit.yanlislar.length - 7} soru daha`, 725, 430, 17, "#868e96");
  dugme("Geri", 30, 474, 120, 50, "#1c7ed6", () => durum = "baslik", 22);
}

function oyuncuKartlari(n, sec) {
  const ben = kayit;
  for (let i = 0; i < n; i++) {
    const x = 60 + i % 3 * 285, y = 88 + Math.floor(i / 3) * 162, v = profListe[i];
    if (profSec === i) kutu(x - 6, y - 6, 282, 160, 27, "#f76707");
    kutu(x, y, 270, 148, 22, v ? (v.p.id === prof.aktif ? "#d3f9d8" : "#fffdf5") : "rgba(255,255,255,.6)");
    if (v) {
      kayit = v.k; kabukRenk = v.p.renk; kaplumbaga(x + 36, y + 47, 1, 0, false, 1.45); kayit = ben; kabukRenk = null;
      yazi(v.p.isim, x + 202, y + 38, sigdir(v.p.isim, 116, 25), "#1c4966"); yazi(`Bölüm ${Math.min(v.k.acik, BOLUMLER.length)} / ${BOLUMLER.length}`, x + 202, y + 72, 17, "#495057");
      yazi(`⭐ ${v.k.puan.reduce((a, b) => a + b, 0)}   🍓 ${v.k.cilek}`, x + 202, y + 102, 17, "#e8590c");
    } else { yazi("+", x + 135, y + 56, 60, "#2f9e44"); yazi("Yeni oyuncu", x + 135, y + 112, 24, "#2f9e44"); }
    dugmeler.push({ x, y, w: 270, h: 148, is: () => sec(i) });
  }
}
const ikiliKart = () => profListe.length + (prof.liste.length < EN_COK ? 1 : 0);
function ikiliCiz() {
  const b = `${aktif().isim} kiminle oynayacak?`;
  arkaplan(BOLUMLER[1], 60); yazi(b, W / 2, 46, sigdir(b, 860, 40), "#fff", "center", "#1c4966"); oyuncuKartlari(ikiliKart(), ikiliSec);
  yazi("Bölümü birlikte geçersiniz: her doğru cevaptan sonra sıra değişir!", W / 2, 436, 20, "#fff", "center", "#1c4966");
  dugme("Geri", 30, 468, 120, 50, "#1c7ed6", () => durum = "baslik", 22);
}
function ikiliPuanCiz() { // altta iki oyuncunun çileği, sırası gelen sarı
  ikili.p.forEach((p, i) => {
    const s = i === ikili.sira, x = 16 + i * 212; kutu(x, 496, 200, 34, 17, s ? "#ffd43b" : "rgba(0,0,0,.35)");
    yazi(p.isim, x + 14, 514, sigdir(p.isim, 108, 18), s ? "#1c4966" : "#fff", "left"); emoji("🍓", x + 142, 513, 20); yazi(String(s ? cilek : p.cilek), x + 172, 514, 18, s ? "#1c4966" : "#fff");
  });
}
function siraCiz() {
  dugmeler = []; g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(0, 0, W, H); kutu(230, 90, 500, 330, 32, "#fffdf5");
  const p = ikili.p[ikili.sira], b = ikili.basi ? `Sen başlıyorsun, ${p.isim}!` : `Sıra sende, ${p.isim}!`;
  kaplumbaga(W / 2 - 54, 160, 1, zaman * 60, false, 2); yazi(b, W / 2, 300, sigdir(b, 450, 38), "#1c4966");
  dugme("Hazırım ▶", 360, 336, 240, 58, "#2f9e44", siraDevam, 28);
}
function ikiliSonucCiz() {
  const [a, b] = ikili.p, kazanan = a.cilek === b.cilek ? null : a.cilek > b.cilek ? a : b, m = kazanan ? `🏆 ${kazanan.isim} kazandı!` : "🤝 Berabere!";
  emoji(odul(no).resim, W / 2, 122, 56); yazi(`${odul(no).isim} ${no < 5 ? "kurtuldu" : "geri alındı"}!`, W / 2, 172, 26, "#2f9e44"); yazi(m, W / 2, 212, sigdir(m, 450, 32), "#e8590c");
  ikili.p.forEach((p, i) => {
    const x = 255 + i * 235; kutu(x, 238, 215, 122, 20, p === kazanan ? "#fff3bf" : "#e7f5ff");
    yazi(p.isim, x + 107, 262, sigdir(p.isim, 190, 23), "#1c4966"); yildizlar(p.yildiz, x + 107, 298, 30); yazi(`🍓 ${p.cilek}`, x + 107, 338, 23, "#e03131");
  });
  dugme(no === 4 || no === 9 ? "Kutlama!" : "Devam ▶", 360, 376, 240, 58, "#e03131", devam, 28);
}
function profilCiz() {
  arkaplan(BOLUMLER[1], 60); yazi("Kim oynuyor?", W / 2, 46, 44, "#fff", "center", "#1c4966");
  oyuncuKartlari(Math.min(EN_COK, prof.liste.length + 1), oyuncuSec);
  yazi(profMesaj || `Şu an oynayan: ${aktif().isim}`, W / 2, 436, 20, "#fff", "center", "#1c4966");
  dugme("Geri", 20, 468, 90, 48, "#1c7ed6", () => durum = "baslik", 20); dugme("🔄 Sıfırla", 124, 468, 140, 48, "#e03131", sifirla, 19); dugme("🗑️ Sil", 278, 468, 110, 48, "#c92a2a", oyuncuSil, 19);
  dugme("💾 Yedekle", 402, 468, 150, 48, "#2f9e44", yedekle, 19); dugme("📂 Yedek yükle", 566, 468, 186, 48, "#0c8599", () => el("dosya").click(), 19);
  if (copVar()) dugme("↩ Geri al", 766, 468, 150, 48, "#862e9c", geriAl, 19);
}
let copSure = -9, copDeger = false; // her karede depoya bakmamak için
const copVar = () => { if (zaman - copSure > 0.3 || zaman < copSure) { copSure = zaman; copDeger = !!oku("kaplumbaga-cop"); } return copDeger; };
function onayCiz() {
  dugmeler = []; g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, 0, W, H); kutu(200, 130, 560, 270, 30, "#fffdf5");
  yazi(onay.baslik, W / 2, 180, sigdir(onay.baslik, 500, 34), "#c92a2a"); onay.satir.forEach((t, i) => yazi(t, W / 2, 232 + i * 30, sigdir(t, 510, 20), "#495057"));
  dugme("Vazgeç", 235, 312, 230, 60, "#2f9e44", () => onay = null, 25); dugme(onay.evet, 495, 312, 230, 60, "#e03131", () => { const f = onay.is; onay = null; f(); }, 23);
}
function antrCiz() {
  arkaplan(BOLUMLER[1], 200); g.fillStyle = BOLUMLER[1].cim; g.fillRect(0, ZEMIN, W, H); const z = AYARLAR.arkadaslar[1];
  kaplumbaga(210, ZEMIN - 65, 1, 0, false, 1.3); emoji(z.resim, 700, ZEMIN - 32 - (saldiri > 0 ? Math.abs(Math.sin(zaman * 9)) * 25 : 0), 72); yazi(z.isim, 700, ZEMIN + 24, 22, "#fff", "center", "#1c4966");
  kutu(16, 14, 112, 46, 23, "rgba(0,0,0,.35)"); emoji("🍓", 44, 37, 28); yazi(String(cilek), 88, 38, 26);
  if (soru) soruCiz();
  else {
    kutu(230, 60, 500, 290, 32, "#fffdf5"); yazi("Antrenman bitti!", W / 2, 110, 38, "#2f9e44"); yazi(`İlk denemede ${antr.dogru} / 10 doğru`, W / 2, 168, 26, "#1c4966"); yazi(`🍓 ${cilek} çilek kazandın`, W / 2, 212, 26, "#e8590c");
    dugme("Tekrar", 270, 262, 200, 58, "#2f9e44", antrenman, 25); dugme("Bitir", 490, 262, 200, 58, "#1c7ed6", () => durum = "baslik", 25);
  }
  dugme("Geri", 30, 474, 120, 50, "#1c7ed6", () => { antrBirak(); }, 22); if (soru) yazi("Acele yok, düşünerek çöz!", W / 2, 499, 24, "#fff", "center", "#1c4966"); parcaCiz();
}
function antrBirak() { if (antr && !antr.bitti && cilek) { kayit.cilek += cilek; kaydet(); } soru = null; saldiri = 0; durum = "baslik"; } // yarıda bırakınca da çilekler kalır

function ciz() {
  g.setTransform(olcek, 0, 0, olcek, 0, 0); dugmeler = [];
  if (durum === "baslik") {
    arkaplan(BOLUMLER[0], zaman * 30); g.fillStyle = BOLUMLER[0].cim; g.fillRect(0, ZEMIN, W, H);
    yazi(`Kaplumbağa ${aktif().isim}`, W / 2, 84, sigdir(`Kaplumbağa ${aktif().isim}`, 800, 60), "#fff", "center", "#2b6420");
    yazi("Matematikle canavarları yen, arkadaşlarını kurtar!", W / 2, 138, 25, "#1c4966");
    kaplumbaga(110, ZEMIN - 125, 1, zaman * 130, false, 2.5);
    canavarCiz({ x: 790, can: 1, tam: 1, renk: "#b57bff", buyuk: true, yok: 0, vur: 0, baslik: 1 });
    ZORLUK.forEach((z, i) => {
      const x = 285 + i * 99; if (kayit.zorluk === i) kutu(x - 5, 185, 103, 68, 21, "#ffd43b");
      dugme(z, x, 190, 93, 58, ["#40c057", "#f59f00", "#e8590c", "#862e9c"][i], () => { kayit.zorluk = i; kaydet(); }, 22);
    });
    yazi(ZACIK[kayit.zorluk], W / 2, 274, 19, "#1c4966");
    dugme("▶  OYNA", 350, 304, 260, 80, "#e03131", haritayaGit, 38);
    dugme("🍓 Dükkân", 285, 402, 122, 48, "#1c7ed6", dukkanaGit, 18); dugme("📋 Karne", 415, 402, 106, 48, "#1c7ed6", () => durum = "karne", 18); dugme(`${AYARLAR.arkadaslar[1].resim} Antrenman`, 529, 402, 146, 48, "#2f9e44", antrenman, 18);
    dugme("👥 Oyuncu değiştir", 14, 10, 190, 38, "#862e9c", () => profileGit(), 17); dugme("🎮 2 Kişilik", W - 164, 10, 150, 38, "#e8590c", ikiliGit, 18);
    yazi(dokunmatik ? "◀ ▶ yürü     ▲ zıpla     ▼ saklan     Cevaba dokun" : "⬅ ➡ yürü     BOŞLUK zıpla     ⬇ saklan     1 2 3 cevapla" + (kilicVar() ? "     X kılıç" : "") + "     M ses", W / 2, 490, 21, "#fff", "center", "#2b6420");
  } else if (durum === "dukkan") dukkanCiz();
  else if (durum === "karne") karneCiz();
  else if (durum === "profil") profilCiz();
  else if (durum === "ikili") ikiliCiz();
  else if (durum === "antrenman") antrCiz();
  else if (durum === "yoldas") yoldasCiz();
  else if (durum === "harita") {
    arkaplan(BOLUMLER[sayfa ? 5 : 0], 200); yazi(sayfa ? "2. Dünya: Okul eşyalarını geri al!" : "Kimi kurtaralım?", sayfa ? 400 : W / 2, 60, sayfa ? 36 : 44, "#fff", "center", sayfa ? "#0b3d74" : "#2b6420");
    g.setLineDash([4, 16]); g.lineCap = "round"; g.lineWidth = 8; g.strokeStyle = "#fff"; g.beginPath(); g.moveTo(130, 270); for (let i = 1; i < 5; i++) g.lineTo(130 + i * 175, i % 2 ? 210 : 270); g.stroke(); g.setLineDash([]);
    for (let j = 0; j < 5; j++) {
      const i = sayfa * 5 + j, x = 130 + j * 175, y = j % 2 ? 210 : 270, b = BOLUMLER[i], a = odul(i), ac = i <= kayit.acik;
      if (i === haritaSec) oval(x, y, 66, 66, "#ffd43b"); oval(x, y, 58, 58, ac ? b.cim : "#868e96"); oval(x, y, 48, 48, "#fffdf5");
      g.globalAlpha = ac ? 1 : 0.3; emoji(a.resim, x, y + 2, 56); g.globalAlpha = 1;
      if (!ac) emoji("🔒", x + 34, y + 34, 32); else if (kayit.puan[i]) emoji("✅", x + 38, y - 36, 28);
      yazi(a.isim, x, y + 82, 23, "#fff", "center", "#1c4966"); yazi(b.ad, x, y + 108, 16, "#fff", "center", "#1c4966");
      if (ac) { yildizlar(kayit.puan[i], x, y + 137, 22); dugmeler.push({ x: x - 58, y: y - 58, w: 116, h: 116, is: () => bolumSec(i) }); }
    }
    dugme(sayfa ? "◀ 1. Dünya" : "2. Dünya ▶", W - 190, 34, 160, 50, "#862e9c", () => { sayfa = 1 - sayfa; haritaSec = Math.min(sayfa * 5, kayit.acik); }, 22);
    dugme("Geri", 30, 468, 120, 50, "#1c7ed6", basligaGit, 22); dugme("🍓 Dükkân", W - 200, 468, 170, 50, "#1c7ed6", dukkanaGit, 22);
    const alt = sayfa && kayit.acik < 5 ? "Önce 1. Dünya'yı bitir!" : ikili ? `🎮 ${kahraman()}: bölüm seçin!` : dokunmatik ? "Bir bölüme dokun" : "Bir bölüme tıkla ya da ENTER'a bas";
    yazi(alt, W / 2 - 20, 493, sigdir(alt, 560, 21), "#fff", "center", "#1c4966");
  } else if (durum === "final") {
    arkaplan(BOLUMLER[0], 0); g.fillStyle = BOLUMLER[0].cim; g.fillRect(0, ZEMIN, W, H);
    const son = no === BOLUMLER.length - 1;
    yazi(son ? "OKULU KURTARDIN!" : "HERKESİ KURTARDIN!", W / 2, 90, 58, "#ffd43b", "center", "#2b6420"); const kh = ikili ? `Siz birer kahramansınız, ${kahraman()}!` : `Sen bir kahramansın, ${aktif().isim}!`; yazi(kh, W / 2, 155, sigdir(kh, 900, 32), "#fff", "center", "#2b6420");
    AYARLAR.arkadaslar.forEach((a, i) => { const x = [90, 235, 725, 870, 610][i], y = ZEMIN - 42 - Math.abs(Math.sin(zaman * 5 + i)) * 35; emoji(a.resim, x, y, 72); yazi(a.isim, x, ZEMIN + 24, 22, "#fff", "center", "#2b6420"); });
    kaplumbaga(355, ZEMIN - 125, 1, zaman * 100, false, 2.5); parcaCiz();
    if (son) ESYA.forEach((e, i) => emoji(e.resim, 330 + i * 75, 255 + Math.sin(zaman * 3 + i) * 8, 50));
    yazi(son ? "Bütün okul eşyaları geri geldi! Ödülün: ALTIN KABUK ✨" : "Ama Balkabağı Kralı okul eşyalarını çaldı... Macera sürüyor!", W / 2, 205, 22, "#fff", "center", "#2b6420");
    dugme(son ? "Haritaya dön" : "2. Dünya ▶", 370, 474, 220, 52, "#e03131", haritayaGit, 24);
  } else {
    dunyaCiz();
    kutu(16, 14, 112, 46, 23, "rgba(0,0,0,.35)"); emoji("🍓", 44, 37, 28); yazi(String(cilek), 88, 38, 26);
    if (o.seri > 1) yazi(`🔥 ${o.seri}`, 66, 78, 20, "#fff", "center", "#d9480f");
    if (o.yoldas === 2) yazi(`🛡️ ${o.kalkan}`, 175, 38, 22, "#fff", "center", "#1c4966");
    if (durum === "oyun" && dunya.kapilar.some(k => k.al && !k.acik)) emoji("🗝️", 235, 38, 30);
    if (durum !== "soru") { // ne kadar yol kaldı
      const q = Math.min(1, o.x / (dunya.kafes - 80)); kutu(270, 31, 420, 12, 6, "rgba(0,0,0,.3)"); kutu(270, 31, 420 * q + 6, 12, 6, "#ffd43b");
      if (dunya.rakip) yazi("⚡", 270 + 420 * Math.min(1, dunya.rakip.x / (dunya.kafes - 80)), 56, 22, "#ffd43b", "center", "#1c4966");
      emoji("🐢", 270 + 420 * q, 35, 28); emoji(odul(no).resim, 712, 36, 30);
    }
    if (durum !== "soru") dugme("Harita", W - 126, 14, 110, 44, "rgba(0,0,0,.35)", haritayaGit, 20);
    if (durum === "oyun" && mesajSure > 0) yazi(mesaj, W / 2, 110, 36, "#fff", "center", "#1c4966");
    if (ikili && durum !== "kurtardin") ikiliPuanCiz();
    if (durum === "soru") soruCiz();
    if (durum === "sira") siraCiz();
    if (durum === "kurtardin") {
      g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, 0, W, H); kutu(230, 80, 500, 370, 32, "#fffdf5");
      if (ikili) ikiliSonucCiz(); else {
      const a = odul(no); emoji(a.resim, W / 2, 150, 84); yazi(`${a.isim} ${no < 5 ? "kurtuldu" : "geri alındı"}!`, W / 2, 225, no < 5 ? 40 : 32, "#2f9e44"); yildizlar(o.puan, W / 2, 285, 50);
      yazi(`🍓 ${cilek} çilek topladın`, W / 2, 332, 26, "#1c4966"); yazi(`Dükkân için toplam ${kayit.cilek} çileğin var`, W / 2, 357, 17, "#868e96"); dugme(no === 4 || no === 9 ? "Kutlama!" : "Devam ▶", 360, 376, 240, 58, "#e03131", devam, 28); }
    }
  }
  if (dokunmatik && durum === "baslik") dugme(kayit.ses ? "🔊" : "🔇", W - 80, 474, 60, 50, "rgba(0,0,0,.35)", () => { kayit.ses = !kayit.ses; kaydet(); }, 26);
  if (dokunmatik && durum === "baslik" && !uygulama) { dugme(document.fullscreenElement || document.webkitFullscreenElement ? "Küçült" : "⛶ Tam ekran", 20, 474, 150, 50, "rgba(0,0,0,.35)", tamEkran, 19); dugmeler.at(-1).tikla = true; }
  if (!kayit.ses && !(dokunmatik && durum === "baslik")) emoji("🔇", dokunmatik && durum === "oyun" ? W - 150 : W - 30, dokunmatik && durum === "oyun" ? 37 : durum === "profil" ? 30 : H - 26, 26);
  if (dokunmatik && durum === "oyun") ekranTuslariCiz();
  if (onay) onayCiz();
}
// Tam ekran: Android'de düğmeyle, izin vermeyen iPhone'da ana ekrana ekleyerek
const uygulama = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches && !document.fullscreenElement;
async function tamEkran() {
  const k = document.documentElement, ac = k.requestFullscreen || k.webkitRequestFullscreen;
  if (document.fullscreenElement || document.webkitFullscreenElement) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
  try { if (!ac) throw 0; await ac.call(k, { navigationUI: "hide" }); }
  catch (e) { alert("Bu telefonda tam ekran için:\n1. Tarayıcıda Paylaş düğmesine dokun\n2. \"Ana Ekrana Ekle\"yi seç\n3. Oyunu ana ekrandaki kaplumbağadan aç"); return; }
  try { await screen.orientation.lock("landscape"); } catch (e) {} // desteklenmiyorsa telefon elle çevrilir
}
// Telefon ve tablet için ekran tuşları
const EKRAN_TUS = [{ k: "sol", x: 62 }, { k: "sag", x: 176 }, { k: "kilic", x: 670 }, { k: "asagi", x: 784 }, { k: "yukari", x: 898 }], TUS_Y = 484, TUS_R = 48;
const parmak = new Map(); // parmak kimliği -> bastığı tuş
const gorunenTuslar = () => EKRAN_TUS.filter(t => t.k !== "kilic" || kilicVar());
function ekranTuslariCiz() {
  const basili = [...parmak.values()];
  for (const { k, x } of gorunenTuslar()) {
    oval(x, TUS_Y, TUS_R, TUS_R, basili.includes(k) ? "rgba(255,212,59,.85)" : "rgba(0,0,0,.4)");
    g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 3; g.stroke();
    if (k === "kilic") { if (hazir(KILIC)) g.drawImage(KILIC, x - 12, TUS_Y - 37, 24, 74); else emoji("⚔️", x, TUS_Y, 40); continue; }
    g.save(); g.translate(x, TUS_Y); g.rotate({ sag: 0, asagi: 1, sol: 2, yukari: 3 }[k] * Math.PI / 2);
    g.beginPath(); g.moveTo(24, 0); g.lineTo(-14, -22); g.lineTo(-14, 22); g.closePath(); g.fillStyle = "#fff"; g.fill(); g.restore();
  }
}
function haritayaGit() { if (ikili) oyuncuYukle(0); durum = "harita"; haritaSec = Math.min(kayit.acik, BOLUMLER.length - 1); sayfa = haritaSec > 4 ? 1 : 0; soru = null; saldiri = 0; mesajSure = 0; }
function devam() { if (no === 4 || no === 9) { durum = "final"; parca = []; ses.kazan(); } else haritayaGit(); }

// ---------- Girdi ----------
const TUS = { ArrowRight: "sag", KeyD: "sag", ArrowLeft: "sol", KeyA: "sol", ArrowDown: "asagi", KeyS: "asagi", ArrowUp: "yukari", KeyW: "yukari", Space: "yukari" }, ZIPLA = ["Space", "ArrowUp", "KeyW"];
addEventListener("keydown", e => {
  if (!el("isimKutu").hidden) { if (e.code === "Escape") el("isimKutu").hidden = true; return; } // isim yazılırken oyun tuşları kapalı
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (onay) { if (e.code === "Escape") onay = null; e.preventDefault(); return; }
  if (e.code.startsWith("Arrow") || e.code === "Space") e.preventDefault();
  if (TUS[e.code]) { tus[TUS[e.code]] = true; dokunmatik = false; } // klavye varsa ekran tuşlarına gerek yok
  if (e.repeat) return;
  const yon = e.code === "ArrowRight" ? 1 : e.code === "ArrowLeft" ? -1 : 0, giris = e.code === "Enter" || e.code === "NumpadEnter";
  if (e.code === "KeyM") { kayit.ses = !kayit.ses; kaydet(); return; }
  if (e.code === "Escape" && durum !== "baslik") { if (durum === "dukkan") durum = dukDonus; else if (durum === "antrenman") antrBirak(); else if (durum === "harita" || durum === "karne" || durum === "profil" || durum === "ikili") basligaGit(); else haritayaGit(); return; }
  if (durum === "oyun") { if (ZIPLA.includes(e.code)) o.tampon = 0.13; else if (e.code === "KeyX" || e.code === "KeyF") savur(); }
  else if (durum === "antrenman" && !soru) { if (giris) antrenman(); }
  else if (durum === "soru" || durum === "antrenman") {
    const n = /^(Digit|Numpad)([1234])$/.exec(e.code);
    if (n) cevapla(+n[2] - 1); else if (e.code === "KeyT") tilkiSil(); else if (giris) cevapla(soru.secili);
    else if (yon && !saldiri) { let i = soru.secili; const n = soru.sec.length; do i = (i + yon + n) % n; while (soru.elenen.includes(i)); soru.secili = i; }
  }
  else if (durum === "sira") { if (giris || e.code === "Space") siraDevam(); }
  else if (durum === "baslik") { if (e.code === "Digit2" || e.code === "Numpad2") ikiliGit(); else if (giris || e.code === "Space") haritayaGit(); else if (yon) { kayit.zorluk = Math.max(0, Math.min(3, kayit.zorluk + yon)); kaydet(); } }
  else if (durum === "harita") { if (giris || e.code === "Space") { if (sayfa === (haritaSec > 4 ? 1 : 0)) bolumSec(haritaSec); } else if (yon) haritaSec = Math.max(0, Math.min(kayit.acik, BOLUMLER.length - 1, haritaSec + yon)), sayfa = haritaSec > 4 ? 1 : 0; }
  else if (durum === "profil" || durum === "ikili") {
    const dik = e.code === "ArrowDown" ? 3 : e.code === "ArrowUp" ? -3 : 0;
    if (giris) { e.preventDefault(); (durum === "ikili" ? ikiliSec : oyuncuSec)(profSec); } else if (yon || dik) { const y = profSec + yon + dik; if (y >= 0 && y < (durum === "ikili" ? ikiliKart() : Math.min(EN_COK, prof.liste.length + 1))) profSec = y; }
  }
  else if (durum === "yoldas") {
    const n = /^(Digit|Numpad)([1-5])$/.exec(e.code);
    if (n) yoldasSec(+n[2] - 1); else if (giris) yoldasSec(kayit.yoldas); else if (yon) kayit.yoldas = Math.max(0, Math.min(4, kayit.yoldas + yon));
  }
  else if (durum === "dukkan") {
    const dik = e.code === "ArrowDown" ? 1 : e.code === "ArrowUp" ? -1 : 0; let [i, j] = dukSec;
    if (giris) malSec(i, j); else if (yon || dik) { i = Math.max(0, Math.min(3, i + dik)); j = Math.max(0, Math.min(DUKKAN[i].mal.length - 1, j + yon)); dukSec = [i, j]; }
  }
  else if (durum === "kurtardin") { if (giris) devam(); }
  else if (durum === "final" && giris) haritayaGit();
});
addEventListener("keyup", e => { if (TUS[e.code]) tus[TUS[e.code]] = false; });
addEventListener("blur", () => { for (const k in tus) tus[k] = false; parmak.clear(); });
const yer = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
const bul = e => { const [x, y] = yer(e); return dugmeler.findLast(d => x > d.x && x < d.x + d.w && y > d.y && y < d.y + d.h); };
const ekranTusu = e => { // parmağa en yakın ekran tuşu; kenardaki boşluğa basmak da sayılır
  const [x, y] = yer(e); if (y < TUS_Y - TUS_R - 24) return null;
  const t = gorunenTuslar().reduce((a, b) => Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a);
  return Math.abs(t.x - x) < 75 || x < t.x && t.k === "sol" || x > t.x && t.k === "yukari" ? t.k : null;
};
const parmakIsle = () => { const b = [...parmak.values()]; for (const k of ["sol", "sag", "asagi", "yukari"]) tus[k] = durum === "oyun" && b.includes(k); };
let bekleyen = null;
addEventListener("pointerdown", e => {
  bekleyen = null; if (!el("isimKutu").hidden) return;
  if (e.pointerType === "touch") dokunmatik = true;
  const d = bul(e);
  if (d) { if (e.pointerType === "touch" && (durum === "profil" || d.tikla)) bekleyen = d; else d.is(); return; } // dosya seçme, isim kutusu ve tam ekran telefonda ancak parmak kalkınca açılabilir
  if (e.pointerType !== "touch" || durum !== "oyun" || onay) return;
  const k = ekranTusu(e); if (!k) return;
  parmak.set(e.pointerId, k); parmakIsle();
  if (k === "yukari") o.tampon = 0.13; else if (k === "kilic") savur();
});
addEventListener("pointermove", e => { // parmak kaldırılmadan sol ile sağ arasında kayabilir
  const k = parmak.get(e.pointerId); if (!k) return;
  if (k === "sol" || k === "sag") parmak.set(e.pointerId, yer(e)[0] < (EKRAN_TUS[0].x + EKRAN_TUS[1].x) / 2 ? "sol" : "sag");
  parmakIsle();
});
for (const ad of ["pointerup", "pointercancel"]) addEventListener(ad, e => { if (parmak.delete(e.pointerId)) parmakIsle(); });
const sesAc = () => { if (kayit.ses) try { ac = ac || new AudioContext(); if (ac.state !== "running") ac.resume(); } catch (e) {} }; // telefonda ses ilk dokunuşla açılır
addEventListener("click", sesAc);
addEventListener("touchend", e => { // iPhone canvas'ta her zaman "click" göndermez, touchend hep gelir
  sesAc(); const d = bekleyen; bekleyen = null; if (d) { e.preventDefault(); d.is(); }
}, { passive: false });
el("isim").addEventListener("blur", () => scrollTo(0, 0)); // klavye kapanınca kayan sayfayı yerine al
addEventListener("contextmenu", e => { if (dokunmatik && e.target === cv) e.preventDefault(); });
cv.addEventListener("pointermove", e => { cv.style.cursor = bul(e) ? "pointer" : "default"; });

// ---------- Döngü ----------
if (prof.liste.length > 1) profileGit(); // birden fazla oyuncu varsa önce kim oynuyor diye sor
let once = performance.now(), birikim = 0;
function dongu(t) {
  birikim += Math.min(0.1, Math.max(0, (t - once) / 1000)); once = t;
  while (birikim >= 1 / 60) { guncelle(1 / 60); birikim -= 1 / 60; }
  ciz(); requestAnimationFrame(dongu);
}
requestAnimationFrame(dongu);
