import { articleSource } from "./archive-translation";

const source = articleSource("my-finance");
export const myFinanceEs = {
  title: "MyFinance: un panel de finanzas personales autoalojado",
  description: "Por qué construí MyFinance, cómo funciona su arquitectura con FastAPI y React y qué aprendí al desarrollar con ayuda de IA.",
  html: `<div>
<p>Quería una herramienta de finanzas personales rápida, local y práctica. Algo que importara archivos CSV bancarios desordenados, aprendiera de mis correcciones y me ofreciera vistas útiles para decidir, sin la rutina mensual de las hojas de cálculo. Así nació MyFinance: una aplicación FastAPI + React pensada para Docker, que interpreta datos bancarios, categoriza transacciones y muestra tendencias útiles. Todo de forma privada, en mi propio equipo.</p>
<h2 id="tldr">En pocas palabras</h2>
<ul>
<li><strong>Problema</strong>: las hojas de cálculo no escalan bien con exportaciones bancarias inconsistentes y limpieza manual.</li>
<li><strong>Solución</strong>: un panel autoalojado que importa archivos CSV, aprende categorías y visualiza tendencias.</li>
<li><strong>Tecnologías</strong>: React + Tailwind, FastAPI + SQLAlchemy, SQLite, Pandas y aprendizaje automático ligero.</li>
<li><strong>El papel de la IA</strong>: usé Windsurf con Claude 3.7/4 para acelerar los borradores y un flujo de trabajo ligero con IA para reducir regresiones.</li>
<li><strong>El flujo de trabajo</strong>: una conversación por funcionalidad, actualizar el CHANGELOG en puntos estables, iniciar las conversaciones con README + CHANGELOG para compartir contexto y reiniciar con una instrucción inicial más precisa en vez de entrar en un ciclo interminable de arreglos y fallos.</li>
<li><strong>Motivación</strong>: un espacio para mejorar mis habilidades de desarrollo full stack e ingeniería de datos, con la IA como acelerador.</li>
<li><strong>Estado</strong>: funcionalidad principal desplegada. Próximos pasos: presupuestos, objetivos financieros, reconocimiento flexible de encabezados CSV e identificación automática de pagos recurrentes.</li>
</ul>
<h2 id="quick-demo">Demostración rápida</h2>
${source.figure(0, "MyFinance en acción. El código está disponible en GitHub.")}
<h2 id="1-why-i-built-it">1. Por qué lo construí</h2>
<p>Las hojas de cálculo funcionan hasta que hay que lidiar con:</p>
<ul><li>Encabezados distintos entre bancos</li><li>Comas decimales, delimitadores y particularidades regionales</li><li>Repetir la misma categorización cada mes</li><li>Gráficos que exigen malabares con tablas dinámicas</li></ul>
<p>Quería «cargar un CSV → obtener información» sin sacrificar la privacidad.</p>
<h3>Objetivos de práctica deliberada</h3>
<ul>
<li><strong>Hábitos full stack</strong>: APIs tipadas, pruebas y refactorización, desarrollo con Docker y compilaciones predecibles.</li>
<li><strong>Ingeniería de datos</strong>: interpretación robusta de CSV de ING y KBC, manejo de formatos regionales y decimales, importaciones idempotentes y agregación en segundo plano.</li>
<li><strong>Modelado y análisis</strong>: estadísticas resistentes a valores atípicos mediante winsorización, métricas de salud financiera y límites de proyección que relacionan los gastos con los ingresos.</li>
<li><strong>Aprendizaje automático en el producto</strong>: sugerencias de categorías basadas en recuperación, con un ciclo de retroalimentación en lugar de reentrenamientos pesados.</li>
<li><strong>La IA como acelerador</strong>: Windsurf + Claude para código repetitivo y exploraciones de diseño; incorporar solo patrones que superen las pruebas y las comprobaciones de simplicidad.</li>
</ul>
<h2 id="2-what-it-does">2. Qué hace</h2>
<p>MyFinance sigue tres principios sencillos:</p>
<ol><li><strong>Entrada de datos</strong>: importar archivos CSV sin procesar. Hay soporte para ING y KBC; se pueden añadir otros bancos con un parser pequeño.</li><li><strong>Una capa de inteligencia</strong>: la categorización automática mejora con cada corrección confirmada.</li><li><strong>Información útil</strong>: paneles que responden en segundos a «¿adónde fue mi dinero?».</li></ol>
<h2 id="3-architecture-in-10-seconds">3. La arquitectura en diez segundos</h2>
${source.figure(1, "Arquitectura de MyFinance")}
<ul><li><strong>React + Tailwind</strong>: componentes de interfaz rápidos de construir y poco CSS adicional.</li><li><strong>FastAPI</strong>: anotaciones de tipo, ejecución asíncrona y documentación automática.</li><li><strong>SQLite</strong>: sin configuración, con persistencia mediante un volumen de Docker.</li><li><strong>Pandas</strong>: transformación de los archivos CSV.</li><li><strong>Aprendizaje automático ligero</strong>: embeddings de texto + k-NN para sugerir categorías.</li></ul>
<p>Un solo <code>docker-compose up -d</code> inicia la interfaz (:3000) y la API (:8000).</p>
<h2 id="4-feature-highlights">4. Funcionalidades principales</h2>
<ul><li><strong>Importación de transacciones</strong> con tolerancia a encabezados y formatos regionales.</li><li><strong>Sugerencias de categorías</strong> que aprenden de tus correcciones.</li><li><strong>Análisis</strong>: tendencias mensuales, gastos esenciales frente a discrecionales, desglose por categoría, indicadores de salud financiera (tasa de ahorro, fondo de emergencia, tasa de inversión, etc.) y proyecciones con límites realistas.</li><li><strong>Proyecciones</strong>: usan patrones históricos con estadísticas resistentes a valores atípicos. Un control de realismo limita los gastos según la relación histórica entre gastos e ingresos, con un techo máximo, para evitar un crecimiento compuesto descontrolado.</li><li><strong>Detección de anomalías</strong>: señala valores atípicos estadísticos y de comportamiento para revisar transacciones inusuales.</li></ul>
<h2 id="5-category-suggestions-light-ml">5. Sugerencias de categorías con aprendizaje automático ligero</h2>
<p>Un enfoque pragmático: aprender de las confirmaciones anteriores y sugerir categorías para nuevas transacciones similares. Cada confirmación mejora un poco las sugerencias futuras, sin ciclos de reentrenamiento costosos.</p>
<h2 id="6-challenges-and-fixes">6. Dificultades y soluciones</h2>
<ul><li><strong>Variabilidad de los CSV bancarios</strong>: detección estricta de encabezados con parsers explícitos para cada banco, ING y KBC; se amplía añadiendo parsers.</li><li><strong>Comas decimales</strong>: normalizar únicamente las columnas numéricas antes de interpretarlas.</li><li><strong>Cargas asíncronas</strong>: transferir a un archivo temporal con un límite de 5 MB; el procesamiento ocurre dentro del manejador de la solicitud.</li><li><strong>Arranque en frío</strong>: las transacciones recién importadas con categoría asignada se insertan o actualizan en el índice de sugerencias.</li><li><strong>Estado de la interfaz</strong>: un único hook <code>useTransactions()</code> gestiona las consultas y el estado local, sin caché de react-query.</li></ul>
<h2 id="7-ai-workflow-from-vibe-coding-to-reliable-shipping">7. Flujo de trabajo con IA: del vibe coding a entregas fiables</h2>
<p>Al principio, el «vibe coding» permitía añadir funcionalidades rápidamente, pero a veces una nueva rompía otra anterior sin que se notara. Para mantener la velocidad y reducir regresiones, adopté un flujo de trabajo ligero:</p>
<ol><li>Iniciar una conversación separada por cada funcionalidad importante.</li><li>Mantener un CHANGELOG y pedir al modelo que lo actualice cuando una funcionalidad alcance un estado estable.</li><li>Iniciar cada conversación con el README del repositorio y el CHANGELOG más reciente para compartir contexto y restricciones.</li><li>Cuando la calidad se desvíe, reiniciar con una instrucción inicial más precisa en lugar de arrastrar un ciclo de arreglar, romper y volver a arreglar.</li></ol>
<p>Seguí usando IA para avanzar más rápido: borradores de CRUD, tipos de TypeScript, estructuras de interfaz y alternativas de diseño. Pero solo incorporé lo que superó las comprobaciones de simplicidad, los controles y las pruebas. Esta combinación de contexto claro, reinicios limpios y ciclos cortos de retroalimentación mantuvo el progreso sin sacrificar fiabilidad.</p>
<h2 id="8-want-the-internals">8. ¿Quieres conocer los detalles?</h2>
<p>Si te interesan los detalles internos, como parsers, detección y persistencia, el README del repositorio explica la arquitectura y sus controles. El CHANGELOG registra las mejoras incrementales y las decisiones de diseño.</p>
<h2 id="9-lessons-learned">9. Lecciones aprendidas</h2>
<ul><li><strong>La velocidad con IA necesita estructura</strong>: conversaciones separadas por funcionalidad, contexto con <code>README.md</code> + <code>CHANGELOG.md</code> y reinicios con instrucciones más precisas cuando aparezcan desviaciones.</li><li><strong>El contexto importa más que los trucos de prompting</strong>: mantener la documentación al día mejoró la calidad de la primera respuesta más que las instrucciones largas.</li><li><strong>Ser explícito desde el principio</strong>: los parsers CSV estrictos por banco evitaron interpretaciones incorrectas silenciosas.</li><li><strong>Los controles compensan su esfuerzo</strong>: los límites de carga, las comprobaciones de duplicados y los topes de proyección evitaron problemas con los casos extremos.</li><li><strong>Aprender de forma incremental</strong>: embeddings sencillos e inserciones o actualizaciones, incluidas las ediciones manuales, mejoraron las sugerencias más rápido que modelos más pesados a esta escala.</li></ul>
<h2 id="10-roadmap">10. Próximos pasos</h2>
<ul><li>Presupuestos por categoría</li><li>Seguimiento de objetivos financieros</li><li>Reconocimiento flexible de encabezados CSV</li><li>Detección de cargos recurrentes</li><li>Soporte para varias monedas</li><li>¿Aplicación de escritorio?</li><li>¿Aplicación móvil?</li></ul>
<h2 id="11-wrapping-up">11. Para terminar</h2>
<p>MyFinance convirtió el cansancio con las hojas de cálculo en un proyecto personal práctico y en un espacio para mejorar mis habilidades de desarrollo de software e ingeniería de datos con la IA como acelerador.</p>
<p>El código está en <a href="https://github.com/LeandroOrdonez/myfinance">github.com/LeandroOrdonez/myfinance</a>. Las ideas y los pull requests son bienvenidos. Si estás explorando cómo incorporar IA a tu flujo de trabajo, me encantará intercambiar experiencias.</p>
<p>Leandro Ordóñez · Septiembre de 2025</p>
</div>`,
};
