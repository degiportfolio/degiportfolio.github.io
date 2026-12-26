/*
  Layar pembuka: folder di halaman Home tampil tertutup dan polos dulu, lalu dibuka dengan klik.
  Tulisan dan video di folder baru muncul setelah dibuka.

  - Dimuat di <head> supaya halaman tidak sempat terlihat sebelum folder.
  - Foldernya memakai folder yang sama dengan di Home, jadi kalau folder di Home diubah, pembuka ikut berubah.
  - Link langsung ke bagian atau video tertentu (alamat dengan #...) melewati pembuka.
  - Tampilannya diatur di css/style.css, bagian "Layar pembuka".
*/
(() => {
  const MIN = 1700;    // paling cepat selesai loading (ms), supaya animasinya sempat terlihat
  const MAKS = 4000;   // paling lama menunggu kalau koneksi lambat (ms)

  if (location.hash && location.hash !== "#home") return;
  const html = document.documentElement;
  const hematGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  html.classList.add("intro");
  history.scrollRestoration = "manual";

  document.addEventListener("DOMContentLoaded", () => {
    const $ = (s) => document.querySelector(s);
    const folder = $("#folder");
    const tombol = $("#intro-open");
    const teks = $("#intro-text");
    const reels = [...document.querySelectorAll("#hero-reels .tile")];
    const lain = [...document.querySelectorAll(".skip, .top, #hero-reels, .hero__foot, main > section:not(#home), .foot")];

    tombol.hidden = false;
    lain.forEach((n) => (n.inert = true));
    scrollTo(0, 0);

    /* ---------- Loading ---------- */

    const sekali = (n, ...jenis) => new Promise((ok) => jenis.forEach((j) => n.addEventListener(j, ok, { once: true })));
    const tunggu = [document.fonts?.ready];
    reels.forEach((t) => {
      const img = t.querySelector("img");
      const v = t.querySelector("video");
      tunggu.push(img.complete || sekali(img, "load", "error"));
      if (v && !hematGerak) tunggu.push(v.readyState > 1 || sekali(v, "loadeddata", "error"));
    });
    let beres = 0;
    tunggu.forEach((p) => Promise.resolve(p).then(() => beres++));

    const mulai = performance.now();
    let persen = 0;
    let siap = false;
    const hitung = () => {
      if (siap) return;
      const lama = performance.now() - mulai;
      const muat = lama > MAKS ? 1 : beres / tunggu.length;
      persen = Math.min(persen + .04, Math.max(persen, Math.min(lama / MIN, muat)));
      folder.style.setProperty("--muat", persen);
      teks.textContent = `Loading ${Math.round(persen * 100)}%`;
      if (persen < 1) requestAnimationFrame(hitung);
      else tandaiSiap();
    };
    const tandaiSiap = () => {
      siap = true;
      teks.textContent = matchMedia("(hover: none)").matches ? "Tap the folder to open" : "Click the folder to open";
      html.classList.add("intro-ready");
    };
    hitung();

    /* ---------- Buka ---------- */

    tombol.addEventListener("click", () => {
      siap = true;
      // Tahan posisi terakhir dari animasi melayang, supaya gerak membukanya menyambung.
      const gerak = [folder, ...reels, ...document.querySelectorAll(".folder__front > *")];
      const posisi = gerak.map((n) => {
        const { opacity, translate, transform } = getComputedStyle(n);
        return { opacity, translate, transform };
      });
      gerak.forEach((n, i) => Object.assign(n.style, posisi[i], { animation: "none" }));
      folder.getBoundingClientRect();
      html.classList.add("intro-open");
      html.classList.remove("intro", "intro-ready");
      gerak.forEach((n) => Object.assign(n.style, { opacity: "", translate: "", transform: "" }));
      lain.forEach((n) => (n.inert = false));
      history.scrollRestoration = "auto";
      $(".nav a").focus({ preventScroll: true });
      tombol.remove();
      setTimeout(() => html.classList.remove("intro-open"), hematGerak ? 400 : 1500);
    }, { once: true });
  });
})();
