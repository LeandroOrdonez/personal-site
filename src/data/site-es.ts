import { site, projects, notes } from "./site";

export const siteEs = {
  ...site,
  location: "Gent, Bélgica",
  description: "Leandro Ordóñez Ante, Full Stack Data Scientist en Realo (Immoweb), Gent, Bélgica. Creo pipelines de datos de anuncios del mercado inmobiliario belga.",
  hero: "Haciendo que los datos cobren sentido.",
  intro: "Construyo sistemas que convierten datos complejos en algo que las personas pueden usar.",
  biography: "Soy Leandro, Full Stack Data Scientist con curiosidad de investigador. Conecto pipelines de datos, aprendizaje automático y software útil.",
  journey: "Desde cofundar BitBang Company en Latinoamérica hasta hacer un doctorado en el IDLab de la Universidad de Gante, me ha guiado la misma pregunta: ¿cómo pasar de los datos a la comprensión más rápido?",
  current: "Trabajo en Realo (Immoweb), en Gent, Bélgica, creando pipelines que recopilan datos de anuncios del mercado inmobiliario belga.",
};

const projectTranslations = {
  explora: {
    category: "Sistemas distribuidos · Investigación",
    summary: "Explorar datos multidimensionales al ritmo de una pregunta.",
    description: "Consultas interactivas sobre datos multidimensionales en ciudades inteligentes, desarrolladas durante mi investigación doctoral en la Universidad de Gante.",
    stack: ["Kafka Streams", "Sistemas distribuidos", "Visualización de datos"],
    linkLabel: "Leer el artículo científico",
    sections: [
      {
        title: "La pregunta",
        text: "Explorar los datos de una ciudad implica recorrer ubicaciones, intervalos de tiempo y mediciones. En grandes conjuntos de datos históricos y en tiempo real, esas interacciones pueden convertirse en consultas costosas. La investigación estudia cómo mantener la exploración interactiva a medida que crecen los datos.",
      },
      {
        title: "Seguir la exploración",
        text: "EXPLORA estudia los patrones de acceso a datos que hay detrás de las acciones exploratorias. En lugar de tratar cada solicitud de forma aislada, el sistema usa esos patrones para orientar el procesamiento y el acceso a los datos multidimensionales.",
      },
      {
        title: "Una perspectiva distribuida",
        text: "El trabajo conecta el procesamiento de flujos, los datos multidimensionales y la visualización interactiva. Forma parte de mi investigación sobre vistas guiadas por la carga de trabajo, transformación dinámica de datos y distribución del cómputo entre cliente y servidor.",
      },
      {
        title: "El trabajo publicado",
        text: "La investigación se publicó en Sensors en 2020, volumen 20, artículo 2737. El artículo presenta el diseño y la evaluación del sistema. Esta página es una introducción breve, no un sustituto de los resultados experimentales.",
      },
    ],
  },
  myfinance: {
    category: "Proyecto personal · Ingeniería full stack",
    summary: "Menos rutinas con hojas de cálculo. Más claridad sobre adónde va el dinero.",
    description: "Un panel financiero privado y autoalojado que convierte exportaciones bancarias inconsistentes en vistas útiles de las finanzas cotidianas.",
    stack: ["Python", "FastAPI", "React", "SQLite", "Pandas"],
    linkLabel: "Ver el código fuente",
    writeup: { href: "/ideas/my-finance", label: "Leer el artículo original completo de MyFinance" },
    sections: [
      {
        title: "Una frustración cotidiana",
        text: "Las exportaciones bancarias tienen encabezados inconsistentes, comas decimales y particularidades regionales. Quería una herramienta local que pudiera importar archivos CSV desordenados y ofrecer vistas útiles para decidir, sin repetir cada mes la limpieza manual de una hoja de cálculo.",
      },
      {
        title: "Privacidad desde el diseño",
        text: "MyFinance es una aplicación FastAPI y React pensada para Docker, con SQLite como base de datos. Parsers específicos procesan las exportaciones de ING y KBC; Pandas se encarga de la transformación. Los datos se quedan en mi propio equipo.",
      },
      {
        title: "Aprender de las correcciones",
        text: "Las sugerencias de categorías usan embeddings de texto y vecinos más cercanos. Las correcciones confirmadas alimentan el índice de sugerencias y mejoran las siguientes sin un reentrenamiento pesado. El análisis incluye tendencias de gasto, proyecciones con controles y detección de anomalías.",
      },
      {
        title: "Lo que quedó funcionando",
        text: "La funcionalidad principal ya estaba desplegada cuando escribí el artículo de septiembre de 2025. El proyecto también puso a prueba un flujo de desarrollo disciplinado con ayuda de IA: funcionalidades pequeñas, contexto compartido del proyecto, pruebas explícitas y patrones sencillos que resisten la refactorización.",
      },
    ],
  },
  plotlines: {
    category: "Proyecto personal · Ingeniería full stack",
    summary: "Palabras con significado adentro. Arte geométrico afuera.",
    description: "Una pequeña tienda que convierte textos significativos en arte geométrico determinista, impreso en pósters, libretas y bolsas de tela.",
    stack: ["Next.js", "TypeScript", "Stripe", "Printful", "Cloudflare R2"],
    linkLabel: "Visitar plotlines.art",
    sections: [
      {
        title: "Las palabras como datos",
        text: "Las personas llegan con un texto que ya significa algo: votos, un poema, una carta, un pasaje de su propia escritura. Plotlines analiza ese texto — número de palabras, estructura de las oraciones, sentimiento, riqueza del vocabulario, puntuación — y convierte esas medidas en la composición de una pieza de arte geométrico.",
      },
      {
        title: "Determinista, no generado",
        text: "La pieza no se genera con IA ni parte de plantillas. El mismo texto siempre produce la misma obra en el estilo elegido — Mondrian, Bauhaus, Minimalista o Shan Shui, un paisaje procedimental de tinta china adaptado de {Shan, Shui}* de Ling Dong Huang — cada uno con sus propias paletas de color curadas. El algoritmo, no un modelo, es el autor.",
      },
      {
        title: "Lo que ves es lo que llega",
        text: "La vista previa en pantalla es el producto que se vende. El navegador dibuja la pieza como SVG; al pagar, la misma obra se rasteriza en el servidor a un PNG de alta resolución listo para imprenta, se guarda en Cloudflare R2 y se envía a Printful para su impresión bajo demanda. Stripe procesa el pago y Resend envía la confirmación del pedido.",
      },
      {
        title: "Lo que quedó funcionando",
        text: "Plotlines está en línea en plotlines.art: pega un texto, elige un estilo y una paleta, genera la pieza y pide un póster enmarcado, una libreta de tapa dura o una bolsa de tela. Todo el flujo está pensado para ocurrir en una sola visita.",
      },
    ],
  },
};

export const projectsEs = projects.map((project) => ({ ...project, ...projectTranslations[project.slug] }));

const noteTranslations = [
  { title: "MyFinance: un panel de finanzas personales autoalojado", date: "21 de septiembre de 2025", tag: "Desarrollo en público" },
  { title: "Consultas interactivas de datos espaciotemporales con Kafka Streams", date: "5 de abril de 2020", tag: "Ingeniería de datos" },
  { title: "Generador de datos de sensores simulados", date: "1 de abril de 2020", tag: "Herramientas de desarrollo" },
  { title: "Procedimientos habituales y resolución de problemas", date: "11 de noviembre de 2019", tag: "Notas de trabajo" },
  { title: "Agregación continua en Kafka Streams", date: "17 de octubre de 2019", tag: "Procesamiento de flujos" },
];

export const notesEs = notes.map((note, index) => ({ ...note, ...noteTranslations[index] }));
