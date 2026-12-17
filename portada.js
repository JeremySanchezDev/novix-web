/* La portada enseña el orbe de la app (orbe.js) y deja «hablarle» con tres frases. */
const lienzo = document.getElementById("orbe");
const isla = document.getElementById("isla");

let orbe = null;
try {
  orbe = NovixOrbe.createOrb(lienzo);
} catch {
  orbe = null;
}
if (!orbe) lienzo.classList.add("sin-webgl");
/** Pinta el orbe y toda la página con un color, como hace la app. */
function pintar(tono, saturacion) {
  const paleta = NovixOrbe.buildPalette(tono, saturacion / 100);
  orbe?.setColors(paleta, { hue: tono, saturation: saturacion });
  // El acento de la app, aclarado para que se lea sobre el fondo.
  const acento = paleta[3].map((canal, i) => Math.round(((canal + paleta[4][i]) / 2) * 255));
  document.documentElement.style.setProperty(
    "--acento",
    `color-mix(in srgb, rgb(${acento.join(" ")}) 65%, white)`
  );
}
// El color de fábrica de la app («Núcleo»).
pintar(276, 96);

for (const boton of document.querySelectorAll("[data-tono]")) {
  boton.addEventListener("click", () => {
    pintar(Number(boton.dataset.tono), Number(boton.dataset.sat));
    orbe?.react("happy");
    for (const otro of document.querySelectorAll("[data-tono]")) {
      otro.setAttribute("aria-pressed", String(otro === boton));
    }
  });
}

addEventListener("pointermove", (e) => orbe?.lookAt(e.clientX, e.clientY));
lienzo.addEventListener("click", (e) => orbe?.burst(e.clientX, e.clientY));

/* El botón baja directamente el instalador de la última versión publicada. Si GitHub no
 * contesta, se queda apuntando a la página de la última versión, que también sirve. */
async function enlazarInstalador() {
  const respuesta = await fetch("https://api.github.com/repos/JeremySanchezDev/novix-web/releases/latest");
  if (!respuesta.ok) return;
  const { assets, tag_name } = await respuesta.json();
  const instalador = assets.find((a) => a.name.endsWith("-setup.exe"));
  if (!instalador) return;
  document.getElementById("descargar").href = instalador.browser_download_url;
  document.getElementById("version").textContent =
    `Versión ${tag_name.replace(/^v/, "")}. Gratis, sin crear cuenta.`;
}
enlazarInstalador().catch(() => {});

let pasos = [];
let latido = 0;

function calmar() {
  pasos.forEach(clearTimeout);
  pasos = [];
  clearInterval(latido);
  orbe?.setMusicPlaying(false);
  orbe?.setState("idle");
  isla.classList.remove("aviso");
}

const luego = (ms, hacer) => pasos.push(setTimeout(hacer, ms));

function decir(texto) {
  isla.textContent = texto;
  // Reinicia la entrada de la píldora.
  isla.classList.remove("entra");
  void isla.offsetWidth;
  isla.classList.add("entra");
}

const frases = {
  mensaje() {
    orbe?.react("nudge");
    isla.classList.add("aviso");
    decir("WhatsApp · Mamá: ¿Ya almorzaste?");
    luego(4800, calmar);
  },
  saludo() {
    orbe?.react("wake");
    orbe?.setState("listening");
    decir("Le escucho");
    luego(2600, calmar);
  },
  musica() {
    orbe?.setMusicPlaying(true);
    decir("♪ Poniendo su música");
    const inicio = performance.now();
    // La web no oye nada: se marca un compás fijo de 100 pulsos por minuto.
    latido = setInterval(() => {
      const fase = ((performance.now() - inicio) % 600) / 600;
      orbe?.setAudioBeat({ level: 0.75 - fase * 0.5, beat: fase < 0.1 ? 1 : 0, bpm: 100 });
    }, 50);
    luego(7000, calmar);
  },
  agenda() {
    orbe?.setState("thinking");
    decir("Un momento…");
    luego(1400, () => {
      orbe?.setState("speaking");
      decir("A las 4 tiene dentista (es un ejemplo)");
    });
    luego(4800, calmar);
  },
};

for (const boton of document.querySelectorAll("[data-frase]")) {
  boton.addEventListener("click", () => {
    calmar();
    frases[boton.dataset.frase]();
  });
}

/* La barra de minutos de la tarjeta de música: se arrastra y, si nadie la toca, avanza sola. */
const rango = document.getElementById("tm-rango");
const posicion = document.getElementById("tm-pos");
if (rango && posicion) {
  const reloj = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const pintarRango = () => {
    rango.style.setProperty("--p", `${(Number(rango.value) / Number(rango.max)) * 100}%`);
    posicion.textContent = reloj(Number(rango.value));
  };
  rango.addEventListener("input", pintarRango);
  pintarRango();
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tocada = false;
  rango.addEventListener("pointerdown", () => (tocada = true));
  rango.addEventListener("keydown", () => (tocada = true));
  if (!quieto) {
    setInterval(() => {
      if (tocada || document.hidden) return;
      rango.value = String((Number(rango.value) + 1) % (Number(rango.max) + 1));
      pintarRango();
    }, 1000);
  }
}
