const EMAIL_FALLBACK = "cedric.declicinformatique@gmail.com";

(() => {
  const getParisDate = () => {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return { year: Number(values.year), month: Number(values.month), day: Number(values.day) };
  };

  const getSeason = ({ month, day }) => {
    const date = month * 100 + day;
    if (date >= 1201 && date <= 1226) return { id: "noel", label: "Noël", message: "Une saison lumineuse pour prendre soin de votre matériel." };
    if (date >= 1227 || date <= 105) return { id: "nouvel-an", label: "Nouvel an", message: "Nouvelle année, matériel prêt à repartir." };
    if (date >= 901 && date <= 915) return { id: "rentree", label: "Rentrée", message: "On remet les ordinateurs en ordre pour repartir." };
    if (date >= 625 && date <= 831) return { id: "vacances", label: "Vacances d'été", message: "Un PC prêt avant les vacances, les voyages et les pauses." };
    if (date >= 320 && date <= 620) return { id: "spring", label: "Printemps", message: "On fait le ménage numérique et on redonne de l'air à vos appareils." };
    if (date >= 621 && date <= 922) return { id: "summer", label: "Été", message: "Votre informatique reste au frais et opérationnelle." };
    if (date >= 923 && date <= 1220) return { id: "autumn", label: "Automne", message: "Le bon moment pour vérifier et entretenir votre matériel." };
    return { id: "winter", label: "Hiver", message: "Un atelier chaleureux pour garder votre informatique au chaud." };
  };

  const initSeason = () => {
    const body = document.body;
    const season = getSeason(getParisDate());
    body.dataset.season = season.id;
    const status = document.getElementById("seasonStatus");
    if (status) status.textContent = `MODE ${season.label.toLocaleUpperCase("fr-FR")} · AUTOMATIQUE`;
    const badge = document.getElementById("seasonBadge");
    if (badge) badge.textContent = `${season.label} · ${season.message}`;
  };

  const initThemePicker = () => {
    const picker = document.getElementById("skinPicker");
    if (!picker) return;
    let saved = "auto";
    try { saved = localStorage.getItem("declic-skin") || "auto"; } catch (_) {}
    if (!["auto", "neon", "violet", "circuit"].includes(saved)) saved = "auto";
    document.body.dataset.skin = saved;
    picker.value = saved;
    picker.addEventListener("change", () => {
      const value = picker.value;
      document.body.dataset.skin = value;
      try { localStorage.setItem("declic-skin", value); } catch (_) {}
    });
  };

  const initNavigation = () => {
    const burger = document.getElementById("burger");
    const mobile = document.getElementById("mobile");
    if (!burger || !mobile) return;
    burger.addEventListener("click", () => {
      const open = mobile.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    mobile.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      mobile.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Ouvrir le menu");
    }));
  };

  const initCursor = () => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;
    const core = document.querySelector(".cursor-core");
    const aura = document.querySelector(".cursor-aura");
    if (!core || !aura) return;
    document.body.classList.add("custom-cursor");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let auraX = x;
    let auraY = y;
    let raf = 0;
    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      core.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      if (!raf) raf = requestAnimationFrame(() => {
        auraX += (x - auraX) * .28;
        auraY += (y - auraY) * .28;
        aura.style.transform = `translate(${auraX}px, ${auraY}px) translate(-50%, -50%)`;
        raf = 0;
      });
    };
    document.addEventListener("mousemove", move, { passive: true });
    document.querySelectorAll("a, button, select, input, textarea, label").forEach((target) => {
      target.addEventListener("mouseenter", () => { aura.classList.add("is-hover"); core.classList.add("is-hover"); });
      target.addEventListener("mouseleave", () => { aura.classList.remove("is-hover"); core.classList.remove("is-hover"); });
    });
    document.addEventListener("mouseleave", () => { core.style.opacity = "0"; aura.style.opacity = "0"; });
    document.addEventListener("mouseenter", () => { core.style.opacity = "1"; aura.style.opacity = "1"; });
  };

  const initReveal = () => {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    elements.forEach((element) => observer.observe(element));
  };

  const initContactForm = () => {
    const form = document.getElementById("contactForm");
    if (!form || form.dataset.contactHandlerAttached === "true") return;
    form.dataset.contactHandlerAttached = "true";
    const btn = form.querySelector('button[type="submit"]');
    const ok = document.getElementById("ok");
    const errorDiv = document.getElementById("formError");
    if (!btn) return;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (btn.disabled) return;
      ok?.classList.add("hidden");
      errorDiv?.classList.add("hidden");
      const originalText = btn.textContent;
      btn.textContent = "Envoi en cours…";
      btn.disabled = true;
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data)
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || !result || result.success !== true) {
          throw new Error(result?.error || result?.message || `Erreur du serveur (HTTP ${response.status}).`);
        }
        if (ok) {
          ok.textContent = "Merci ! Votre demande a bien été enregistrée. Je vous recontacterai au plus vite.";
          ok.classList.remove("hidden");
        } else {
          alert("Demande enregistrée avec succès !");
        }
        form.reset();
      } catch (error) {
        console.error("Erreur d'envoi du formulaire :", error);
        const message = error.message || "Impossible de confirmer l'enregistrement de votre demande.";
        if (errorDiv) {
          errorDiv.textContent = `${message} Vous pouvez aussi me joindre au 07 43 62 18 60.`;
          errorDiv.classList.remove("hidden");
        } else {
          alert(`${message}\nVous pouvez aussi me joindre au 07 43 62 18 60.`);
        }
      } finally {
        btn.textContent = originalText || "Envoyer ma demande";
        btn.disabled = false;
      }
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    initSeason();
    initThemePicker();
    initNavigation();
    initCursor();
    initReveal();
    initContactForm();
    const year = document.getElementById("currentYear");
    if (year) year.textContent = String(getParisDate().year);
  });
})();
