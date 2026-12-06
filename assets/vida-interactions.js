(() => {
  "use strict";

  const body = document.body;
  const language = (document.documentElement.lang || "es").toLowerCase().startsWith("en") ? "en" : "es";
  const consulting = body.classList.contains("consulting-site");
  const emailAddress = "vidaartacademy@gmail.com";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal content and draw section rules only as they enter the viewport.
  const main = document.querySelector("main");
  if (main && "IntersectionObserver" in window && !reducedMotion) {
    const sections = Array.from(main.querySelectorAll(":scope > section"));
    const targets = new Set(main.querySelectorAll(
      ".page-hero > div:not(.dancer), .split-copy > div, .section-heading, " +
      ".service-card, .tile, .feature-row > div, .cta-panel > *, .page-section > *"
    ));

    sections.forEach((section) => {
      section.classList.add("vida-scroll-line");
    });

    targets.forEach((element, index) => {
      if (element.closest(".dancer")) return;
      element.setAttribute("data-vida-reveal", "");
      element.style.setProperty("--vida-reveal-delay", (Math.min(index % 4, 3) * 55) + "ms");
    });

    body.classList.add("vida-motion-ready");
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-vida-visible");
        activeObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.12 });

    sections.forEach((section) => observer.observe(section));
    targets.forEach((element) => observer.observe(element));
  } else if (main) {
    main.querySelectorAll(":scope > section").forEach((section) => {
      section.classList.add("vida-scroll-line", "is-vida-visible");
    });
  }

  // Lightweight FAQ assistant. It does not claim to be a generative AI service.
  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "vida-chat-launcher";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "vida-chat-panel");
  launcher.textContent = language === "en" ? "Chat with VIDA" : "Habla con VIDA";

  const panel = document.createElement("section");
  panel.className = "vida-chat-panel";
  panel.id = "vida-chat-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-label", language === "en" ? "VIDA virtual assistant" : "Asistente virtual de VIDA");
  panel.innerHTML =
    '<div class="vida-chat-head">' +
      '<div><span class="vida-chat-kicker">VIDA ART</span><strong>' +
        (language === "en" ? "How can we help?" : "¿Cómo podemos ayudarte?") +
      '</strong><small>' + (language === "en" ? "Virtual assistant · FAQs and messages" : "Asistente virtual · Preguntas y recados") + '</small></div>' +
      '<button type="button" class="vida-chat-close" aria-label="' + (language === "en" ? "Close chat" : "Cerrar chat") + '">×</button>' +
    '</div>' +
    '<div class="vida-chat-body">' +
      '<div class="vida-chat-messages" role="log" aria-live="polite" aria-relevant="additions"></div>' +
      '<div class="vida-chat-quick"></div>' +
      '<button type="button" class="vida-chat-leave">' + (language === "en" ? "Leave a message" : "Dejar un recado") + '</button>' +
      '<form class="vida-chat-form" hidden>' +
        '<label>' + (language === "en" ? "Parent/guardian or school representative" : "Nombre del padre, madre, tutor o representante escolar") + '<input name="name" autocomplete="name" required maxlength="100"></label>' +
        '<label>' + (language === "en" ? "Email or phone" : "Correo o teléfono") + '<input name="contact" autocomplete="email" required maxlength="160"></label>' +
        '<label>' + (language === "en" ? "How can we help?" : "¿En qué podemos ayudarte?") + '<textarea name="message" rows="3" required maxlength="1600"></textarea></label>' +
        '<button type="submit" class="vida-chat-send">' + (language === "en" ? "Prepare message" : "Preparar mensaje") + '</button>' +
        '<p class="vida-chat-note">' + (language === "en" ? "Your email app will open so you can review and send the message." : "Se abrirá tu aplicación de correo para que revises y envíes el mensaje.") + '</p>' +
      '</form>' +
      '<p class="vida-chat-foot">' + (language === "en" ? "Please do not include sensitive information about children." : "No incluyas información sensible de menores en el mensaje.") + '</p>' +
    '</div>';

  document.body.append(launcher, panel);

  const messages = panel.querySelector(".vida-chat-messages");
  const quick = panel.querySelector(".vida-chat-quick");
  const leaveButton = panel.querySelector(".vida-chat-leave");
  const form = panel.querySelector(".vida-chat-form");
  const closeButton = panel.querySelector(".vida-chat-close");

  function addMessage(text, kind) {
    const item = document.createElement("div");
    item.className = "vida-chat-message " + (kind || "assistant");
    item.textContent = text;
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
  }

  function addActionLink(href, label) {
    const link = document.createElement("a");
    link.className = "vida-chat-action";
    link.href = href;
    link.textContent = label;
    if (/^https?:/.test(href)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    messages.appendChild(link);
    messages.scrollTop = messages.scrollHeight;
  }

  const academyFaq = [
    {
      id: "programs",
      es: "¿Qué programas ofrecen?",
      en: "What programs do you offer?",
      answerEs: "VIDA Art Academy ofrece danza, música, artes visuales, teatro, deporte y experiencias de enriquecimiento para distintas edades.",
      answerEn: "VIDA Art Academy offers dance, music, visual arts, theatre, sports and enrichment experiences for different age groups.",
      linkEs: ["/academy/programas/", "Ver programas"],
      linkEn: ["/en/academy/programs/", "Explore programs"]
    },
    {
      id: "enroll",
      es: "¿Cómo puedo inscribirme?",
      en: "How do I enroll?",
      answerEs: "La inscripción familiar, los formularios y los pagos se completan en el portal seguro de Studio Pro.",
      answerEn: "Family registration, forms and payments are completed through VIDA's secure Studio Pro portal.",
      linkEs: ["https://app.gostudiopro.com/online/index.php?account_id=37509", "Abrir Studio Pro"],
      linkEn: ["https://app.gostudiopro.com/online/index.php?account_id=37509", "Open Studio Pro"]
    },
    {
      id: "campuses",
      es: "¿Qué campus tienen?",
      en: "Where are your campuses?",
      answerEs: "VIDA publica información de Somerset y Heritage. Los horarios, cupos y disponibilidad se confirman directamente con la oficina.",
      answerEn: "VIDA lists Somerset and Heritage campuses. Schedules, spaces and availability should be confirmed with the office.",
      linkEs: ["/academy/campus/", "Ver campus"],
      linkEn: ["/en/academy/campuses/", "View campuses"]
    }
  ];

  const consultingFaq = [
    {
      id: "services",
      es: "¿Qué servicios ofrecen?",
      en: "What services do you offer?",
      answerEs: "Acompañamos a escuelas y organizaciones con liderazgo educativo, integración de las artes, innovación curricular, desarrollo profesional, programas de enrichment y proyectos culturales.",
      answerEn: "We support schools and organizations with educational leadership, arts integration, curriculum innovation, professional development, enrichment programs and cultural projects.",
      linkEs: ["/consulting/services/", "Ver servicios"],
      linkEn: ["/en/consulting/services/", "Explore services"]
    },
    {
      id: "clients",
      es: "¿Con quiénes trabajan?",
      en: "Who do you work with?",
      answerEs: "Trabajamos junto a escuelas, distritos, redes charter y organizaciones educativas, adaptando cada proyecto a sus objetivos y comunidad.",
      answerEn: "We work with schools, districts, charter networks and educational organizations, adapting each project to its goals and community.",
      linkEs: ["/consulting/approach/", "Conocer nuestro enfoque"],
      linkEn: ["/en/consulting/approach/", "Explore our approach"]
    },
    {
      id: "contact",
      es: "¿Cómo solicito una consulta?",
      en: "How do I request a consultation?",
      answerEs: "Cuéntanos sobre tu institución, sus objetivos y el apoyo que necesitas. El equipo de VIDA podrá dar seguimiento a tu solicitud.",
      answerEn: "Tell us about your institution, its goals and the support you need. The VIDA team can follow up on your request.",
      linkEs: ["/consulting/contact/", "Contactar a Consulting"],
      linkEn: ["/en/consulting/contact/", "Contact Consulting"]
    }
  ];

  const faq = consulting ? consultingFaq : academyFaq;

  function answerQuestion(item) {
    addMessage(language === "en" ? item.en : item.es, "visitor");
    addMessage(language === "en" ? item.answerEn : item.answerEs, "assistant");
    const action = language === "en" ? item.linkEn : item.linkEs;
    if (action) addActionLink(action[0], action[1]);
    messages.scrollTop = messages.scrollHeight;
  }

  faq.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "vida-chat-question";
    button.textContent = language === "en" ? item.en : item.es;
    button.addEventListener("click", () => answerQuestion(item));
    quick.appendChild(button);
  });

  addMessage(
    language === "en"
      ? "Hello! I can help with common questions about programs, campuses, enrollment or educational consulting. Choose a topic below, or leave us a message."
      : "¡Hola! Puedo ayudarte con preguntas frecuentes sobre programas, campus, inscripciones o consultoría educativa. Elige un tema o déjanos un recado.",
    "assistant"
  );

  function openChat() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    launcher.classList.add("is-open");
    closeButton.focus();
  }

  function closeChat() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.classList.remove("is-open");
    launcher.focus();
  }

  launcher.addEventListener("click", () => panel.hidden ? openChat() : closeChat());
  closeButton.addEventListener("click", closeChat);
  leaveButton.addEventListener("click", () => {
    form.hidden = false;
    form.querySelector("input[name='name']").focus();
    leaveButton.hidden = true;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = language === "en" ? "Message from VIDA website assistant" : "Recado desde el asistente virtual de VIDA";
    const bodyText = [
      (language === "en" ? "Name: " : "Nombre: ") + String(data.get("name") || "").trim(),
      (language === "en" ? "Contact: " : "Contacto: ") + String(data.get("contact") || "").trim(),
      "",
      (language === "en" ? "Message:" : "Mensaje:"),
      String(data.get("message") || "").trim()
    ].join("\n");
    const mailto = "mailto:" + emailAddress + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyText);
    addMessage(
      language === "en"
        ? "Your message is ready in your email app. Review it and press Send so the VIDA team receives it."
        : "El recado quedó preparado en tu aplicación de correo. Revísalo y pulsa Enviar para que lo reciba el equipo de VIDA.",
      "assistant"
    );
    window.location.href = mailto;
  });
})();