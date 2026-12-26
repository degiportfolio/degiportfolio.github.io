(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const menit = (d) => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, "0")}`;
  const poster = (id, w) => `media/poster/${id}-${w}.webp`;
  const bentuk = { "9:16": "tegak", "16:9": "rebah", "1:1": "kotak" };

  /* ---------- Kartu video ---------- */

  function kartu(id, ukuran) {
    const v = VIDEO[id];
    const nama = v.klien || v.jenis;
    const b = el("button", `tile tile--${bentuk[v.rasio]}${ukuran ? ` tile--${ukuran}` : ""}`);
    b.type = "button";
    b.dataset.id = id;
    b.setAttribute("aria-label", `Play video: ${nama ? `${nama}, ` : ""}${v.judul}, length ${menit(v.durasi)}`);
    const sizes = ukuran ? "(max-width: 899px) 66vw, 620px" : "(max-width: 899px) 50vw, 290px";
    const lebar = v.rasio === "16:9" ? [720, 1440] : [480, 960];
    b.append(
      Object.assign(el("img"), {
        alt: "", loading: "lazy", decoding: "async", sizes,
        srcset: `${poster(id, 480)} ${lebar[0]}w, ${poster(id, 960)} ${lebar[1]}w`,
        src: poster(id, 480),
      }),
      el("span", "tile__cap", nama ? `<strong>${nama}</strong><span>${v.judul}</span>` : `<strong>${v.judul}</strong>`)
    );
    return b;
  }

  const urutan = [];
  const boards = $("#boards");
  PAPAN.forEach((p) => {
    const wrap = el("article", "board");
    wrap.append(el("h3", "board__title", `<b>${p.judul[0]}</b> ${p.judul[1] || ""}`.trim()));
    const grid = el("div", `board__grid${p.tata ? ` board__grid--${p.tata}` : ""}`);
    if (p.kolom) grid.style.setProperty("--kolom", p.kolom);
    p.isi.forEach((x, i) => {
      const [id, ukuran] = x.split(":");
      const t = kartu(id, ukuran);
      if (p.hpDua) t.classList.add(i < p.hpDua ? "tile--dua" : "tile--tiga");
      urutan.push(id);
      grid.append(t);
    });
    const info = el("div", "board__info");
    p.info.forEach(([a, b]) => info.append(el("p", "label", `<span>${a}</span><strong>${b}</strong>`)));
    wrap.append(grid, info);
    boards.append(wrap);
  });

  const heroWrap = $("#hero-reels");
  HERO.forEach((x) => {
    const [id, khusus] = x.split(":");
    const t = kartu(id);
    const img = $("img", t);
    img.loading = "eager";
    img.sizes = "240px";
    t.dataset.klip = khusus ? `${id}-hero` : id;
    if (khusus) {
      img.removeAttribute("srcset");
      img.src = poster(t.dataset.klip, 480);
    }
    heroWrap.append(t);
  });

  /* ---------- Kontak ---------- */

  const kontak = [
    ["email", "Email", (v) => [`mailto:${v}`, v]],
    ["instagram", "Instagram", (v) => [`https://www.instagram.com/${v.replace(/^@/, "")}/`, `@${v.replace(/^@/, "")}`]],
  ];
  kontak.forEach(([k, nama, buat]) => {
    [KONTAK[k]].flat().map((v) => (v || "").trim()).filter(Boolean).forEach((v) => {
      const [href, teks] = buat(v);
      const li = el("li", "kanal");
      const a = el("a");
      a.href = href;
      if (k !== "email") { a.target = "_blank"; a.rel = "noopener"; }
      const isi = el("span", "kanal__isi baris");
      isi.append(Object.assign(el("span"), { textContent: teks }));
      a.setAttribute("aria-label", `${nama}: ${teks}`);
      a.append(isi);
      a.insertAdjacentHTML("afterbegin", `<svg class="kanal__ikon" aria-hidden="true"><use href="#i-${k}"/></svg>`);
      a.insertAdjacentHTML("beforeend", '<svg class="kanal__panah" aria-hidden="true"><use href="#i-arrow"/></svg>');
      li.append(a);
      $("#contact-list").append(li);
    });
  });

  /* ---------- Preview: satu klip per papan, bergantian ---------- */

  const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)");
  let jeda = kurangiGerak.matches;
  const pemain = [];

  const klip = (loop) => {
    const v = el("video");
    Object.assign(v, { muted: true, playsInline: true, preload: "none", loop, tabIndex: -1, disablePictureInPicture: true });
    v.setAttribute("muted", "");
    v.setAttribute("aria-hidden", "true");
    return v;
  };
  const boleh = () => !jeda && !$("#player").open && !document.hidden;

  class Papan {
    constructor(root) {
      this.tiles = $$(".tile", root);
      this.i = -1;
      this.terlihat = false;
      this.hover = null;
      this.v = klip(false);
      this.v.addEventListener("playing", () => this.aktif?.classList.add("is-live"));
      this.v.addEventListener("timeupdate", () => {
        if (this.v.duration) this.aktif?.style.setProperty("--p", this.v.currentTime / this.v.duration);
      });
      this.v.addEventListener("ended", () => (this.hover ? this.v.play().catch(() => {}) : this.lanjut()));
      this.tiles.forEach((t, i) => {
        t.addEventListener("pointerenter", (e) => {
          if (e.pointerType !== "mouse") return;
          this.hover = t;
          if (this.aktif !== t) this.putar(i);
        });
        t.addEventListener("pointerleave", () => (this.hover = null));
      });
      new IntersectionObserver(([e]) => { this.terlihat = e.isIntersecting; this.cek(); }, { rootMargin: "-15% 0px" }).observe(root);
    }
    cek() {
      if (this.terlihat && boleh()) this.aktif ? this.v.play().catch(() => {}) : this.lanjut();
      else { this.v.pause(); if (jeda) this.lepas(); }
    }
    lepas() {
      this.aktif?.classList.remove("is-live");
      this.aktif = null;
    }
    lanjut() {
      const n = this.tiles.length;
      for (let k = 1; k <= n; k++) {
        const i = (this.i + k) % n;
        const r = this.tiles[i].getBoundingClientRect();
        const tengah = r.top + r.height / 2;
        if (tengah > 60 && tengah < innerHeight - 20) return this.putar(i);
      }
      this.lepas();
    }
    putar(i) {
      if (!boleh()) return;
      this.lepas();
      this.i = i;
      this.aktif = this.tiles[i];
      this.aktif.style.setProperty("--p", 0);
      this.aktif.insertBefore(this.v, $(".tile__cap", this.aktif));
      this.v.src = `media/preview/${this.aktif.dataset.id}.mp4`;
      this.v.play().catch(() => {});
    }
  }

  class Loop {
    constructor(root, pasangan) {
      this.terlihat = false;
      this.vs = pasangan.map(([wadah, id]) => {
        const v = klip(true);
        v.dataset.src = `media/preview/${id}.mp4`;
        v.addEventListener("playing", () => wadah.classList.add("is-live"));
        const cap = $(".tile__cap", wadah);
        wadah.insertBefore(v, cap);
        return v;
      });
      new IntersectionObserver(([e]) => { this.terlihat = e.isIntersecting; this.cek(); }).observe(root);
    }
    cek() {
      const main = this.terlihat && boleh();
      this.vs.forEach((v) => {
        if (main) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
        else v.pause();
      });
    }
  }

  $$(".board__grid").forEach((g) => pemain.push(new Papan(g)));
  pemain.push(new Loop($("#home"), $$(".tile", heroWrap).map((t) => [t, t.dataset.klip])));
  pemain.push(new Loop($("#bts"), $$("#bts .tile").map((t) => [t, t.dataset.klip])));

  const cekSemua = () => pemain.forEach((p) => p.cek());
  const setJeda = (j) => {
    jeda = j;
    document.documentElement.classList.toggle("is-paused", j);
    $$(".js-toggle").forEach((b) => {
      $("use", b).setAttribute("href", j ? "#i-play" : "#i-pause");
      $("span", b).textContent = j ? "Play previews" : "Pause previews";
    });
    cekSemua();
  };
  $$(".js-toggle").forEach((b) => b.addEventListener("click", () => setJeda(!jeda)));
  kurangiGerak.addEventListener("change", (e) => setJeda(e.matches));
  document.addEventListener("visibilitychange", cekSemua);
  setJeda(jeda);

  /* ---------- Pemutar video penuh ---------- */

  const dialog = $("#player");
  const video = $("#player-video");
  let sekarang = null;
  let posisi = null;

  /*
    Alamat video (#id) ditulis lewat History API, bukan location.hash atau history.back():
    Safari ikut menggulung halaman ke bagian menu terakhir (#home, #projects, ...) kalau alamatnya mundur.
    Membuka video menambah satu langkah riwayat, jadi tombol Back tetap menutup pemutar.
  */
  const tulis = (cara, state, hash) => {
    try { history[`${cara}State`](state, "", hash || location.pathname + location.search); }
    catch { history[`${cara}State`](state, ""); }
  };
  const diam = () => { if (posisi != null && Math.abs(scrollY - posisi) > 1) scrollTo({ top: posisi, behavior: "instant" }); };

  function tampil(id) {
    const v = VIDEO[id];
    sekarang = id;
    $("#player-client-label").textContent = v.klien ? "Client" : "Content";
    $("#player-client").textContent = v.klien || v.jenis;
    $("#player-client").parentElement.hidden = !(v.klien || v.jenis);
    $("#player-title").textContent = v.judul;
    $("#player-meta").textContent = `${v.rasio}, ${menit(v.durasi)}`;
    const link = $("#player-link");
    link.hidden = !(v.ig || v.tt);
    if (!link.hidden) {
      link.href = v.ig || v.tt;
      $("use", link).setAttribute("href", v.ig ? "#i-instagram" : "#i-tiktok");
      $("span", link).textContent = v.ig ? "View on Instagram" : "View on TikTok";
    }
    dialog.dataset.bentuk = bentuk[v.rasio];
    video.poster = poster(id, 960);
    video.src = `media/video/${id}.mp4`;
    if (!dialog.open) {
      posisi = scrollY;
      dialog.showModal();
    }
    cekSemua();
    video.play().catch(() => {});
  }
  const geser = (n) => {
    const id = urutan[(urutan.indexOf(sekarang) + n + urutan.length) % urutan.length];
    tulis("replace", { ...history.state, video: id }, `#${id}`);
    tampil(id);
  };
  const dariAlamat = () => {
    const id = history.state?.video || decodeURIComponent(location.hash.slice(1));
    if (!VIDEO[id]) { if (dialog.open) dialog.close(); }
    else if (id !== sekarang) tampil(id);
  };

  document.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (!t) return;
    const id = t.dataset.id;
    // Langkah riwayat sisa video sebelumnya dipakai lagi, supaya tidak menumpuk.
    const sisa = history.state?.asal != null;
    tulis(sisa ? "replace" : "push", { video: id, asal: sisa ? history.state.asal : location.hash }, `#${id}`);
    tampil(id);
  });
  addEventListener("popstate", dariAlamat);
  addEventListener("hashchange", dariAlamat);
  $("#player-prev").addEventListener("click", () => geser(-1));
  $("#player-next").addEventListener("click", () => geser(1));
  $("#player-link").addEventListener("click", () => video.pause());
  $("#player-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog || e.target.matches(".player__in, .player__stage")) dialog.close(); });
  dialog.addEventListener("keydown", (e) => {
    if (e.target === video) return;
    if (e.key === "ArrowRight") geser(1);
    if (e.key === "ArrowLeft") geser(-1);
  });
  dialog.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
    const { video: terbuka, asal } = history.state || {};
    if (terbuka || VIDEO[location.hash.slice(1)]) tulis("replace", asal == null ? null : { asal }, asal);
    sekarang = null;
    diam();
    requestAnimationFrame(diam);
    cekSemua();
  });
  dariAlamat();
  posisi = null; // dibuka dari link langsung: biarkan browser yang mengatur posisi halaman

  /* ---------- Navigasi ---------- */

  const links = $$(".nav a");
  const pill = $(".nav__pill");
  const taruhPill = () => {
    const a = $('.nav a[aria-current="true"]');
    pill.style.width = `${a.offsetWidth}px`;
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  const pilih = (id) => {
    links.forEach((a) => (a.hash === `#${id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    document.documentElement.classList.toggle("past-hero", id !== "home");
    taruhPill();
  };
  const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && pilih(e.target.dataset.section || e.target.id)), { rootMargin: "-45% 0px -54% 0px" });
  $$("[data-section]").forEach((s) => spy.observe(s));
  addEventListener("resize", taruhPill);
  document.fonts?.ready.then(() => { taruhPill(); $(".nav").classList.add("is-ready"); });
  taruhPill();

  /* ---------- Gerak sekali jalan ---------- */

  const sekali = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); sekali.unobserve(e.target); }
  }), { threshold: 0.35 });
  sekali.observe($("#tools"));

  // Garis di Contact tergambar saat bagiannya terlihat, dan siap diulang setelah keluar layar.
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.intersectionRatio >= 0.35) e.target.classList.add("is-in");
    else if (!e.isIntersecting) e.target.classList.remove("is-in");
  }), { threshold: [0, 0.35] }).observe($(".contact__line"));
})();
