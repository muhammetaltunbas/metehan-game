# 🐢 Kaplumbağa Metehan

Matematikle ilerleyen, 2 boyutlu bir platform oyunu. Pelerinli kaplumbağa Metehan canavarların sorularını çözerek sınıf arkadaşlarını kurtarır ve çalınan okul eşyalarını geri alır.

7-9 yaş için hazırlandı. Balkabağı Kralı ve kılıç, Metehan'ın kendi çizimleridir.

## Nasıl oynanır?

Kurulum ve internet gerekmez. Projeyi indirip `index.html` dosyasına çift tıklamak yeterlidir. Güncel Chrome veya Safari önerilir.

| Tuş | Ne yapar? |
|---|---|
| ⬅ ➡ | Yürür |
| Boşluk veya ⬆ | Zıplar |
| ⬇ | Kabuğa saklanır |
| Ok tuşları | Denizaltı ve Uzay bölümlerinde serbestçe yüzer, uçar |
| 1 2 3 4 veya fare | Soruyu cevaplar |
| X | Kılıcı savurur (dükkândan alınınca) |
| T | Tilkinin gücüyle yanlış bir şıkkı siler |
| M | Sesi açar, kapatır |
| Esc | Haritaya veya önceki ekrana döner |

Telefon ve tablette yön, zıplama, saklanma ve (alınınca) kılıç tuşları ekranda görünür. Telefonu yan çevirmek gerekir.

Ana ekrandaki **Tam ekran** düğmesi Android'de oyunu tam ekran yapar. iPhone'da tarayıcının Paylaş menüsünden **Ana Ekrana Ekle** seçilip oyun oradan açılır.

## Bölümler

| 1. Dünya: Arkadaşlarını kurtar | 2. Dünya: Okul eşyalarını geri al |
|---|---|
| 1. Yeşil Orman | 6. Denizaltı |
| 2. Güneşli Sahil | 7. Balkabağı Tarlası |
| 3. Kristal Mağara | 8. Dinozor Vadisi |
| 4. Karlı Dağ | 9. Uzay |
| 5. Canavar Kalesi | 10. Hız Pisti |

## Özellikler

- **Dört zorluk:** Kolay, Orta, Zor ve Usta. Toplama, çıkarma, çarpma, bölme, eksik sayı, iki işlem ve örüntü soruları.
- **Öğrenme desteği:** Yanlış cevapta ipucu, ikinci yanlışta adım adım çözüm. Zorlanılan konular ve yanlış yapılan sorular daha sık gelir.
- **Karne:** Her konuda ilk denemede kaç sorunun doğru yapıldığını gösterir.
- **Antrenman:** Canavarsız ve süresiz 10 soru.
- **Çilek Dükkânı:** Toplanan çileklerle şapka, gözlük, pelerin ve kılıç alınır.
- **Arkadaş güçleri:** 2. Dünya'da her arkadaşın ayrı bir gücü vardır.
- **2 kişilik mod:** İki oyuncu aynı bölümü paylaşır, her doğru cevaptan sonra sıra değişir.
- **Oyuncular:** En fazla 6 oyuncu, her birinin ilerlemesi ayrıdır.

## İlerleme ve yedek

İlerleme tarayıcıda otomatik saklanır. Site verileri silinirse ya da oyun başka bir tarayıcıda açılırsa görünmez. **Oyuncu değiştir** ekranındaki **Yedekle** ve **Yedek yükle** düğmeleriyle dosyaya alınıp geri yüklenebilir.

Yedek dosyaları oyuncu bilgisi içerdiği için `.gitignore` ile depo dışında tutulur.

## Kişiselleştirme

`ayarlar.js` dosyasından ilk oyuncunun adı, beş arkadaşın adı ve simgesi ile kılıcın fiyatı değiştirilebilir.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa ve yeni oyuncu formu |
| `oyun.js` | Oyunun tamamı: bölümler, sorular, fizik, çizim, kayıt |
| `ayarlar.js` | Kolayca değiştirilebilen ayarlar |
| `manifest.json` | Ana ekrana eklenince kullanılan ad, simge ve tam ekran ayarı |
| `resimler/` | Metehan'ın çizimlerinden hazırlanan görseller |

Saf HTML, Canvas ve JavaScript ile yazıldı; dış kütüphane ve derleme adımı yoktur.
