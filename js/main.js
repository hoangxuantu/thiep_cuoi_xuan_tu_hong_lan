(function () {
  "use strict";
  const W = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : ""), W);

  // Cache-busting version cho tài nguyên ảnh/nhạc
  const asset = (src) => (src && W.version ? `${src}${src.includes("?") ? "&" : "?"}v=${encodeURIComponent(W.version)}` : src);
  W.heroImage = asset(W.heroImage);
  W.heroImageMobile = asset(W.heroImageMobile || W.heroImage);
  W.coupleBanner = asset(W.coupleBanner || W.heroImage);
  W.groom.photo = asset(W.groom.photo);
  W.groom.portrait = asset(W.groom.portrait || W.groom.photo);
  W.bride.photo = asset(W.bride.photo);
  W.bride.portrait = asset(W.bride.portrait || W.bride.photo);
  W.receptionsPhoto = asset(W.receptionsPhoto || "images/gallery-7.jpg");
  if (Array.isArray(W.receptions)) {
    W.receptions.forEach((r) => { if (r.photo) r.photo = asset(r.photo); });
  }
  W.eventsPhoto = asset(W.eventsPhoto || "images/gallery-15.jpg");
  W.events.forEach((e) => { if (e.photo) e.photo = asset(e.photo); });
  W.galleryItems = (W.gallery || []).map((it) =>
    typeof it === "string" ? { src: asset(it) } : { ...it, src: asset(it.src) }
  );
  W.gifts.forEach((g) => (g.qr = asset(g.qr)));
  if (W.music) W.music = asset(W.music);

  const WEEKDAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const pad = (n) => String(n).padStart(2, "0");
  const fmtSpacedDate = (d) => `${pad(d.getDate())} . ${pad(d.getMonth() + 1)} . ${d.getFullYear()}`;
  const fmtTimeColon = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

  W.couple = `${W.groom.name} & ${W.bride.name}`;
  document.title = `${W.couple} — 17.01.2027`;
  const mainDate = new Date(W.weddingDate);
  const groomReception = (W.receptions || []).find((r) => r.id === "groom-party") || {};

  /* ---------- Bind text ---------- */
  $$("[data-bind]").forEach((el) => (el.textContent = get(el.dataset.bind)));

  /* ---------- Guest name (?to=Tên khách) ---------- */
  const guest = new URLSearchParams(location.search).get("to");
  if (guest) {
    $("#guestName").textContent = guest;
    $$(".guest-inline").forEach((el) => (el.textContent = guest));
    if ($("#rsvpNameInput")) $("#rsvpNameInput").value = guest;
    if ($("#wishNameInput")) $("#wishNameInput").value = guest;
  }

  /* ---------- Hero & Countdown ---------- */
  $("#heroDate").textContent = `${WEEKDAYS[mainDate.getDay()]} · ${fmtSpacedDate(mainDate)} · TP. HỒ CHÍ MINH`;
  $("#cdSolarLine").textContent = `${WEEKDAYS[mainDate.getDay()]}, ${fmtSpacedDate(mainDate)}`;

  function tick() {
    let diff = Math.max(0, mainDate - Date.now()) / 1000;
    const d = Math.floor(diff / 86400); diff %= 86400;
    const h = Math.floor(diff / 3600); diff %= 3600;
    const m = Math.floor(diff / 60); const s = Math.floor(diff % 60);
    $("#cd-d").textContent = pad(d); $("#cd-h").textContent = pad(h);
    $("#cd-m").textContent = pad(m); $("#cd-s").textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Google Calendar link ---------- */
  const toGCal = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(mainDate.getTime() + 3 * 3600 * 1000);
  $("#calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent("Wedding: " + W.couple)}` +
    `&dates=${toGCal(mainDate)}/${toGCal(end)}` +
    `&location=${encodeURIComponent((groomReception.venue || "") + ", " + (groomReception.address || ""))}` +
    `&details=${encodeURIComponent("Trân trọng kính mời bạn đến dự tiệc cưới của " + W.couple)}`;

  /* ---------- Couple Lookbook Cards ---------- */
  const coupleCardHTML = (p, posClass, enRole) => `
    <div class="couple-portrait-wrap">
      <img class="${posClass}" src="${esc(p.portrait)}" alt="${esc(p.fullName)}" loading="lazy" onerror="this.style.visibility='hidden'">
    </div>
    <div class="couple-meta-top">
      <span class="micro-label">${enRole}</span>
      <span class="micro-label">${esc(p.role)}</span>
    </div>
    <h3 class="couple-name-serif">${esc(p.fullName)}</h3>
    ${(p.father || p.mother) ? `
    <div class="couple-parents">
      ${p.father ? `<span class="cp-prefix">Bố</span><strong>${esc(p.father)}</strong>` : ""}
      ${p.mother ? `<span class="cp-prefix">Mẹ</span><strong>${esc(p.mother)}</strong>` : ""}
    </div>` : ""}`;
  $("#groomCard").innerHTML = coupleCardHTML(W.groom, "pos-groom", "THE GROOM");
  $("#brideCard").innerHTML = coupleCardHTML(W.bride, "pos-bride", "THE BRIDE");

  /* ---------- Thông Tin Tiệc Cưới (1 ảnh gallery-7.jpg chung cho cả Nhà Gái & Nhà Trai) ---------- */
  if ($("#receptions") && Array.isArray(W.receptions)) {
    const recColsHTML = W.receptions.map((r) => `
      <div class="reception-col">
        <span class="micro-label">${esc(r.kicker)}</span>
        <h3 class="reception-title">${esc(r.title)}</h3>
        <p class="reception-guest">Trân trọng kính mời <strong class="guest-inline">${esc(guest || "Quý khách")}</strong></p>

        <div class="reception-date-row">
          <span class="reception-date">${esc(r.date)}</span>
          <span class="reception-weekday">${esc(r.weekday)}</span>
        </div>

        <div class="reception-timeline">
          <div class="rt-col">
            <strong>${esc(r.welcome)}</strong>
            <span>Đón khách</span>
          </div>
          <div class="tl-bar" aria-hidden="true"><i></i></div>
          <div class="rt-col rt-right">
            <strong>${esc(r.start)}</strong>
            <span>Khai tiệc</span>
          </div>
        </div>

        <div class="reception-venue">
          <span class="micro-label">ĐỊA ĐIỂM</span>
          <strong>${esc(r.venue)}</strong>
          <p>${esc(r.address)}</p>
        </div>

        <div class="ed-event-actions">
          <a class="btn-editorial btn-dark" href="#rsvp" data-rsvp-event="${esc(r.eventName)}">Xác nhận</a>
          ${r.map ? `<a class="btn-editorial btn-outline" href="${esc(r.map)}" target="_blank" rel="noopener">Bản đồ &#8599;</a>` : ""}
        </div>
      </div>`).join("");

    $("#receptions").innerHTML = `
      <article class="receptions-shared-card reveal">
        <div class="receptions-shared-media">
          <img src="${esc(W.receptionsPhoto)}" alt="Tiệc Cưới Nhà Gái & Nhà Trai" loading="lazy">
        </div>
        <div class="receptions-shared-body">${recColsHTML}</div>
      </article>`;
  }

  /* ---------- Lịch Trình Hôn Lễ (1 ảnh chung khoe nhẫn cho Lễ Vu Quy & Lễ Thành Hôn) ---------- */
  const eventsItemsHTML = W.events.map((e) => {
    const d = new Date(e.datetime);
    const timeVal = e.timeLabel || `${fmtTimeColon(d)} — ${WEEKDAYS[d.getDay()]}, ${fmtSpacedDate(d)}`;
    return `<div class="ev-shared-item">
      <h4 class="ed-event-title">${esc(e.title)}</h4>
      <div class="ed-spec-list">
        <div class="ed-spec-row">
          <span class="ed-spec-key">THỜI GIAN</span>
          <div class="ed-spec-val">${esc(timeVal)}</div>
        </div>
        <div class="ed-spec-row">
          <span class="ed-spec-key">ĐỊA ĐIỂM</span>
          <div class="ed-spec-val">${esc(e.venue)}<small>${esc(e.address)}</small></div>
        </div>
      </div>
      <div class="ed-event-actions">
        <a class="btn-editorial btn-dark" href="#rsvp" data-rsvp-event="${esc(e.title)}">Xác nhận</a>
        ${e.map ? `<a class="btn-editorial btn-outline" href="${esc(e.map)}" target="_blank" rel="noopener">Bản đồ &#8599;</a>` : ""}
      </div>
    </div>`;
  }).join("");

  $("#events").innerHTML = `<article class="events-shared-card reveal">
    <div class="events-shared-media">
      <img src="${esc(W.eventsPhoto)}" alt="Lễ Vu Quy & Lễ Thành Hôn" loading="lazy">
    </div>
    <div class="events-shared-body">${eventsItemsHTML}</div>
  </article>`;

  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-rsvp-event]");
    if (!btn) return;
    const sel = $("#rsvpEventSelect");
    const targetVal = (btn.dataset.rsvpEvent || "").toLowerCase();
    if (!sel) return;
    const match = [...sel.options].find(
      (o) => o.value.toLowerCase() === targetVal || o.value.toLowerCase().includes(targetVal)
    );
    if (match) sel.value = match.value;
    const yesRadio = document.querySelector('#rsvpForm input[name="attend"][value="yes"]');
    if (yesRadio && !yesRadio.checked) {
      yesRadio.checked = true;
      yesRadio.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });

  /* ---------- Story (nếu có) ---------- */
  if ($("#timeline") && Array.isArray(W.story) && W.story.length) {
    $("#timeline").innerHTML = W.story.map((s) => `
      <div class="tl-item reveal">
        <p class="date">${esc(s.date)}</p>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </div>`).join("");
  }

  /* ---------- Một Số Hình Ảnh Cưới Của Chúng Mình (10 ảnh, không chú thích) + Lightbox ---------- */
  const totalPhotos = W.galleryItems.length;
  if ($("#galleryCountMeta")) $("#galleryCountMeta").textContent = `${pad(totalPhotos)} PHOTOGRAPHS`;
  $("#galleryGrid").innerHTML = W.galleryItems.map((it, idx) => {
    const cls = [
      "mag-item",
      "reveal",
      it.span || "w6",
      it.mspan || "m2",
      it.stagger ? "is-stagger" : "",
      it.matted ? "is-matted" : "",
    ].filter(Boolean).join(" ");
    const delay = (idx % 3) * 90;
    return `<figure class="${cls}" data-i="${idx}" style="--d:${delay}ms">
      <div class="mag-media aspect-${esc(it.aspect || "port")}">
        <img src="${esc(it.src)}" alt="Ảnh cưới ${pad(idx + 1)}" loading="lazy" onerror="this.closest('figure').remove()">
      </div>
    </figure>`;
  }).join("");

  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCount = $("#lbCounter");
  let cur = 0;
  const show = (i) => {
    if (!totalPhotos) return;
    cur = (i + totalPhotos) % totalPhotos;
    const item = W.galleryItems[cur];
    lbImg.style.opacity = "0.35";
    lbImg.src = item.src;
    lbImg.onload = () => { lbImg.style.opacity = "1"; };
    if (lbCount) lbCount.textContent = `${pad(cur + 1)} / ${pad(totalPhotos)}`;
  };
  $("#galleryGrid").addEventListener("click", (e) => {
    const f = e.target.closest("figure[data-i]"); if (!f) return;
    show(+f.dataset.i); lb.hidden = false;
  });
  $(".lb-close").onclick = () => (lb.hidden = true);
  $(".lb-prev").onclick = () => show(cur - 1);
  $(".lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") lb.hidden = true;
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    }
  });
  // Vuốt trái/phải chuyển ảnh trên điện thoại
  let touchX = 0;
  lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- Gifts (chỉ hiển thị QR, tên & nút tải mã QR) ---------- */
  $("#gifts").innerHTML = W.gifts.map((g, idx) => {
    const dlName = g.fileName || (idx === 0 ? "QR-Hoang-Xuan-Tu.jpg" : "QR-Tran-Thi-Hong-Lan.jpg");
    const roleLabel = g.role || (idx === 0 ? "GROOM · NHÀ TRAI" : "BRIDE · NHÀ GÁI");
    return `
    <div class="gift reveal">
      <span class="micro-label gift-role">${esc(roleLabel)}</span>
      ${g.qr ? `<div class="gift-qr-wrap"><img class="gift-qr" src="${esc(g.qr)}" alt="Mã QR mừng cưới — ${esc(g.owner)}" loading="lazy"></div>` : ""}
      <p class="gift-owner">${esc(g.owner)}</p>
      <div class="gift-actions">
        ${g.qr ? `<a class="btn-editorial btn-dark" href="${esc(g.qr)}" download="${esc(dlName)}">TẢI MÃ QR</a>` : ""}
      </div>
    </div>`;
  }).join("");

  /* ---------- Storage (Google Sheets hoặc localStorage) ---------- */
  async function save(type, data) {
    const record = { type, ...data, time: new Date().toISOString() };
    const key = "wedding_" + type;
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    list.unshift(record);
    localStorage.setItem(key, JSON.stringify(list));
    if (W.sheetEndpoint) {
      try {
        await fetch(W.sheetEndpoint, { method: "POST", mode: "no-cors", body: JSON.stringify(record) });
      } catch (err) { console.warn("Không gửi được lên Google Sheets", err); }
    }
  }

  /* ---------- RSVP ---------- */
  const rsvpForm = $("#rsvpForm");
  const rsvpDetails = $("#rsvpAttendDetails");
  function syncRsvpAttend() {
    if (!rsvpForm || !rsvpDetails) return;
    const checked = rsvpForm.querySelector('input[name="attend"]:checked');
    const isNo = checked && checked.value === "no";
    rsvpDetails.hidden = isNo;
    rsvpDetails.querySelectorAll("input, select, textarea").forEach((el) => {
      el.disabled = isNo;
    });
  }
  rsvpForm.addEventListener("change", (e) => {
    if (e.target.name === "attend") syncRsvpAttend();
  });
  syncRsvpAttend();

  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = $("#rsvpSubmitBtn");
    const msgBox = $("#rsvpMsg");
    const data = Object.fromEntries(new FormData(e.target));
    const guestName = (data.name || "").trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "ĐANG GỬI...";
    }

    await save("rsvp", data);

    const summary = data.attend === "no"
      ? `Cảm ơn <strong>${esc(guestName)}</strong> đã phản hồi. Hẹn gặp bạn dịp gần nhất!`
      : `Cảm ơn <strong>${esc(guestName)}</strong> đã xác nhận tham dự <strong>${esc(data.event || "")}</strong> (${esc(data.guests || "1")} người). Hẹn gặp bạn tại ngày vui của chúng mình!`;

    if (msgBox) {
      msgBox.innerHTML = `
        <div class="rsvp-success-head">
          <span class="rsvp-check" aria-hidden="true">&#10003;</span>
          <strong>Xác nhận thành công!</strong>
        </div>
        <p>${summary}</p>
        <small>Thiệp mời chung nhóm? Thành viên tiếp theo có thể điền tên và gửi xác nhận ngay bên trên.</small>`;
      msgBox.hidden = false;
    }

    toast("✓ Đã gửi xác nhận thành công!");
    e.target.reset();
    syncRsvpAttend();
    // Xóa trống ô tên để thành viên tiếp theo trong nhóm gửi xác nhận dễ dàng
    if ($("#rsvpNameInput")) $("#rsvpNameInput").value = "";
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "GỬI XÁC NHẬN";
    }
  });

  /* ---------- Wishes ---------- */
  const presetSel = $("#wishPresetSelect");
  if (presetSel && Array.isArray(W.wishSuggestions)) {
    presetSel.innerHTML += W.wishSuggestions.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
    presetSel.addEventListener("change", () => {
      if (presetSel.value) {
        $("#wishMessageInput").value = presetSel.value;
        $("#wishMessageInput").focus();
      }
    });
  }

  const SAMPLE_WISHES = [
    { name: "Gia đình hai bên", relation: "Người thân", message: "Chúc hai con trăm năm hạnh phúc, đồng tâm đồng lòng xây dựng tổ ấm viên mãn.", time: "2026-12-01T09:00:00Z" },
    { name: "Hội bạn thân", relation: "Bạn Dâu Rể", message: "Happy Wedding Xuân Tú & Hồng Lan! Chúc hai bạn luôn rạng rỡ và hạnh phúc như hôm nay.", time: "2026-12-05T12:00:00Z" },
  ];
  let remoteWishes = [];

  function renderWishes() {
    const local = JSON.parse(localStorage.getItem("wedding_wish") || "[]");
    const seen = new Set();
    const merged = [...local, ...remoteWishes, ...SAMPLE_WISHES].filter((w) => {
      const k = `${w.name}|${w.message}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    $("#wishList").innerHTML = merged.map((w) => `
      <div class="wish">
        <div class="wish-head">
          <div>
            <strong>${esc(w.name)}</strong>
            ${w.relation ? `<span class="wish-rel">${esc(w.relation)}</span>` : ""}
          </div>
          <time>${new Date(w.time || Date.now()).toLocaleDateString("vi-VN")}</time>
        </div>
        <p>${esc(w.message)}</p>
      </div>`).join("");
  }
  renderWishes();

  // Tải lời chúc chung từ Google Sheets (nếu đã cấu hình sheetEndpoint)
  if (W.sheetEndpoint) {
    fetch(`${W.sheetEndpoint}${W.sheetEndpoint.includes("?") ? "&" : "?"}action=wishes`)
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        if (Array.isArray(rows) && rows.length) {
          remoteWishes = rows;
          renderWishes();
        }
      })
      .catch(() => {});
  }
  $("#wishForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    await save("wish", data);
    e.target.reset();
    if (guest && $("#wishNameInput")) $("#wishNameInput").value = guest;
    renderWishes();
    toast("Đã gửi lời chúc — xin cảm ơn bạn!");
  });

  /* ---------- Music ---------- */
  const audio = $("#bgMusic"), musicBtn = $("#musicBtn");
  if (W.music) {
    audio.src = W.music;
    audio.volume = 0.85;
  }
  audio.addEventListener("play", () => musicBtn.classList.add("playing"));
  audio.addEventListener("pause", () => musicBtn.classList.remove("playing"));
  audio.addEventListener("ended", () => musicBtn.classList.remove("playing"));

  function toggleMusic(force, silentToast) {
    if (!W.music) return;
    const shouldPlay = force ?? audio.paused;
    if (shouldPlay) {
      if (audio.error) audio.load();
      audio.play()
        .then(() => {
          musicBtn.classList.add("playing");
          if (!silentToast) toast("♫ Đang phát nhạc: Beautiful In White");
        })
        .catch((err) => {
          console.warn("Autoplay cần thao tác chạm:", err);
          musicBtn.classList.remove("playing");
        });
    } else {
      audio.pause();
      musicBtn.classList.remove("playing");
      if (!silentToast) toast("Đã tạm dừng nhạc nền");
    }
  }
  musicBtn.onclick = () => toggleMusic(undefined, false);

  /* ---------- Open invitation ---------- */
  $("#openBtn").addEventListener("click", () => {
    $("#cover").classList.add("hide");
    document.body.classList.remove("locked");
    if (W.music) {
      musicBtn.hidden = false;
      toggleMusic(true, true);
    }
  });

  /* ---------- Header, Hamburger Menu & Scroll Reveal Choreography ---------- */
  const header = $("#siteHeader");
  const menuToggle = $("#menuToggle");
  const mobileDrawer = $("#mobileDrawer");

  function setMenuOpen(open) {
    if (!header || !menuToggle || !mobileDrawer) return;
    header.classList.toggle("menu-open", open);
    mobileDrawer.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    const lbl = menuToggle.querySelector(".hamburger-label");
    if (lbl) lbl.textContent = open ? "ĐÓNG" : "MENU";
    if ($("#cover").classList.contains("hide")) {
      document.body.classList.toggle("locked", open);
    }
  }
  if (menuToggle) {
    menuToggle.addEventListener("click", () => setMenuOpen(!mobileDrawer.classList.contains("open")));
  }
  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenuOpen(false);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer && mobileDrawer.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  // Cập nhật header & đánh dấu mục đang xem khi cuộn
  const navLinks = $$(".nav-desktop a");
  const trackedSections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  function onScroll() {
    if (header) header.classList.toggle("scrolled", scrollY > 60);
    const probe = scrollY + innerHeight * 0.32;
    let activeId = "";
    for (const sec of trackedSections) {
      if (sec.offsetTop <= probe) activeId = "#" + sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === activeId));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Gán độ trễ nhẹ (stagger) cho các thẻ cùng hàng (Cặp đôi, Tiệc cưới, Lịch trình, Mừng cưới)
  [".couple-cards .reveal", ".receptions-grid .reveal", ".ed-events-grid .reveal", ".gifts .reveal"].forEach((sel) => {
    $$(sel).forEach((el, idx) => { el.style.setProperty("--d", `${idx * 110}ms`); });
  });

  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
  }), { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Helpers ---------- */
  function toast(text) {
    const t = $("#toast"); t.textContent = text; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
  }
})();
