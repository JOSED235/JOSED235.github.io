// Todo el texto del sitio vive aquí. Para agregar un proyecto o experiencia,
// añade una entrada en ambos idiomas; los componentes no cambian.

export const links = {
  email: 'jdrpjd@gmail.com',
  github: 'https://github.com/JOSED235',
  whatsapp: 'https://wa.me/573145727863',
  webDemo: 'https://josed235.github.io/gimnasio-demo/',
  linkedin: 'https://www.linkedin.com/in/jose-david-rodriguez-pinilla-b0752526b',
  cv: { es: 'cv/CV_JoseDavidRodriguez_ES.pdf', en: 'cv/CV_JoseDavidRodriguez_EN.pdf' },
  // Una hoja por tipo de cargo; la de full stack es links.cv (la que baja el botón de la portada).
  cvRoles: {
    fullstack: { es: 'cv/CV_JoseDavidRodriguez_ES.pdf', en: 'cv/CV_JoseDavidRodriguez_EN.pdf' },
    redes: { es: 'cv/CV_JoseDavidRodriguez_Redes-Telecom-IoT_ES.pdf', en: 'cv/CV_JoseDavidRodriguez_Networking-Telecom-IoT_EN.pdf' },
    datos: { es: 'cv/CV_JoseDavidRodriguez_Datos_ES.pdf', en: 'cv/CV_JoseDavidRodriguez_Data_EN.pdf' },
  },
}

const projectsMeta = {
  arca: {
    live: 'https://alerta-dengue-app.onrender.com',
    address: 'alerta-dengue-panel.onrender.com',
    shots: [
      { src: 'img/ac-portada.webp', key: 'portada' },
      { src: 'img/ac-panel.webp', key: 'panel' },
      { src: 'img/ac-app.webp', key: 'app', address: 'alerta-dengue-app.onrender.com' },
    ],
    version: '26.12',
    build: ['React', 'PWA', 'FastAPI', 'PostgreSQL', 'Python', 'scikit-learn', 'ONNX', 'MapLibre', 'deck.gl', 'Render', 'GitHub Actions'],
  },
  dataBridge: {
    address: 'Visor · réplicas en Cali',
    shots: [
      { src: 'img/db-mapa.webp', key: 'mapa' },
      { src: 'img/db-catalogo.webp', key: 'catalogo', address: 'Databricks · Unity Catalog' },
    ],
    version: '26.11',
    build: ['Databricks', 'PySpark', 'Python', 'GeoPandas', 'H3', 'SQL', 'MapLibre', 'deck.gl', 'JavaScript'],
  },
  caminoLegal: {
    live: 'https://caminolegal.space',
    address: 'caminolegal.space',
    shots: [
      { src: 'img/cl-inicio.webp', key: 'inicio' },
      { src: 'img/cl-chat.webp', key: 'chat' },
      { src: 'img/cl-semaforo.webp', key: 'semaforo' },
      { src: 'img/cl-admin.webp', key: 'admin' },
    ],
    mobile: 'img/cl-movil.webp',
    version: '26.10',
    build: ['React', 'TypeScript', 'Vite', 'NestJS', 'PostgreSQL', 'TypeORM', 'PWA', 'Gemini', 'WhatsApp', 'Docker', 'Nginx', 'Vitest', 'Playwright', 'GitHub Actions'],
  },
  red5g: {
    repo: 'https://github.com/JOSED235/RED5G-STANDALONE',
    video: 'https://drive.google.com/file/d/1-HOV4RiCsWxqCv6UE2BTmOUK0HAWfsrs/view?usp=sharing',
    address: 'presentacion_final.pdf · Fase 3',
    shots: [
      { src: 'img/g5-montaje.webp', key: 'montaje' },
      { src: 'img/g5-kpis.webp', key: 'kpis' },
      { src: 'img/g5-enlace.webp', key: 'enlace' },
    ],
    mobile: 'img/g5-nperf.webp',
    version: '26.11',
    build: ['Open5GS', 'srsRAN', 'USRP B200', 'Docker', 'MongoDB', 'Python', 'Wireshark', 'Ubuntu', 'GitHub Actions', 'LaTeX'],
  },
  redesRurales: {
    repo: 'https://github.com/JOSED235/ProyectoRedesRurales',
    video: 'https://drive.google.com/file/d/1J6_ganKjTGxB2m3KPEWVqq3gwkQ7xW5S/view?usp=sharing',
    address: 'portal.hub.lan',
    shots: [
      { src: 'img/rr-portal.webp', key: 'portal' },
      { src: 'img/rr-montaje.webp', key: 'montaje', address: 'Laboratorio · CCR2004 + Raspberry Pi 5' },
      { src: 'img/rr-offline.webp', key: 'offline', address: 'ssh admin · Starlink sin señal' },
      { src: 'img/rr-gns3.webp', key: 'gns3', address: 'GNS3 · laboratorio virtual' },
    ],
    version: '26.11',
    build: ['MikroTik', 'Raspberry Pi', 'Ubuntu', 'Nginx', 'Squid', 'dnsmasq', 'Kiwix', 'GNS3', 'Starlink', 'LaTeX'],
  },
  sanacta: {
    address: 'localhost:3000 · agenda',
    shots: [
      { src: 'img/sa-agenda.webp', key: 'agenda' },
      { src: 'img/sa-odontograma.webp', key: 'odontograma', address: 'localhost:3000 · atención' },
      { src: 'img/sa-plan.webp', key: 'plan', address: 'localhost:3000 · plan de tratamiento' },
      { src: 'img/sa-semana.webp', key: 'semana', address: 'localhost:3000 · agenda de la semana' },
    ],
    mobile: 'img/sa-movil.webp',
    version: '26.12',
    build: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Better Auth', 'pdfkit', 'Docker', 'Playwright', 'Vitest'],
  },
  gymApp: {
    address: 'localhost:3000 · panel del gimnasio',
    shots: [
      { src: 'img/ga-resumen.webp', key: 'resumen' },
      { src: 'img/ga-socios.webp', key: 'socios' },
      { src: 'img/ga-ficha.webp', key: 'ficha' },
      { src: 'img/ga-medidas.webp', key: 'medidas' },
    ],
    mobile: 'img/ga-movil.webp',
    version: '26.11',
    build: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Better Auth', 'PWA', 'Playwright', 'GitHub Actions', 'Docker'],
  },
  ordenes: {
    address: 'localhost:3000 · oficina',
    shots: [
      { src: 'img/or-panel.webp', key: 'panel' },
      { src: 'img/or-agenda.webp', key: 'agenda' },
      { src: 'img/or-orden.webp', key: 'orden' },
    ],
    mobile: 'img/or-movil.webp',
    version: '26.11',
    build: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Better Auth', 'pdf-lib', 'Playwright', 'GitHub Actions', 'Docker'],
  },
  calipieles: {
    live: 'https://josed235.github.io/calipieles-landing/',
    repo: 'https://github.com/JOSED235/calipieles-landing',
    address: 'josed235.github.io/calipieles-landing',
    shots: [
      { src: 'img/cp-inicio.webp', key: 'inicio' },
      { src: 'img/cp-muestrario.webp', key: 'muestrario' },
      { src: 'img/cp-pedir.webp', key: 'pedir' },
      { src: 'img/cp-visita.webp', key: 'visita' },
    ],
    mobile: 'img/cp-movil.webp',
    version: '26.11',
    build: ['Vite', 'JavaScript', 'GSAP', 'Lenis', 'Python', 'GitHub Actions'],
  },
  archimedes: {
    repo: 'https://github.com/JOSED235/ProyectoIntegrador1-Tel',
    address: 'localhost:5173',
    shots: [
      { src: 'img/ar-analisis.webp', key: 'analisis' },
      { src: 'img/ar-dashboard.webp', key: 'dashboard' },
      { src: 'img/ar-paciente.webp', key: 'paciente' },
      { src: 'img/ar-historial.webp', key: 'historial' },
      { src: 'img/ar-captura.webp', key: 'captura' },
    ],
    version: '26.06',
    build: ['ESP32', 'C++', 'PlatformIO', 'MQTT', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'React', 'Tailwind', 'Recharts', 'Docker', 'Nginx'],
  },
  sitm: {
    repo: 'https://github.com/JOSED235/SITM-MIOLNJ',
    address: 'SITM-MIO · Java + ZeroC Ice',
    version: '26.06',
    build: ['Java', 'ZeroC Ice', 'Gradle', 'JavaFX', 'Leaflet'],
    shots: [
      { src: 'img/sm-chart.webp', key: 'chart' },
      { src: 'img/sm-diagram.webp', key: 'diagram' },
    ],
  },
  cineconecta: {
    repo: 'https://github.com/JOSED235/ProyectoSID2Backyardigans',
    address: 'localhost:8001 · CineConecta',
    version: '26.11',
    build: ['Django', 'Python', 'PostgreSQL', 'MongoDB', 'SQL', 'Docker'],
    shots: [
      { src: 'img/cn-ingresos.webp', key: 'ingresos' },
      { src: 'img/cn-planes.webp', key: 'planes' },
      { src: 'img/cn-catalogo.webp', key: 'catalogo' },
    ],
  },
  forsaken: {
    address: 'localhost:5173 · Forsaken Marketplace',
    version: '26.11',
    build: ['Java', 'Spring Boot', 'JWT', 'Maven', 'JUnit 5', 'React', 'Vite', 'JavaScript'],
    shots: [
      { src: 'img/fk-catalogo.webp', key: 'catalogo' },
      { src: 'img/fk-detalle.webp', key: 'detalle' },
      { src: 'img/fk-api.webp', key: 'api', address: 'localhost:8080 · Swagger' },
    ],
  },
  zympos: {
    live: 'https://zympos.com',
    address: 'zympos.com',
    version: '26.10',
    build: ['Laravel', 'PostgreSQL', 'Tauri', 'Rust', 'Svelte', 'React', 'Docker', 'Coolify', 'GitHub Actions'],
    shots: [{ src: 'img/zp-inicio.webp', key: 'inicio' }],
  },
}

// La versión de la página es la del parche más reciente.
export const latestVersion = Object.values(projectsMeta)
  .map((m) => m.version)
  .sort()
  .at(-1)

// "Parche 26.10" → "Oct 2026", con los meses del idioma (t.months).
export const patchDate = (version, months) => {
  const [yy, mm] = version.split('.')
  return `${months[Number(mm) - 1]} 20${yy}`
}

// Los que más le importan van como parche completo; el resto, en versión corta.
export const majorPatches = ['arca', 'sanacta', 'gymApp', 'ordenes', 'caminoLegal', 'dataBridge', 'red5g']
export const hotfixPatches = ['cineconecta', 'redesRurales', 'zympos', 'forsaken', 'calipieles', 'archimedes', 'sitm']

// Las que más uso: van arriba, grandes y con sus proyectos a la vista (sin tener que tocar nada).
export const coreStack = ['TypeScript', 'React', 'NestJS', 'Python', 'PostgreSQL', 'Docker', 'MQTT', 'ESP32', 'Java']

// El resto de la página de runas, por rama.
// Dónde se usó cada una sale de las builds de los proyectos; lo demás, de skills.seen.
export const stackTrees = [
  { key: 'backend', items: ['FastAPI', 'TypeORM', 'SQLAlchemy', 'InfluxDB', 'SQL', 'Spring Boot', 'Django'] },
  { key: 'iot', items: ['C++', 'PlatformIO', 'Mosquitto', 'Node-RED', 'Open5GS', 'srsRAN', 'MikroTik', 'Raspberry Pi', 'Wireshark', 'GNS3', 'Cisco Packet Tracer'] },
  { key: 'web', items: ['Vite', 'JavaScript', 'GSAP', 'PWA', 'Tailwind', 'Recharts', 'Leaflet', 'MapLibre'] },
  { key: 'data', items: ['Databricks', 'PySpark', 'scikit-learn', 'ONNX', 'Pandas', 'Matplotlib', 'Jupyter', 'Gemini'] },
  { key: 'games', items: ['JavaFX', 'ZeroC Ice', 'Maven', 'JUnit 5', 'Unity', 'C#'] },
  { key: 'devops', items: ['Nginx', 'GitHub Actions', 'Git', 'Gradle', 'JWT', 'Vitest', 'Playwright'] },
]

// Regla de semestres: fechas como [año, mes]. Sin `to`, sigue hasta `now`.
// `expected` pinta punteado lo que falta hasta la fecha estimada.
export const timeline = {
  start: 2021,
  end: 2027,
  now: [2026, 12],
  items: [
    { key: 'utp', kind: 'course', from: [2021, 1], to: [2021, 12] },
    { key: 'icesi', kind: 'study', from: [2024, 1] },
    {
      key: 'ieee',
      kind: 'community',
      from: [2024, 1],
      marks: [
        { key: 'rnr25', at: [2025, 9], url: 'https://drive.google.com/file/d/1x-ZQC7huuGseuTtI08tHXe6WnuIlN1dP/view' },
        { key: 'rnr26', at: [2026, 9], star: true, url: 'https://drive.google.com/file/d/1LmyJSaz7JwI9rGzhWL75NwBA8MSl-Vid/view' },
      ],
    },
    { key: 'comsoc', kind: 'community', from: [2025, 1] },
    { key: 'astro', kind: 'community', from: [2025, 1] },
    { key: 'bootcamp', kind: 'course', from: [2026, 7], to: [2026, 7] },
  ],
}

