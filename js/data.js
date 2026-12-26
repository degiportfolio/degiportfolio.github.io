/*
  Semua isi portfolio diatur dari file ini.

  - Ganti KONTAK di bawah. Baris yang kosong tidak ditampilkan. Ingat, isi file ini bisa dilihat semua orang.
  - Tiap video punya "id". Nama file-nya harus sama di tiga folder:
      media/video/<id>.mp4        video penuh
      media/preview/<id>.mp4      klip pendek tanpa suara untuk di grid
      media/poster/<id>-480.webp  gambar diam (dan -960.webp untuk ukuran besar)
  - "ig" (boleh kosong) = link postingan Instagram. Kalau diisi, muncul tombol "View on Instagram" di pemutar.
  - "tt" (boleh kosong) = link video TikTok. Kalau diisi, tombolnya jadi "View on TikTok".
  - "klien" = nama client. Untuk konten sendiri pakai "jenis" (misalnya Review atau Unboxing).
  - "papan" mengatur urutan dan ukuran video di bagian Projects.
*/

const KONTAK = {
  email: "degicahyanto@gmail.com",
  instagram: ["degichynt", "dg.archiveee_"],      // tanpa @, boleh lebih dari satu
};

const VIDEO = {
  // Campaign Video (folder CAMPAIGN)
  "happy-tos-greetings":              { klien: "Happy Tos",            judul: "Greetings Ji Chang Wook",          rasio: "16:9", durasi: 109, ig: "https://www.instagram.com/reel/DWneUjLiVbX/" },
  "jim-joker-reels-1":                { klien: "Jim Joker × Kahf",     judul: "Your Way, Your Stand",             rasio: "9:16", durasi: 43, ig: "https://www.instagram.com/reel/DdtTaMmJnCR/" },
  "mc-lewis-sambal":                  { klien: "Mc Lewis",             judul: "Sambal Terasi",                    rasio: "9:16", durasi: 57, ig: "https://www.instagram.com/reel/DcyFNmTDTVS/" },
  "ubs-fortune-recap":                { klien: "Double Fortune × UBS", judul: "Recap",                            rasio: "9:16", durasi: 30, ig: "https://www.instagram.com/reel/DeOFPmtRzVz/" },

  // Fashion (folder FASHION)
  "cottonwell-reels-juni":            { klien: "Cotton Well",          judul: "June Reels",                       rasio: "16:9", durasi: 31 },
  "tochimaya-contigo":                { klien: "Tochimaya",            judul: "Contigo",                          rasio: "9:16", durasi: 21 },
  "trekkers-modern-motion":           { klien: "Trekkers Lite",        judul: "Modern Motion",                    rasio: "9:16", durasi: 35 },
  "jim-joker-reels-3":                { klien: "Jim Joker",            judul: "Reels 3",                          rasio: "9:16", durasi: 66 },
  "cottonwell-lyon-2":                { klien: "Cotton Well",          judul: "Lyon Waffle, Reels 2",             rasio: "9:16", durasi: 20 },
  "trekkers-ads-2":                   { klien: "Trekkers Lite",        judul: "Ads 2",                            rasio: "9:16", durasi: 34 },
  "cottonwell-capri-1":               { klien: "Cotton Well",          judul: "Capri, Reels 1",                   rasio: "9:16", durasi: 30 },
  "tochimaya-reels-7":                { klien: "Tochimaya",            judul: "Reels 7",                          rasio: "9:16", durasi: 32 },
  "cottonwell-lyon-1":                { klien: "Cotton Well",          judul: "Lyon Waffle, Reels 1",             rasio: "9:16", durasi: 16 },
  "cottonwell-capri-4":               { klien: "Cotton Well",          judul: "Capri, Reels 4",                   rasio: "9:16", durasi: 26 },

  // Food & Beverage (folder FOOD & BEVERAGE)
  "jade-imperial-chinese-new-year":   { klien: "Jade Imperial",        judul: "Chinese New Year",                 rasio: "9:16", durasi: 31 },
  "midnight-baker-chef":              { klien: "Midnight Baker",       judul: "Reels 1",                          rasio: "9:16", durasi: 119 },
  "tho-twinings":                     { klien: "THO × Twinings",       judul: "Heritage Earl Grey",               rasio: "9:16", durasi: 41 },
  "midnight-baker-reels-2":           { klien: "Midnight Baker",       judul: "Reels 2",                          rasio: "9:16", durasi: 19 },
  "ragi-christmas":                   { klien: "Ragi",                 judul: "Christmas",                        rasio: "9:16", durasi: 30 },
  "jade-imperial-catering":           { klien: "Jade Imperial",        judul: "Weekly Catering",                  rasio: "9:16", durasi: 26 },

  // Jewellery (folder JEWELLERY)
  "wahyu-redjo-signature":            { klien: "Wahyu Redjo",          judul: "Your Signature, in Gold",          rasio: "9:16", durasi: 36 },
  "poh-seng-blue-1":                  { klien: "Poh Seng",             judul: "Blue Collection, Reels 1",         rasio: "9:16", durasi: 14 },
  "poh-seng-everyday-classic":        { klien: "Poh Seng",             judul: "The New Everyday Classic",         rasio: "9:16", durasi: 16 },
  "ubs-gold-prive-style":             { klien: "UBS Gold Privé",       judul: "More Than What I Wear",            rasio: "9:16", durasi: 19 },
  "wr-premiere-gambit":               { klien: "WR Premiere",          judul: "Own the Gambit",                   rasio: "9:16", durasi: 34 },
  "poh-seng-blue-3":                  { klien: "Poh Seng",             judul: "Blue Collection, Reels 3",         rasio: "9:16", durasi: 13 },
  "ubs-gold-prive-letter":            { klien: "UBS Gold Privé",       judul: "For the Love That Outlasts Everything",rasio: "9:16", durasi: 23 },

  // Social Media (folder SOCIAL MEDIA)
  "trekkers-sneakers":                { klien: "Trekkers Lite",        judul: "Sneaker Collection",               rasio: "9:16", durasi: 34 },
  "vamos-chase-your-pace":            { klien: "Vamos",                judul: "Chase Your Pace",                  rasio: "9:16", durasi: 18 },
  "foxy-affairs-shave-routine":       { klien: "Foxy Affairs",         judul: "Upgrade Your Routine",             rasio: "9:16", durasi: 28 },
  "lead-the-change-lost-villa":       { klien: "Lead The Change",      judul: "The Lost Villa",                   rasio: "9:16", durasi: 102 },
  "keme-gold-girlie":                 { klien: "Keme by Poh Seng",     judul: "Gold Girlie",                      rasio: "9:16", durasi: 13 },
  "aldo-cordless-drill":              { klien: "Aldo",                 judul: "Cordless & 10 mm Corded Drill",    rasio: "9:16", durasi: 60 },
  "foxy-affairs-new-collection":      { klien: "Foxy Affairs",         judul: "New Collection Line-Up",           rasio: "9:16", durasi: 24 },
  "pijm-xap100":                      { klien: "PIJM",                 judul: "XCMG XAP100",                      rasio: "9:16", durasi: 38 },
  "foxy-affairs-this-or-that":        { klien: "Foxy Affairs",         judul: "This or That",                     rasio: "9:16", durasi: 25 },
  "poh-seng-workshop":                { klien: "Poh Seng",             judul: "Jewellery Workshop",               rasio: "9:16", durasi: 19 },
  "foxy-affairs-period-tips":         { klien: "Foxy Affairs",         judul: "3 Period Tips",                    rasio: "9:16", durasi: 30 },

  // Talking Head (folder TALKING HEAD)
  "porta-reels-ads-1":                { klien: "Porta Branding",       judul: "Reels Ads 1",                      rasio: "9:16", durasi: 29 },
  "aeroviation-situational-awareness":{ klien: "Aeroviation",          judul: "Situational Awareness",            rasio: "9:16", durasi: 71 },
  "financial-security-questions":     { klien: "Ms Beverly",           judul: "3 Questions for Financial Security", rasio: "9:16", durasi: 67 },
  "porta-reels-ads-2":                { klien: "Porta Branding",       judul: "Reels Ads 2",                      rasio: "9:16", durasi: 32 },

  // Motion Graphics (folder MOTION)
  "gorjes-mid-month-sale":            { klien: "Gorjes",               judul: "Mid Month Sale",                   rasio: "1:1",  durasi: 10 },
  "babymax-logo":                     { klien: "Babymax",              judul: "Logo Animation",                   rasio: "1:1",  durasi: 15 },
  "babymax-visual-atmosphere":        { klien: "Babymax",              judul: "Visual Atmosphere",                rasio: "1:1",  durasi: 15 },
  "cottonwell-motion-lyon":           { klien: "Cotton Well",          judul: "Lyon Waffle Motion",               rasio: "9:16", durasi: 13 },
  "cottonwell-motion-juni":           { klien: "Cotton Well",          judul: "June Motion",                      rasio: "9:16", durasi: 13 },

  // Content Creator (folder CONTENT CREATOR, dari TikTok @degichynt)
  "maono-t1-plus-review":            { jenis: "Review",               judul: "Maono T1 Plus",                    rasio: "9:16", durasi: 87, tt: "https://www.tiktok.com/@degichynt/video/7644440676809084168" },
  "fantech-shooter-iii-unboxing":    { jenis: "Unboxing",             judul: "Fantech WGP Shooter III",          rasio: "9:16", durasi: 56, tt: "https://www.tiktok.com/@degichynt/video/7631217772344790290" },
  "pov-grandmas-house":              { jenis: "POV",                  judul: "Visiting Grandma's House",         rasio: "9:16", durasi: 34, tt: "https://www.tiktok.com/@degichynt/video/7633680495670283528" },
  "viltrox-air-15mm-review":         { jenis: "Review",               judul: "Viltrox Air 15mm F1.7",            rasio: "9:16", durasi: 47, tt: "https://www.tiktok.com/@degichynt/video/7632207198579379463" },
  "setup-vs-shot":                   { jenis: "Behind the Scenes",    judul: "The Setup vs The Shot",            rasio: "9:16", durasi: 13, tt: "https://www.tiktok.com/@degichynt/video/7638076073690877192" },
  "maono-t1-plus-unboxing":          { jenis: "Unboxing",             judul: "Maono T1 Plus",                    rasio: "9:16", durasi: 27, tt: "https://www.tiktok.com/@degichynt/video/7644332493625249032" },
};

