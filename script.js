(() => {
  const videos = [...document.querySelectorAll(".section-video")];
  const soundButton = document.querySelector(".sound-toggle");
  const soundText = document.querySelector(".sound-text");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  let soundOn = false;

  // Load a clip only when its section is close to the viewport.
  function prepare(video) {
    if (!video.dataset.loaded && video.dataset.src) {
      video.src = video.dataset.src;
      video.dataset.loaded = "true";
      video.load();
    }
  }

  async function play(video) {
    prepare(video);
    try {
      video.muted = !soundOn;
      await video.play();
      video.closest(".video-section")?.classList.add("is-playing");
    } catch (_) {
      // Autoplay may be blocked by device/browser policy; the poster remains visible.
    }
  }

  function pause(video) {
    video.pause();
    video.closest(".video-section")?.classList.remove("is-playing");
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const video = entry.target.querySelector("video.section-video");
      if (!video) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
        play(video);
      } else {
        pause(video);
      }
    });
  }, { threshold: [0, 0.2, 0.35, 0.6], rootMargin: "80px 0px 80px 0px" });

  document.querySelectorAll("[data-video-section]").forEach(section => observer.observe(section));

  // The hero attempts immediate playback; all other clips start as they scroll into view.
  const hero = document.querySelector(".hero-video");
  if (hero) play(hero);

  soundButton?.addEventListener("click", () => {
    soundOn = !soundOn;
    videos.forEach(video => { video.muted = !soundOn; });
    soundButton.setAttribute("aria-pressed", String(soundOn));
    soundText.textContent = soundOn ? "SOUND ON" : "SOUND OFF";
  });

  // Room cards can be manually replayed after scrolling away.
  document.querySelectorAll(".play-label").forEach(button => {
    button.addEventListener("click", () => {
      const video = button.closest(".suite-media")?.querySelector("video");
      if (!video) return;
      prepare(video);
      if (video.paused) play(video); else pause(video);
    });
  });

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));

  const form = document.getElementById("booking-form");
  const status = document.getElementById("form-status");
  const arrival = form?.elements.arrival;
  const departure = form?.elements.departure;
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  if (arrival) arrival.min = localToday;
  if (departure) departure.min = localToday;
  arrival?.addEventListener("change", () => { if (departure) departure.min = arrival.value || localToday; });

  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (arrival.value && departure.value && departure.value <= arrival.value) {
      status.textContent = "Please choose a departure date after your arrival date.";
      departure.focus();
      return;
    }
    const data = new FormData(form);
    const guestName = String(data.get("name") || "Guest").trim();
    status.textContent = `Thank you, ${guestName}. Your sample enquiry has been prepared. This demo does not send or save bookings.`;
    form.reset();
    if (arrival) arrival.min = localToday;
    if (departure) departure.min = localToday;
  });
})();