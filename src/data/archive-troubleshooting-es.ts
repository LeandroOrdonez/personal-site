import { articleSource, englishArchive } from "./archive-translation";

const sections: { title: string; level?: number; links: string[] }[] = [
  { title: "Angular", links: [
    "Recargar la ruta actual en Angular 5 / Angular 6 al usar el botón de retroceso del navegador",
    "Ejemplo de tabla de Angular Material con ordenación, selección y filtros",
    "Ejemplo de casillas de verificación y formularios de Angular Material",
    "Cómo impedir que los robots rastreen una aplicación Angular",
    "ng-number-picker",
  ] },
  { title: "Desarrollo en Python y análisis de datos", links: [
    "Matplotlib: guardar imágenes de alta calidad en EPS o PDF",
    "Matplotlib: evitar que las etiquetas de los gráficos se recorten al guardarlos",
    "Matplotlib: colocar la leyenda fuera del gráfico",
    "Matplotlib: invertir el orden de la leyenda",
    "Matplotlib: leer datos y representarlos con varios marcadores",
    "Matplotlib en Jupyter: comparación de métodos y consejos sobre %matplotlib",
    "python re: grupos sin captura",
    "pip 10 y apt: evitar errores «Cannot uninstall X» con paquetes distutils",
    "scipy y scikit-learn: calcular el coeficiente de silueta de fcluster",
    "pandas: leer un CSV grande por bloques",
    "pandas: operaciones paralelas sobre un DataFrame",
    "pandas: selección aleatoria por grupo",
    "folium: capas de mapas",
    "folium: galería de ejemplos",
    "folium: agrupación de marcadores",
    "GeoPandas: etiquetar polígonos, ver la segunda respuesta",
    "GeoPandas: comprobar solapamientos y huecos entre polígonos",
    "GeoPandas: índices espaciales R-tree en Python, rectángulos envolventes frente a polígonos exactos",
    "GeoPandas: análisis del vecino más cercano, del punto al polígono",
    "ipyleaflet: obtener coordenadas de los dibujos del mapa",
    "Jupyter: consultar el código fuente de un módulo",
    "Geoalchemy2: consultar todos los usuarios dentro de una distancia en metros",
    "pandas: normalizar JSON semiestructurado en una tabla plana",
    "Transmitir datos de Postgres a Python",
    "Crear una cuadrícula basada en geohashes",
    "Distancias entre series temporales: alineamiento temporal dinámico (DTW)",
    "Ejecutar Flask en producción con Docker",
    "Construir una API RESTful con Flask mediante desarrollo guiado por pruebas",
  ] },
  { title: "Docker y Kubernetes", links: [
    "Construir una aplicación Node.js con Docker",
    "Iniciar una shell en un contenedor Docker Alpine",
    "Compartir datos entre contenedores Docker",
    "Docker Compose para ciencia de datos: Jupyter + PostgreSQL",
    "kubectl: descargar una imagen Docker de un repositorio privado",
    "Ejecutar PostgreSQL con Docker Compose y un volumen persistente",
    "Ejecutar varios comandos con docker-compose",
    "Construir y publicar imágenes Docker automáticamente con GitLab CI",
    "k8s: descargar una imagen de un registro privado",
    "k8s: configurar almacenamiento con volúmenes persistentes",
    "Kubernetes y juju: paquete Kubernetes Core",
    "Kubernetes y juju: reiniciar manualmente los servicios del paquete",
    "Kubernetes: resolver un namespace cuya eliminación queda bloqueada en Terminating",
    "Construir y publicar imágenes Docker con Maven",
  ] },
  { title: "Git", links: ["Eliminar un submódulo"] },
  { title: "Hadoop", links: [] },
  { title: "Retirar datanodes de Hadoop", level: 3, links: [
    "Retirar nodos esclavos: IBM Knowledge Center",
    "Retirar DataNodes desde la línea de comandos: Cloudera",
  ] },
  { title: "Resolver conexiones entre el namenode y los datanodes", level: 3, links: ["Connection Refused: conexión rechazada"] },
  { title: "Java", links: [
    "Maven: acceder a recursos y archivos de propiedades dentro de un JAR al ejecutarlo",
    "Jetty, REST y CORS: integrar un servidor Jetty con Jersey como contenedor RESTful con CORS",
  ] },
  { title: "Kafka", links: [
    "Kafka Streams: calcular un promedio con ventanas",
    "Kafka Streams: escribir una aplicación",
    "KSQL: ksql-python, un cliente Python para la API REST de KSQL",
  ] },
  { title: "LaTeX", links: ["Llaves grandes para especificar valores de variables según condiciones"] },
  { title: "PostgreSQL", links: [
    "CREATE STATISTICS: una funcionalidad poco conocida de Postgres 10",
    "Visualizador de Explain de PostgreSQL",
    "The Internals of PostgreSQL: capítulo 3, procesamiento de consultas; sección 3.2.2.2 sobre coste de ejecución y selectividad",
    "Agrupar por hora un campo timestamp con date_trunc",
    "Actualizar otra tabla con un trigger de inserción en PostgreSQL",
  ] },
  { title: "Spark", links: [
    "Por qué más memoria de ejecutor no implica un mejor rendimiento",
    "La opción spark.sql.autoBroadcastJoinThreshold en SparkSQL",
    "Shuffle Hash Join y Sort Merge Join en Apache Spark",
    "Broadcast Hash Join en Apache Spark",
    "Entender Apache Spark sobre YARN",
    "PySpark: separar varias columnas de arrays en filas mediante explode",
    "Convertir una cadena separada por comas en un array en un DataFrame de PySpark",
  ] },
  { title: "Ubuntu", links: ["Añadir espacio swap en Ubuntu 18.04", "Desactivar el montaje automático"] },
];

const source = englishArchive["ideas/common-procedures-and-troubleshooting"].html;
const links = source.match(/<a\b[^>]*>[\s\S]*?<\/a>/g)!.slice(3);
if (sections.reduce((sum, section) => sum + section.links.length, 0) !== links.length) {
  throw new Error("Troubleshooting translation does not match the source links");
}
let index = 0;
export const troubleshootingEs = {
  title: "Procedimientos habituales y resolución de problemas",
  description: "Una colección de referencias prácticas para Python, análisis de datos, Docker, Kubernetes, Kafka, Spark y otras herramientas de desarrollo.",
  html: `<div>
${articleSource("common-procedures-and-troubleshooting").figure(0, 'Foto de <a href="https://unsplash.com/@lievemax">Lieve Ransijn</a> en <a href="https://unsplash.com/photos/FsJ_vzp_NI4">Unsplash</a>')}
<p>Esta es una selección de referencias que me han resultado útiles durante largas sesiones de programación, buena parte de las cuales todavía dedico a <a href="https://www.techopedia.com/definition/15511/yak-shaving">resolver tareas secundarias</a> del código de otras personas.</p>
${sections.map((section) => `<h${section.level || 2}>${section.title}</h${section.level || 2}>${section.links.length ? `<ul>${section.links.map((label) => `<li>${links[index++].replace(/(<a\b[^>]*>)[\s\S]*(<\/a>)/, (_, open, close) => `${open}${label}${close}`)}</li>`).join("")}</ul>` : ""}`).join("\n")}
</div>`,
};