/*
  Tiga video yang keluar dari folder di halaman Home (kiri, tengah, kanan).
  Cukup tulis id-nya. Tambahkan ":hero" kalau ada potongan klip khusus untuk folder:
    media/preview/<id>-hero.mp4 dan media/poster/<id>-hero-480.webp
*/
const HERO = ["cottonwell-lyon-2:hero", "jim-joker-reels-1:hero", "midnight-baker-reels-2:hero"];

/*
  Satu papan = satu folder di assets, nama papannya sama dengan nama foldernya.
    isi     daftar id video. Tambahkan ":besar" (2×2 kotak) atau ":lebar" (3 kotak).
    kolom   jumlah kolom di layar lebar (kalau tidak ditulis: 6).
    hpDua   di HP: berapa video pertama yang tampil berdua per baris. Sisanya bertiga.
  Supaya tidak ada kotak kosong, jumlah kotaknya harus habis dibagi jumlah kolom
  (video biasa = 1 kotak, ":besar" = 4, ":lebar" = 3).
*/
const PAPAN = [
  {
    judul: ["Campaign", "Video"],
    isi: ["happy-tos-greetings:lebar", "jim-joker-reels-1", "mc-lewis-sambal", "ubs-fortune-recap"],
    info: [["Clients", "Happy Tos, Jim Joker × Kahf, Mc Lewis, Double Fortune × UBS"]],
  },
  {
    judul: ["Fashion"],
    isi: ["cottonwell-reels-juni:lebar", "tochimaya-contigo", "trekkers-modern-motion", "jim-joker-reels-3", "cottonwell-lyon-2", "trekkers-ads-2", "cottonwell-capri-1", "tochimaya-reels-7", "cottonwell-lyon-1", "cottonwell-capri-4"],
    info: [["Industry", "Menswear, shoes, bags"], ["Clients", "Cotton Well, Tochimaya, Trekkers Lite, Jim Joker"]],
  },
  {
    judul: ["Food", "& Beverage"],
    isi: ["jade-imperial-chinese-new-year:besar", "midnight-baker-chef", "tho-twinings", "midnight-baker-reels-2:besar", "ragi-christmas", "jade-imperial-catering"],
    info: [["Clients", "Jade Imperial, Midnight Baker, THO × Twinings, Ragi"]],
  },
  {
    judul: ["Jewellery"], kolom: 8, hpDua: 4,
    isi: ["wahyu-redjo-signature:besar", "poh-seng-blue-1", "poh-seng-everyday-classic", "ubs-gold-prive-style:besar", "wr-premiere-gambit:besar", "poh-seng-blue-3", "ubs-gold-prive-letter"],
    info: [["Clients", "Wahyu Redjo, WR Premiere, UBS Gold Privé, Poh Seng"]],
  },
  {
    judul: ["Social", "Media"], kolom: 7, hpDua: 2,
    isi: ["trekkers-sneakers:besar", "vamos-chase-your-pace", "foxy-affairs-shave-routine", "lead-the-change-lost-villa", "keme-gold-girlie", "aldo-cordless-drill", "foxy-affairs-new-collection", "pijm-xap100", "foxy-affairs-this-or-that", "poh-seng-workshop", "foxy-affairs-period-tips"],
    info: [["Industry", "Shoes, personal care, jewellery, travel, power tools, heavy equipment"], ["Clients", "Trekkers Lite, Vamos, Foxy Affairs, Lead The Change, Keme by Poh Seng, Poh Seng, Aldo, PIJM"]],
  },
  {
    judul: ["Talking", "Head"], kolom: 4, hpDua: 4,
    isi: ["porta-reels-ads-1", "aeroviation-situational-awareness", "financial-security-questions", "porta-reels-ads-2"],
    info: [["Industry", "Creative agency, aviation, finance"], ["Clients", "Porta Branding, Aeroviation, Ms Beverly"]],
  },
  {
    judul: ["Motion", "Graphics"], tata: "sejajar",
    isi: ["gorjes-mid-month-sale", "babymax-logo", "babymax-visual-atmosphere", "cottonwell-motion-lyon", "cottonwell-motion-juni"],
    info: [["Clients", "Gorjes, Babymax, Cotton Well"]],
  },
  {
    judul: ["Content", "Creator"], hpDua: 6,
    isi: ["maono-t1-plus-review", "fantech-shooter-iii-unboxing", "pov-grandmas-house", "viltrox-air-15mm-review", "setup-vs-shot", "maono-t1-plus-unboxing"],
    info: [["Content", "Reviews, unboxing, tips & tricks, tutorials"], ["TikTok", '<a href="https://www.tiktok.com/@degichynt" target="_blank" rel="noopener">@degichynt</a>']],
  },
];
