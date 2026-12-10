const yearNode = document.getElementById("yr");
if (yearNode) yearNode.textContent = new Date().getFullYear();

const i18n = {
  es: {
    "meta.title": "BELIALWKZ // ~/portafolio",
    "nav.work": "./work",
    "nav.tools": "./stack",
    "nav.contact": "./contact",
    "hero.kicker": "~/belialwkz/profile · SANTIAGO, CHILE",
    "hero.title": "Código limpio, estética oscura y proyectos que funcionan. (o eso trato...)",
    "hero.lead": "Hago el intento por construir sitios web, prototipos de bases de datos y herramientas prácticas. Me muevo entre el desarrollo frontend, experimentos en Linux y proyectos personales. ;)",
    "hero.cta": "> Explorar proyecto",
    "cli.welcome": "Escribe 'help' para ver comandos disponibles.",
    "work.title": "Proyecto terminado",
    "work.tag": "./projects/arboles-jc",
    "work.desc": "Landing page para una empresa de arbolado y mantenimiento de paisaje.",
    "work.link": "> Visitar sitio ↗",
    "tools.title": "Herramientas & flujo",
    "tools.uiTitle": "Interfaz & Estilo",
    "tools.uiDesc": "HTML5 semántico, CSS moderno (Grid, Flexbox, variables, animaciones suaves) y JavaScript vanilla.",
    "tools.dataTitle": "Datos & Despliegue",
    "tools.dataDesc": "Firebase (Firestore y Auth), Git, GitHub CLI, GitHub Pages y despliegues estáticos rápidos.",
    "tools.envTitle": "Entorno de trabajo",
    "tools.envDesc": "VS Code en Arch Linux, terminal rápida y control de versiones ordenado desde el primer commit.",
    "contact.title": "¿Hacemos algo juntos?",
    "contact.desc": "Copia mi correo con un clic o revisa mis repositorios en GitHub.",
    "contact.mail": "> Copiar correo",
    "contact.copied": "[ CORREO COPIADO ]",
    "contact.gh": "Ver GitHub ↗",
    "foot.note": "Hecho con Lagrimas y cafeina",
    "toggle.label": "EN"
  },
  en: {
    "meta.title": "BELIALWKZ // ~/portfolio",
    "nav.work": "./work",
    "nav.tools": "./stack",
    "nav.contact": "./contact",
    "hero.kicker": "~/belialwkz/profile · SANTIAGO, CHILE",
    "hero.title": "Clean code, dark aesthetics, and projects that work. (or at least I try...)",
    "hero.lead": "I try to build websites, database-backed prototypes, and practical tools. Moving between frontend development, Linux tinkering, and personal builds. ;)",
    "hero.cta": "> Explore project",
    "cli.welcome": "Type 'help' to see available commands.",
    "work.title": "Completed project",
    "work.tag": "./projects/arboles-jc",
    "work.desc": "Landing page for a tree care and landscape maintenance company.",
    "work.link": "> Visit site ↗",
    "tools.title": "Tools & workflow",
    "tools.uiTitle": "UI & Styling",
    "tools.uiDesc": "Semantic HTML5, modern CSS (Grid, Flexbox, variables, smooth motion), and vanilla JavaScript.",
    "tools.dataTitle": "Data & Deploy",
    "tools.dataDesc": "Firebase (Firestore & Auth), Git, GitHub CLI, GitHub Pages, and fast static deploys.",
    "tools.envTitle": "Environment",
    "tools.envDesc": "VS Code on Arch Linux, fast terminal workflow, and clean version control from commit one.",
    "contact.title": "Let's build something?",
    "contact.desc": "Copy my email in one click or check out my repositories on GitHub.",
    "contact.mail": "> Copy email",
    "contact.copied": "[ EMAIL COPIED ]",
    "contact.gh": "View GitHub ↗",
    "foot.note": "Made with tears and caffeine",
    "toggle.label": "ES"
  }
};

const langBtn = document.getElementById("lang-toggle");
let lang = localStorage.getItem("portfolio_lang") || "es";
if (!i18n[lang]) lang = "es";

function setLang(next) {
  lang = next;
  const dict = i18n[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  if (langBtn) langBtn.textContent = dict["toggle.label"];
  localStorage.setItem("portfolio_lang", lang);
}

if (langBtn) {
  langBtn.addEventListener("click", () => setLang(lang === "es" ? "en" : "es"));
}
setLang(lang);

const cliForm = document.getElementById("cli-form");
const cliInput = document.getElementById("cli-input");
const cliOutput = document.getElementById("cli-output");
const invaderTrigger = document.getElementById("invader-trigger");
const invaderSvg = document.querySelector(".pixel-invader");

let hits = 0;
const goal = 5;
let unlocked = false;

const history = [];
let historyIndex = -1;

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement ? document.activeElement.tagName : "";
  const typing = tag === "INPUT" || tag === "TEXTAREA";

  if (e.key === "/" && !typing && cliInput) {
    e.preventDefault();
    cliInput.focus();
  }
});

if (cliInput) {
  cliInput.addEventListener("keydown", (e) => {
    if (!history.length) return;

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex === -1) historyIndex = history.length - 1;
      else if (historyIndex > 0) historyIndex -= 1;
      cliInput.value = history[historyIndex];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex < history.length - 1) {
        historyIndex += 1;
        cliInput.value = history[historyIndex];
      } else {
        historyIndex = -1;
        cliInput.value = "";
      }
    }
  });
}

function addLine(msg, system = true) {
  if (!cliOutput) return;
  const el = document.createElement("p");
  if (system) {
    el.className = "cli-line";
    el.textContent = msg;
  } else {
    el.innerHTML = `<span class="prompt">$</span> ${msg.replace(/</g, "&lt;")}`;
  }
  cliOutput.appendChild(el);
  cliOutput.scrollTop = cliOutput.scrollHeight;
}

