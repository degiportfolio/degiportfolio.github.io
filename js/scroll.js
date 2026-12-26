/*
  Animasi scroll di tiap bagian halaman. Tampilannya diatur di css/style.css, bagian "Animasi scroll".

  - Home: semakin digulir, videonya masuk lagi ke folder, foldernya menutup, lalu memudar.
  - Contact: judul dan kontak naik satu per satu. Garis lengkungnya diatur di js/main.js.
  - Bagian lain: isinya muncul berurutan saat masuk layar, dan diputar lagi kalau digulir ke atas lalu turun lagi.
  - Tidak dipakai kalau pengunjung menyalakan "kurangi gerakan" di perangkatnya.
*/
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* ---------- Home: folder menutup mengikuti scroll ---------- */

  const home = document.querySelector("#home");
  let lewat = 0;
  let jalan = false;
  let terakhir = 0;
  const langkah = (kini) => {
    // Mendekati tujuan sedikit demi sedikit. Dihitung dari waktu, supaya sama halusnya di layar 60 maupun 120 Hz.
    const dt = Math.min(50, kini - terakhir);
    terakhir = kini;
    const tuju = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.75)));
    const beda = tuju - lewat;
    lewat = Math.abs(beda) < 0.001 ? tuju : lewat + beda * (1 - Math.exp(-dt / 75));
    home.style.setProperty("--lewat", lewat.toFixed(4));
    if (lewat !== tuju) return requestAnimationFrame(langkah);
    jalan = false;
    if (!lewat) siapkan();
  };
  const gulir = () => {
    if (jalan) return;
    jalan = true;
    terakhir = performance.now();
    requestAnimationFrame(langkah);
  };
  addEventListener("scroll", gulir, { passive: true });
  addEventListener("resize", gulir);
  gulir();

  /* ---------- Bagian lain: muncul saat masuk layar ---------- */

  const CARA = {
    judul: ".about .title, .bts .title, .projects__head .title",
    naik: ".about__text > p, .poin li, #tools li, .projects__tools, .board__info .label, .contact__head p",
    samping: ".board__title",
    foto: ".about__photo",
    kotak: ".bts .tile, .board .tile",
    pudar: ".bts__grid, .board__grid",
    baris: ".contact__title .baris",
    kanal: ".kanal",
  };
  const semua = Object.entries(CARA).flatMap(([cara, s]) => $$(s).map((n) => { n.dataset.masuk = cara; return n; }));

  // Yang masuk layar bersamaan muncul bergiliran, dari atas ke bawah lalu kiri ke kanan.
  const masuk = new IntersectionObserver((es) => {
    es.filter((e) => e.isIntersecting && !e.target.classList.contains("tampak"))
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
      .forEach((e, i) => {
        e.target.style.setProperty("--jeda", `${Math.min(i * 70, 560)}ms`);
        e.target.classList.add("tampak");
      });
    // Sudah terlewat di atas layar (misalnya dari link langsung): tidak perlu disembunyikan.
    es.forEach((e) => { if (!e.isIntersecting && e.boundingClientRect.bottom < 0) e.target.classList.add("tampak"); });
  }, { rootMargin: "0px 0px -40px" });

  // Kembali ke bawah layar: siap diputar lagi. Yang terlewat karena lompat jauh dibereskan saat sampai di Home.
  function siapkan() {
    semua.forEach((n) => { if (n.getBoundingClientRect().top > innerHeight) n.classList.remove("tampak"); });
  }
  const ulang = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting && e.boundingClientRect.top > 0) e.target.classList.remove("tampak");
  }));
  semua.forEach((n) => { masuk.observe(n); ulang.observe(n); });
})();
