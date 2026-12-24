<div align="center">

<img src="./assets/01-inicio.png" alt="N.O.V.I.X — Agente de voz para Windows" width="880" />

# N . O . V . I . X

**Tu agente de voz para Windows, con oído y voz que funcionan sin internet, isla flotante inteligente y control real de tu PC.**

[![Descargar última versión](https://img.shields.io/github/v/release/JeremySanchezDev/novix-web?label=Descargar%20Windows&color=e855a8&style=for-the-badge)](https://github.com/JeremySanchezDev/novix-web/releases/latest)
[![Web oficial](https://img.shields.io/badge/Web%20oficial-novix--web-1e1526?style=for-the-badge&logo=googlechrome&logoColor=white)](https://jeremysanchezdev.github.io/novix-web/)
[![Privacidad](https://img.shields.io/badge/Privacidad-100%25%20local-22c55e?style=for-the-badge)](https://jeremysanchezdev.github.io/novix-web/privacidad.html)
[![Plataforma](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-0ea5e9?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/JeremySanchezDev/novix-web/releases/latest)

</div>

---

## ¿Qué es N.O.V.I.X?

**N.O.V.I.X** es un asistente de escritorio nativo para Windows construido en Rust y diseñado para acompañarte mientras trabajas, estudias o escuchas música — sin cuentas obligatorias, sin suscripciones y sin servidores propios que reciban tus archivos o tu voz.

Di **«Novix»** y tu orden, pulsa **`Ctrl + M`** o abre su **isla flotante** con **`Ctrl + Shift + Espacio`** para hablar o escribir desde cualquier ventana.

---

## Qué puede hacer N.O.V.I.X

### 🎙️ Voz en tiempo real, también sin internet
- **Basta con su nombre:** *«Novix, pon música»*. Si solo dices *«Novix»*, contesta «Le escucho» y espera tu orden. La detección es local (**Silero VAD v5**).
- **Te dice que te oyó:** contesta «Entendido» o «Déjeme ver», según lo que pidas, mientras prepara la respuesta.
- **Transcripción en tu equipo o en la nube:** reconoce el español con **Whisper** en local. Con una clave de Groq u OpenAI, tus órdenes se transcriben en ese servicio, que es más rápido; se apaga en Ajustes › Voz › «Oído en la nube».
- **Voz de estudio offline:** **10 voces naturales** (`M1–M5`, `F1–F5`, 44.1 kHz) con **Supertonic 3**, que lee de corrido y hace las pausas donde las haría una persona.
- **Interrupción natural (AEC3):** puedes hablarle incluso mientras responde gracias a la cancelación de eco acústico integrada.

### 🧠 Cerebro flexible (tú eliges)
- **Tu propia API key:** compatible con OpenAI, Groq, Gemini, OpenRouter y otros proveedores, con cifrado DPAPI local y **rotación automática de hasta 5 claves** ante límites de cuota.
- **100 % offline en tu PC:** conéctalo a **Ollama**, **LM Studio** o **Jan**.
- **Modo gratis opcional:** para empezar sin configurar una clave, con límite de uso. Si además guardaste una clave, entra ella cuando el modo gratis tarda o falla.
- **Filtro inteligente por capacidades:** si el modelo elegido no soporta visión, N.O.V.I.X adapta automáticamente las herramientas disponibles.

### 🖥️ Control real de tu Windows y productividad
- **Apps, ventanas y sistema:** abre programas, carpetas o webs, gestiona ventanas, ajusta volumen/brillo y revisa procesos activos.
- **Archivos y conversor local:** busca, organiza tus descargas (con deshacer), y convierte documentos y medios en local (`PDF ↔ Word`, `Imágenes → PDF`, `MP4 → MP3`).
- **Música reactiva:** controla Spotify, YouTube y cualquier reproductor de Windows; el orbe reacciona al ritmo real de la música que suena.
- **Mover la canción en segundo plano:** *«ve al minuto 2:30»*, *«adelanta 30 segundos»* o arrastra la barra de minutos de la isla, sin abrir el reproductor (si el reproductor lo acepta).
- **Parar con Esc dos veces:** detiene lo que hace, los permisos pendientes y la voz. Las acciones peligrosas esperan 3 segundos tras aprobarse, para poder arrepentirse.
- **Permisos por voz:** cuando pide permiso, basta con contestar «sí» o «no», también justo al acabar la pregunta.
- **Menú del orbe:** con clic derecho lo callas, lo detienes, silencias el micrófono, lo ocultas o sales.
- **Tu celular como control de la PC (opcional, apagado de fábrica):** en la misma Wi-Fi, sin instalar nada. Vincula el celular con un código QR de un solo uso y un PIN; después entra solo, sin escribir el PIN, durante 30 días, y el PC le muestra un QR de entrada fijo. Tiene ocho botones sin gastar IA (anterior, reproducir, pausa, siguiente, bajar, subir, silenciar y bloquear), el orbe, y el micrófono del celular para hablarle (mantén pulsado o «Manos libres»). Si el PC se suspende o cambia de red, la dirección se actualiza sola. Desde el celular se aprueban acciones normales; apagar o borrar solo se aprueba en el PC, salvo que lo actives. Para que el navegador no avise de «conexión no privada», instala una vez el certificado propio de tu PC desde la propia página.
- **Agenda, recordatorios y modo enfoque:** crea recordatorios con posposición rápida (*En 30 min*, *En 3 horas*, *Mañana a las 9*) y sesiones Pomodoro con anillo visual en el orbe.
- **Resultados honestos y seguros:** distingue entre acciones confirmadas y enviadas sin confirmación, protege contra contenido externo no confiable y exige permiso antes de acciones sensibles.

---

### 📱 El celular, de un vistazo

<div align="center">
  <img src="./assets/05-celular-controles.png" alt="Página de control en el celular: orbe, ocho botones y micrófono" width="250" />
  <img src="./assets/06-celular-conversacion.png" alt="Conversación desde el celular con los botones abajo" width="250" />
  <img src="./assets/07-celular-vincular.png" alt="Vincular el celular con un nombre y un PIN" width="250" />
</div>

---

## Aprendizaje, memoria y rutinas (100 % en tu equipo)

<div align="center">
  <img src="./assets/02-aprendizaje.png" alt="Aprendizaje y memoria local en N.O.V.I.X" width="840" />
</div>

- **Cómo quieres que actúe:** dale instrucciones personales (tono, estilo, idioma, reglas) que sigue en cada conversación.
- **Memoria editable:** añade, corrige o borra cualquier dato que quieras que recuerde de ti.
- **Proyectos locales:** agrupa conversaciones por proyecto con su propio color e instrucciones de contexto.
- **Rutinas expresivas:** automatiza acciones por frase, por hora, por intervalo de minutos o por día del mes.

---

## Proactividad inteligente, silencio y presencia sin cámara

<div align="center">
  <img src="./assets/03-ajustes-silencio.png" alt="Horario de silencio y cola de ausencia en N.O.V.I.X" width="840" />
</div>

- **Proactividad 2.0:** resumen de la mañana, avisos de batería baja o descargas terminadas con silencio mínimo y pausa automática mientras hablas.
- **Horario de silencio:** define tu franja de descanso (por ejemplo `23:00` a `08:00`) para pausar avisos normales y notificaciones.
- **Cola de ausencia sin cámara:** detecta inactividad de teclado/ratón en Windows, encola los avisos mientras no estás y te los resume al volver.
- **Silencio con la PC bloqueada:** al bloquear Windows deja de hablar y cierra el micrófono; al desbloquear vuelve solo y te da los avisos que llegaron.

---

## Isla flotante y vigilancia de notificaciones («avísame si…»)

<div align="center">
  <img src="./assets/04-ajustes-vigilias.png" alt="Avisos en la isla y reglas de vigilancia en N.O.V.I.X" width="840" />
</div>

- **Avisos de tus apps en la isla:** recibe notificaciones de **WhatsApp, Telegram, Discord, Slack, Teams y Correo** directo en el orbe flotante (con **Modo privacidad** opcional para ocultar el contenido del mensaje).
- **Vigilancia por palabras clave:** crea reglas como *«avísame si WhatsApp menciona reunión urgente»* o *«si Discord menciona entrega»* para que te alerte por voz e isla al instante, incluso en horario de silencio.
- **Personalización visual:** personaliza el orbe WebGL2 con dos tonos independientes (Polo A + Polo B) o elige entre 9 paletas curadas.

---

## Instalación rápida (Windows 10 / 11)

1. Descarga el instalador **`NOVIX_x.x.x_x64-setup.exe`** desde la [última versión publicada](https://github.com/JeremySanchezDev/novix-web/releases/latest).
2. Ejecútalo — se instala para tu usuario en segundos (sin permisos de administrador) y mantiene las actualizaciones automáticas firmadas.
3. Al abrirlo por primera vez, N.O.V.I.X descarga y verifica por SHA-256 los componentes de voz local y te guía para elegir tu cerebro de IA.

> **Privacidad:** N.O.V.I.X no tiene servidores propios ni telemetría. Tus conversaciones, memoria, proyectos y claves cifradas viven únicamente en tu PC. Consulta la [política de privacidad](https://jeremysanchezdev.github.io/novix-web/privacidad.html).

---

## Apoyar el proyecto

N.O.V.I.X es un proyecto independiente, gratuito y 100 % privado creado por **Jeremy Sánchez**. Si te resulta útil en tu día a día, puedes apoyar su desarrollo:

- **PayPal (cualquier país):** [paypal.me/JeremySanchezDev](https://paypal.me/JeremySanchezDev)
- **Yape (Perú):** escanea el QR directamente desde la [web oficial](https://jeremysanchezdev.github.io/novix-web/) o desde el botón **Apoyar** dentro de la app.