const hackerRank = (id) => `https://www.hackerrank.com/certificates/${id}`
const drive = (id) => `https://drive.google.com/file/d/${id}/view`

const es = {
  months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  nav: { projects: 'Proyectos', experience: 'Experiencia', skills: 'Habilidades', certs: 'Certificados', about: 'Formación', team: 'Gustos', contact: 'Contacto' },
  hero: {
    kicker: 'Notas del parche',
    role: 'Desarrollador full stack junior',
    degrees: 'Ingeniería de Sistemas + Ingeniería Telemática · Universidad Icesi · 7.º semestre',
    available: 'Cali, Colombia · presencial, híbrido o remoto',
    summary:
      'Construyo y despliego aplicaciones web completas con TypeScript, React, Next.js, NestJS y PostgreSQL, con pruebas automatizadas y CI. También llevo redes e IoT a hardware real, de una celda 5G a una red rural sin Internet, y armo pipelines de datos en Databricks. Busco mi primer cargo junior: full stack, backend, redes o datos. Abajo están mis proyectos como notas del parche: lo que construí, lo que falló y lo que aprendí.',
    highlights: 'Lo destacado',
    allPatches: 'Ver todos los proyectos',
    ctaCv: 'Descargar CV',
    stats: [
      { value: '1.º', label: 'puesto en la Hackathon Loka × IEEE WIE Icesi (Arca)' },
      { value: '2.º', label: 'puesto en la DataBridge Hack de IEEE Computer Society' },
      { value: '5G', label: 'celda propia con un teléfono real navegando' },
      { value: '15.000', label: 'socios en la prueba de carga de Farallo, con páginas en menos de 200 ms' },
    ],
  },
  projects: {
    eyebrow: 'Notas del parche',
    title: 'Proyectos',
    live: 'Ver en vivo',
    repo: 'Código',
    privateCode: 'Código privado',
    myRole: 'Mi parte',
    featured: 'En vivo',
    patch: 'Parche',
    newLabel: 'Qué construí',
    bugLabel: 'Qué falló',
    learnLabel: 'Qué aprendí',
    whyLabel: 'Por qué así',
    build: 'Build',
    hotfixes: 'Otros proyectos',
    hotfixesNote: 'En versión corta: qué hice, qué falló y qué aprendí.',
    more: 'Ver los detalles técnicos',
    moreMajor: 'Ver más detalles',
    video: 'Ver video',
    arca: {
      name: 'Arca · Alerta de dengue',
      tagline: 'Primer puesto: alerta temprana de dengue para el ciudadano y la secretaría de salud',
      meta: '1.er puesto · Hackathon Loka × IEEE WIE Icesi · Equipo de 6 · Dic 2026',
      description:
        'Hoy la alerta de dengue se enciende cuando el brote ya empezó. Arca tiene dos caras sobre la misma API: una app que orienta a la persona con fiebre aunque no tenga señal, y un panel que le dice a la secretaría de salud dónde actuar primero.',
      role: 'Fui quien más aportó al repositorio (180 commits). Hice el visor nacional del panel con MapLibre y deck.gl, el mapa que separa los casos reales de la predicción, lo que ve cada entidad según su rol (en el mapa y en la API), la versión conectada del modelo de brotes y su paso a la API, y el asistente Zancu en el panel.',
      stats: [
        { value: '72 %', label: 'de los brotes avisados con 2 semanas o más (el canal endémico: 26 %)' },
        { value: '545', label: 'pruebas de la API, el pipeline, la app y el panel' },
        { value: '1.122', label: 'municipios en el mapa del panel' },
      ],
      highlights: [
        'Un solo modelo en dos lugares: se exporta a ONNX y corre igual en la API y en el teléfono sin internet; una prueba compara las dos salidas.',
        'App PWA que funciona sin conexión: guarda el paquete del municipio, las reglas y los modelos, y envía los reportes en cola al volver la señal, sin duplicarlos.',
        'Panel por roles: cada gobernación o secretaría ve a detalle solo sus municipios, y la API oculta las señales fuera de ellos.',
        'El mapa nunca mezcla lo real con lo estimado: una vista con los casos notificados y otra con la predicción, rotuladas.',
        'Privacidad: reportes anónimos con la ubicación redondeada a ~1 km, y grupos de 1 a 4 registros que salen como «pocos datos».',
      ],
      why: ['Construir menos, pero lo que sirve: antes de escribir código pasamos horas entendiendo el problema, y cada funcionalidad tenía que responder a uno de los dos usuarios.'],
      bugs: [
        'El modelo que solo usa clima e historia (el de la app sin internet) no le gana al canal endémico. Lo usamos para comparar municipios y dar precauciones, no para declarar brotes.',
        'No hay casos semanales públicos después de 2024: para usarlo en vivo, una secretaría tiene que compartir su conteo.',
      ],
      learned: [
        'Mostrar los límites gana confianza: la presentación tenía una diapositiva de «Dónde puede fallar» con las cifras del modelo frente a las alternativas.',
        'Coordinar a seis personas en 48 horas con ramas por funcionalidad, revisiones y la CI como juez antes de fusionar.',
      ],
      shots: { portada: 'Arca', panel: 'Panel', app: 'App' },
      shotsNote: 'El panel muestra datos de demostración rotulados como «Simulado».',
    },
    dataBridge: {
      name: 'Réplicas en Cali',
      tagline: 'Segundo puesto: dónde inspeccionar primero después del sismo de Cali',
      meta: '2.º puesto · DataBridge Hack · IEEE Computer Society Colombia · Equipo de 2 · Nov 2026',
      description:
        'A partir de un inventario de más de 5.000 predios con daño estimado desde imágenes satelitales, un índice que ordena qué edificios inspeccionar primero ante las réplicas, con los motivos de cada uno a la vista y un mapa del que una brigada descarga su lista de trabajo.',
      role: 'Con Nicolás Zapata Obando. Yo llevé la mayor parte del código (35 de 48 commits): el pipeline en Databricks, los cruces espaciales, el índice y el visor.',
      stats: [
        { value: '45', label: 'tablas Delta documentadas (bronze, silver y gold)' },
        { value: '108', label: 'controles de calidad antes de publicar una cifra' },
        { value: '15', label: 'capas externas cruzadas con cada edificio' },
      ],
      highlights: [
        'Pipeline bronze, silver y gold en Databricks con contratos por capa y controles de calidad.',
        'Cada edificio cruzado con fragilidad y ocupación (GEM), respuesta del suelo, intensidad del sismo (ShakeMap del USGS), réplicas, servicios de salud y vías (OpenStreetMap).',
        'Índice de prioridad con pesos explícitos y prueba de sensibilidad: cualquiera puede preguntar «¿por qué este va primero?».',
        'Visor web con MapLibre y deck.gl: filtra por comuna y prioridad y descarga la lista para brigadas en Excel.',
        'Espacio de Genie y dashboard para consultar los resultados en lenguaje natural.',
      ],
      why: ['Un índice explicable en vez de un modelo de caja negra: para mandar una brigada hay que poder decir por qué ese edificio va primero.'],
      bugs: [
        'Nuestras pruebas no encontraron relación entre el daño que ve el satélite y la época de construcción o el suelo. En vez de forzar una conclusión, lo reportamos así.',
      ],
      learned: [
        'Un dato satelital sirve para priorizar, no para decir que un edificio es seguro: «sin dato» no es «sano» y va a verificación en terreno.',
        'Un estudio de la Javeriana Cali explicaba lo que no veíamos: mucho daño fue interior, en edificios de 3 a 6 pisos anteriores al código de 1984. Ese grupo ya estaba arriba en nuestro índice.',
      ],
      shots: { mapa: 'Mapa', catalogo: 'Databricks' },
      shotsNote: 'Visor con los datos oficiales del evento.',
    },
    caminoLegal: {
      name: 'Camino Legal',
      tagline: 'Asistente legal para el campo colombiano',
      meta: 'Hackatón LINXCO · Equipo de 2 · Oct 2026',
      description:
        'Aplicación web progresiva que ayuda a comunidades rurales a redactar un derecho de petición y a revisar contratos con un semáforo de riesgos, en lenguaje sencillo y funcionando sin señal.',
      role: 'Yo hice la mayor parte de la plataforma: el motor de las conversaciones, la API, la app sin internet, WhatsApp y SMS, el asistente con IA, el cifrado y el tablero de seguimiento. Andrés Felipe Ángel validó el contenido jurídico y escribió los documentos legales y el pitch; en el código hizo las mejoras de inicio de sesión y recuperación de contraseña, la base de accesibilidad e idiomas, y ajustes de Docker y Nginx.',
      highlights: [
        'Offline-first: instalable, guarda casos en IndexedDB y los sincroniza de forma idempotente al volver la conexión.',
        'Seguridad: cifrado AES-256-GCM, HMAC para teléfonos, JWT por roles, bloqueo por PIN fallidos y purga programada.',
        'Monolito modular: API NestJS y PWA React comparten un paquete de dominio con la máquina de estados de las conversaciones.',
        'Canales SMS y WhatsApp sobre el mismo motor, y asistente de redacción con IA que el usuario siempre revisa.',
        'Accesibilidad: letra grande, lectura en voz alta y pruebas automáticas con Playwright y axe en CI.',
      ],
      why: ['Offline-first con sincronización idempotente: en el campo la señal va y viene, así que un caso puede llegar dos veces sin quedar duplicado.'],
      bugs: [
        'El conector de WhatsApp no arrancaba: Chromium dejaba el perfil bloqueado dentro del volumen de Docker y fallaba en bucle.',
        'Los casos que se guardan sin conexión todavía no están cifrados en el teléfono.',
        'No alcancé a tener más idiomas para la presentación final. Decidimos no publicar traducciones a lenguas indígenas hechas por máquina, así que el catálogo quedó listo pero vacío a propósito.',
      ],
      learned: [
        'Fue mi primer proyecto grande y mi primer despliegue: la dejé corriendo en caminolegal.space, con los servidores y los contenedores configurados por mí.',
        'Hacer que muchas piezas hablen entre sí: la PWA, la API, la base de datos, el conector de WhatsApp, los SMS y el correo, todas sobre el mismo motor de conversaciones.',
        'Al inicio nos costó aterrizar la idea. Lo que nos destrabó fue hablar mucho y repartir bien: yo la mayor parte de la plataforma, Andrés lo jurídico y una parte del código.',
      ],
      shots: { inicio: 'Inicio', chat: 'Asistente', semaforo: 'Semáforo', admin: 'Panel' },
    },
    red5g: {
      name: 'Red 5G Standalone',
      tagline: 'Una celda 5G propia con software libre y un teléfono comercial navegando por ella',
      meta: 'Sistemas y Comunicaciones II · Individual · Oct – Nov 2026',
      description:
        'Red celular 5G SA completa: núcleo Open5GS, estación base srsRAN y radio definido por software. Primero emulé el radio con ZeroMQ y después la llevé al aire con una USRP B200 hasta que un teléfono con una SIM programada por mí se registró y navegó por Internet.',
      stats: [
        { value: '43 Mbit/s', label: 'de bajada en el teléfono (nPerf, 0,2 m)' },
        { value: '30,9 ms', label: 'RTT medio, 0 % de pérdidas' },
        { value: '11', label: 'funciones de red del núcleo en Docker' },
      ],
      highlights: [
        'Núcleo Open5GS 2.8 con 11 funciones de red (AMF, SMF, UPF, AUSF, UDM...) y MongoDB en Docker Compose, configurado desde un solo .env.',
        'Celda n78 al aire con la USRP B200 (prueba autorizada a potencia mínima): registro 5G-AKA, cifrado NEA2 e integridad NIA2, sesión PDU y salida a Internet.',
        'Banco de pruebas en Python sin dependencias: latencia, caudal, MCS, CQI y BLER por corrida, con media, intervalo de confianza del 95 % y metadatos del equipo.',
        'Análisis de las trazas del registro con tshark (NGAP, NAS-5GS, PFCP, GTP-U) y contraste de lo medido con la cota de TS 38.306 y el presupuesto de enlace.',
        'Recuperación automática del gNB cuando el SDR se cae del USB, y preparación del equipo en un comando (gobernador, C-states, autosuspend).',
      ],
      why: ['Primero ZeroMQ y después radio real: probé el núcleo y el registro de extremo a extremo sin emitir señal ni depender del laboratorio, y al pasar a la B200 solo cambió la plantilla del gNB.'],
      bugs: [
        'La B200 se desconectaba del bus USB en plena prueba. Lo mitigué con un vigilante que reinicia el gNB solo (se recupera en unos 17 s) y alimentando el radio con una fuente aparte.',
        'Desde WSL2 el USB no pasaba de unos 18 MB/s y se perdían muestras: tuve que correr el gNB en Ubuntu nativo desde una memoria USB.',
        'El teléfono se registraba pero no abría sesión de datos mientras tuviera el Wi-Fi encendido.',
      ],
      learned: [
        'En radio real casi todo es ajuste fino: la ganancia del receptor saturaba al teléfono a menos de un metro y el procesador perdía muestras por el ahorro de energía. Medir antes de cambiar fue lo que me sacó de cada bloqueo.',
        'La emulación engaña: con ZeroMQ la subida no pasaba de 10 Mbit/s y parecía un límite de la red, pero con el teléfono real llegó a MCS 28. El cuello de botella era el emulador.',
      ],
      shots: { montaje: 'Montaje', kpis: 'KPIs', enlace: 'Enlace' },
      shotsNote: 'Diapositivas de la sustentación y captura de nPerf en el teléfono conectado a la celda propia.',
    },
    redesRurales: {
      name: 'Hub rural sin Internet',
      tagline: 'Red local para un puesto de salud comunitario que sigue funcionando sin señal',
      meta: 'Infraestructura de Redes II · Equipo de 2 · Oct – Nov 2026',
      description:
        'Infraestructura de red para una unidad de atención móvil en zonas rurales: portal cautivo por grupo, Wikipedia, guías de salud y videos guardados en una Raspberry Pi, y salida por Starlink cuando hay cielo. Si el enlace se cae, lo local sigue funcionando.',
      role: 'Montamos el diseño consolidado entre los dos. Yo llevé la parte física y de servicios: el paso de GNS3 al MikroTik y la Raspberry Pi reales, el portal, la caché, la CDN de video, las pruebas y el informe. Carol Andrea Mosquera aportó el direccionamiento VLSM, el enrutamiento y la matriz de tráfico.',
      stats: [
        { value: '15/15', label: 'pruebas de red y servicios en hardware real' },
        { value: '4/4', label: 'pruebas de video' },
        { value: '3', label: 'VLAN: administración, salud y pública' },
      ],
      highlights: [
        'MikroTik CCR2004 con RouterOS 7: VLAN por grupo, Hotspot con HTTPS, firewall entre VLAN de 18 reglas, colas por grupo y NAT hacia la Starlink Mini.',
        'Raspberry Pi 5 como hub, sin Docker: dnsmasq, chrony, Nginx con el portal y la CDN de video, Kiwix con la Wikipedia y Squid como caché transparente.',
        'Probado sin Internet de verdad: con la Starlink sin vista al cielo, el portal, los PDF, la Wikipedia y los videos siguieron respondiendo en milisegundos.',
        'Diseño validado primero en GNS3 y llevado a hardware un equipo a la vez, respaldando y restaurando el router compartido con otro grupo en cada sesión.',
        'Portal propio con fuentes alojadas en el hub (Atkinson Hyperlegible para baja visión) y búsqueda de la Wikipedia integrada.',
      ],
      why: ['Servicios con apt y systemd en vez de Docker: menos RAM en la Raspberry Pi, y el servidor de videos no arranca si falta su disco.'],
      bugs: [
        'Jellyfin no servía: la Raspberry Pi 5 no tiene codificador H.264 por hardware. Cambié a codificar cada video una vez fuera del hub (720p, ≤ 1,2 Mbps) y servirlo como archivo con Nginx.',
        'HTTPS no se puede cachear sin descifrarlo, y no quisimos instalar certificados falsos en una red con datos de salud: Squid solo guarda HTTP.',
      ],
      learned: [
        'Separar router y servidor: si se cae la Raspberry Pi, la red y el portal cautivo siguen en pie. Esa decisión salió de unir dos diseños distintos en uno.',
        'Trabajar con hardware prestado obliga a documentar todo: cada sesión empezaba restaurando la configuración y terminaba dejándola como la encontramos.',
      ],
      shots: { portal: 'Portal', montaje: 'Montaje', offline: 'Sin señal', gns3: 'GNS3' },
      shotsNote: 'Capturas y fotos del prototipo en el laboratorio de la universidad.',
    },
    sanacta: {
      name: 'Sanacta',
      tagline: 'Historias clínicas para consultorios en Colombia, de la agenda a la nota firmada',
      meta: 'Producto propio · Individual · Dic 2026',
      description:
        'Software por suscripción para profesionales de la salud: agenda, pacientes, historia clínica con plantillas, odontograma, planes de tratamiento que firma el paciente, documentos con QR verificable, caja y adjuntos. Empieza por odontología sin dejar de servir a otras profesiones.',
      stats: [
        { value: '12 de 13', label: 'entregas de la primera versión terminadas; la que falta espera a un consultorio piloto' },
        { value: '300+', label: 'pruebas unitarias, de servidor y de punta a punta' },
        { value: '23', label: 'decisiones de arquitectura documentadas' },
      ],
      highlights: [
        'Notas que no se pueden alterar: las tablas clínicas son de solo inserción, la app no tiene permiso de UPDATE ni DELETE sobre ellas y cada versión guarda su hash SHA-256 encadenado a la anterior. Corregir crea una versión nueva con su motivo.',
        'Varios consultorios en la misma base con Row Level Security por organización y por disciplina: el asistente no ve las notas clínicas y soporte solo entra con una autorización temporal y sin datos clínicos.',
        'Segundo factor obligatorio para los roles clínicos, y el código otra vez antes de lo delicado: invitar, cambiar roles o exportar todo.',
        'Catálogos oficiales de SISPRO cargados y buscables: CIE-10, CUPS, los 166.496 medicamentos del CUM y los municipios de DIVIPOLA.',
        'Odontograma por fecha, planes por fases con presupuesto firmado en pantalla, fórmulas y certificados en PDF con QR, caja con cierre y exportación completa en ZIP con FHIR.',
      ],
      why: ['Solo inserción en vez de editar: la norma pide que una nota firmada no se altere, y así un error de código tampoco puede reescribir la historia, porque la base de datos lo rechaza.'],
      bugs: [
        'Una prueba de la agenda fallaba solo de noche: buscaba dos horas libres hoy con un horario que cerraba a las 23:30. La pasé a un servicio de 5 minutos con horario hasta las 23:55.',
        'Una auditoría encontró que cobrar la misma cita dos veces a la vez podía dejar cargos dobles. Ahora cobrar bloquea la fila de la cita, con su prueba.',
        'El envío de datos al Ministerio de Salud está construido y validado contra la guía pública, pero el envío real espera credenciales que solo puede pedir un consultorio habilitado.',
      ],
      learned: [
        'Estudiar la norma antes de programar: el marco legal, 81 historias de usuario y el modelo de datos quedaron escritos antes de la primera línea de código.',
        'Probar que las copias de seguridad sirven, no solo hacerlas: una prueba restaura la base a un punto en el tiempo y compara cada tabla, la RLS y los permisos.',
      ],
      shots: { agenda: 'Agenda', odontograma: 'Odontograma', plan: 'Plan', semana: 'Semana' },
      shotsNote: 'Capturas en local con un consultorio y pacientes inventados.',
    },
    gymApp: {
      name: 'Farallo',
      tagline: 'SaaS para gimnasios: panel del dueño y app del socio',
      meta: 'Producto propio · Individual · Nov – Dic 2026',
      description:
        'Software por suscripción para varios gimnasios a la vez. El dueño y la recepción manejan socios, planes, pagos, caja y reportes; el socio ve su plan, su rutina y sus medidas, reserva clases y entra con un QR desde el celular.',
      stats: [
        { value: '124', label: 'pull requests fusionados con la CI en verde' },
        { value: '15.000', label: 'socios en la prueba de carga (páginas de 20 a 160 ms)' },
        { value: '60', label: 'decisiones de arquitectura documentadas' },
      ],
      highlights: [
        'Varios gimnasios en la misma base, con Row Level Security en Postgres como segunda barrera: aunque una consulta olvide filtrar, la base no devuelve datos de otro gimnasio.',
        'QR de entrada que funciona sin conexión: el celular firma el código de cada minuto con WebCrypto y la recepción lo valida igual que si viniera del servidor.',
        'Seguridad de cuentas: dos pasos con app autenticadora, contraseñas filtradas rechazadas con Have I Been Pwned, límite de intentos y auditoría de acciones sensibles.',
        'Cobro de la suscripción con periodo de prueba, topes de socios por plan con aviso al 90 % y suspensión automática.',
        'Caja con cierre de turno, venta de productos de mostrador, reportes de ingresos y horas pico, y socios que se importan y exportan en Excel.',
      ],
      why: ['Hosting en Oracle Cloud gratis (Bogotá) con Coolify: sin ingresos todavía, el servidor debe costar casi nada, y los datos quedan en Colombia, así que no hay transferencia internacional que justificar ante la Ley 1581.'],
      bugs: [
        'Sin red, la app del socio no abría y el QR no salía, porque lo firmaba el servidor. Lo resolví firmando en el celular, con un service worker que guarda solo el inicio y no el historial (son datos de salud).',
        'Anular un pago le quitaba el plan al socio, y anular una membresía no corría las renovaciones siguientes. Salió en la revisión de código y quedó cubierto con pruebas.',
        'Todavía no está en producción: faltan las cuentas del servidor y el dominio.',
      ],
      learned: [
        'Escribir cada decisión como un ADR antes de programar: semanas después sé por qué está hecho así y qué descarté.',
        'Una prueba de carga con datos sintéticos (50 gimnasios y 339.000 asistencias) dice más que suponer: medí cada página del panel antes de tener un solo cliente.',
      ],
      shots: { resumen: 'Resumen', socios: 'Socios', ficha: 'Ficha', medidas: 'Medidas' },
      shotsNote: 'Capturas con el gimnasio de prueba y datos inventados.',
    },
    ordenes: {
      name: 'Letoca',
      tagline: 'Software para empresas de mantenimiento técnico, de la llamada al informe firmado',
      meta: 'Producto para empresas técnicas · Individual · Nov – Dic 2026',
      description:
        'La oficina crea la orden desde la llamada y la asigna; el técnico ve su día en el celular, llena la lista de chequeo, toma fotos, recoge la firma del cliente y envía el informe en PDF por WhatsApp. Sirve para varias empresas y rubros en la misma instalación.',
      stats: [
        { value: '351', label: 'pruebas: 129 unitarias, 180 de servidor y 42 de extremo a extremo' },
        { value: '43', label: 'decisiones de arquitectura documentadas' },
      ],
      highlights: [
        'Técnico en el celular: su día, el servicio anterior de cada equipo, lista de chequeo, mediciones, fotos, firma con el dedo e informe PDF (pdf-lib) para enviar por WhatsApp.',
        'Oficina: clientes, sedes y hoja de vida de cada equipo, agenda semanal por técnico con aviso de cruce de horario, mantenimientos que vencen y panel del día y del mes.',
        'Multiempresa con catálogo por rubro, color y logo por empresa, y Row Level Security en Postgres como segunda barrera entre empresas.',
        'Seguridad: límite de intentos, contraseñas filtradas rechazadas, sesiones que se cortan al desactivar una cuenta, cabeceras CSP y HSTS, y fotos guardadas sin la ubicación del EXIF.',
        'Importar y exportar clientes, equipos y órdenes en CSV, con celdas que no se pueden convertir en fórmulas.',
      ],
      why: ['Producto general en vez de una app hecha para un solo cliente: el rubro, el catálogo y los textos salen de la configuración de cada empresa, no del código.'],
      bugs: [
        'Lo construí con supuestos sobre cómo trabaja la empresa que todavía no he validado con ella; están anotados uno por uno para revisarlos.',
        'Los avisos automáticos por WhatsApp quedaron pendientes porque dependen de la aprobación de Meta.',
      ],
      learned: [
        'Trabajar por historias de usuario y entregas, y fusionar a main solo con las tres capas de pruebas en verde.',
        'Diseñar primero para el celular del técnico: pestañas abajo, botones grandes y poco que escribir en sitio.',
      ],
      shots: { panel: 'Panel', agenda: 'Agenda', orden: 'Orden' },
      shotsNote: 'Capturas con una empresa ficticia («Frío Ya») y datos de prueba.',
    },
    calipieles: {
      name: 'Calipieles',
      tagline: 'Landing para una peletería del centro de Cali',
      meta: 'Cliente · Individual · Nov 2026',
      description:
        'Página para que un fabricante de bolsos, correas o calzado vea en segundos qué cueros hay y escriba por WhatsApp, en lugar de ir hasta el local a preguntar.',
      highlights: [
        'Muestrario con lupa para ver la textura del cuero de cerca, y un botón «Pedir fotos» que abre WhatsApp con la referencia ya escrita.',
        'Animaciones con GSAP (ScrollTrigger y SplitText) y scroll suave con Lenis. Si el sistema pide menos movimiento, la página se ve completa y sin animaciones.',
        'Aviso de «abierto ahora» calculado con el horario de la tienda en hora de Colombia, con sus pruebas.',
        'SEO local con LocalBusiness en JSON-LD, fotos en WebP generadas por un script de Python y despliegue con GitHub Actions.',
      ],
      why: ['WhatsApp con la referencia ya escrita en vez de un carrito: quien compra cuero es un fabricante que pregunta por textura y cantidad antes de pedir.'],
      bugs: [
        'Todavía no tiene dominio propio ni la sección «Quiénes somos»: dependen de datos que el cliente aún debe confirmar.',
      ],
      learned: [
        'Investigar el negocio antes de diseñar: los directorios tenían direcciones, correos y categorías distintas, y eso se resuelve con el cliente, no en el código.',
      ],
      shots: { inicio: 'Inicio', muestrario: 'Muestrario', pedir: 'Cómo pedir', visita: 'Visítenos' },
    },
    archimedes: {
      name: 'Proyecto Arquímedes',
      tagline: 'Sistema IoT clínico para medir el temblor en manos',
      meta: 'Proyecto Integrador 1 · Individual · Feb – Jun 2026',
      description:
        'Ecosistema IoT que captura movimiento y presión durante la prueba clínica de la espiral de Arquímedes, para evaluar el temblor de forma cuantitativa y no solo visual.',
      highlights: [
        'ESP32 con MPU6050, LSM303DLHC y FSR402 (I2C / ADC de 12 bits) muestreando a 100 Hz.',
        'Telemetría MQTT por lotes JSON y control remoto START/STOP desde la web, sin tocar el botón físico.',
        'API FastAPI + PostgreSQL con autenticación JWT/bcrypt y roles Admin, Doctor y Paciente: cada paciente ve solo su historial.',
        'Dashboard React con gráficas de oscilación y fuerza de agarre; 3 capas en Docker Compose.',
      ],
      why: ['MQTT con envío por lotes en vez de un mensaje por muestra: a 100 Hz, agrupar las lecturas en JSON evita perder datos en la red local.'],
      bugs: [
        'Por un tiempo no llegaba ni un dato por MQTT: el backend escuchaba un broker y un tópico distintos a los del ESP32. Lo arreglé pasando los dos a un broker público con tópicos propios.',
        'Si se cae el WiFi en plena prueba se pierden muestras: la vía HTTP de respaldo quedó desactivada.',
      ],
      learned: [
        'El diseño inicial era telemetría genérica y tenía más ideas de las que una persona podía construir. Construyéndolo entendí que era un sistema clínico: necesitaba roles y poder seguir cada muestra hasta su paciente.',
        'Cambié la base de datos en la nube por un PostgreSQL en contenedor: prefiero controlar el entorno a depender de una cuenta externa.',
      ],
      shots: { analisis: 'Análisis', dashboard: 'Panel', paciente: 'Paciente', historial: 'Historial', captura: 'Captura' },
      shotsNote: 'Capturas con pacientes y señales de demostración.',
    },
    sitm: {
      name: 'SITM-MIO · Monitoreo distribuido',
      tagline: 'Monitoreo en tiempo real y velocidad promedio de las rutas del MIO de Cali',
      meta: 'Ingeniería de Software IV · Equipo de 3 · Jun 2026',
      description:
        'Sistema distribuido sobre ZeroC Ice para el MIO: un simulador envía la posición de los buses, un procesador de eventos la reparte en tiempo real a un mapa, y la velocidad promedio por ruta y mes se calcula en tres versiones: secuencial, con hilos y con workers distribuidos.',
      role: 'Subí la base del sistema: los contratos Ice, el simulador de buses, el procesador de eventos, el data center, el cálculo de velocidades en sus tres versiones, el visualizador y la documentación de arquitectura.',
      highlights: [
        'Velocidad promedio por ruta y mes en tres versiones: secuencial, con un pool de hilos y master-worker sobre Ice. Las tres dan las mismas 666 combinaciones ruta-mes.',
        'Con 2,7 millones de registros en un i5 de 4 núcleos: V1 tarda 11,5 s, V2 7,3 s (1,57×) y V3 con 2 workers 10 s (1,15×).',
        'Monitoreo en tiempo real: el procesador de eventos archiva cada datagrama de forma asíncrona (AMI) y avisa a los mapas suscritos.',
        'Contratos en Slice (sitm.ice) y arquitectura documentada con escenarios de calidad (QAW), patrones y diagrama de despliegue.',
      ],
      bugs: [
        'El segundo worker no arrancaba con las instrucciones: Ice no lee las opciones -D de Java, así que ignoraba su puerto, chocaba con el primero y se caía. El código ya aceptaba el puerto como argumento, y con eso quedó.',
        'Con 300.000 registros cada worker recibía unos 150.000 datagramas en un solo mensaje, superaba el límite de 1 MB de Ice y cortaba la conexión. Se resolvió subiendo Ice.MessageSizeMax.',
      ],
      learned: [
        'Separar un sistema en piezas que solo se conocen por un contrato (sitm.ice): cada módulo se compila, se configura y se despliega por su lado.',
        'Que las tres versiones usen el mismo algoritmo (SpeedEngine) es lo que permite compararlas: si el cálculo cambia entre versiones, la medición no dice nada.',
        'Documentar la arquitectura con escenarios de calidad y patrones de despliegue antes de medir, para saber qué se está validando.',
      ],
      shots: { chart: 'Tiempos medidos', diagram: 'Despliegue' },
      stats: [
        { value: '1,57×', label: 'más rápido con hilos (V2)' },
        { value: '2,7 M', label: 'registros procesados' },
        { value: '666', label: 'resultados iguales en las 3 versiones' },
      ],
      shotsNote: 'Tiempos medidos con datos sintéticos del mismo formato del piloto.',
    },
    cineconecta: {
      name: 'CineConecta',
      tagline: 'Plataforma de streaming sobre PostgreSQL y MongoDB a la vez',
      meta: 'Sistemas Intensivos en Datos 2 · Equipo de 4 · Nov 2026',
      role: 'Quien más commits hizo (22 de 41): el modelo de datos, los scripts de PostgreSQL, la contratación de suscripciones y el informe de ingresos, la comparación de índices, el entorno Docker, las semillas y validadores de MongoDB y toda la interfaz.',
      highlights: [
        'Cada dato donde mejor encaja: cuentas, planes, suscripciones y pagos en PostgreSQL con integridad referencial; catálogo, mi lista y reproducciones en MongoDB con validadores $jsonSchema.',
        'Con 120.009 pagos, un índice sobre la fecha de pago bajó el acceso a payments de 17,7 a 1,4 ms y el costo estimado del planificador de 7.090 a 3.702 (medido con EXPLAIN ANALYZE).',
        'Todo arranca con docker compose up: PostgreSQL 18, MongoDB 8, Django, semillas idempotentes y una tarea que cierra las reproducciones inactivas cada 5 minutos.',
      ],
      bugs: [
        'Lo que quedó lento después del índice fue el Seq Scan sobre subscriptions para traer el plan de cada pago; no dependía del índice medido y lo dejamos documentado.',
      ],
      learned: [
        'Justificar con datos por qué cada cosa va en una base relacional o en una documental, y qué pasa cuando una de las dos falla a mitad de una operación.',
      ],
      shots: { ingresos: 'Ingresos', planes: 'Planes', catalogo: 'Catálogo' },
      shotsNote: 'Capturas con los datos de prueba del proyecto.',
    },
    forsaken: {
      name: 'Forsaken Marketplace',
      tagline: 'Marketplace de segunda mano con API REST en Spring Boot y frontend en React',
      meta: 'Computación en Internet 2 · Equipo de 4 · Oct – Nov 2026',
      role: 'En el backend, los controladores REST CRUD de usuarios, roles, permisos, categorías y publicaciones, los DTO con MapStruct, el endurecimiento del filtro JWT y las pruebas de los servicios. En el frontend, la app en React desde cero: componentes, cliente de la API y la página de transacciones (subasta, compra directa e intercambio).',
      highlights: [
        'API REST con Spring Boot 3 y Spring Security: JWT sin estado, roles y permisos, y documentación en Swagger.',
        'Frontend en React con Vite, ESLint estricto que detiene el build y una biblioteca propia de componentes (tabla, paginación, modal, alertas).',
        'Pruebas con JUnit 5 y Mockito en la capa de servicios, con una meta de cobertura del 100 % en JaCoCo para todo el equipo.',
      ],
      bugs: [
        'El registro asignaba un rol por defecto equivocado y algunos errores de la API devolvían 500 en vez de un mensaje claro. Lo corregí al endurecer el filtro JWT.',
      ],
      learned: [
        'Trabajar del lado del contrato: definir los DTO y las respuestas antes de que el frontend los consuma, para que las dos partes avancen en paralelo.',
      ],
      shots: { catalogo: 'Catálogo', detalle: 'Publicación', api: 'API' },
      shotsNote: 'Capturas del equipo con la aplicación corriendo en local.',
    },
    zympos: {
      name: 'ZymPOS',
      tagline: 'Punto de venta que sigue vendiendo sin internet',
      meta: 'Fuzyum Studio · Equipo de 2 · Oct – Nov 2026',
      role: 'Colaborador: 26 de los 41 commits. Revisé el monorepo completo, armé el plan de 15 sprints y la CI raíz, y cerré la entrega V1: la hora del negocio en la zona de Colombia, las ventas sincronizadas que conservan la hora de la caja, los planes y precios (también en la landing, con contacto por WhatsApp), el instalador para Windows sin clave de firma y el despliegue en Coolify desde la CI.',
      highlights: [
        'Monorepo con API en Laravel 13 y PostgreSQL, caja de escritorio en Tauri 2, Rust, Svelte y SQLite, y landing en React.',
        'La caja guarda en SQLite y sincroniza con la API por outbox y cursor cuando vuelve la conexión.',
        'La base guarda todo en UTC; la zona del negocio decide cómo se muestra y dónde empieza «hoy».',
        'La V1 salió con la CI en verde: 1180 pruebas de Laravel, 495 de Rust y 179 de Vitest.',
      ],
      bugs: [
        'Las ventas replicadas tomaban la hora del servidor y no la de la caja, y el healthcheck del despliegue fallaba porque no enviaba el Host de la app. Corregí los dos.',
      ],
      learned: [
        'Trabajar por épicas (epica/* → develop → main) en un repositorio compartido, con la CI como juez antes de cada fusión.',
      ],
      shots: { inicio: 'Inicio' },
    },
  },
  experience: {
    eyebrow: 'Trabajo',
    title: 'Experiencia',
    modes: { founder: 'Emprendimiento', freelance: 'Independiente', internship: 'Pasantía', other: 'Otros' },
    did: 'Lo que hice',
    learned: 'Lo que aprendí',
    build: 'Build',
    // De la más reciente a la más vieja, como el historial de LoL.
    items: [
      {
        mode: 'founder',
        logo: 'img/fuzyum.svg',
        role: 'Cofundador y desarrollador full stack',
        org: 'Fuzyum Studio · en constitución',
        date: 'Oct 2026 – hoy',
        place: 'Cali · Híbrido',
        did: [
          'Fundé con un socio un estudio de software a medida, sitios web y automatización. Además de programar, llevo la parte administrativa y comercial.',
          'Hice la mayor parte de fuzyum.com (Next.js 16, TypeScript y Tailwind): el cambio de marca a FUZYUM, los proyectos y la historia reales, los precios de referencia, el formulario de contacto, el hero animado y la imagen Docker con Nginx desplegada en Coolify, con analítica sin cookies.',
          'En ZymPOS, un punto de venta que funciona sin internet (API en Laravel 13 y PostgreSQL, caja de escritorio en Tauri 2, Rust y Svelte), cerré la entrega V1: hora del negocio en la zona de Colombia, ventas sincronizadas que conservan la hora de la caja, planes y precios, instalador para Windows y despliegue desde la CI.',
          'La V1 de ZymPOS salió con la CI en verde: 1180 pruebas de Laravel, 495 de Rust y 179 de Vitest.',
          'Camino Legal ahora es un producto del estudio (está arriba, en Proyectos).',
        ],
        build: ['Next.js', 'TypeScript', 'Tailwind', 'Laravel', 'PostgreSQL', 'Tauri', 'Rust', 'Svelte', 'Docker', 'Nginx', 'Coolify'],
        proofs: [
          { label: 'fuzyum.com', url: 'https://fuzyum.com' },
          { label: 'zympos.com', url: 'https://zympos.com' },
        ],
      },
      {
        mode: 'freelance',
        role: 'Desarrollador de software independiente',
        org: 'Persona natural',
        date: 'Oct 2026 – hoy',
        place: 'Cali · Presencial y remoto',
        did: [
          'Hago páginas web para negocios de Cali con Astro, Vite y GSAP: catálogo con pedido por WhatsApp, aviso de «abierto ahora», SEO local y ficha de Google. Calipieles está arriba, en Proyectos. También hice el sitio nuevo de una empresa de aire acondicionado de Cali (Astro, SEO local), por publicar.',
          'Desarrollo Sanacta, software de historias clínicas para consultorios (Next.js 16, PostgreSQL 17, Drizzle y Better Auth): notas firmadas que no se pueden alterar, odontograma, documentos con QR y caja. Está arriba, en Proyectos.',
          'Desarrollo Farallo, un SaaS para gimnasios (Next.js 16, React 19, PostgreSQL 17, Drizzle y Better Auth): panel del gimnasio y app del socio con QR de entrada que funciona sin conexión. Van 124 pull requests con CI, Row Level Security, verificación en dos pasos y una prueba de carga con 15.000 socios.',
          'Construí Letoca, un software de órdenes de servicio multiempresa para empresas de mantenimiento técnico: agenda del técnico en el celular, lista de chequeo, fotos, firma del cliente e informe PDF, con pruebas unitarias, de servidor y de extremo a extremo en GitHub Actions.',
        ],
        learned: [
          'Investigar el negocio antes de diseñar y anotar los supuestos para validarlos con el cliente, en vez de adivinar.',
          'Trabajar por ramas con pull requests y la CI como juez aunque trabaje solo: cada cambio queda probado antes de entrar a main.',
        ],
        build: ['Astro', 'Vite', 'GSAP', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Playwright', 'GitHub Actions'],
        proofs: [
          { label: 'Calipieles', url: 'https://josed235.github.io/calipieles-landing/' },
          { label: 'Demo de página para gimnasios', url: 'https://josed235.github.io/gimnasio-demo/' },
        ],
      },
      {
        mode: 'internship',
        role: 'Pasante de desarrollo web (front-end)',
        org: 'Fundación Algo en Común',
        date: 'Jun – Ago 2026',
        place: 'Cali · Híbrido · Jornada parcial',
        did: [
          'Rediseñé, desarrollé y mantuve al día la página web de la fundación: la interfaz y la forma de navegarla.',
          'Configuré las páginas y armé versiones para celular, tableta y computador.',
          'Actualicé la página de la Semana del Guion: espacios, horarios y la gestión de los asistentes.',
          'En la página principal actualicé los horarios de los eventos, y creé y publiqué eventos nuevos.',
          'Cuando ocurrió el terremoto, ayudé a hacer la página para recibir donaciones para la emergencia.',
        ],
        learned: [
          'Nunca había usado Wix ni Lovable: ahí aprendí a manejarlos para armar y actualizar los sitios.',
          'Aprendí mucho de diseño UX/UI, sobre todo al rediseñar la navegación y adaptar las páginas a cada pantalla.',
        ],
        build: ['Wix', 'Lovable'],
        proofs: [
          { label: 'Página de donaciones por el terremoto', url: 'https://www.algoencomun.co/donaciones-emergencia-colombia' },
          { label: 'Constancia de la pasantía (Icesi, Centro de Talento)', url: drive('1pfcbsh0MfMO4yr4ix2FPK6L5xUvIo30m') },
        ],
      },
    ],
    // Trabajos cortos fuera del área: van juntos en una sola fila.
    others: {
      role: 'Otros trabajos',
      org: 'Mientras estudiaba',
      date: '2022 – 2024',
      note: 'Atención al público, manejo de caja y cuidado de equipos.',
      items: [
        { role: 'Vendedor de temporada', org: 'Calipieles', date: 'Dic – Feb, 2022-23 y 2023-24', note: 'Atención al cliente y manejo de caja.' },
        { role: 'Asistente de laboratorio', org: 'Fablab Cali · Universidad Autónoma de Occidente', date: 'Ago 2022 – Ene 2023', note: 'Atendía a estudiantes y docentes, y cuidaba los equipos de fabricación digital.' },
        { role: 'Monitor administrativo', org: 'Centro para la Excelencia Académica · UAO', date: 'Mar – May 2022', note: 'Apoyo administrativo y atención a estudiantes y docentes.' },
      ],
    },
  },
  skills: {
    eyebrow: 'Stack',
    title: 'Habilidades',
    coreTitle: 'Las que más uso',
    coreNote: 'Cada una con los proyectos de esta página donde la usé.',
    restTitle: 'Otras tecnologías',
    hint: 'Toca una para ver dónde la usé. Las de borde punteado no salen en un proyecto de aquí, pero dicen dónde las vi.',
    usedIn: 'Usado en',
    seenIn: 'Visto en',
    trees: {
      backend: 'Backend',
      iot: 'IoT y redes',
      web: 'Web',
      data: 'Datos e IA',
      games: 'Juegos y escritorio',
      devops: 'DevOps y calidad',
    },
    seen: {
      SQL: 'Certificados SQL (Basic e Intermediate) de HackerRank',
      Git: 'Todos los proyectos de esta página',
      'Cisco Packet Tracer': 'Introducción a la Ingeniería Telemática, Arquitecturas TIC e Infraestructura 1 y 2',
      Django: 'CineConecta, en Sistemas Intensivos en Datos 2 (Django, PostgreSQL y MongoDB)',
      Unity: 'Beat Potato, en la GameHub Game Jam de IEEE CIS Icesi (oct. 2026)',
      'C#': 'Beat Potato, en la GameHub Game Jam de IEEE CIS Icesi (oct. 2026)',
      'Node-RED': 'AgroIoT, en Sistemas y Comunicaciones I',
      InfluxDB: 'AgroIoT, en Sistemas y Comunicaciones I',
      Mosquitto: 'AgroIoT, en Sistemas y Comunicaciones I',
      Pandas: 'La DataBridge Hack y AgroIoT',
      Jupyter: 'La DataBridge Hack y AgroIoT',
      Matplotlib: 'AgroIoT, en Sistemas y Comunicaciones I',
    },
  },
  team: {
    eyebrow: 'Gustos',
    title: 'Fuera del código',
    typeLabel: 'Tipo',
    members: [
      {
        key: 'series',
        name: 'Steven Universe y Hora de Aventura',
        type: 'Series',
        text: 'Mis series favoritas. De ahí salen los colores de esta página: el modo oscuro es Ciudad Playa de noche y el claro es Ooo de día. Prueba el botón de sol y luna: los dibujos del margen también cambian.',
      },
      { key: 'musica', name: 'Rock, pop y urbano', type: 'Música', text: 'My Chemical Romance, Billie Eilish, Bad Bunny y Feid.' },
      { key: 'cancha', name: 'Baloncesto', type: 'Cancha', text: 'Con amigos.' },
      { key: 'gym', name: 'Gimnasio', type: 'Fuerza' },
    ],
  },
  certs: {
    eyebrow: 'Verificables',
    title: 'Certificaciones',
    verify: 'Verificar',
    view: 'Ver certificado',
    noLink: 'Sin enlace público',
    credId: 'ID',
    // Solo las de habilidades técnicas. Las de IEEE van en Formación y la de la pasantía, en Experiencia.
    issuers: [
      {
        issuer: 'HackerRank',
        mark: 'HR',
        items: [
          { name: 'SQL (Intermediate)', date: 'Oct 2026', skills: ['SQL'], credId: 'dda3926c5f05', url: hackerRank('dda3926c5f05') },
          { name: 'Java (Basic)', date: 'Oct 2026', skills: ['Java'], credId: 'df71be511dda', url: hackerRank('df71be511dda') },
          { name: 'Python (Basic)', date: 'Oct 2026', skills: ['Python'], credId: '350d36f89345', url: hackerRank('350d36f89345') },
          { name: 'SQL (Basic)', date: 'Oct 2026', skills: ['SQL', 'PostgreSQL'], credId: '7df411b95865', url: hackerRank('7df411b95865') },
        ],
      },
      {
        issuer: 'MathWorks',
        mark: 'MW',
        items: [{ name: 'Telecomunicaciones Onramp', date: 'Sep 2026', skills: ['MATLAB', 'Python'] }],
      },
    ],
  },
  about: {
    eyebrow: 'De 2021 a hoy',
    title: 'Formación y comunidad',
    now: 'Aquí voy · 7.º semestre',
    expected: 'est.',
    kinds: { study: 'Carrera', community: 'Comunidad', course: 'Curso' },
    items: {
      utp: { name: 'Fundamentos de Programación', org: 'Universidad Tecnológica de Pereira', date: '2021' },
      icesi: { name: 'Ingeniería de Sistemas + Ingeniería Telemática', org: 'Universidad Icesi · las dos a la vez', date: '2024 – hoy · 7.º semestre' },
      ieee: { name: 'IEEE · Rama estudiantil Icesi', date: 'Desde 2024' },
      comsoc: { name: 'IEEE ComSoc Icesi', date: 'Desde 2025' },
      astro: { name: 'Semillero de Astrobiología Icesi', date: 'Desde 2025' },
      bootcamp: { name: 'Bootcamp de Automatización', org: 'Comfandi y Universidad Icesi', date: 'Jul 2026', note: 'Automation Anywhere, ciberseguridad y Lean' },
    },
    marks: {
      rnr25: 'Reunión Nacional de Ramas IEEE 2025 (sep)',
      rnr26: 'Reunión Nacional de Ramas IEEE 2026 (sep): representé a la rama, que se llevó estos premios:',
    },
    // Premios de la rama en la RNR 2026, del mejor puesto al menor
    awards: {
      rnr26: [
        { place: '1.º', name: 'Mejor Evento del Año (Test Lab 2026)' },
        { place: '2.º', name: 'Rama Ejemplar del Año' },
        { place: '2.º', name: 'Mejor Página Web de Rama Estudiantil' },
        { place: '2.º', name: 'Colaboración Legendaria' },
        { place: '3.º', name: 'Mejor Página Web de Capítulo (WIE Icesi)' },
        { place: '3.º', name: 'Mejor Foto No Técnica' },
      ],
    },
    certificate: 'Certificado',
    languages: 'Español nativo · Inglés B1',
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Eso es todo por este parche',
    text: 'Busco mi primer cargo junior en full stack, backend, redes o datos. Estoy en Cali y puedo trabajar presencial, híbrido o remoto. Escríbeme y te respondo pronto.',
    rows: { email: 'Correo', whatsapp: 'WhatsApp', linkedin: 'LinkedIn', github: 'GitHub', web: 'Páginas web', cv: 'CV (1 página)' },
    web: 'Para negocios, desde $600.000: mira la demo para gimnasios',
    cvRoles: { fullstack: 'Full stack', redes: 'Redes, telecom e IoT', datos: 'Datos' },
    copy: 'Copiar correo',
    copied: '¡Copiado!',
  },
  footer: 'Diseñado y construido por Jose David Rodríguez Pinilla',
  footerNote: 'Hecho en Cali',
  ui: { theme: 'Cambiar tema', lang: 'Switch to English', menu: 'Menú', prev: 'Anterior', next: 'Siguiente', zoom: 'Ampliar captura', close: 'Cerrar' },
  palette: {
    open: 'Abrir comandos (Ctrl+K)',
    placeholder: 'Escribe una sección o un comando…',
    empty: 'No hay comandos con ese nombre.',
    go: 'Ir a',
    copyEmail: 'Copiar correo',
    cv: 'Descargar CV',
    hint: '↑ ↓ para moverte · Enter para elegir · Esc para cerrar',
  },
}

const en = {
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  nav: { projects: 'Projects', experience: 'Experience', skills: 'Skills', certs: 'Certificates', about: 'Education', team: 'Interests', contact: 'Contact' },
  hero: {
    kicker: 'Patch notes',
    role: 'Junior full stack developer',
    degrees: 'Systems Engineering + Telematics Engineering · Universidad Icesi · 7th semester',
    available: 'Cali, Colombia · on-site, hybrid or remote',
    summary:
      'I build and deploy complete web applications with TypeScript, React, Next.js, NestJS and PostgreSQL, with automated tests and CI. I also take networks and IoT onto real hardware, from a 5G cell to an offline rural network, and build data pipelines on Databricks. I am looking for my first junior role: full stack, backend, networking or data. Below are my projects as patch notes: what I built, what broke and what I learned.',
    highlights: 'Highlights',
    allPatches: 'See all projects',
    ctaCv: 'Download CV',
    stats: [
      { value: '1st', label: 'place at the Loka × IEEE WIE Icesi Hackathon (Arca)' },
      { value: '2nd', label: 'place at the IEEE Computer Society DataBridge Hack' },
      { value: '5G', label: 'my own cell with a real phone browsing' },
      { value: '15,000', label: 'members in the Farallo load test, with pages under 200 ms' },
    ],
  },
  projects: {
    eyebrow: 'Patch notes',
    title: 'Projects',
    live: 'Live demo',
    repo: 'Code',
    privateCode: 'Private source',
    myRole: 'My part',
    featured: 'Live',
    patch: 'Patch',
    newLabel: 'What I built',
    bugLabel: 'What broke',
    learnLabel: 'What I learned',
    whyLabel: 'Why this way',
    build: 'Build',
    hotfixes: 'Other projects',
    hotfixesNote: 'Short version: what I did, what broke and what I learned.',
    more: 'See the technical details',
    moreMajor: 'See more details',
    video: 'Watch video',
    arca: {
      name: 'Arca · Dengue alert',
      tagline: 'First place: early dengue warning for citizens and health departments',
      meta: '1st place · Loka × IEEE WIE Icesi Hackathon · Team of 6 · Dec 2026',
      description:
        "Today Colombia's dengue alert goes off once the outbreak has already started. Arca has two faces on the same API: an app that guides a person with a fever even without signal, and a dashboard that tells the health department where to act first.",
      role: 'I was the top contributor to the repository (180 commits). I built the national map viewer in the dashboard with MapLibre and deck.gl, the map that keeps reported cases apart from predictions, what each health authority sees based on its role (on the map and in the API), the connected version of the outbreak model and its move into the API, and the Zancu assistant in the dashboard.',
      stats: [
        { value: '72%', label: 'of outbreaks flagged 2+ weeks ahead (endemic channel: 26%)' },
        { value: '545', label: 'tests across the API, pipeline, app and dashboard' },
        { value: '1,122', label: 'municipalities on the dashboard map' },
      ],
      highlights: [
        'One model, two places: exported to ONNX, it runs the same in the API and on the phone offline; a test compares both outputs.',
        'Offline PWA: it stores the municipality bundle, rules and models, and queues reports to send when the signal returns, without duplicates.',
        'Role-based dashboard: each state or city health department sees only its own municipalities in detail, and the API hides signals outside them.',
        'The map never mixes real and estimated data: one labeled view for reported cases and another for the prediction.',
        'Privacy: anonymous reports with location rounded to about 1 km, and groups of 1 to 4 records shown as "too few data".',
      ],
      why: ['Build less, but what matters: we spent hours understanding the problem before writing code, and every feature had to serve one of the two users.'],
      bugs: [
        'The model that only uses weather and history (the one in the offline app) does not beat the endemic channel. We use it to compare municipalities and give precautions, not to declare outbreaks.',
        'There is no public weekly case data after 2024: to run it live, a health department has to share its counts.',
      ],
      learned: [
        'Showing the limits builds trust: the pitch had a "Where it can fail" slide with the model numbers against the alternatives.',
        'Coordinating six people in 48 hours with feature branches, reviews and CI as the judge before merging.',
      ],
      shots: { portada: 'Arca', panel: 'Dashboard', app: 'App' },
      shotsNote: 'The dashboard shows demo data labeled "Simulado".',
    },
    dataBridge: {
      name: 'Aftershocks in Cali',
      tagline: 'Second place: which buildings to inspect first after the Cali earthquake',
      meta: '2nd place · DataBridge Hack · IEEE Computer Society Colombia · Team of 2 · Nov 2026',
      description:
        'Starting from an inventory of 5,000+ buildings with damage estimated from satellite imagery, an index that ranks which buildings to inspect first ahead of aftershocks, showing the reasons for each, and a map where a field crew downloads its work list.',
      role: 'With Nicolás Zapata Obando. I wrote most of the code (35 of 48 commits): the Databricks pipeline, the spatial joins, the index and the map viewer.',
      stats: [
        { value: '45', label: 'documented Delta tables (bronze, silver and gold)' },
        { value: '108', label: 'data quality checks before publishing any number' },
        { value: '15', label: 'external layers joined to each building' },
      ],
      highlights: [
        'Bronze, silver and gold pipeline in Databricks with per-layer contracts and quality checks.',
        'Each building joined with fragility and occupancy (GEM), soil response, shaking intensity (USGS ShakeMap), aftershocks, health services and roads (OpenStreetMap).',
        'Priority index with explicit weights and a sensitivity test: anyone can ask "why does this one go first?".',
        'Web viewer with MapLibre and deck.gl: filter by district and priority and download the crew list in Excel.',
        'A Genie space and a dashboard to query the results in natural language.',
      ],
      why: ['An explainable index instead of a black-box model: to send a crew you have to be able to say why that building goes first.'],
      bugs: [
        'Our tests found no link between the damage seen from space and building age or soil. Instead of forcing a conclusion, we reported it that way.',
      ],
      learned: [
        'Satellite data is for ranking, not for saying a building is safe: "no data" is not "undamaged" and goes to field verification.',
        'A Javeriana Cali study explained what we could not see: much of the damage was interior, in 3 to 6 story buildings older than the 1984 code. That group was already near the top of our index.',
      ],
      shots: { mapa: 'Map', catalogo: 'Databricks' },
      shotsNote: 'Viewer with the official event data.',
    },
    caminoLegal: {
      name: 'Camino Legal',
      tagline: 'Legal assistant for rural Colombia',
      meta: 'LINXCO Hackathon · Team of 2 · Oct 2026',
      description:
        'Progressive web app that helps rural communities draft a formal petition and review contracts with a risk traffic light, in plain language and working without signal.',
      role: 'I built most of the platform: the conversation engine, the API, the offline app, WhatsApp and SMS, the AI assistant, encryption and the tracking dashboard. Andrés Felipe Ángel validated the legal content and wrote the legal documents and the pitch; in the code he improved sign-in and password recovery, laid the accessibility and language groundwork, and fixed Docker and Nginx settings.',
      highlights: [
        'Offline-first: installable, stores cases in IndexedDB and syncs them idempotently when back online.',
        'Security: AES-256-GCM encryption, HMAC for phone numbers, role-based JWT, PIN lockout and scheduled purges.',
        'Modular monolith: a NestJS API and a React PWA share a domain package with the conversation state machine.',
        'SMS and WhatsApp channels on the same engine, plus an AI writing assistant the user always reviews.',
        'Accessibility: large text, read-aloud and automated Playwright + axe tests in CI.',
      ],
      why: ['Offline-first with idempotent sync: signal comes and goes in rural areas, so a case can arrive twice without being duplicated.'],
      bugs: [
        'The WhatsApp connector would not start: Chromium left its profile locked inside the Docker volume and crashed in a loop.',
        'Cases saved offline are not encrypted on the phone yet.',
        'I didn’t get to more languages before the final presentation. We chose not to publish machine translations into Indigenous languages, so the catalog is ready but empty on purpose.',
      ],
      learned: [
        'It was my first big project and my first deployment: I got it running at caminolegal.space, with the servers and containers set up by me.',
        'Getting many pieces to talk to each other: the PWA, the API, the database, the WhatsApp connector, SMS and email, all on the same conversation engine.',
        'Early on it was hard to pin down the idea. What got us unstuck was talking a lot and splitting the work cleanly: I took most of the platform, Andrés took the legal side and part of the code.',
      ],
      shots: { inicio: 'Home', chat: 'Assistant', semaforo: 'Traffic light', admin: 'Admin' },
    },
    red5g: {
      name: '5G Standalone Network',
      tagline: 'My own 5G cell built with open-source software, with a commercial phone browsing through it',
      meta: 'Systems and Communications II · Solo · Oct – Nov 2026',
      description:
        'A complete 5G SA cellular network: Open5GS core, srsRAN base station and a software-defined radio. I first emulated the radio with ZeroMQ, then took it on air with a USRP B200 until a phone with a SIM I programmed registered and browsed the Internet.',
      stats: [
        { value: '43 Mbit/s', label: 'downlink on the phone (nPerf, 0.2 m)' },
        { value: '30.9 ms', label: 'mean RTT, 0% loss' },
        { value: '11', label: 'core network functions in Docker' },
      ],
      highlights: [
        'Open5GS 2.8 core with 11 network functions (AMF, SMF, UPF, AUSF, UDM...) and MongoDB on Docker Compose, configured from a single .env.',
        'n78 cell on air with the USRP B200 (authorized test at minimum power): 5G-AKA registration, NEA2 ciphering and NIA2 integrity, PDU session and Internet breakout.',
        'Dependency-free Python test bench: latency, throughput, MCS, CQI and BLER per run, with mean, 95% confidence interval and hardware metadata.',
        'Registration traces dissected with tshark (NGAP, NAS-5GS, PFCP, GTP-U), and measurements checked against the TS 38.306 bound and the link budget.',
        'Automatic gNB recovery when the SDR drops off USB, and one-command host tuning (governor, C-states, autosuspend).',
      ],
      why: ['ZeroMQ first, real radio later: I tested the core and end-to-end registration without transmitting or needing the lab, and moving to the B200 only changed the gNB template.'],
      bugs: [
        'The B200 kept disconnecting from the USB bus mid-test. I mitigated it with a watchdog that restarts the gNB on its own (about 17 s to recover) and a separate power supply for the radio.',
        'Through WSL2, USB topped out around 18 MB/s and dropped samples, so I had to run the gNB on native Ubuntu from a USB stick.',
        'The phone registered but would not open a data session while its Wi-Fi was on.',
      ],
      learned: [
        'Real radio is mostly fine-tuning: receiver gain saturated the phone under one meter away, and CPU power saving dropped samples. Measuring before changing anything is what got me past each blocker.',
        'Emulation can mislead: with ZeroMQ the uplink never passed 10 Mbit/s and looked like a network limit, but the real phone reached MCS 28. The bottleneck was the emulator.',
      ],
      shots: { montaje: 'Setup', kpis: 'KPIs', enlace: 'Link budget' },
      shotsNote: 'Slides from the final presentation and an nPerf screenshot on the phone attached to my own cell.',
    },
    redesRurales: {
      name: 'Offline Rural Hub',
      tagline: 'A local network for a community health post that keeps working without signal',
      meta: 'Network Infrastructure II · Team of 2 · Oct – Nov 2026',
      description:
        'Network infrastructure for a mobile care unit in rural areas: a captive portal per group, Wikipedia, health guides and videos stored on a Raspberry Pi, and Starlink for the Internet when the sky is clear. If the link drops, everything local keeps working.',
      role: 'We built the consolidated design together. I handled the hardware and services side: moving from GNS3 to the real MikroTik and Raspberry Pi, the portal, the cache, the video CDN, the tests and the report. Carol Andrea Mosquera contributed the VLSM addressing, routing and traffic matrix.',
      stats: [
        { value: '15/15', label: 'network and service tests on real hardware' },
        { value: '4/4', label: 'video tests' },
        { value: '3', label: 'VLANs: admin, health and public' },
      ],
      highlights: [
        'MikroTik CCR2004 on RouterOS 7: one VLAN per group, HTTPS Hotspot, an 18-rule inter-VLAN firewall, per-group queues and NAT to the Starlink Mini.',
        'Raspberry Pi 5 as the hub, no Docker: dnsmasq, chrony, Nginx serving the portal and the video CDN, Kiwix with Wikipedia, and Squid as a transparent cache.',
        'Tested truly offline: with the Starlink unable to see the sky, the portal, PDFs, Wikipedia and videos kept answering in milliseconds.',
        'Design validated first in GNS3 and moved to hardware one device at a time, backing up and restoring the router shared with another team every session.',
        'Custom portal with fonts hosted on the hub (Atkinson Hyperlegible for low vision) and built-in Wikipedia search.',
      ],
      why: ['Services on apt and systemd instead of Docker: less RAM on the Raspberry Pi, and the video server refuses to start if its disk is missing.'],
      bugs: [
        'Jellyfin was a dead end: the Raspberry Pi 5 has no hardware H.264 encoder. I switched to encoding each video once outside the hub (720p, ≤ 1.2 Mbps) and serving it as a file with Nginx.',
        "HTTPS can't be cached without decrypting it, and we refused to install fake certificates on a network carrying health data, so Squid only caches HTTP.",
      ],
      learned: [
        'Keep router and server apart: if the Raspberry Pi goes down, the network and the captive portal stay up. That decision came out of merging two different designs into one.',
        'Borrowed hardware forces you to document everything: every session started by restoring the config and ended by leaving it as we found it.',
      ],
      shots: { portal: 'Portal', montaje: 'Setup', offline: 'No signal', gns3: 'GNS3' },
      shotsNote: 'Screenshots and photos of the prototype in the university lab.',
    },
    sanacta: {
      name: 'Sanacta',
      tagline: 'Health records for clinics in Colombia, from the schedule to the signed note',
      meta: 'Own product · Solo · Dec 2026',
      description:
        'Subscription software for healthcare professionals: scheduling, patients, clinical records with templates, a dental chart, treatment plans the patient signs, documents with a verifiable QR code, billing and attachments. It starts with dentistry while still serving other professions.',
      stats: [
        { value: '12 of 13', label: 'first-release milestones done; the last one waits for a pilot clinic' },
        { value: '300+', label: 'unit, server and end-to-end tests' },
        { value: '23', label: 'architecture decisions documented' },
      ],
      highlights: [
        'Notes that cannot be altered: clinical tables are insert-only, the app has no UPDATE or DELETE permission on them, and each version stores its SHA-256 hash chained to the previous one. A correction creates a new version with its reason.',
        'Many clinics in one database with Row Level Security by organization and by discipline: assistants cannot read clinical notes, and support only gets in with temporary authorization and no clinical data.',
        'Two-factor authentication required for clinical roles, and the code again before sensitive actions: inviting, changing roles or exporting everything.',
        'Official SISPRO catalogs loaded and searchable: ICD-10, CUPS, all 166,496 drugs in the CUM and the DIVIPOLA municipalities.',
        'Dental chart by date, phased plans with a budget signed on screen, prescriptions and certificates as PDFs with a QR code, cash register with closing, and a full ZIP export with FHIR.',
      ],
      why: ['Insert-only instead of editing: the law requires that a signed note is never altered, and this way a code bug cannot rewrite the record either, because the database rejects it.'],
      bugs: [
        'A scheduling test failed only at night: it looked for two free slots today with hours that ended at 23:30. I switched it to a 5-minute service with hours until 23:55.',
        'An audit found that charging the same appointment twice at once could leave double charges. Charging now locks the appointment row, with a test.',
        'Reporting to the Ministry of Health is built and validated against the public guide, but real submission waits for credentials that only a licensed clinic can request.',
      ],
      learned: [
        'Study the regulations before coding: the legal framework, 81 user stories and the data model were written before the first line of code.',
        'Prove backups work, not just make them: a test restores the database to a point in time and compares every table, the RLS and the permissions.',
      ],
      shots: { agenda: 'Schedule', odontograma: 'Dental chart', plan: 'Plan', semana: 'Week' },
      shotsNote: 'Local screenshots with a made-up clinic and patients.',
    },
    gymApp: {
      name: 'Farallo',
      tagline: 'SaaS for gyms: an owner panel and a member app',
      meta: 'Own product · Solo · Nov – Dec 2026',
      description:
        'Subscription software for many gyms at once. Owners and front desk staff manage members, plans, payments, the cash register and reports; members see their plan, routine and body measurements, book classes and check in with a QR code on their phone.',
      stats: [
        { value: '124', label: 'pull requests merged with CI passing' },
        { value: '15,000', label: 'members in the load test (pages in 20 to 160 ms)' },
        { value: '60', label: 'documented architecture decisions' },
      ],
      highlights: [
        'Many gyms in one database, with Postgres Row Level Security as a second barrier: even if a query forgets to filter, the database won’t return another gym’s data.',
        'Offline QR check-in: the phone signs each minute’s code with WebCrypto and the front desk validates it as if it came from the server.',
        'Account security: two-factor authentication with an authenticator app, breached passwords rejected via Have I Been Pwned, rate limiting and an audit log of sensitive actions.',
        'Subscription billing with a trial period, member caps per plan with a 90% warning, and automatic suspension.',
        'Cash register with shift closing, counter product sales, revenue and peak-hour reports, and member import and export in Excel.',
      ],
      why: ['Hosting on Oracle Cloud’s free tier (Bogotá) with Coolify: with no revenue yet the server must cost almost nothing, and data stays in Colombia, so there’s no international transfer to justify under Colombia’s data protection law.'],
      bugs: [
        'Without a connection, the member app wouldn’t open and the QR never showed, because the server signed it. I fixed it by signing on the phone, with a service worker that caches only the home screen, not the history (it’s health data).',
        'Voiding a payment removed the member’s plan, and voiding a membership didn’t shift the following renewals. Code review caught it and it’s now covered by tests.',
        'It’s not in production yet: the server accounts and the domain are still pending.',
      ],
      learned: [
        'Write each decision as an ADR before coding: weeks later I know why it’s built this way and what I ruled out.',
        'A load test with synthetic data (50 gyms and 339,000 check-ins) beats guessing: I measured every panel page before having a single customer.',
      ],
      shots: { resumen: 'Dashboard', socios: 'Members', ficha: 'Member', medidas: 'Measurements' },
      shotsNote: 'Screenshots with the test gym and made-up data.',
    },
    ordenes: {
      name: 'Letoca',
      tagline: 'Software for maintenance companies, from the phone call to the signed report',
      meta: 'Product for service companies · Solo · Nov – Dec 2026',
      description:
        'The office creates the order from the customer’s call and assigns it; the technician sees the day on their phone, fills in the checklist, takes photos, collects the customer’s signature and sends the PDF report over WhatsApp. One installation serves many companies and trades.',
      stats: [
        { value: '351', label: 'tests: 129 unit, 180 server and 42 end-to-end' },
        { value: '43', label: 'documented architecture decisions' },
      ],
      highlights: [
        'Technician on mobile: the day’s visits, each unit’s previous service, checklist, measurements, photos, finger signature and a PDF report (pdf-lib) to send over WhatsApp.',
        'Office: customers, sites and a service history for each unit, a weekly schedule per technician with overlap warnings, upcoming maintenance and a daily and monthly dashboard.',
        'Multi-tenant with a catalog per trade, color and logo per company, and Postgres Row Level Security as a second barrier between companies.',
        'Security: rate limiting, breached passwords rejected, sessions cut when an account is disabled, CSP and HSTS headers, and photos stored without EXIF location.',
        'CSV import and export for customers, units and orders, with cells that can’t turn into formulas.',
      ],
      why: ['A general product instead of an app built for a single client: the trade, catalog and wording come from each company’s settings, not from the code.'],
      bugs: [
        'I built it on assumptions about how the company works that I haven’t validated with them yet; each one is written down for review.',
        'Automatic WhatsApp reminders are on hold because they depend on Meta’s approval.',
      ],
      learned: [
        'Work through user stories and releases, and merge to main only with all three test layers passing.',
        'Design for the technician’s phone first: tabs at the bottom, big buttons and little typing on site.',
      ],
      shots: { panel: 'Dashboard', agenda: 'Schedule', orden: 'Order' },
      shotsNote: 'Screenshots with a fictional company (“Frío Ya”) and test data.',
    },
    calipieles: {
      name: 'Calipieles',
      tagline: 'Landing page for a leather shop in downtown Cali',
      meta: 'Client · Solo · Nov 2026',
      description:
        'A page where a maker of bags, belts or shoes can see in seconds which leathers are in stock and write on WhatsApp, instead of going to the shop to ask.',
      highlights: [
        'Sample gallery with a magnifier to see the leather texture up close, and an "Ask for photos" button that opens WhatsApp with the reference already typed.',
        'Animations with GSAP (ScrollTrigger and SplitText) and smooth scrolling with Lenis. If the system asks for reduced motion, the page shows in full without animations.',
        '"Open now" badge computed from the shop hours in Colombia time, with tests.',
        'Local SEO with LocalBusiness JSON-LD, WebP photos generated by a Python script and deployment with GitHub Actions.',
      ],
      why: ['WhatsApp with the reference pre-filled instead of a cart: leather buyers are manufacturers who ask about texture and quantity before ordering.'],
      bugs: [
        'It still has no custom domain or "About us" section: both depend on details the client has yet to confirm.',
      ],
      learned: [
        'Research the business before designing: directories listed different addresses, emails and categories, and that gets solved with the client, not in code.',
      ],
      shots: { inicio: 'Home', muestrario: 'Samples', pedir: 'How to order', visita: 'Visit us' },
    },
    archimedes: {
      name: 'Project Archimedes',
      tagline: 'Clinical IoT system to measure hand tremor',
      meta: 'Integrative Project 1 · Solo · Feb – Jun 2026',
      description:
        'IoT ecosystem that captures motion and pressure during the clinical Archimedes spiral test, so tremor can be assessed quantitatively instead of only visually.',
      highlights: [
        'ESP32 with MPU6050, LSM303DLHC and FSR402 sensors (I2C / 12-bit ADC) sampling at 100 Hz.',
        'Batched JSON telemetry over MQTT and remote START/STOP from the web, no need to press the physical button.',
        'FastAPI + PostgreSQL API with JWT/bcrypt auth and Admin, Doctor and Patient roles: each patient sees only their own history.',
        'React dashboard charting oscillation and grip force; 3 layers on Docker Compose.',
      ],
      why: ['Batched MQTT instead of one message per sample: at 100 Hz, grouping readings into JSON avoids losing data on the local network.'],
      bugs: [
        'For a while not a single reading arrived over MQTT: the backend was listening on a different broker and topic than the ESP32. I fixed it by moving both to a public broker with their own topics.',
        'If Wi-Fi drops mid-test, samples are lost: the backup HTTP path ended up disabled.',
      ],
      learned: [
        'The first design was generic telemetry, and I had more ideas than one person could build. Building it, I realized it was a clinical system: it needed roles and a way to trace every sample back to its patient.',
        'I swapped the cloud database for PostgreSQL in a container: I’d rather control the environment than depend on an outside account.',
      ],
      shots: { analisis: 'Analysis', dashboard: 'Dashboard', paciente: 'Patient', historial: 'History', captura: 'Capture' },
      shotsNote: 'Screenshots use demo patients and signals.',
    },
    sitm: {
      name: 'SITM-MIO · Distributed monitoring',
      tagline: 'Real-time monitoring and average speed of Cali’s MIO bus routes',
      meta: 'Software Engineering IV · Team of 3 · Jun 2026',
      description:
        'Distributed system on ZeroC Ice for Cali’s MIO buses: a simulator sends bus positions, an event processor pushes them to a live map, and the average speed per route and month is computed in three versions: sequential, multi-threaded and with distributed workers.',
      role: 'I pushed the system’s foundation: the Ice contracts, the bus simulator, the event processor, the data center, the three speed calculators, the map client and the architecture docs.',
      highlights: [
        'Average speed per route and month in three versions: sequential, thread pool and master-worker over Ice. All three return the same 666 route-month results.',
        'With 2.7 million records on a 4-core i5: V1 takes 11.5 s, V2 7.3 s (1.57×) and V3 with 2 workers 10 s (1.15×).',
        'Real-time monitoring: the event processor archives each datagram asynchronously (AMI) and notifies the subscribed maps.',
        'Contracts in Slice (sitm.ice) and architecture documented with quality-attribute scenarios (QAW), patterns and a deployment diagram.',
      ],
      bugs: [
        'The second worker would not start with the documented command: Ice ignores Java -D options, so it skipped its port, clashed with the first worker and crashed. The code already took the port as an argument, and that fixed it.',
        'With 300,000 records each worker got about 150,000 datagrams in a single message, went over Ice’s 1 MB limit and dropped the connection. Raising Ice.MessageSizeMax fixed it.',
      ],
      learned: [
        'Splitting a system into pieces that only know each other through a contract (sitm.ice): each module is built, configured and deployed on its own.',
        'Having all three versions share the same algorithm (SpeedEngine) is what makes them comparable: if the calculation changes between versions, the measurement means nothing.',
        'Documenting the architecture with quality-attribute scenarios and deployment patterns before measuring, so you know what you are validating.',
      ],
      shots: { chart: 'Measured times', diagram: 'Deployment' },
      stats: [
        { value: '1.57×', label: 'faster with threads (V2)' },
        { value: '2.7 M', label: 'records processed' },
        { value: '666', label: 'matching results across 3 versions' },
      ],
      shotsNote: 'Times measured with synthetic data in the same format as the pilot.',
    },
    cineconecta: {
      name: 'CineConecta',
      tagline: 'Streaming platform on PostgreSQL and MongoDB at once',
      meta: 'Data-Intensive Systems 2 · Team of 4 · Nov 2026',
      role: 'Top committer (22 of 41): the data model, the PostgreSQL scripts, subscription purchases and the revenue report, the index comparison, the Docker setup, the MongoDB seeds and validators, and the whole UI.',
      highlights: [
        'Each piece of data where it fits best: accounts, plans, subscriptions and payments in PostgreSQL with referential integrity; catalog, watchlist and playback in MongoDB with $jsonSchema validators.',
        'With 120,009 payments, an index on the payment date cut access to payments from 17.7 to 1.4 ms and the planner cost from 7,090 to 3,702 (measured with EXPLAIN ANALYZE).',
        'Everything starts with docker compose up: PostgreSQL 18, MongoDB 8, Django, idempotent seeds and a job that closes idle playback sessions every 5 minutes.',
      ],
      bugs: [
        'What stayed slow after the index was the Seq Scan on subscriptions to fetch each payment plan; it did not depend on the measured index, and we documented it.',
      ],
      learned: [
        'Justifying with data why each thing goes in a relational or a document database, and what happens when one of them fails mid-operation.',
      ],
      shots: { ingresos: 'Revenue', planes: 'Plans', catalogo: 'Catalog' },
      shotsNote: 'Screenshots with the project test data.',
    },
    forsaken: {
      name: 'Forsaken Marketplace',
      tagline: 'Second-hand marketplace with a Spring Boot REST API and a React frontend',
      meta: 'Internet Computing 2 · Team of 4 · Oct – Nov 2026',
      role: 'On the backend, the REST CRUD controllers for users, roles, permissions, categories and listings, DTOs with MapStruct, the JWT filter hardening and the service tests. On the frontend, the React app from scratch: components, API client and the transactions page (auction, direct purchase and trade offers).',
      highlights: [
        'REST API with Spring Boot 3 and Spring Security: stateless JWT, roles and permissions, and Swagger docs.',
        'React frontend with Vite, strict ESLint that fails the build, and an in-house component library (table, pagination, modal, alerts).',
        'JUnit 5 and Mockito tests on the service layer, with a team-wide 100% JaCoCo coverage target.',
      ],
      bugs: [
        'Registration assigned the wrong default role and some API errors returned 500 instead of a clear message. I fixed both while hardening the JWT filter.',
      ],
      learned: [
        'Working contract-first: defining DTOs and responses before the frontend consumes them, so both sides can move in parallel.',
      ],
      shots: { catalogo: 'Catalog', detalle: 'Listing', api: 'API' },
      shotsNote: "Team screenshots with the app running locally.",
    },
    zympos: {
      name: 'ZymPOS',
      tagline: 'Point of sale that keeps selling without internet',
      meta: 'Fuzyum Studio · Team of 2 · Oct – Nov 2026',
      role: 'Contributor: 26 of the 41 commits. I reviewed the whole monorepo, wrote the 15-sprint plan and the root CI, and closed the V1 delivery: business hours in the Colombia time zone, synced sales that keep the register time, plans and pricing (also on the landing page, with WhatsApp contact), the Windows installer without a signing key and the Coolify deployment from CI.',
      highlights: [
        'Monorepo with a Laravel 13 + PostgreSQL API, a desktop register in Tauri 2, Rust, Svelte and SQLite, and a React landing page.',
        'The register stores sales in SQLite and syncs with the API through an outbox and a cursor when the connection comes back.',
        'The database stores everything in UTC; the business time zone decides how it is shown and where "today" starts.',
        'V1 shipped with CI green: 1180 Laravel tests, 495 Rust tests and 179 Vitest tests.',
      ],
      bugs: [
        'Replicated sales took the server time instead of the register time, and the deployment healthcheck failed because it did not send the app Host. I fixed both.',
      ],
      learned: [
        'Working by epics (epica/* → develop → main) in a shared repository, with CI as the judge before every merge.',
      ],
      shots: { inicio: 'Home' },
    },
  },
  experience: {
    eyebrow: 'Work',
    title: 'Experience',
    modes: { founder: 'Startup', freelance: 'Freelance', internship: 'Internship', other: 'Other' },
    did: 'What I did',
    learned: 'What I learned',
    build: 'Build',
    items: [
      {
        mode: 'founder',
        logo: 'img/fuzyum.svg',
        role: 'Co-founder and full stack developer',
        org: 'Fuzyum Studio · being incorporated',
        date: 'Oct 2026 – now',
        place: 'Cali · Hybrid',
        did: [
          'I founded a studio for custom software, websites and automation with a partner. Besides coding, I handle the administrative and sales side.',
          'I built most of fuzyum.com (Next.js 16, TypeScript and Tailwind): the rebrand to FUZYUM, the real projects and story, reference pricing, the contact form, the animated hero and the Docker image with Nginx deployed on Coolify, with cookie-free analytics.',
          'On ZymPOS, a point of sale that works offline (Laravel 13 and PostgreSQL API, desktop register on Tauri 2, Rust and Svelte), I closed the V1 delivery: business hours in Colombia’s time zone, synced sales that keep the register’s timestamp, plans and pricing, a Windows installer and deployment from CI.',
          'ZymPOS V1 shipped with CI green: 1,180 Laravel tests, 495 Rust tests and 179 Vitest tests.',
          'Camino Legal is now one of the studio’s products (see Projects above).',
        ],
        build: ['Next.js', 'TypeScript', 'Tailwind', 'Laravel', 'PostgreSQL', 'Tauri', 'Rust', 'Svelte', 'Docker', 'Nginx', 'Coolify'],
        proofs: [
          { label: 'fuzyum.com', url: 'https://fuzyum.com' },
          { label: 'zympos.com', url: 'https://zympos.com' },
        ],
      },
      {
        mode: 'freelance',
        role: 'Freelance software developer',
        org: 'Self-employed',
        date: 'Oct 2026 – now',
        place: 'Cali · On-site and remote',
        did: [
          'I build websites for businesses in Cali with Astro, Vite and GSAP: catalogs with WhatsApp ordering, an “open now” notice, local SEO and Google Business listings. Calipieles is up in Projects. I also built the new website of an air-conditioning company in Cali (Astro, local SEO), not yet published.',
          'I’m developing Sanacta, health records software for clinics (Next.js 16, PostgreSQL 17, Drizzle and Better Auth): signed notes that cannot be altered, a dental chart, documents with QR codes and billing. It is up in Projects.',
          'I’m developing Farallo, a SaaS for gyms (Next.js 16, React 19, PostgreSQL 17, Drizzle and Better Auth): a gym admin panel and a member app with QR check-in that works offline. So far: 124 pull requests through CI, Row Level Security, two-factor authentication and a load test with 15,000 members.',
          'I built Letoca, a multi-tenant field service order system for maintenance companies: technician schedule on mobile, checklists, photos, customer signature and PDF reports, with unit, server and end-to-end tests on GitHub Actions.',
        ],
        learned: [
          'Research the business before designing, and write down assumptions to validate with the client instead of guessing.',
          'Work in branches with pull requests and CI as the judge even when working alone: every change is tested before it reaches main.',
        ],
        build: ['Astro', 'Vite', 'GSAP', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Playwright', 'GitHub Actions'],
        proofs: [
          { label: 'Calipieles', url: 'https://josed235.github.io/calipieles-landing/' },
          { label: 'Website demo for gyms', url: 'https://josed235.github.io/gimnasio-demo/' },
        ],
      },
      {
        mode: 'internship',
        role: 'Web development intern (front-end)',
        org: 'Fundación Algo en Común',
        date: 'Jun – Aug 2026',
        place: 'Cali · Hybrid · Part-time',
        did: [
          "I redesigned, built and kept the foundation's website up to date: its interface and how you move around it.",
          'I set up the pages and built versions for phones, tablets and computers.',
          'I updated the Semana del Guion (Screenwriting Week) page: venues, schedules and attendee management.',
          "On the foundation's main page I updated event schedules, and created and published new events.",
          'When the earthquake hit, I helped build the page to collect donations for the emergency.',
        ],
        learned: [
          'I had never used Wix or Lovable before: that is where I learned to work with them to build and update the sites.',
          'I learned a lot about UX/UI design, especially while redesigning the navigation and adapting the pages to each screen.',
        ],
        build: ['Wix', 'Lovable'],
        proofs: [
          { label: 'Earthquake donations page', url: 'https://www.algoencomun.co/donaciones-emergencia-colombia' },
          { label: 'Internship certificate (Icesi, Talent Center)', url: drive('1pfcbsh0MfMO4yr4ix2FPK6L5xUvIo30m') },
        ],
      },
    ],
    others: {
      role: 'Other jobs',
      org: 'While studying',
      date: '2022 – 2024',
      note: 'Customer service, cash handling and looking after equipment.',
      items: [
        { role: 'Seasonal sales associate', org: 'Calipieles', date: 'Dec – Feb, 2022-23 and 2023-24', note: 'Customer service and cash handling.' },
        { role: 'Lab assistant', org: 'Fablab Cali · Universidad Autónoma de Occidente', date: 'Aug 2022 – Jan 2023', note: 'I helped students and faculty, and looked after the digital fabrication equipment.' },
        { role: 'Administrative assistant', org: 'Center for Academic Excellence · UAO', date: 'Mar – May 2022', note: 'Administrative support and assistance to students and faculty.' },
      ],
    },
  },
  skills: {
    eyebrow: 'Stack',
    title: 'Skills',
    coreTitle: 'The ones I use most',
    coreNote: 'Each one with the projects on this page where I used it.',
    restTitle: 'Other tools',
    hint: 'Tap one to see where I used it. Dashed ones don’t appear in a project here, but they say where I picked them up.',
    usedIn: 'Used in',
    seenIn: 'Seen in',
    trees: {
      backend: 'Backend',
      iot: 'IoT & networking',
      web: 'Web',
      data: 'Data & AI',
      games: 'Games & desktop',
      devops: 'DevOps & quality',
    },
    seen: {
      SQL: 'HackerRank SQL certificates (Basic and Intermediate)',
      Git: 'Every project on this page',
      'Cisco Packet Tracer': 'Intro to Telematics Engineering, ICT Architectures and Infrastructure 1 and 2 courses',
      Django: 'CineConecta, in the Data-Intensive Systems 2 course (Django, PostgreSQL and MongoDB)',
      Unity: 'Beat Potato, at the IEEE CIS Icesi GameHub Game Jam (Oct 2026)',
      'C#': 'Beat Potato, at the IEEE CIS Icesi GameHub Game Jam (Oct 2026)',
      'Node-RED': 'AgroIoT, in the Systems and Communications I course',
      InfluxDB: 'AgroIoT, in the Systems and Communications I course',
      Mosquitto: 'AgroIoT, in the Systems and Communications I course',
      Pandas: 'The DataBridge Hack and AgroIoT',
      Jupyter: 'The DataBridge Hack and AgroIoT',
      Matplotlib: 'AgroIoT, in the Systems and Communications I course',
    },
  },
  team: {
    eyebrow: 'Interests',
    title: 'Off the clock',
    typeLabel: 'Type',
    members: [
      {
        key: 'series',
        name: 'Steven Universe and Adventure Time',
        type: 'Shows',
        text: 'My favorite shows. The colors of this page come from them: dark mode is Beach City at night and light mode is Ooo by day. Try the sun and moon button: the doodles in the margins change too.',
      },
      { key: 'musica', name: 'Rock, pop and urbano', type: 'Music', text: 'My Chemical Romance, Billie Eilish, Bad Bunny and Feid.' },
      { key: 'cancha', name: 'Basketball', type: 'Court', text: 'With friends.' },
      { key: 'gym', name: 'Gym', type: 'Strength' },
    ],
  },
  certs: {
    eyebrow: 'Verifiable',
    title: 'Certifications',
    verify: 'Verify',
    view: 'View certificate',
    noLink: 'No public link',
    credId: 'ID',
    issuers: [
      {
        issuer: 'HackerRank',
        mark: 'HR',
        items: [
          { name: 'SQL (Intermediate)', date: 'Oct 2026', skills: ['SQL'], credId: 'dda3926c5f05', url: hackerRank('dda3926c5f05') },
          { name: 'Java (Basic)', date: 'Oct 2026', skills: ['Java'], credId: 'df71be511dda', url: hackerRank('df71be511dda') },
          { name: 'Python (Basic)', date: 'Oct 2026', skills: ['Python'], credId: '350d36f89345', url: hackerRank('350d36f89345') },
          { name: 'SQL (Basic)', date: 'Oct 2026', skills: ['SQL', 'PostgreSQL'], credId: '7df411b95865', url: hackerRank('7df411b95865') },
        ],
      },
      {
        issuer: 'MathWorks',
        mark: 'MW',
        items: [{ name: 'Telecommunications Onramp', date: 'Sep 2026', skills: ['MATLAB', 'Python'] }],
      },
    ],
  },
  about: {
    eyebrow: 'From 2021 to today',
    title: 'Education & community',
    now: "I'm here · 7th semester",
    expected: 'exp.',
    kinds: { study: 'Degree', community: 'Community', course: 'Course' },
    items: {
      utp: { name: 'Programming Fundamentals', org: 'Universidad Tecnológica de Pereira', date: '2021' },
      icesi: { name: 'Systems Engineering + Telematics Engineering', org: 'Universidad Icesi · both at once', date: '2024 – present · 7th semester' },
      ieee: { name: 'IEEE · Icesi Student Branch', date: 'Since 2024' },
      comsoc: { name: 'IEEE ComSoc Icesi', date: 'Since 2025' },
      astro: { name: 'Icesi Astrobiology Research Group', date: 'Since 2025' },
      bootcamp: { name: 'Automation Bootcamp', org: 'Comfandi & Universidad Icesi', date: 'Jul 2026', note: 'Automation Anywhere, cybersecurity and Lean' },
    },
    marks: {
      rnr25: 'IEEE National Student Branch Meeting 2025 (Sep)',
      rnr26: 'IEEE National Student Branch Meeting 2026 (Sep): I represented the branch, which took home these awards:',
    },
    awards: {
      rnr26: [
        { place: '1st', name: 'Best Event of the Year (Test Lab 2026)' },
        { place: '2nd', name: 'Exemplary Branch of the Year' },
        { place: '2nd', name: 'Best Student Branch Website' },
        { place: '2nd', name: 'Legendary Collaboration' },
        { place: '3rd', name: 'Best Chapter Website (WIE Icesi)' },
        { place: '3rd', name: 'Best Non-Technical Photo' },
      ],
    },
    certificate: 'Certificate',
    languages: 'Spanish (native) · English B1',
  },
  contact: {
    eyebrow: 'Contact',
    title: "That's all for this patch",
    text: "I'm looking for my first junior role in full stack, backend, networking or data. I'm based in Cali and can work on-site, hybrid or remote. Drop me a line and I'll get back to you soon.",
    rows: { email: 'Email', whatsapp: 'WhatsApp', linkedin: 'LinkedIn', github: 'GitHub', web: 'Websites', cv: 'CV (1 page)' },
    web: 'For small businesses: see the gym demo',
    cvRoles: { fullstack: 'Full stack', redes: 'Networking, telecom & IoT', datos: 'Data' },
    copy: 'Copy email',
    copied: 'Copied!',
  },
  footer: 'Designed and built by Jose David Rodríguez Pinilla',
  footerNote: 'Made in Cali',
  ui: { theme: 'Toggle theme', lang: 'Cambiar a español', menu: 'Menu', prev: 'Previous', next: 'Next', zoom: 'Enlarge screenshot', close: 'Close' },
  palette: {
    open: 'Open commands (Ctrl+K)',
    placeholder: 'Type a section or a command…',
    empty: 'No commands match that.',
    go: 'Go to',
    copyEmail: 'Copy email',
    cv: 'Download CV',
    hint: '↑ ↓ to move · Enter to pick · Esc to close',
  },
}

export const content = { es, en }
export { projectsMeta }
