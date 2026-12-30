/* ==========================================================================
   Tabvire static site
   1. Site configuration and release fallback
   2. ES / EN dictionary
   3. Page behaviour (language, release, GitHub, navigation, tabs, FAQ, motion)
   No dependencies, no analytics, no third-party requests.
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     SITE CONFIGURATION
     Set GITHUB_REPO to "owner/repository" after creating the public repo.
     Leave it empty to keep every GitHub and download control disabled and
     clearly marked as pending publication.
     ------------------------------------------------------------------------ */
  const SITE_CONFIG = {
    GITHUB_REPO: "redroxdev/tabvire-web"
  };

  /* Mirrors assets/data/release.json so the page also works when opened
     directly from disk, where fetch() is blocked. Update both together. */
  const FALLBACK_RELEASE = {
    version: "3.1.2",
    displayVersion: "3.1",
    releaseDate: "2026-12-30",
    channel: "stable",
    downloadsAvailable: true,
    files: {
      android: {
        name: "Tabvire.apk",
        platform: "Android 4.1+",
        version: "3.1",
        versionCode: 30,
        sizeBytes: 1880345,
        sha256: "f5bd37a72c934868d598c1962abfbd6a4110e4594a23b6c61d20622e2ed1bb26"
      },
      windows: {
        name: "Tabvire-Setup.exe",
        platform: "Windows 10/11 x64",
        version: "3.1",
        sizeBytes: 37472256,
        sha256: "c728bb5ab22d3856589f592a796751eeadb432997c00a7350d347052582ae969"
      }
    },
    availabilityNote: "Downloads stay disabled until GITHUB_REPO is set in assets/js/site.js, downloadsAvailable is true, and both release assets are uploaded to GitHub Releases."
  };

  const I18N = {
    es: {
      "meta.title": "Tabvire — Tu antigua tablet, tu nuevo centro de control",
      "meta.description": "Convierte tu antigua tablet Android en una pantalla inteligente para tu escritorio. Controla tu música, consulta el tiempo y monitoriza tu ordenador desde un único lugar.",
      "skip": "Saltar al contenido",
      "brand.home": "Tabvire — inicio",
      "brand.slogan": "Una segunda vida para tu tablet.",
      "nav.features": "Funcionalidades",
      "nav.how": "Cómo funciona",
      "nav.compatibility": "Compatibilidad",
      "nav.downloads": "Descargas",
      "nav.docs": "Guía",
      "nav.github": "GitHub",
      "nav.menuOpen": "Abrir menú",
      "nav.close": "Cerrar menú",
      "nav.langLabel": "Idioma",
      "nav.pending": "Pendiente",
      "common.pendingRelease": "Pendiente de publicar",
      "common.pendingShort": "Pendiente",
      "downloads.withdrawn": "Retirado",
      "downloads.windowsNotice": "La descarga para Windows se ha retirado. Si conservas una copia anterior, no ejecutes el instalador.",
      "common.available": "Disponible",
      "common.representation": "Representación de la interfaz",
      "common.representationMeta": "Tablet 16:10 · Panel en vivo",

      "hero.eyebrow": "Tabvire 3.0 · Android a Windows",
      "hero.titleA": "Tu antigua tablet.",
      "hero.titleB": "Tu nuevo centro de control.",
      "hero.lead": "Convierte tu antigua tablet Android en una pantalla inteligente para tu escritorio. Controla tu música, consulta el tiempo y monitoriza tu ordenador desde un único lugar.",
      "hero.ctaPrimary": "Descargar Tabvire",
      "hero.ctaSecondary": "Descubrir funcionalidades",
      "hero.compat": "Android 4.1 o superior · verificado",
      "hero.win": "Windows 10/11 x64",
      "hero.local": "Conexión local · puerto 8080",
      "hero.mockAria": "Tablet con el panel de Tabvire: reloj digital 10:42, tiempo local, tarjeta de música, métricas del PC y rail lateral PC, Noticias y Mes.",
      "mock.online": "EN LÍNEA",
      "mock.date": "MAR · 29 DIC",
      "mock.weatherLabel": "TIEMPO EN VIVO",
      "mock.condition": "Parcialmente nublado",
      "mock.feels": "Sensación 16°",
      "mock.rain": "Lluvia 10%",
      "mock.nowPlaying": "REPRODUCIENDO",
      "mock.cover": "PORTADA",
      "mock.thisPc": "ESTE PC",
      "mock.gpuLine": "GPU · 6 GB VRAM",
      "mock.diskLine": "Disco C: 68%",
      "mock.newsShort": "Noticias",
      "mock.monthShort": "Mes",
      "mock.deckShort": "Deck",
      "stats.forecastValue": "7 días",
      "stats.forecastLabel": "Previsión deslizable sobre el tiempo en vivo",
      "stats.deckValue": "32",
      "stats.deckLabel": "Accesos fijos en el Deck, con huecos apagados",
      "stats.reconnectValue": "4 s",
      "stats.reconnectLabel": "Reconexión automática si se cae la red o el servidor",
      "stats.accountsValue": "0",
      "stats.accountsLabel": "Cuentas, nube y telemetría. Todo se queda en casa",

      "features.kicker": "01 — Funcionalidades",
      "features.title": "Todo tu escritorio, <em>en la tablet que ya tienes.</em>",
      "features.lead": "Reloj, tiempo, noticias, monitorización y música. Cada panel está pensado para mirarlo de reojo y seguir con lo tuyo.",
      "feat.time.kicker": "Reloj",
      "feat.time.title": "La hora, de un vistazo.",
      "feat.time.body": "Reloj y fecha en siete segmentos, con dígitos grandes y legibles desde lejos. Sin desbloqueos ni widgets de por medio.",
      "feat.weather.kicker": "Tiempo",
      "feat.weather.title": "El tiempo, sin abrir otra app.",
      "feat.weather.body": "Open-Meteo ofrece el tiempo actual y la previsión de siete días para la ubicación configurada en el PC.",
      "feat.weather.point1": "Sensación térmica, humedad, viento y rachas con dirección, nubosidad, lluvia, presión, máxima y mínima, probabilidad de lluvia, UV, amanecer y atardecer.",
      "feat.weather.point2": "Previsión de 7 días: se superpone al tiempo en vivo al deslizar a la izquierda, sin fondo de tarjeta. La vista actual se oculta mientras está abierta.",
      "feat.media.kicker": "Multimedia",
      "feat.media.title": "Tu música, con portada y control real.",
      "feat.media.body": "Título, artista, portada y barra de progreso con posición y duración. Play/pausa, anterior y siguiente funcionan cuando el reproductor expone esas acciones en la sesión de medios de Windows.",
      "feat.media.point1": "Portada desde la miniatura de la sesión de Windows; si no llega, búsqueda de respaldo en Deezer o iTunes. Spotify suele necesitar ese respaldo.",
      "feat.media.point2": "Chip para silenciar una app concreta mediante su sesión de audio de Windows y volumen maestro en pasos del ±5 %, con aviso OSD en pantalla.",
      "feat.monitor.kicker": "Monitorización",
      "feat.monitor.title": "Mira dentro del PC.",
      "feat.monitor.body": "Gauges de CPU, GPU y RAM, con 30 muestras de historial. Además: nombre de la GPU, VRAM, uso de disco y velocidad de red.",
      "feat.monitor.history": "Historial CPU",
      "feat.monitor.net": "Red ↓ 1.2 MB/s · ↑ 0.3 MB/s",
      "feat.monitor.temp": "Temp. 54 °C · opcional",
      "feat.monitor.temps": "Temperaturas opcionales mediante LibreHardwareMonitor, OpenHardwareMonitor, NVIDIA o contadores de Windows. Si no hay fuente disponible, no se inventan datos.",
      "feat.news.kicker": "Noticias",
      "feat.news.title": "Titulares de MMA, UFC y boxeo.",
      "feat.news.body": "Google News RSS alimenta la pestaña de noticias. Las no leídas se cuentan en un badge; puedes descartar titulares uno a uno o limpiarlos todos.",
      "feat.extra.kicker": "Interacción",
      "feat.extra.title": "Pequeños detalles que se notan cada día.",
      "feat.extra.gestures.title": "Gestos que quitan pasos",
      "feat.extra.gestures.body": "Desliza a la izquierda en el panel para abrir la previsión; a la derecha para abrir el Deck. Desliza a la izquierda o pulsa Atrás para volver.",
      "feat.extra.rail.title": "Rail PC / Noticias / Mes",
      "feat.extra.rail.body": "Tres paneles con transiciones animadas para saltar entre monitorización, titulares y calendario.",
      "feat.extra.reconnect.title": "Reconexión cada 4 segundos",
      "feat.extra.reconnect.body": "Si se cae la Wi-Fi o el servidor no responde, la app reintenta la conexión sola.",
      "feat.extra.updates.title": "Actualización en línea",
      "feat.extra.updates.body": "El servidor entrega el APK con version.json y comprobación SHA-256, manteniendo applicationId y clave de firma.",
      "feat.extra.lang.title": "Español e inglés",
      "feat.extra.lang.body": "Toda la app, en el idioma que elijas.",
      "feat.extra.local.title": "Local de principio a fin",
      "feat.extra.local.body": "Datos en la tablet (SharedPreferences) y en la carpeta del PC. Sin cuentas, nube ni telemetría.",
      "feat.deck.kicker": "Deck",
      "feat.deck.title": "32 accesos. Una pantalla limpia.",
      "feat.deck.body": "Desliza a la derecha en cualquier punto del panel: el reloj, el tiempo y los paneles desaparecen y queda solo el lanzador a pantalla completa.",
      "feat.deck.point1": "Lanza EXE, LNK, URL o enlaces steam:// en el PC con un toque.",
      "feat.deck.point2": "Cada slot tiene su chip de silencio para activar o desactivar el audio de esa app.",
      "feat.deck.point3": "Se configura desde Tabvire Server, en «Personalizar Deck»: hasta 32 entradas con nombre, destino, argumentos, color, icono y proceso de audio.",
      "feat.deck.point4": "Detecta por defecto Steam, Spotify, Discord, Edge, Chrome, Explorer, Notepad y Calculator.",
      "feat.deck.point5": "Vuelve deslizando a la izquierda o con el botón Atrás.",

      "wm.live": "Ahora",
      "wm.forecast": "7 días",
      "wm.feels": "Sensación 16°",
      "wm.humidity": "Humedad 64%",
      "wm.wind": "Viento 12 km/h NO",
      "wm.gusts": "Rachas 24 km/h",
      "wm.clouds": "Nubes 38%",
      "wm.rain": "Lluvia 0 mm",
      "wm.pressure": "Presión 1018 hPa",
      "wm.rainChance": "Lluvia 10%",
      "wm.uv": "UV 2",
      "wm.sunrise": "Amanecer 08:17",
      "wm.sunset": "Atardecer 17:38",
      "wm.swipeHint": "Desliza a la izquierda: la previsión ocupa el lugar del tiempo en vivo.",
      "days.tue": "Mar",
      "days.wed": "Mié",
      "days.thu": "Jue",
      "days.fri": "Vie",
      "days.sat": "Sáb",
      "days.sun": "Dom",
      "days.mon": "Lun",
      "mm.muteApp": "Silenciar app",
      "mm.volDown": "Volumen −5%",
      "mm.volUp": "Volumen +5%",
      "mm.osd": "OSD 70%",
      "nm.all": "Todo",
      "nm.boxing": "Boxeo",
      "nm.unread": "3 sin leer",
      "nm.clear": "Limpiar",
      "nm.h1": "Claves de la próxima cartelera de MMA",
      "nm.h2": "Movimientos de ranking tras la última velada",
      "nm.h3": "Fecha y posibles sedes de un título mundial",
      "deck.mockTitle": "Deck",
      "deck.mockHint": "Desliza a la izquierda para volver",
      "deck.off": "Apagado",
      "deck.explorer": "Explorador",
      "deck.notepad": "Notepad",
      "deck.calculator": "Calculadora",
      "deck.srSummary": "Vista del Deck: nueve accesos configurados y veintitrés espacios apagados, sobre un total de 32.",

      "life.kicker": "02 — Segunda vida",
      "life.title": "Una segunda vida para tu <em>tablet.</em>",
      "life.body": "No hace falta comprar otra pantalla para tener un centro de control en el escritorio. Si tienes una tablet Android 4.1 o superior y un PC con Windows, ya tienes casi todo.",
      "life.body2": "Tabvire es una app nativa: nada de WebView, nada de navegador. La tablet pone la pantalla y los gestos; el trabajo pesado se queda en el PC. Ambos se hablan por tu red privada, sin cuentas ni servicios en la nube.",
      "life.link": "Ver requisitos de compatibilidad",
      "life.before": "Antes",
      "life.after": "Ahora",
      "life.beforeLabel": "Una tablet guardada en el cajón",
      "life.principle1.title": "App nativa Android",
      "life.principle1.body": "Sin WebView ni dependencia de un navegador.",
      "life.principle2.title": "El PC hace el trabajo",
      "life.principle2.body": "La tablet muestra y controla; el cálculo se queda en Windows.",
      "life.principle3.title": "Red privada local",
      "life.principle3.body": "Misma Wi-Fi o LAN. Puerto 8080 por defecto.",
      "life.principle4.title": "Control sin Internet",
      "life.principle4.body": "Solo el tiempo, las noticias y la portada de respaldo salen a la red.",
      "life.principle5.title": "Cero cuentas y nube",
      "life.principle5.body": "Tus datos se quedan en tus dispositivos.",

      "how.kicker": "03 — Cómo funciona",
      "how.title": "Tres pasos. <em>Cero cuentas.</em>",
      "how.lead": "Del instalador a tu escritorio en unos minutos. Sin configurar un servidor en la nube ni abrir puertos del router.",
      "how.flowAria": "Diagrama de conexión: Tabvire Server en el PC envía datos y estado a la tablet por la red privada; la tablet envía órdenes y control de vuelta.",
      "flow.pc.kicker": "PC · Windows 10/11 x64",
      "flow.pc.body": "WinForms + Node 24 local",
      "flow.pc.chip1": "Instalador incluido",
      "flow.pc.chip2": "Puerto 8080",
      "flow.lan.kicker": "Red privada",
      "flow.lan.title": "Wi-Fi o LAN",
      "flow.lan.body": "Misma red, misma casa",
      "flow.lan.chip": "Sin reenvío de puertos",
      "flow.tablet.kicker": "Tablet · Android 4.1+",
      "flow.tablet.body": "App nativa, sin WebView",
      "flow.tablet.chip1": "Reintento cada 4 s",
      "flow.tablet.chip2": "ES / EN",
      "flow.data": "Datos y estado",
      "flow.control": "Órdenes y control",
      "step.1.title": "Instala Tabvire Server en el PC.",
      "step.1.body": "Ejecuta Tabvire-Setup.exe. Node 24 va incluido, así que no tienes que instalar nada más. El servidor usa tu IPv4 privada y el puerto 8080 por defecto.",
      "step.1.meta": "Windows 10/11 x64",
      "step.2.title": "Pon la tablet en la misma red.",
      "step.2.body": "Instala Tabvire.apk (Android 4.1 o superior), abre la app y mantén el PC encendido. Si la conexión se pierde, la tablet lo reintenta cada 4 segundos.",
      "step.2.meta": "Wi-Fi privada · sin USB",
      "step.3.title": "Controla, desliza y personaliza.",
      "step.3.body": "Usa el rail PC / Noticias / Mes, desliza a la izquierda para los 7 días de previsión y a la derecha para el Deck. Configura tus 32 accesos desde «Personalizar Deck», en el PC.",
      "step.3.meta": "Hasta 32 accesos en el Deck",
      "how.note": "Sin puertos abiertos al exterior. Sin cuentas. Sin nube. Solo tu PC y tu tablet en la misma red privada.",

      "compat.kicker": "04 — Compatibilidad",
      "compat.title": "Compatibilidad <em>sin letra pequeña.</em>",
      "compat.lead": "Esto es lo que necesitas para que Tabvire funcione, lo que está probado y lo que depende de tu equipo.",
      "compat.physically": "Probado físicamente",
      "compat.physicallyValue": "Android 4.1",
      "compat.verified": "Verificado",
      "compat.verifiedValue": "Windows 11 x64",
      "compat.theory": "Compatible en teoría",
      "compat.theoryValue": "Android 4.1+",
      "compat.tablet.label": "Tablet",
      "compat.tablet.title": "Android 4.1 o superior (API 16+)",
      "compat.tablet.body": "App nativa. Probada físicamente en Android 4.1; el resto de versiones ≥ 4.1 son compatibles en teoría y no todas están verificadas.",
      "compat.pc.label": "PC",
      "compat.pc.title": "Windows 10 u 11, 64 bits",
      "compat.pc.body": "Verificado en Windows 11 x64. Tabvire Server usa WinForms y un servidor Node local; el instalador incluye Node 24.",
      "compat.net.label": "Red",
      "compat.net.title": "Misma LAN o Wi-Fi privada",
      "compat.net.body": "La tablet se conecta a la IPv4 privada del PC, por el puerto 8080 por defecto. Puede hacer falta permitir Tabvire Server en el firewall de red privada.",
      "compat.sensors.label": "Sensores (opcional)",
      "compat.sensors.title": "Temperaturas si hay fuente",
      "compat.sensors.body": "Se usan LibreHardwareMonitor, OpenHardwareMonitor, NVIDIA o los contadores de Windows cuando están disponibles. Sin ellos, el resto del panel sigue funcionando.",
      "compat.internet.label": "Internet",
      "compat.internet.title": "Opcional, con matices",
      "compat.internet.body": "Solo hace falta para el tiempo (Open-Meteo), las noticias (Google News RSS) y la portada de respaldo (Deezer/iTunes). El control local y el Deck funcionan sin Internet.",
      "compat.data.label": "Datos",
      "compat.data.title": "En tus dispositivos",
      "compat.data.body": "SharedPreferences en la tablet; logs, ejecución y configuración en la carpeta de la app en el PC. Sin cuentas, nube ni telemetría.",
      "compat.limits.title": "Límites que conviene conocer",
      "compat.limits.1": "No funciona por USB ni en iOS. La conexión es siempre por red local privada.",
      "compat.limits.2": "El PC debe estar encendido y con Tabvire Server en ejecución.",
      "compat.limits.3": "La tablet y el PC deben verse en la misma red. Redes de invitados o routers con aislamiento de clientes pueden bloquear la conexión.",
      "compat.limits.4": "Las temperaturas solo aparecen si hay una fuente de sensores compatible disponible; no se estiman.",
      "compat.limits.5": "Play/pausa, anterior y siguiente dependen de que el reproductor exponga esas acciones en la sesión de medios de Windows. En Spotify, la portada suele requerir el respaldo de Deezer/iTunes.",
      "compat.limits.6": "El tiempo y las noticias no se actualizan sin Internet. El control local no necesita conexión a Internet.",

      "downloads.kicker": "05 — Descargas",
      "downloads.title": "Tabvire 3.0, <em>listo para tu escritorio.</em>",
      "downloads.lead": "Una app Android y un servidor para Windows. Elige tu sistema; el resto lo pone la red local.",
      "downloads.latest": "Última versión",
      "downloads.releaseLabel": "Fecha de publicación",
      "downloads.channelLabel": "Canal",
      "downloads.channelValue": "Estable",
      "downloads.pendingNote": "Las descargas aún no están publicadas. Estarán disponibles cuando el proyecto tenga un repositorio público de GitHub Releases con los archivos adjuntos.",
      "downloads.githubBtn": "Ver GitHub Releases",
      "downloads.viewChangelog": "Ver changelog",
      "downloads.apkTitle": "App para la tablet",
      "downloads.apkDesc": "APK nativo para Android 4.1 o superior. Versión 3.0, versionCode 29.",
      "downloads.exeTitle": "Servidor para el PC",
      "downloads.exeDesc": "Tabvire Server 3.0 para Windows 10/11 x64. Incluye Node 24 y sirve el APK de la app a la tablet.",
      "downloads.versionLabel": "Versión",
      "downloads.sizeLabel": "Tamaño",
      "downloads.shaLabel": "SHA-256",
      "downloads.apkBtn": "Descargar Tabvire.apk",
      "downloads.exeBtn": "Descargar Tabvire-Setup.exe",
      "downloads.installKicker": "Instalación",
      "downloads.installTitle": "Instalación, paso a paso.",
      "downloads.androidInstallTitle": "En la tablet",
      "downloads.android.1": "Descarga Tabvire.apk cuando esté disponible y ábrelo en la tablet.",
      "downloads.android.2": "Si Android lo pide, permite instalar apps desde esa fuente y confirma la instalación.",
      "downloads.android.3": "Abre Tabvire con el PC encendido y ambos en la misma red privada.",
      "downloads.android.4": "Si la conexión se corta, la app lo reintenta cada 4 segundos.",
      "downloads.windowsInstallTitle": "En el PC",
      "downloads.windows.1": "Windows puede mostrar «Windows protegió su PC» porque Tabvire-Setup.exe no tiene firma digital. Antes de ejecutarlo, abre PowerShell en la carpeta de descarga y escribe Get-FileHash .\\Tabvire-Setup.exe. Compara el resultado con el SHA-256 de la tarjeta de Windows. Si no coincide, no lo ejecutes. Mantén SmartScreen activado.",
      "downloads.windows.2": "Sigue el asistente. Node 24 va incluido: no instales nada aparte.",
      "downloads.windows.3": "Abre Tabvire Server y permite el acceso solo en redes privadas si el firewall pregunta.",
      "downloads.windows.4": "Comprueba la IPv4 privada y el puerto 8080. Personaliza tus accesos desde «Personalizar Deck».",
      "downloads.installHint": "No hay tienda de apps de por medio: son dos archivos y una red privada. La guía ampliada está justo debajo.",
      "downloads.changelogKicker": "Changelog",
      "downloads.changelogTitle": "Cambios de la versión 3.0",
      "downloads.logTitle": "Nueva identidad. La misma base funcional.",
      "downloads.logIntro": "Tabvire 3.0 es la primera versión con la marca definitiva. La app para tablet, el servidor y el instalador de Windows pasan a llamarse Tabvire, sin perder las funciones que ya estaban en la etapa 2.25.",
      "downloads.log30Title": "En 3.0",
      "downloads.log30.1": "Nueva marca Tabvire en la app Android, Tabvire Server y el instalador.",
      "downloads.log30.2": "APK Tabvire 3.0 (versionCode 29) y Tabvire Server 3.0.",
      "downloads.log30.3": "Instalador de Windows con Node 24 incluido.",
      "downloads.log30.4": "Actualización de la app en línea desde el servidor, con version.json, SHA-256, mismo applicationId y misma clave de firma.",
      "downloads.log225Title": "Base funcional que viene de 2.25",
      "downloads.log225.1": "Reloj y fecha de siete segmentos, tiempo Open-Meteo con previsión de 7 días y noticias de MMA, UFC y boxeo.",
      "downloads.log225.2": "Gauges de CPU, GPU y RAM con historial de 30 muestras, nombre de GPU, VRAM, disco, red y temperaturas opcionales.",
      "downloads.log225.3": "Tarjeta multimedia con portada, controles, progreso, silencio por app y volumen maestro con OSD.",
      "downloads.log225.4": "Deck de 32 slots, lanzamiento de apps y URLs, silencio por tile y configuración desde «Personalizar Deck».",
      "downloads.log225.5": "Gestos de deslizamiento, rail PC / Noticias / Mes, paneles animados y conexión local con reintento cada 4 s.",
      "downloads.log225.6": "Interfaz en español e inglés, con los datos guardados solo en la tablet y en el PC.",

      "docs.kicker": "06 — Guía",
      "docs.title": "De la caja a tu <em>escritorio.</em>",
      "docs.lead": "Instalación, conexión, firewall, tiempo, multimedia y actualizaciones, explicado sin rodeos.",
      "docs.tabsLabel": "Temas de la guía",
      "docs.asideTitle": "En resumen",
      "docs.tab.install": "Instalación",
      "docs.tab.connect": "Primera conexión",
      "docs.tab.firewall": "Firewall",
      "docs.tab.network": "IP y puerto",
      "docs.tab.weather": "Tiempo",
      "docs.tab.media": "Multimedia",
      "docs.tab.updates": "Actualizaciones",
      "docs.tab.trouble": "Problemas",
      "docs.install.title": "Dos instalaciones, un mismo sistema.",
      "docs.install.intro": "Tabvire tiene dos piezas: la app nativa de la tablet y Tabvire Server en el PC. Instala primero el servidor para que la tablet tenga con quién hablar.",
      "docs.install.androidTitle": "En la tablet",
      "docs.install.android.1": "Copia Tabvire.apk a la tablet y ábrelo desde el gestor de archivos o la descarga.",
      "docs.install.android.2": "Si Android lo solicita, activa la instalación desde esa fuente y confirma.",
      "docs.install.android.3": "Abre Tabvire. La app necesita Android 4.1 o superior y una red privada compartida con el PC.",
      "docs.install.windowsTitle": "En el PC",
      "docs.install.windows.1": "Ejecuta Tabvire-Setup.exe y completa el asistente. Node 24 se instala con la aplicación.",
      "docs.install.windows.2": "Abre Tabvire Server. Si el firewall pregunta, permite solo redes privadas.",
      "docs.install.windows.3": "Deja el equipo encendido. El servidor usará tu IPv4 privada y el puerto 8080 por defecto.",
      "docs.install.fact1.t": "Tablet",
      "docs.install.fact1.d": "Android 4.1 o superior",
      "docs.install.fact2.t": "PC",
      "docs.install.fact2.d": "Windows 10/11 x64",
      "docs.install.fact3.t": "Node 24",
      "docs.install.fact3.d": "Incluido en el instalador",
      "docs.install.fact4.t": "Dependencias",
      "docs.install.fact4.d": "Ninguna que instalar a mano",
      "docs.install.callout": "No necesitas una cuenta ni una suscripción para usar Tabvire. Si la release aún no está publicada, los botones de descarga aparecerán desactivados.",
      "docs.connect.title": "La misma red lo es todo.",
      "docs.connect.intro": "No hay nube de Tabvire ni emparejamiento por Internet. La tablet y el PC tienen que estar encendidos y verse dentro de tu red privada.",
      "docs.connect.step1": "Enciende el PC, abre Tabvire Server y comprueba que sigue en ejecución.",
      "docs.connect.step2": "Conecta la tablet a la misma Wi-Fi o LAN privada que el PC. Evita la red de invitados.",
      "docs.connect.step3": "Abre Tabvire en la tablet. La app se comunica con la IPv4 privada del PC en el puerto 8080 por defecto.",
      "docs.connect.step4": "Si el servidor aún no está listo, la app reintenta la conexión cada 4 segundos. No hace falta reiniciar nada.",
      "docs.connect.fact1.t": "Puerto",
      "docs.connect.fact1.d": "8080 por defecto",
      "docs.connect.fact2.t": "Reintento",
      "docs.connect.fact2.d": "Cada 4 segundos",
      "docs.connect.fact3.t": "Dirección",
      "docs.connect.fact3.d": "IPv4 privada del PC",
      "docs.connect.fact4.t": "USB",
      "docs.connect.fact4.d": "No se usa",
      "docs.connect.callout": "Si el PC se apaga o cambia de red, la tablet perderá la conexión y volverá a intentarlo cada 4 segundos.",
      "docs.firewall.title": "Deja pasar solo a tu red privada.",
      "docs.firewall.intro": "Windows puede pedir permiso la primera vez que se abre Tabvire Server. Ese permiso es local: no abre nada a Internet.",
      "docs.firewall.step1": "Si aparece un aviso del firewall, marca Red privada. No hace falta marcar Red pública.",
      "docs.firewall.step2": "Abre «Permitir una aplicación a través del firewall de Windows Defender» y busca Tabvire Server (o el proceso que haya mostrado el aviso).",
      "docs.firewall.step3": "Activa solo la casilla de Red privada y guarda los cambios.",
      "docs.firewall.step4": "Comprueba que el perfil de tu Wi-Fi es Privado: Configuración › Red e Internet › Wi-Fi › Propiedades.",
      "docs.firewall.step5": "Vuelve a abrir Tabvire en la tablet. Si el servidor ya estaba en marcha, la app se reconecta sola en unos segundos.",
      "docs.firewall.fact1.t": "Red permitida",
      "docs.firewall.fact1.d": "Privada",
      "docs.firewall.fact2.t": "Red pública",
      "docs.firewall.fact2.d": "No",
      "docs.firewall.fact3.t": "Router",
      "docs.firewall.fact3.d": "Sin reenvío de puertos",
      "docs.firewall.fact4.t": "Firewall",
      "docs.firewall.fact4.d": "No lo desactives",
      "docs.firewall.callout": "Si aparece Node.js en el aviso, aplícale el mismo criterio: solo red privada. No desactives el firewall para «probar».",
      "docs.network.title": "Una IPv4 privada y el puerto 8080.",
      "docs.network.intro": "Tabvire Server escucha en la IPv4 privada del PC y usa el puerto 8080 por defecto. No hay que tocar el router ni abrir puertos hacia Internet.",
      "docs.network.step1": "En el PC, abre una terminal y ejecuta <code>ipconfig</code>. Anota la IPv4 del adaptador que compartes con la tablet (Wi-Fi o Ethernet).",
      "docs.network.step2": "La dirección debe ser privada, la de tu red doméstica, nunca la IP pública que ve Internet.",
      "docs.network.step3": "Comprueba que el puerto 8080 no está ocupado por otro programa. Si cambias el puerto del servidor, usa el mismo en la tablet.",
      "docs.network.step4": "Evita redes de invitados y funciones de aislamiento de clientes: impiden que dos dispositivos de la misma Wi-Fi se vean.",
      "docs.network.step5": "Si el router cambia a menudo la IP del PC, reserva una dirección fija para él en el DHCP del router. Así no tendrás que volver a ajustar la conexión.",
      "docs.network.fact1.t": "Puerto",
      "docs.network.fact1.d": "8080 por defecto",
      "docs.network.fact2.t": "Dirección",
      "docs.network.fact2.d": "IPv4 privada del PC",
      "docs.network.fact3.t": "Port forwarding",
      "docs.network.fact3.d": "No",
      "docs.network.fact4.t": "Invitados",
      "docs.network.fact4.d": "Evitar redes y aislamiento",
      "docs.network.callout": "¿La tablet navega por Internet pero no conecta con el PC? Suele ser una red de invitados, aislamiento de clientes o una IP de PC incorrecta.",
      "docs.weather.title": "Open-Meteo, sin clave API.",
      "docs.weather.intro": "La versión 3.1.2 usa una ubicación predeterminada. El selector que se explica a continuación está en desarrollo. En esa versión futura, el tiempo estará desactivado hasta que elijas una ubicación. Puedes usar el centro de tu ciudad.",
      "docs.weather.step1": "En Tabvire Server, abre Ubicación del tiempo e introduce la latitud y la longitud en grados decimales. Usa valores negativos para el sur y el oeste.",
      "docs.weather.step2": "Guarda e inicia el servidor. Si ya está activo, detenlo y vuelve a iniciarlo. Las coordenadas se guardan en el PC y se envían a Open-Meteo. Para desactivar el tiempo, vacía ambos campos y repite estos pasos.",
      "docs.weather.step3": "Desliza a la izquierda sobre el tiempo en vivo para abrir la previsión de 7 días. La vista actual se oculta y la previsión no lleva fondo de tarjeta; desliza a la derecha para volver.",
      "docs.weather.fact1.t": "Proveedor",
      "docs.weather.fact2.t": "Ubicación",
      "weather.city": "Tu ciudad",
      "docs.weather.fact3.t": "Cambio",
      "docs.weather.fact4.t": "Clave API",
      "docs.weather.fact4.d": "No necesita",
      "docs.weather.callout": "Sin Internet, el tiempo no puede actualizarse. El resto del panel local sigue funcionando.",
      "docs.media.title": "Lo que suena en Windows, en tu tablet.",
      "docs.media.intro": "La tarjeta multimedia lee la sesión de medios de Windows. Muestra lo que el reproductor expone y envía las órdenes que ese reproductor admite.",
      "docs.media.step1": "Empieza a reproducir en una app que publique una sesión de medios de Windows. La tarjeta mostrará título, artista, progreso, posición y duración.",
      "docs.media.step2": "Play/pausa, anterior y siguiente solo aparecen o responden si la sesión expone esas acciones. Si un botón no hace nada, prueba con otro reproductor.",
      "docs.media.step3": "La portada se toma de la miniatura de la sesión. Si no está disponible, Tabvire la busca en Deezer o iTunes. Spotify suele necesitar ese respaldo.",
      "docs.media.step4": "El chip de una app silencia su sesión de audio de Windows. La app debe tener una sesión activa en ese momento.",
      "docs.media.step5": "El volumen maestro sube o baja en pasos del 5 % y muestra un aviso OSD con el porcentaje.",
      "docs.media.fact1.t": "Fuente",
      "docs.media.fact1.d": "Sesión de medios de Windows",
      "docs.media.fact2.t": "Portada",
      "docs.media.fact2.d": "Miniatura o Deezer/iTunes",
      "docs.media.fact3.t": "Silencio",
      "docs.media.fact3.d": "Por app",
      "docs.media.fact4.t": "Volumen maestro",
      "docs.media.fact4.d": "±5 % con OSD",
      "docs.media.callout": "Si el reproductor cambia de título y la tablet no se entera, comprueba que sigue teniendo una sesión de medios activa.",
      "docs.updates.title": "APK en línea, con verificación.",
      "docs.updates.intro": "Las actualizaciones de la app viajan por la misma conexión local, desde Tabvire Server. No hay tienda de apps de por medio.",
      "docs.updates.step1": "Cuando el servidor publica una versión nueva, la app consulta version.json y descarga el APK en línea.",
      "docs.updates.step2": "Antes de instalar, comprueba el SHA-256 del archivo. La actualización mantiene el mismo applicationId y la misma clave de firma.",
      "docs.updates.step3": "Tabvire Server se actualiza por separado con Tabvire-Setup.exe. Tus datos de configuración se quedan en la carpeta de la app.",
      "docs.updates.step4": "La release pública aún está pendiente de publicación; hasta entonces no hay descargas desde esta web.",
      "docs.updates.fact1.t": "Manifiesto",
      "docs.updates.fact2.t": "Integridad",
      "docs.updates.fact3.t": "Firma",
      "docs.updates.fact3.d": "Misma aplicación y clave",
      "docs.updates.fact4.t": "Servidor",
      "docs.updates.fact4.d": "Instalador .exe",
      "docs.updates.callout": "No hay releases públicas todavía. Cuando se publiquen, esta web mostrará el tamaño y el SHA-256 reales desde release.json.",
      "docs.trouble.title": "Cuando algo no conecta.",
      "docs.trouble.intro": "Casi todos los problemas son de red, firewall o una app que no expone datos. Empieza por lo básico y ve hacia abajo.",
      "docs.trouble.t1.title": "La tablet no encuentra el PC",
      "docs.trouble.t1.body": "Confirma que el PC está encendido, Tabvire Server abierto y ambos en la misma red privada. Revisa la IPv4 y el puerto 8080, permite el firewall en red privada y evita redes de invitados. La app reintenta cada 4 segundos.",
      "docs.trouble.t2.title": "No aparecen temperaturas",
      "docs.trouble.t2.body": "No hay una fuente de sensores compatible activa. Abre o instala LibreHardwareMonitor u OpenHardwareMonitor, o usa los contadores NVIDIA o de Windows disponibles. El resto de gauges no depende de esto.",
      "docs.trouble.t3.title": "La portada no carga o los botones no responden",
      "docs.trouble.t3.body": "La portada de respaldo necesita Internet; Spotify a menudo cae en Deezer/iTunes. Los botones dependen de que el reproductor exponga acciones en su sesión de medios de Windows.",
      "docs.trouble.t4.title": "No hay tiempo ni noticias",
      "docs.trouble.t4.body": "Ambos necesitan Internet. Comprueba la conexión y la ubicación del tiempo en el PC.",
      "docs.trouble.t5.title": "El firewall sigue bloqueando",
      "docs.trouble.t5.body": "Revisa que Tabvire Server (o Node.js) tenga Red privada permitida y que el perfil de la Wi-Fi sea Privado. No abras el puerto 8080 al router ni desactives el firewall.",
      "docs.trouble.fact1.t": "Primero",
      "docs.trouble.fact1.d": "PC encendido y misma red",
      "docs.trouble.fact2.t": "Después",
      "docs.trouble.fact2.d": "Firewall en red privada",
      "docs.trouble.fact3.t": "Siempre",
      "docs.trouble.fact3.d": "Puerto 8080",
      "docs.trouble.fact4.t": "Nunca",
      "docs.trouble.fact4.d": "Port forwarding",
      "docs.trouble.callout": "La app reintenta cada 4 segundos. Espera un poco antes de cambiar ajustes y haz un cambio cada vez.",

      "faq.kicker": "07 — Preguntas frecuentes",
      "faq.title": "Antes de darle una <em>segunda vida.</em>",
      "faq.lead": "Lo que conviene saber antes de instalar Tabvire en una tablet y un PC.",
      "faq.more": "Consultar la guía paso a paso",
      "faq.q1": "¿Qué es Tabvire?",
      "faq.a1": "Tabvire es un sistema de dos piezas: una app nativa para tablets Android y Tabvire Server para Windows. Juntas convierten la tablet en una pantalla secundaria de tu escritorio con reloj, tiempo, noticias, monitorización del PC y control multimedia.",
      "faq.q2": "¿Funciona por USB?",
      "faq.a2": "No. Tabvire no usa USB: la tablet y el PC tienen que estar en la misma red LAN o Wi-Fi privada. No hay que conectar ningún cable entre ambos.",
      "faq.q3": "¿Sirve cualquier tablet antigua?",
      "faq.a3": "Sirve una tablet con Android 4.1 o superior (API 16+). La app se probó físicamente en Android 4.1; otras versiones a partir de 4.1 son compatibles en teoría, aunque no todas están verificadas. Una tablet con Android anterior a 4.1 no es compatible.",
      "faq.q4": "¿Necesito conexión a Internet?",
      "faq.a4": "Solo para el tiempo de Open-Meteo, los titulares de Google News RSS y la búsqueda de portada de respaldo en Deezer o iTunes. El control local del PC, el Deck y el resto del panel funcionan sin salir a Internet, siempre que la tablet y el PC sigan en la misma red privada.",
      "faq.q5": "¿El PC tiene que estar encendido?",
      "faq.a5": "Sí. Tabvire Server es quien entrega los datos y ejecuta los accesos del Deck, así que el PC debe estar encendido y con el servidor abierto. Si se apaga, la tablet pierde la conexión y vuelve a intentarlo cada 4 segundos.",
      "faq.q6": "¿Cómo instalo el APK?",
      "faq.a6": "Tabvire no está en una tienda de apps. Copia Tabvire.apk a la tablet, ábrelo y, si Android lo pide, permite la instalación desde esa fuente. Hace falta Android 4.1 o superior. Cuando la release esté publicada, podrás descargarlo desde esta web.",
      "faq.q7": "¿Cómo se actualiza Tabvire?",
      "faq.a7": "La app se actualiza en línea desde Tabvire Server: consulta version.json, descarga el APK y comprueba su SHA-256. Se mantiene el mismo applicationId y la misma clave de firma para instalar sobre la versión anterior. Tabvire Server se actualiza con Tabvire-Setup.exe. Todavía no hay una release pública.",
      "faq.q8": "La tablet no conecta con el PC. ¿Qué reviso?",
      "faq.a8": "Comprueba que el PC está encendido, Tabvire Server abierto y ambos en la misma red privada. Revisa la IPv4 privada y el puerto 8080, permite Tabvire Server en el firewall para red privada y evita redes de invitados o routers con aislamiento de clientes. La app reintenta cada 4 segundos.",
      "faq.q9": "¿Qué apps de música son compatibles?",
      "faq.a9": "Las que publiquen una sesión de medios de Windows con la información y las acciones necesarias. Tabvire muestra el título y el artista que exponga el reproductor, y los botones de play/pausa, anterior y siguiente solo funcionan si esa sesión los admite. La portada sale de la miniatura de Windows o de una búsqueda en Deezer/iTunes; Spotify suele necesitar ese respaldo.",
      "faq.q10": "¿Hay que abrir puertos en el router?",
      "faq.a10": "No. Tabvire está pensado para funcionar dentro de tu red privada, con la tablet y el PC viéndose entre sí. No configures reenvío de puertos ni expongas el servidor a Internet.",
      "faq.q11": "¿Dónde se guardan mis datos?",
      "faq.a11": "En la tablet, la configuración vive en SharedPreferences. En el PC, los logs, la ejecución y la configuración se guardan en la carpeta de la aplicación. Tabvire no tiene cuentas, nube ni telemetría. Las consultas de tiempo, noticias y portada de respaldo van a Open-Meteo, Google News, Deezer o iTunes según corresponda; no se envían a ningún servidor de Tabvire.",

      "footer.title": "Pie de página",
      "footer.blurb": "Una pantalla más para el PC que ya tienes, sin comprar otra ni depender de la nube.",
      "footer.explore": "Explorar",
      "footer.project": "Proyecto",
      "footer.docs": "Guía y documentación",
      "footer.changelog": "Changelog",
      "footer.faq": "Preguntas frecuentes",
      "footer.github": "GitHub",
      "footer.releases": "GitHub Releases",
      "footer.issues": "Informar de un problema",
      "footer.security": "Seguridad y privacidad",
      "footer.legalTitle": "Legal y privacidad",
      "footer.licenseLabel": "Licencia",
      "footer.license": "Sin licencia pública especificada",
      "footer.privacyLabel": "Privacidad de esta web",
      "footer.privacy": "Sin cuentas, nube ni telemetría. Tu preferencia de idioma se guarda solo en este navegador."
    },

    en: {
      "meta.title": "Tabvire — Your old tablet, your new control center",
      "meta.description": "Turn your old Android tablet into a smart display for your desk. Control your music, check the weather and monitor your computer from one place.",
      "skip": "Skip to content",
      "brand.home": "Tabvire — home",
      "brand.slogan": "Old devices. New possibilities.",
      "nav.features": "Features",
      "nav.how": "How it works",
      "nav.compatibility": "Compatibility",
      "nav.downloads": "Downloads",
      "nav.docs": "Guide",
      "nav.github": "GitHub",
      "nav.menuOpen": "Open menu",
      "nav.close": "Close menu",
      "nav.langLabel": "Language",
      "nav.pending": "Pending",
      "common.pendingRelease": "Pending release",
      "common.pendingShort": "Pending",
      "downloads.withdrawn": "Withdrawn",
      "downloads.windowsNotice": "The Windows download has been withdrawn. If you have an earlier copy, do not run the installer.",
      "common.available": "Available",
      "common.representation": "Interface representation",
      "common.representationMeta": "16:10 tablet · Live dashboard",

      "hero.eyebrow": "Tabvire 3.0 · Android to Windows",
      "hero.titleA": "Your old tablet.",
      "hero.titleB": "Your new control center.",
      "hero.lead": "Turn your old Android tablet into a smart display for your desk. Control your music, check the weather and monitor your computer from one place.",
      "hero.ctaPrimary": "Download Tabvire",
      "hero.ctaSecondary": "Explore features",
      "hero.compat": "Android 4.1 or higher · verified",
      "hero.win": "Windows 10/11 x64",
      "hero.local": "Local connection · port 8080",
      "hero.mockAria": "Tablet showing the Tabvire dashboard: a 10:42 seven-segment clock, local weather, a music card, PC metrics and a side rail with PC, News and Month.",
      "mock.online": "ONLINE",
      "mock.date": "TUE · 29 DEC",
      "mock.weatherLabel": "LIVE WEATHER",
      "mock.condition": "Partly cloudy",
      "mock.feels": "Feels like 16°",
      "mock.rain": "Rain 10%",
      "mock.nowPlaying": "NOW PLAYING",
      "mock.cover": "ARTWORK",
      "mock.thisPc": "THIS PC",
      "mock.gpuLine": "GPU · 6 GB VRAM",
      "mock.diskLine": "Disk C: 68%",
      "mock.newsShort": "News",
      "mock.monthShort": "Month",
      "mock.deckShort": "Deck",
      "stats.forecastValue": "7 days",
      "stats.forecastLabel": "Swipeable forecast layered over live weather",
      "stats.deckValue": "32",
      "stats.deckLabel": "Fixed shortcuts in the Deck, with off slots kept visible",
      "stats.reconnectValue": "4 s",
      "stats.reconnectLabel": "Automatic reconnect if the network or server drops",
      "stats.accountsValue": "0",
      "stats.accountsLabel": "Accounts, cloud and telemetry. Everything stays at home",

      "features.kicker": "01 — Features",
      "features.title": "Your whole desktop, <em>on the tablet you already own.</em>",
      "features.lead": "Clock, weather, news, monitoring and music. Every panel is designed for a quick glance so you can get on with your day.",
      "feat.time.kicker": "Clock",
      "feat.time.title": "The time, at a glance.",
      "feat.time.body": "Seven-segment clock and date with large digits you can read from across the room. No unlocking, no widgets in the way.",
      "feat.weather.kicker": "Weather",
      "feat.weather.title": "Weather, without opening another app.",
      "feat.weather.body": "Open-Meteo provides current conditions and a seven-day forecast for the location configured on the PC.",
      "feat.weather.point1": "Feels-like temperature, humidity, wind and gusts with direction, cloud cover, rain, pressure, high and low, rain chance, UV, sunrise and sunset.",
      "feat.weather.point2": "7-day forecast: it overlays live weather when you swipe left, with no card background. The current view hides while it is open.",
      "feat.media.kicker": "Media",
      "feat.media.title": "Your music, with artwork and real controls.",
      "feat.media.body": "Title, artist, artwork and a progress bar with position and duration. Play/pause, previous and next work when the player exposes those actions in the Windows media session.",
      "feat.media.point1": "Artwork comes from the Windows media session thumbnail; if it is missing, Tabvire falls back to Deezer or iTunes. Spotify often needs that fallback.",
      "feat.media.point2": "A chip mutes a specific app through its Windows audio session, and master volume moves in ±5% steps with an on-screen OSD.",
      "feat.monitor.kicker": "Monitoring",
      "feat.monitor.title": "Look inside your PC.",
      "feat.monitor.body": "CPU, GPU and RAM gauges with 30 samples of history. Plus GPU name, VRAM, disk usage and network rates.",
      "feat.monitor.history": "CPU history",
      "feat.monitor.net": "Network ↓ 1.2 MB/s · ↑ 0.3 MB/s",
      "feat.monitor.temp": "Temp. 54 °C · optional",
      "feat.monitor.temps": "Optional temperatures via LibreHardwareMonitor, OpenHardwareMonitor, NVIDIA or Windows counters. If no source is available, no data is invented.",
      "feat.news.kicker": "News",
      "feat.news.title": "MMA, UFC and boxing headlines.",
      "feat.news.body": "Google News RSS feeds the news panel. Unread items are counted in a badge; you can dismiss headlines one by one or clear them all.",
      "feat.extra.kicker": "Interaction",
      "feat.extra.title": "Small details you notice every day.",
      "feat.extra.gestures.title": "Gestures that save steps",
      "feat.extra.gestures.body": "Swipe left on the dashboard to open the forecast; swipe right to open the Deck. Swipe left or press Back to return.",
      "feat.extra.rail.title": "PC / News / Month rail",
      "feat.extra.rail.body": "Three panels with animated transitions to jump between monitoring, headlines and calendar.",
      "feat.extra.reconnect.title": "Reconnect every 4 seconds",
      "feat.extra.reconnect.body": "If Wi-Fi drops or the server stops responding, the app retries the connection by itself.",
      "feat.extra.updates.title": "Inline updates",
      "feat.extra.updates.body": "The server delivers the APK with version.json and SHA-256 verification, keeping the same applicationId and signing key.",
      "feat.extra.lang.title": "Spanish and English",
      "feat.extra.lang.body": "The whole app, in the language you choose.",
      "feat.extra.local.title": "Local from start to finish",
      "feat.extra.local.body": "Data on the tablet (SharedPreferences) and in the PC app folder. No accounts, cloud or telemetry.",
      "feat.deck.kicker": "Deck",
      "feat.deck.title": "32 shortcuts. One clean screen.",
      "feat.deck.body": "Swipe right anywhere on the dashboard: the clock, weather and panels disappear, leaving only the full-screen launcher.",
      "feat.deck.point1": "Launch EXE, LNK, URL or steam:// links on the PC with one tap.",
      "feat.deck.point2": "Every slot has its own mute chip to turn that app's audio on or off.",
      "feat.deck.point3": "Configured in Tabvire Server under “Personalizar Deck”: up to 32 entries with name, target, arguments, color, icon and audio process.",
      "feat.deck.point4": "Detects Steam, Spotify, Discord, Edge, Chrome, Explorer, Notepad and Calculator by default.",
      "feat.deck.point5": "Return by swiping left or pressing Back.",

      "wm.live": "Now",
      "wm.forecast": "7 days",
      "wm.feels": "Feels like 16°",
      "wm.humidity": "Humidity 64%",
      "wm.wind": "Wind 12 km/h NW",
      "wm.gusts": "Gusts 24 km/h",
      "wm.clouds": "Clouds 38%",
      "wm.rain": "Rain 0 mm",
      "wm.pressure": "Pressure 1018 hPa",
      "wm.rainChance": "Rain 10%",
      "wm.uv": "UV 2",
      "wm.sunrise": "Sunrise 08:17",
      "wm.sunset": "Sunset 17:38",
      "wm.swipeHint": "Swipe left: the forecast takes the place of live weather.",
      "days.tue": "Tue",
      "days.wed": "Wed",
      "days.thu": "Thu",
      "days.fri": "Fri",
      "days.sat": "Sat",
      "days.sun": "Sun",
      "days.mon": "Mon",
      "mm.muteApp": "Mute app",
      "mm.volDown": "Volume −5%",
      "mm.volUp": "Volume +5%",
      "mm.osd": "OSD 70%",
      "nm.all": "All",
      "nm.boxing": "Boxing",
      "nm.unread": "3 unread",
      "nm.clear": "Clear",
      "nm.h1": "Key storylines on the next MMA card",
      "nm.h2": "Ranking moves after the latest fight night",
      "nm.h3": "Date and possible venues for a world title bout",
      "deck.mockTitle": "Deck",
      "deck.mockHint": "Swipe left to go back",
      "deck.off": "Off",
      "deck.explorer": "Explorer",
      "deck.notepad": "Notepad",
      "deck.calculator": "Calculator",
      "deck.srSummary": "Deck view: nine configured shortcuts and twenty-three off slots out of 32.",

      "life.kicker": "02 — Second life",
      "life.title": "A second life for your <em>tablet.</em>",
      "life.body": "You do not need to buy another screen to get a control center on your desk. If you have an Android 4.1+ tablet and a Windows PC, you already have almost everything.",
      "life.body2": "Tabvire is a native app: no WebView, no browser. The tablet provides the screen and the gestures; the heavy lifting stays on the PC. The two talk over your private network, with no accounts and no cloud services.",
      "life.link": "See compatibility requirements",
      "life.before": "Before",
      "life.after": "Now",
      "life.beforeLabel": "A tablet left in a drawer",
      "life.principle1.title": "Native Android app",
      "life.principle1.body": "No WebView and no browser dependency.",
      "life.principle2.title": "The PC does the work",
      "life.principle2.body": "The tablet displays and controls; the processing stays in Windows.",
      "life.principle3.title": "Private local network",
      "life.principle3.body": "Same Wi-Fi or LAN. Port 8080 by default.",
      "life.principle4.title": "Control without Internet",
      "life.principle4.body": "Only weather, news and fallback artwork go out to the internet.",
      "life.principle5.title": "No accounts or cloud",
      "life.principle5.body": "Your data stays on your devices.",

      "how.kicker": "03 — How it works",
      "how.title": "Three steps. <em>No accounts.</em>",
      "how.lead": "From installer to desktop in a few minutes. No cloud server to configure and no router ports to open.",
      "how.flowAria": "Connection diagram: Tabvire Server on the PC sends data and status to the tablet over the private network; the tablet sends commands and control back.",
      "flow.pc.kicker": "PC · Windows 10/11 x64",
      "flow.pc.body": "WinForms + local Node 24",
      "flow.pc.chip1": "Installer included",
      "flow.pc.chip2": "Port 8080",
      "flow.lan.kicker": "Private network",
      "flow.lan.title": "Wi-Fi or LAN",
      "flow.lan.body": "Same network, same home",
      "flow.lan.chip": "No port forwarding",
      "flow.tablet.kicker": "Tablet · Android 4.1+",
      "flow.tablet.body": "Native app, no WebView",
      "flow.tablet.chip1": "Retry every 4 s",
      "flow.tablet.chip2": "ES / EN",
      "flow.data": "Data and status",
      "flow.control": "Commands and control",
      "step.1.title": "Install Tabvire Server on the PC.",
      "step.1.body": "Run Tabvire-Setup.exe. Node 24 is bundled, so there is nothing else to install. The server uses your private IPv4 address and port 8080 by default.",
      "step.1.meta": "Windows 10/11 x64",
      "step.2.title": "Put the tablet on the same network.",
      "step.2.body": "Install Tabvire.apk (Android 4.1 or higher), open the app and keep the PC on. If the connection drops, the tablet retries every 4 seconds.",
      "step.2.meta": "Private Wi-Fi · no USB",
      "step.3.title": "Control, swipe and customize.",
      "step.3.body": "Use the PC / News / Month rail, swipe left for the 7-day forecast and right for the Deck. Set up your 32 shortcuts in “Personalizar Deck” on the PC.",
      "step.3.meta": "Up to 32 Deck shortcuts",
      "how.note": "No ports open to the outside. No accounts. No cloud. Just your PC and your tablet on the same private network.",

      "compat.kicker": "04 — Compatibility",
      "compat.title": "Compatibility, <em>without the fine print.</em>",
      "compat.lead": "Here is what Tabvire needs, what has been tested, and what depends on your setup.",
      "compat.physically": "Physically tested",
      "compat.physicallyValue": "Android 4.1",
      "compat.verified": "Verified",
      "compat.verifiedValue": "Windows 11 x64",
      "compat.theory": "Theoretically compatible",
      "compat.theoryValue": "Android 4.1+",
      "compat.tablet.label": "Tablet",
      "compat.tablet.title": "Android 4.1 or higher (API 16+)",
      "compat.tablet.body": "Native app. Physically tested on Android 4.1; other versions from 4.1 onward are theoretically compatible and not all have been verified.",
      "compat.pc.label": "PC",
      "compat.pc.title": "Windows 10 or 11, 64-bit",
      "compat.pc.body": "Verified on Windows 11 x64. Tabvire Server uses WinForms and a local Node server; the installer bundles Node 24.",
      "compat.net.label": "Network",
      "compat.net.title": "Same private LAN or Wi-Fi",
      "compat.net.body": "The tablet connects to the PC's private IPv4 address on port 8080 by default. You may need to allow Tabvire Server through the private-network firewall.",
      "compat.sensors.label": "Sensors (optional)",
      "compat.sensors.title": "Temperatures when a source exists",
      "compat.sensors.body": "LibreHardwareMonitor, OpenHardwareMonitor, NVIDIA or Windows counters are used when available. Without them, the rest of the panel keeps working.",
      "compat.internet.label": "Internet",
      "compat.internet.title": "Optional, with caveats",
      "compat.internet.body": "Only needed for weather (Open-Meteo), news (Google News RSS) and fallback artwork (Deezer/iTunes). Local control and the Deck work without Internet.",
      "compat.data.label": "Data",
      "compat.data.title": "On your own devices",
      "compat.data.body": "SharedPreferences on the tablet; logs, runtime and configuration in the PC app folder. No accounts, cloud or telemetry.",
      "compat.limits.title": "Limitations worth knowing",
      "compat.limits.1": "It does not work over USB or on iOS. The connection is always over a private local network.",
      "compat.limits.2": "The PC must be on and Tabvire Server must be running.",
      "compat.limits.3": "The tablet and PC must be able to see each other on the same network. Guest networks or routers with client isolation can block the connection.",
      "compat.limits.4": "Temperatures only appear when a compatible sensor source is available; they are never estimated.",
      "compat.limits.5": "Play/pause, previous and next depend on the player exposing those actions in the Windows media session. On Spotify, artwork usually requires the Deezer/iTunes fallback.",
      "compat.limits.6": "Weather and news do not update without Internet. Local control does not need an Internet connection.",

      "downloads.kicker": "05 — Downloads",
      "downloads.title": "Tabvire 3.0, <em>ready for your desktop.</em>",
      "downloads.lead": "An Android app and a Windows server. Pick your platform; the local network handles the rest.",
      "downloads.latest": "Latest version",
      "downloads.releaseLabel": "Release date",
      "downloads.channelLabel": "Channel",
      "downloads.channelValue": "Stable",
      "downloads.pendingNote": "Downloads are not public yet. They will become available once the project has a public GitHub Releases repository with the files attached.",
      "downloads.githubBtn": "View GitHub Releases",
      "downloads.viewChangelog": "View changelog",
      "downloads.apkTitle": "Tablet app",
      "downloads.apkDesc": "Native APK for Android 4.1 or higher. Version 3.0, versionCode 29.",
      "downloads.exeTitle": "PC server",
      "downloads.exeDesc": "Tabvire Server 3.0 for Windows 10/11 x64. Includes Node 24 and serves the app APK to the tablet.",
      "downloads.versionLabel": "Version",
      "downloads.sizeLabel": "Size",
      "downloads.shaLabel": "SHA-256",
      "downloads.apkBtn": "Download Tabvire.apk",
      "downloads.exeBtn": "Download Tabvire-Setup.exe",
      "downloads.installKicker": "Installation",
      "downloads.installTitle": "Installation, step by step.",
      "downloads.androidInstallTitle": "On the tablet",
      "downloads.android.1": "Download Tabvire.apk when it is available and open it on the tablet.",
      "downloads.android.2": "If Android asks, allow installing apps from that source and confirm the installation.",
      "downloads.android.3": "Open Tabvire with the PC on and both devices on the same private network.",
      "downloads.android.4": "If the connection drops, the app retries every 4 seconds.",
      "downloads.windowsInstallTitle": "On the PC",
      "downloads.windows.1": "SmartScreen may show “Windows protected your PC” because Tabvire-Setup.exe is unsigned. Before running it, open PowerShell in the download folder and enter Get-FileHash .\\Tabvire-Setup.exe. Compare the result with the SHA-256 on the Windows card. If it differs, do not run the file. Keep SmartScreen enabled.",
      "downloads.windows.2": "Follow the wizard. Node 24 is bundled: do not install anything separately.",
      "downloads.windows.3": "Open Tabvire Server and allow access on private networks only if the firewall asks.",
      "downloads.windows.4": "Check the private IPv4 address and port 8080. Customize your shortcuts in “Personalizar Deck”.",
      "downloads.installHint": "There is no app store in between: just two files and a private network. The full guide is right below.",
      "downloads.changelogKicker": "Changelog",
      "downloads.changelogTitle": "What changed in version 3.0",
      "downloads.logTitle": "A new identity. The same working foundation.",
      "downloads.logIntro": "Tabvire 3.0 is the first release under the final brand. The tablet app, the server and the Windows installer are now called Tabvire, without losing the features already present in the 2.25 stage.",
      "downloads.log30Title": "In 3.0",
      "downloads.log30.1": "New Tabvire brand across the Android app, Tabvire Server and the installer.",
      "downloads.log30.2": "Tabvire 3.0 APK (versionCode 29) and Tabvire Server 3.0.",
      "downloads.log30.3": "Windows installer with Node 24 bundled.",
      "downloads.log30.4": "Inline app updates from the server with version.json, SHA-256, the same applicationId and the same signing key.",
      "downloads.log225Title": "Working foundation carried over from 2.25",
      "downloads.log225.1": "Seven-segment clock and date, Open-Meteo weather with a 7-day forecast, and MMA, UFC and boxing news.",
      "downloads.log225.2": "CPU, GPU and RAM gauges with 30 samples of history, plus GPU name, VRAM, disk, network and optional temperatures.",
      "downloads.log225.3": "Media card with artwork, controls, progress, per-app mute and master volume with OSD.",
      "downloads.log225.4": "32-slot Deck, launching apps and URLs, per-tile mute and configuration from “Personalizar Deck”.",
      "downloads.log225.5": "Swipe gestures, PC / News / Month rail, animated panels and local connection with a 4-second retry.",
      "downloads.log225.6": "Spanish and English interface, with data stored only on the tablet and the PC.",

      "docs.kicker": "06 — Guide",
      "docs.title": "From the box to your <em>desktop.</em>",
      "docs.lead": "Installation, connection, firewall, weather, media and updates, explained plainly.",
      "docs.tabsLabel": "Guide topics",
      "docs.asideTitle": "At a glance",
      "docs.tab.install": "Installation",
      "docs.tab.connect": "First connection",
      "docs.tab.firewall": "Firewall",
      "docs.tab.network": "IP and port",
      "docs.tab.weather": "Weather",
      "docs.tab.media": "Media",
      "docs.tab.updates": "Updates",
      "docs.tab.trouble": "Troubleshooting",
      "docs.install.title": "Two installs, one system.",
      "docs.install.intro": "Tabvire has two parts: the native tablet app and Tabvire Server on the PC. Install the server first so the tablet has something to talk to.",
      "docs.install.androidTitle": "On the tablet",
      "docs.install.android.1": "Copy Tabvire.apk to the tablet and open it from the file manager or the download notification.",
      "docs.install.android.2": "If Android asks, enable installation from that source and confirm.",
      "docs.install.android.3": "Open Tabvire. The app requires Android 4.1 or higher and a private network shared with the PC.",
      "docs.install.windowsTitle": "On the PC",
      "docs.install.windows.1": "Run Tabvire-Setup.exe and complete the wizard. Node 24 is installed with the application.",
      "docs.install.windows.2": "Open Tabvire Server. If the firewall asks, allow private networks only.",
      "docs.install.windows.3": "Leave the computer on. The server will use your private IPv4 address and port 8080 by default.",
      "docs.install.fact1.t": "Tablet",
      "docs.install.fact1.d": "Android 4.1 or higher",
      "docs.install.fact2.t": "PC",
      "docs.install.fact2.d": "Windows 10/11 x64",
      "docs.install.fact3.t": "Node 24",
      "docs.install.fact3.d": "Bundled in the installer",
      "docs.install.fact4.t": "Dependencies",
      "docs.install.fact4.d": "None to install by hand",
      "docs.install.callout": "You do not need an account or a subscription to use Tabvire. If the release is not public yet, the download buttons will appear disabled.",
      "docs.connect.title": "The same network is everything.",
      "docs.connect.intro": "There is no Tabvire cloud and no pairing over the Internet. The tablet and PC must both be on and able to see each other inside your private network.",
      "docs.connect.step1": "Turn on the PC, open Tabvire Server and check that it is still running.",
      "docs.connect.step2": "Connect the tablet to the same private Wi-Fi or LAN as the PC. Avoid the guest network.",
      "docs.connect.step3": "Open Tabvire on the tablet. The app talks to the PC's private IPv4 address on port 8080 by default.",
      "docs.connect.step4": "If the server is not ready yet, the app retries the connection every 4 seconds. Nothing needs to be restarted.",
      "docs.connect.fact1.t": "Port",
      "docs.connect.fact1.d": "8080 by default",
      "docs.connect.fact2.t": "Retry",
      "docs.connect.fact2.d": "Every 4 seconds",
      "docs.connect.fact3.t": "Address",
      "docs.connect.fact3.d": "PC's private IPv4",
      "docs.connect.fact4.t": "USB",
      "docs.connect.fact4.d": "Not used",
      "docs.connect.callout": "If the PC shuts down or changes networks, the tablet loses the connection and keeps retrying every 4 seconds.",
      "docs.firewall.title": "Let only your private network through.",
      "docs.firewall.intro": "Windows may ask for permission the first time Tabvire Server opens. That permission is local: it does not expose anything to the Internet.",
      "docs.firewall.step1": "If a firewall prompt appears, tick Private networks. You do not need Public networks.",
      "docs.firewall.step2": "Open “Allow an app through Windows Defender Firewall” and find Tabvire Server (or whichever process the prompt named).",
      "docs.firewall.step3": "Tick only the Private networks checkbox and save the changes.",
      "docs.firewall.step4": "Check that your Wi-Fi profile is Private: Settings › Network & Internet › Wi-Fi › Properties.",
      "docs.firewall.step5": "Reopen Tabvire on the tablet. If the server was already running, the app reconnects by itself within a few seconds.",
      "docs.firewall.fact1.t": "Allowed network",
      "docs.firewall.fact1.d": "Private",
      "docs.firewall.fact2.t": "Public network",
      "docs.firewall.fact2.d": "No",
      "docs.firewall.fact3.t": "Router",
      "docs.firewall.fact3.d": "No port forwarding",
      "docs.firewall.fact4.t": "Firewall",
      "docs.firewall.fact4.d": "Do not turn it off",
      "docs.firewall.callout": "If Node.js appears in the prompt, apply the same rule: private networks only. Do not disable the firewall “just to test”.",
      "docs.network.title": "A private IPv4 address and port 8080.",
      "docs.network.intro": "Tabvire Server listens on the PC's private IPv4 address and uses port 8080 by default. There is no need to touch the router or open ports to the Internet.",
      "docs.network.step1": "On the PC, open a terminal and run <code>ipconfig</code>. Note the IPv4 address of the adapter shared with the tablet (Wi-Fi or Ethernet).",
      "docs.network.step2": "The address must be private — your home network address — never the public IP the Internet sees.",
      "docs.network.step3": "Check that port 8080 is not in use by another program. If you change the server port, use the same one on the tablet.",
      "docs.network.step4": "Avoid guest networks and client-isolation features: they stop two devices on the same Wi-Fi from seeing each other.",
      "docs.network.step5": "If your router changes the PC's IP often, reserve a fixed address for it in the router's DHCP settings. Then you will not have to adjust the connection again.",
      "docs.network.fact1.t": "Port",
      "docs.network.fact1.d": "8080 by default",
      "docs.network.fact2.t": "Address",
      "docs.network.fact2.d": "PC's private IPv4",
      "docs.network.fact3.t": "Port forwarding",
      "docs.network.fact3.d": "No",
      "docs.network.fact4.t": "Guest networks",
      "docs.network.fact4.d": "Avoid them and client isolation",
      "docs.network.callout": "Does the tablet browse the Internet but fail to reach the PC? It is usually a guest network, client isolation or the wrong PC address.",
      "docs.weather.title": "Open-Meteo, no API key.",
      "docs.weather.intro": "Version 3.1.2 uses a preset location. The location selector described below is still in development. In that upcoming version, weather will stay off until you choose a location. You can use your city center.",
      "docs.weather.step1": "In Tabvire Server, open Weather location and enter latitude and longitude in decimal degrees. Use negative values for south and west.",
      "docs.weather.step2": "Save and start the server. If running, stop and start it again. Coordinates are saved on the PC and sent to Open-Meteo. To turn weather off, clear both fields and repeat these steps.",
      "docs.weather.step3": "Swipe left over live weather to open the 7-day forecast. The current view hides and the forecast has no card background; swipe right to go back.",
      "docs.weather.fact1.t": "Provider",
      "docs.weather.fact2.t": "Location",
      "weather.city": "Your city",
      "docs.weather.fact3.t": "Change it with",
      "docs.weather.fact4.t": "API key",
      "docs.weather.fact4.d": "Not required",
      "docs.weather.callout": "Without Internet, weather cannot update. The rest of the local dashboard keeps working.",
      "docs.media.title": "What plays on Windows, on your tablet.",
      "docs.media.intro": "The media card reads the Windows media session. It shows what the player exposes and sends the commands that player supports.",
      "docs.media.step1": "Start playback in an app that publishes a Windows media session. The card will show title, artist, progress, position and duration.",
      "docs.media.step2": "Play/pause, previous and next only appear or respond if the session exposes those actions. If a button does nothing, try another player.",
      "docs.media.step3": "Artwork comes from the session thumbnail. If it is unavailable, Tabvire looks it up on Deezer or iTunes. Spotify often needs that fallback.",
      "docs.media.step4": "An app's chip mutes its Windows audio session. The app must have an active session at that moment.",
      "docs.media.step5": "Master volume goes up or down in 5% steps and shows an OSD with the percentage.",
      "docs.media.fact1.t": "Source",
      "docs.media.fact1.d": "Windows media session",
      "docs.media.fact2.t": "Artwork",
      "docs.media.fact2.d": "Thumbnail or Deezer/iTunes",
      "docs.media.fact3.t": "Mute",
      "docs.media.fact3.d": "Per app",
      "docs.media.fact4.t": "Master volume",
      "docs.media.fact4.d": "±5% with OSD",
      "docs.media.callout": "If the player changes track and the tablet does not notice, check that it still has an active media session.",
      "docs.updates.title": "Inline APK, with verification.",
      "docs.updates.intro": "App updates travel over the same local connection, from Tabvire Server. No app store is involved.",
      "docs.updates.step1": "When the server publishes a new version, the app checks version.json and downloads the APK inline.",
      "docs.updates.step2": "Before installing, it verifies the file's SHA-256. The update keeps the same applicationId and signing key.",
      "docs.updates.step3": "Tabvire Server is updated separately with Tabvire-Setup.exe. Your configuration data stays in the app folder.",
      "docs.updates.step4": "The public release is still pending; until it is published there are no downloads from this website.",
      "docs.updates.fact1.t": "Manifest",
      "docs.updates.fact2.t": "Integrity",
      "docs.updates.fact3.t": "Signature",
      "docs.updates.fact3.d": "Same app and key",
      "docs.updates.fact4.t": "Server",
      "docs.updates.fact4.d": ".exe installer",
      "docs.updates.callout": "There are no public releases yet. Once they are published, this website will show the real size and SHA-256 from release.json.",
      "docs.trouble.title": "When something will not connect.",
      "docs.trouble.intro": "Almost every problem comes down to the network, the firewall or an app that does not expose data. Start with the basics and work down.",
      "docs.trouble.t1.title": "The tablet cannot find the PC",
      "docs.trouble.t1.body": "Confirm that the PC is on, Tabvire Server is open and both devices are on the same private network. Check the IPv4 address and port 8080, allow the firewall on private networks and avoid guest networks. The app retries every 4 seconds.",
      "docs.trouble.t2.title": "No temperatures appear",
      "docs.trouble.t2.body": "No compatible sensor source is active. Open or install LibreHardwareMonitor or OpenHardwareMonitor, or use the available NVIDIA or Windows counters. The other gauges do not depend on this.",
      "docs.trouble.t3.title": "Artwork does not load or the buttons do not respond",
      "docs.trouble.t3.body": "Fallback artwork needs Internet; Spotify often falls back to Deezer/iTunes. The buttons depend on the player exposing actions in its Windows media session.",
      "docs.trouble.t4.title": "No weather or news",
      "docs.trouble.t4.body": "Both require Internet access. Check the connection and weather location on the PC.",
      "docs.trouble.t5.title": "The firewall still blocks it",
      "docs.trouble.t5.body": "Check that Tabvire Server (or Node.js) is allowed on Private networks and that the Wi-Fi profile is Private. Do not expose port 8080 to the router or disable the firewall.",
      "docs.trouble.fact1.t": "First",
      "docs.trouble.fact1.d": "PC on and same network",
      "docs.trouble.fact2.t": "Then",
      "docs.trouble.fact2.d": "Firewall on private network",
      "docs.trouble.fact3.t": "Always",
      "docs.trouble.fact3.d": "Port 8080",
      "docs.trouble.fact4.t": "Never",
      "docs.trouble.fact4.d": "Port forwarding",
      "docs.trouble.callout": "The app retries every 4 seconds. Wait a little before changing settings and make one change at a time.",

      "faq.kicker": "07 — Frequently asked questions",
      "faq.title": "Before giving it a <em>second life.</em>",
      "faq.lead": "What to know before installing Tabvire on a tablet and a PC.",
      "faq.more": "Read the step-by-step guide",
      "faq.q1": "What is Tabvire?",
      "faq.a1": "Tabvire is a two-part system: a native Android tablet app and Tabvire Server for Windows. Together they turn the tablet into a secondary display for your desk with a clock, weather, news, PC monitoring and media controls.",
      "faq.q2": "Does it work over USB?",
      "faq.a2": "No. Tabvire does not use USB: the tablet and the PC must be on the same private LAN or Wi-Fi network. There is no cable between them.",
      "faq.q3": "Will any old tablet work?",
      "faq.a3": "Any tablet running Android 4.1 or higher (API 16+) will work. The app was physically tested on Android 4.1; versions from 4.1 onward are theoretically compatible, though not every device has been verified. A tablet older than Android 4.1 is not compatible.",
      "faq.q4": "Do I need an Internet connection?",
      "faq.a4": "Only for Open-Meteo weather, Google News RSS headlines and the fallback artwork search on Deezer or iTunes. Local PC control, the Deck and the rest of the dashboard work without going out to the Internet, as long as the tablet and PC stay on the same private network.",
      "faq.q5": "Does the PC have to stay on?",
      "faq.a5": "Yes. Tabvire Server delivers the data and launches the Deck shortcuts, so the PC must be on and the server running. If it shuts down, the tablet loses the connection and keeps retrying every 4 seconds.",
      "faq.q6": "How do I install the APK?",
      "faq.a6": "Tabvire is not in an app store. Copy Tabvire.apk to the tablet, open it and, if Android asks, allow installation from that source. Android 4.1 or higher is required. Once the release is public, you will be able to download it from this website.",
      "faq.q7": "How does Tabvire update itself?",
      "faq.a7": "The app updates inline from Tabvire Server: it checks version.json, downloads the APK and verifies its SHA-256. The same applicationId and signing key are kept so it can install over the previous version. Tabvire Server is updated with Tabvire-Setup.exe. There is no public release yet.",
      "faq.q8": "The tablet will not connect to the PC. What should I check?",
      "faq.a8": "Check that the PC is on, Tabvire Server is open and both devices are on the same private network. Check the private IPv4 address and port 8080, allow Tabvire Server through the private-network firewall and avoid guest networks or routers with client isolation. The app retries every 4 seconds.",
      "faq.q9": "Which music apps are compatible?",
      "faq.a9": "Any app that publishes a Windows media session with the necessary information and actions. Tabvire shows the title and artist the player exposes, and the play/pause, previous and next buttons only work if that session supports them. Artwork comes from the Windows thumbnail or a Deezer/iTunes lookup; Spotify often needs that fallback.",
      "faq.q10": "Do I need to open ports on my router?",
      "faq.a10": "No. Tabvire is designed to work inside your private network, with the tablet and PC seeing each other. Do not configure port forwarding or expose the server to the Internet.",
      "faq.q11": "Where is my data stored?",
      "faq.a11": "On the tablet, settings live in SharedPreferences. On the PC, logs, runtime data and configuration are stored in the application folder. Tabvire has no accounts, cloud or telemetry. Weather, news and fallback-artwork requests go to Open-Meteo, Google News, Deezer or iTunes as applicable; they are not sent to any Tabvire server.",

      "footer.title": "Footer",
      "footer.blurb": "One more screen for the PC you already own — without buying another or relying on the cloud.",
      "footer.explore": "Explore",
      "footer.project": "Project",
      "footer.docs": "Guide and documentation",
      "footer.changelog": "Changelog",
      "footer.faq": "Frequently asked questions",
      "footer.github": "GitHub",
      "footer.releases": "GitHub Releases",
      "footer.issues": "Report an issue",
      "footer.security": "Security and privacy",
      "footer.legalTitle": "Legal and privacy",
      "footer.licenseLabel": "License",
      "footer.license": "No public license specified",
      "footer.privacyLabel": "Privacy of this website",
      "footer.privacy": "No accounts, cloud or telemetry. Your language preference is stored only in this browser."
    }
  };

  const SUPPORTED_LANGS = ["es", "en"];
  const STORAGE_KEY = "tabvire-lang";
  const PLACEHOLDER_PATTERN = /^(|pending|pendiente|pending release|pendiente de publicar|tbd|todo|placeholder|n\/a|xxx+|<[^>]+>)$/i;
  const DECK_APPS = [
    { name: "Steam", icon: "gamepad", color: "#66c0f4" },
    { name: "Spotify", icon: "music", color: "#7ee2a8" },
    { name: "Discord", icon: "chat", color: "#a5b4fc" },
    { name: "Edge", icon: "globe", color: "#7dd3fc" },
    { name: "Chrome", icon: "globe", color: "#fcd34d" },
    { key: "deck.explorer", icon: "folder", color: "#fbbf24", wrap: true },
    { key: "deck.notepad", icon: "file", color: "#93c5fd" },
    { key: "deck.calculator", icon: "calculator", color: "#c4b5fd", wrap: true },
    { name: "OBS", icon: "video", color: "#f0abfc" }
  ];
  const SEGMENT_MAP = {
    "0": "abcdef",
    "1": "bc",
    "2": "abged",
    "3": "abgcd",
    "4": "fgbc",
    "5": "afgcd",
    "6": "afgecd",
    "7": "abc",
    "8": "abcdefg",
    "9": "abcdfg"
  };

  const root = document.documentElement;
  const state = {
    lang: "es",
    navOpen: false,
    repo: "",
    repoUrl: "",
    release: cloneRelease()
  };
  let motionReduced = false;

  function $(selector, context = document) {
    return context.querySelector(selector);
  }

  function $$(selector, context = document) {
    return Array.from(context.querySelectorAll(selector));
  }

  function cloneRelease() {
    return JSON.parse(JSON.stringify(FALLBACK_RELEASE));
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return entities[character];
    });
  }

  function lookup(key) {
    const dictionary = I18N[state.lang] || {};
    const fallback = I18N.es || {};
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) return dictionary[key];
    if (Object.prototype.hasOwnProperty.call(fallback, key)) return fallback[key];
    return undefined;
  }

  function t(key) {
    const value = lookup(key);
    return value === undefined ? key : String(value);
  }

  function setMeta(attribute, key, content) {
    const element = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (element) element.setAttribute("content", content);
  }

  function readStoredLanguage() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.includes(stored) ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function detectLanguage() {
    const stored = readStoredLanguage();
    if (stored) return stored;
    const navigatorLanguages = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];
    for (const candidate of navigatorLanguages) {
      const language = String(candidate).toLowerCase();
      if (language.indexOf("es") === 0) return "es";
      if (language.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function storeLanguage(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      /* Storage can be blocked in private modes; the switch still works. */
    }
  }

  function buildSevenSegments() {
    $$(".seven[data-seven]").forEach((display) => {
      if (display.childElementCount > 0) return;
      const value = display.getAttribute("data-seven") || "";
      const fragment = document.createDocumentFragment();
      Array.from(value).forEach((character) => {
        if (character === ":") {
          const colon = document.createElement("span");
          colon.className = "seven__colon";
          colon.appendChild(document.createElement("i"));
          colon.appendChild(document.createElement("i"));
          fragment.appendChild(colon);
          return;
        }
        if (!Object.prototype.hasOwnProperty.call(SEGMENT_MAP, character)) return;
        const active = SEGMENT_MAP[character];
        const digit = document.createElement("span");
        digit.className = "digit";
        digit.setAttribute("data-digit", character);
        "abcdefg".split("").forEach((segmentName) => {
          const segment = document.createElement("i");
          segment.className = `seg s-${segmentName}${active.includes(segmentName) ? " is-on" : ""}`;
          digit.appendChild(segment);
        });
        fragment.appendChild(digit);
      });
      display.replaceChildren(fragment);
    });
  }

  function renderDeckDemo() {
    const grid = $("#deck-demo");
    if (!grid) return;
    const configured = DECK_APPS.map((app) => {
      const label = app.name || t(app.key);
      const nameClass = app.wrap ? "deck-tile__name deck-tile__name--wrap" : "deck-tile__name";
      return [
        `<div class="deck-tile" style="--tile:${app.color}">`,
        `<span class="deck-tile__icon"><svg class="icon" aria-hidden="true" focusable="false"><use href="#i-${app.icon}"></use></svg></span>`,
        `<span class="${nameClass}">${escapeHtml(label)}</span>`,
        "</div>"
      ].join("");
    }).join("");
    const emptyTile = `<div class="deck-tile is-off"><span>${escapeHtml(t("deck.off"))}</span></div>`;
    grid.innerHTML = configured + emptyTile.repeat(32 - DECK_APPS.length);
  }

  function refreshRepoState() {
    const raw = String((SITE_CONFIG && SITE_CONFIG.GITHUB_REPO) || "").trim();
    const valid = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(raw);
    state.repo = valid ? raw : "";
    state.repoUrl = valid ? `https://github.com/${raw}` : "";
  }

  function githubUrl(kind) {
    if (!state.repoUrl) return "";
    if (kind === "repo") return state.repoUrl;
    if (kind === "releases") return `${state.repoUrl}/releases`;
    if (kind === "latest") return `${state.repoUrl}/releases/latest`;
    if (kind === "issues") return `${state.repoUrl}/issues`;
    return "";
  }

  function renderGithubLinks() {
    $$("[data-github-href]").forEach((link) => {
      const url = githubUrl(link.getAttribute("data-github-href"));
      link.hidden = !url;
      if (url) link.setAttribute("href", url);
      else link.removeAttribute("href");
    });
    $$("[data-github-pending]").forEach((placeholder) => {
      placeholder.hidden = Boolean(state.repoUrl);
    });
  }

  function formatReleaseDate(isoDate, language) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ""));
    if (!match) return "";
    const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
    if (Number.isNaN(date.getTime())) return "";
    try {
      return new Intl.DateTimeFormat(language === "es" ? "es-ES" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
      }).format(date);
    } catch (error) {
      return String(isoDate);
    }
  }

  function cleanValue(value) {
    if (value === null || value === undefined) return "";
    const text = String(value).trim();
    return PLACEHOLDER_PATTERN.test(text) ? "" : text;
  }

  function formatFileSize(value) {
    if (typeof value === "number" && Number.isFinite(value) && value > 0) {
      const locale = state.lang === "es" ? "es-ES" : "en-GB";
      const megabytes = value / (1024 * 1024);
      if (megabytes >= 1024) {
        const gigabytes = megabytes / 1024;
        return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(gigabytes)} GB`;
      }
      return `${new Intl.NumberFormat(locale, { maximumFractionDigits: megabytes >= 100 ? 0 : 1 }).format(megabytes)} MB`;
    }
    return cleanValue(value);
  }

  function renderRelease() {
    refreshRepoState();
    renderGithubLinks();

    const release = state.release || cloneRelease();
    const displayVersion = release.displayVersion || release.version || "3.0";
    const available = Boolean(state.repoUrl) && release.downloadsAvailable === true;
    const files = release.files && typeof release.files === "object" ? release.files : {};

    $$("[data-release-version]").forEach((element) => {
      element.textContent = displayVersion;
    });

    const formattedDate = formatReleaseDate(release.releaseDate, state.lang);
    $$("[data-release-date]").forEach((element) => {
      if (formattedDate) element.textContent = formattedDate;
    });

    $$("[data-release-pending]").forEach((element) => {
      element.hidden = available;
    });
    $$("[data-release-ready]").forEach((element) => {
      element.hidden = !available;
    });

    ["android", "windows"].forEach((key) => {
      const file = files[key] || {};
      const versionLabel = file.version || displayVersion;
      const versionText = file.versionCode ? `${versionLabel} · vC ${file.versionCode}` : versionLabel;

      $$(`[data-file-version="${key}"]`).forEach((element) => {
        element.textContent = versionText;
      });

      const sizeText = formatFileSize(file.sizeBytes !== undefined ? file.sizeBytes : file.size) || t("common.pendingShort");
      $$(`[data-file-size="${key}"]`).forEach((element) => {
        element.textContent = sizeText;
      });

      const shaText = cleanValue(file.sha256);
      $$(`[data-file-sha="${key}"]`).forEach((element) => {
        element.textContent = shaText || t("common.pendingShort");
        if (shaText) element.setAttribute("title", shaText);
        else element.removeAttribute("title");
      });

      const pendingElements = $$(`[data-download-pending="${key}"]`);
      pendingElements.forEach((element) => {
        element.hidden = available;
      });

      $$(`[data-download-href="${key}"]`).forEach((link) => {
        link.hidden = !available;
        if (available) {
          const name = file.name || (key === "android" ? "Tabvire.apk" : "Tabvire-Setup.exe");
          link.setAttribute("href", `${state.repoUrl}/releases/latest/download/${encodeURIComponent(name)}`);
        } else {
          link.removeAttribute("href");
        }
      });
    });
  }

  function updateNavAccessibility() {
    const toggle = $("[data-nav-toggle]");
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(state.navOpen));
    toggle.setAttribute("aria-label", t(state.navOpen ? "nav.close" : "nav.menuOpen"));
  }

  function applyLanguage(language, options = {}) {
    const nextLanguage = SUPPORTED_LANGS.includes(language) ? language : "es";
    const shouldPersist = options.persist === true;
    state.lang = nextLanguage;

    root.setAttribute("lang", nextLanguage);
    root.setAttribute("data-lang", nextLanguage);
    document.title = t("meta.title");

    $$("[data-i18n]").forEach((element) => {
      const text = lookup(element.getAttribute("data-i18n"));
      if (text !== undefined) element.textContent = text;
    });
    $$("[data-i18n-html]").forEach((element) => {
      const html = lookup(element.getAttribute("data-i18n-html"));
      if (html !== undefined) element.innerHTML = html;
    });
    $$("[data-i18n-aria-label]").forEach((element) => {
      const text = lookup(element.getAttribute("data-i18n-aria-label"));
      if (text !== undefined) element.setAttribute("aria-label", text);
    });
    $$("[data-i18n-title]").forEach((element) => {
      const text = lookup(element.getAttribute("data-i18n-title"));
      if (text !== undefined) element.setAttribute("title", text);
    });

    const description = t("meta.description");
    setMeta("name", "description", description);
    setMeta("property", "og:title", t("meta.title"));
    setMeta("property", "og:description", description);
    setMeta("property", "og:locale", nextLanguage === "es" ? "es_ES" : "en_US");
    setMeta("property", "og:locale:alternate", nextLanguage === "es" ? "en_US" : "es_ES");
    setMeta("name", "twitter:title", t("meta.title"));
    setMeta("name", "twitter:description", description);

    $$("[data-lang-btn]").forEach((button) => {
      const pressed = button.getAttribute("data-lang-btn") === nextLanguage;
      button.setAttribute("aria-pressed", String(pressed));
      button.classList.toggle("is-active", pressed);
    });

    if (shouldPersist) storeLanguage(nextLanguage);

    renderDeckDemo();
    updateNavAccessibility();
    renderRelease();
  }

  function updateDocumentUrls() {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    try {
      const pageUrl = new URL(window.location.href);
      pageUrl.hash = "";
      const canonical = $("#canonical-link");
      if (canonical) canonical.setAttribute("href", pageUrl.href);
      setMeta("property", "og:url", pageUrl.href);
      const imageUrl = new URL("assets/img/og-image.png", document.baseURI).href;
      setMeta("property", "og:image", imageUrl);
      setMeta("name", "twitter:image", imageUrl);
    } catch (error) {
      /* The static relative URLs remain in place if URL parsing fails. */
    }
  }

  function initLanguageSwitch() {
    $$("[data-lang-btn]").forEach((button) => {
      button.addEventListener("click", () => {
        applyLanguage(button.getAttribute("data-lang-btn"), { persist: true });
      });
    });
  }

  function initNavigation() {
    const header = $("[data-header]");
    const toggle = $("[data-nav-toggle]");
    const menu = $("[data-nav-menu]");
    if (!header || !toggle || !menu) return;

    const setNavOpen = (open) => {
      state.navOpen = Boolean(open);
      menu.classList.toggle("is-open", state.navOpen);
      updateNavAccessibility();
    };

    toggle.addEventListener("click", () => setNavOpen(!state.navOpen));
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNavOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.navOpen) {
        setNavOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (state.navOpen && !header.contains(event.target)) setNavOpen(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && state.navOpen) setNavOpen(false);
    });
  }

  function initHeaderAndScrollSpy() {
    const header = $("[data-header]");
    const navLinks = $$('.nav__links a[href^="#"]');
    const linkByHash = new Map();
    const sections = [];
    const clearSections = ["#segunda-vida", "#faq"]
      .map((selector) => document.querySelector(selector))
      .filter(Boolean);

    navLinks.forEach((link) => {
      const hash = link.getAttribute("href");
      linkByHash.set(hash, link);
      const section = document.querySelector(hash);
      if (section && section.id) sections.push(section);
    });

    const clearCurrent = () => {
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
    };

    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
      if (window.scrollY < 160) clearCurrent();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (!sections.length || !("IntersectionObserver" in window)) return;
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
      let activeId = "";
      sections.forEach((section) => {
        if (!activeId && visible.get(section.id)) activeId = section.id;
      });
      if (!activeId) {
        clearCurrent();
        return;
      }
      navLinks.forEach((link) => {
        if (link.getAttribute("href") === `#${activeId}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.concat(clearSections).forEach((section) => observer.observe(section));
  }

  function setAccordionItem(trigger, open) {
    trigger.setAttribute("aria-expanded", String(open));
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    if (panel) panel.hidden = !open;
    const item = trigger.closest(".accordion__item");
    if (item) item.classList.toggle("is-open", open);
  }

  function initAccordions() {
    $$("[data-accordion]").forEach((accordion) => {
      const triggers = $$(".accordion__trigger", accordion);
      triggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
          const wasOpen = trigger.getAttribute("aria-expanded") === "true";
          triggers.forEach((other) => setAccordionItem(other, false));
          if (!wasOpen) setAccordionItem(trigger, true);
        });
      });
    });
  }

  function initTabs() {
    const tabs = $$(".docs__tab");
    if (!tabs.length) return;

    const activate = (tab, moveFocus = false) => {
      tabs.forEach((candidate) => {
        const selected = candidate === tab;
        candidate.setAttribute("aria-selected", String(selected));
        candidate.tabIndex = selected ? 0 : -1;
        candidate.classList.toggle("is-active", selected);
        const panel = document.getElementById(candidate.getAttribute("aria-controls"));
        if (panel) {
          panel.hidden = !selected;
          panel.classList.toggle("is-active", selected);
        }
      });
      if (moveFocus) {
        tab.focus();
        if (typeof tab.scrollIntoView === "function") {
          tab.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });
  }

  function initReveal() {
    const targets = $$("[data-reveal]");
    if (!targets.length) return;
    motionReduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (motionReduced || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    root.classList.add("reveal-active");
    const observer = new IntersectionObserver((entries, revealObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    targets.forEach((target) => observer.observe(target));
  }

  async function loadRelease() {
    try {
      const response = await fetch("assets/data/release.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data && typeof data === "object" && data.files) {
        state.release = data;
      }
    } catch (error) {
      /* file:// previews and offline use fall back to the inline copy above. */
    }
    renderRelease();
  }

  function init() {
    state.release = cloneRelease();
    buildSevenSegments();
    initLanguageSwitch();
    initNavigation();
    initAccordions();
    initTabs();
    initHeaderAndScrollSpy();
    applyLanguage(detectLanguage(), { persist: false });
    updateDocumentUrls();
    initReveal();
    loadRelease();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();