function addHtmlLine(html) {
  if (!cliOutput) return;
  const el = document.createElement("p");
  el.className = "cli-line";
  el.innerHTML = html;
  cliOutput.appendChild(el);
  cliOutput.scrollTop = cliOutput.scrollHeight;
}

function bumpInvader(fromCli) {
  hits += 1;
  if (invaderSvg) {
    invaderSvg.classList.add("hop");
    setTimeout(() => invaderSvg.classList.remove("hop"), 350);
  }

  if (!unlocked && hits >= goal) {
    unlocked = true;
    document.body.classList.add("invader-cursor");
    addLine("👾 EASTER EGG DESBLOQUEADO: Invader cursor [ON]");
    return;
  }

  if (unlocked) {
    const on = document.body.classList.toggle("invader-cursor");
    addLine(`👾 Invader cursor [${on ? "ON" : "OFF"}]`);
    return;
  }

  if (fromCli) {
    addLine(`👾 Signal detected (${hits}/${goal}) — faltan ${goal - hits}...`);
  }
}

if (invaderTrigger) {
  invaderTrigger.addEventListener("click", (e) => {
    e.preventDefault();
    bumpInvader(false);
  });
}

if (cliForm && cliInput) {
  cliForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = cliInput.value.trim();
    if (!raw) return;

    history.push(raw);
    historyIndex = -1;

    addLine(raw, false);
    const cmd = raw.toLowerCase();

    if (cmd === "help") addLine("Comandos: whoami | projects | stack | invader | clear");
    else if (cmd === "whoami") addLine("belialwkz — Web & Systems dev desde Santiago, CL.");
    else if (cmd === "projects") addLine("[01] Arboles JC -> https://arbolesjc.com");
    
else if (cmd === "stack") {
  addHtmlLine(`
    <span class="cli-stack-badges">

      <span class="px-badge px-html">
        <img src="https://cdn.simpleicons.org/html5/E34F26"
             alt="" aria-hidden="true">
        HTML5
      </span>

      <span class="px-badge px-css">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
             alt="" aria-hidden="true">
        CSS3
      </span>

      <span class="px-badge px-js">
        <img src="https://cdn.simpleicons.org/javascript/F7DF1E"
             alt="" aria-hidden="true">
        JS
      </span>

      <span class="px-badge px-py">
        <img src="https://cdn.simpleicons.org/python/3776AB"
             alt="" aria-hidden="true">
        PY
      </span>

      <span class="px-badge px-fb">
        <img src="https://cdn.simpleicons.org/firebase/DD2C00"
             alt="" aria-hidden="true">
        FB
      </span>

      <span class="px-badge px-git">
        <img src="https://cdn.simpleicons.org/git/F05032"
             alt="" aria-hidden="true">
        GIT
      </span>

      <span class="px-badge px-arch">
        <img src="https://cdn.simpleicons.org/archlinux/1793D1"
             alt="" aria-hidden="true">
        ARCH
      </span>

    </span>
  `);
}

    else if (cmd === "invader") bumpInvader(true);
    else if (cmd === "sudo rm -rf /*" || cmd === "sudo rm -rf /") nukeSystem();
    else if (cmd === "clear") resetTerminal();
    else addLine(`Comando no encontrado: ${cmd}. Escribe 'help'.`);

    cliInput.value = "";
  });
}

const mailBtn = document.getElementById("copy-mail");
if (mailBtn) {
  mailBtn.addEventListener("click", async () => {
    const mail = mailBtn.getAttribute("data-email");
    if (!mail) return;
    try {
      await navigator.clipboard.writeText(mail);
      const dict = i18n[lang];
      mailBtn.textContent = dict["contact.copied"];
      setTimeout(() => { mailBtn.textContent = dict["contact.mail"]; }, 2200);
    } catch {
      window.location.href = `mailto:${mail}`;
    }
  });
}

const secs = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav a[href^='#']");
if (secs.length && links.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
    });
  }, { rootMargin: "-35% 0px -50% 0px", threshold: 0 });
  secs.forEach((s) => io.observe(s));
}

const wipeScreen = document.getElementById("wipe-screen");
const wipeMsg = document.getElementById("wipe-msg");
const rebootBtn = document.getElementById("reboot-btn");

function nukeSystem() {
  const logs = [
    "rm: removing '/boot/vmlinuz-linux'...",
    "rm: removing '/home/belialwkz/portafolio'...",
    "rm: removing '/usr/lib/systemd'...",
    "kernel panic - not syncing: Attempted to kill init!"
  ];

  logs.forEach((line, i) => {
    setTimeout(() => addLine(line), i * 260);
  });

  setTimeout(() => {
    document.body.classList.add("sys-panic");
    if (wipeScreen) wipeScreen.classList.add("is-white");
  }, 1150);

  setTimeout(() => {
    if (wipeMsg) wipeMsg.classList.add("show");
  }, 2400);
}

function resetTerminal() {
  if (!cliOutput) return;
  const welcome = i18n[lang]["cli.welcome"];
  cliOutput.innerHTML = `
    <p class="cli-muted" data-i18n="cli.welcome">${welcome}</p>
    <p><span class="prompt">$</span> cat specs.conf</p>
    <p class="cli-line">OS: Arch Linux | STACK: HTML/CSS/JS/Python | DB: Firebase</p>
  `;
}

if (rebootBtn) {
  rebootBtn.addEventListener("click", () => {
    document.body.classList.remove("sys-panic");
    if (wipeMsg) wipeMsg.classList.remove("show");
    if (wipeScreen) wipeScreen.classList.remove("is-white");
    resetTerminal();
  });
}