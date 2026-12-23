(() => {
  "use strict";

  // The bill: pointing at or focusing a discipline parts the hero photo to show it.
  // The names are plain links to the class on the Programs page, so nothing depends on this script.
  const bill = document.querySelector(".bill");
  const stage = document.querySelector(".has-bill .hero-photo");
  if (!bill || !stage) return;
  const links = Array.from(bill.querySelectorAll("a[data-photo-src]"));
  let current = links.find((a) => a.classList.contains("is-on")) || links[0];
  let timer = 0;

  function show(link) {
    if (link === current) return;
    current = link;
    links.forEach((a) => a.classList.toggle("is-on", a === link));
    const img = new Image();
    img.alt = "";
    img.className = "is-entering";
    if (link.dataset.photoPos) img.style.setProperty("--focus-point", link.dataset.photoPos);
    img.src = link.dataset.photoSrc;
    // Swap only once the photo is ready, and only if the visitor is still on that name.
    img.decode().then(() => {
      if (current !== link) return;
      const shown = stage.querySelectorAll("img");
      shown[shown.length - 1].after(img);
      img.getBoundingClientRect(); // start with the curtain closed
      img.classList.remove("is-entering");
      clearTimeout(timer);
      // The first photo stays underneath: it holds the frame's size and its alt text.
      timer = setTimeout(() => stage.querySelectorAll("img:not(:first-child):not(:last-of-type)").forEach((n) => n.remove()), 600);
    }).catch(() => { /* keep the photo on stage */ });
  }

  // A mouse pointer passing over names to reach another one should not flicker through every photo.
  const mouse = window.matchMedia("(hover: hover)");
  let intent = 0;
  links.forEach((a) => {
    a.addEventListener("pointerenter", () => { if (!mouse.matches) return; clearTimeout(intent); intent = setTimeout(() => show(a), 90); });
    a.addEventListener("pointerleave", () => clearTimeout(intent));
    a.addEventListener("focus", () => show(a));
  });
})();
