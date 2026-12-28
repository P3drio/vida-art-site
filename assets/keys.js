(() => {
  "use strict";

  // The keyboard on the home page. Without this script every key is a plain link
  // to its class. With it, a key opens in place: photo, one line, and the link.
  const octave = document.querySelector(".octave");
  if (!octave) return;
  const keys = Array.from(octave.querySelectorAll(".key"));
  const sound = document.querySelector(".snd");
  const wide = window.matchMedia("(hover: hover) and (min-width: 761px)");
  let audio = null;
  let playing = false;

  // One soft, piano-like note per key: C to B. Off until the visitor asks for it.
  function note(step) {
    if (!playing) return;
    const now = audio.currentTime;
    const out = audio.createGain();
    out.connect(audio.destination);
    out.gain.setValueAtTime(0, now);
    out.gain.linearRampToValueAtTime(0.16, now + 0.01);
    out.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
    [1, 0.35, 0.12].forEach((level, i) => {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      volume.gain.value = level;
      tone.frequency.value = 261.63 * 2 ** (step / 12) * (i + 1);
      tone.connect(volume).connect(out);
      tone.start(now);
      tone.stop(now + 1.2);
    });
  }

  function open(key) {
    if (key.classList.contains("on")) return;
    keys.forEach((k) => {
      k.classList.toggle("on", k === key);
      k.firstElementChild.setAttribute("aria-expanded", String(k === key));
    });
    note(keys.indexOf(key));
  }

  keys.forEach((key) => {
    const link = key.querySelector("a.face");
    const face = document.createElement("button");
    face.type = "button";
    face.className = "face";
    face.setAttribute("aria-expanded", String(key.classList.contains("on")));
    face.append(...link.childNodes);
    link.replaceWith(face);
    face.addEventListener("click", () => open(key));
    // A pointer crossing keys on its way somewhere else should not open them all.
    let intent = 0;
    key.addEventListener("pointerenter", () => { if (wide.matches) intent = setTimeout(() => open(key), 110); });
    key.addEventListener("pointerleave", () => clearTimeout(intent));
  });

  const Audio = window.AudioContext || window.webkitAudioContext;
  if (sound && Audio) {
    const off = sound.textContent;
    sound.hidden = false;
    sound.addEventListener("click", () => {
      audio = audio || new Audio();
      audio.resume();
      playing = !playing;
      sound.setAttribute("aria-pressed", String(playing));
      sound.textContent = playing ? sound.dataset.on : off;
      const current = keys.findIndex((k) => k.classList.contains("on"));
      note(Math.max(current, 0));
    });
  }
})();
