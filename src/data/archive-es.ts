import { articleSource, type ArchiveEntry } from "./archive-translation";
import { myFinanceEs } from "./archive-myfinance-es";
import { troubleshootingEs } from "./archive-troubleshooting-es";

const querying = articleSource("interactive-querying-kafka-streams");
const sensor = articleSource("mocking-sensor-data-generator");
const aggregation = articleSource("continuous-aggregation-kafka-streams");
const gist = "https://gist.github.com/LeandroOrdonez/aadca09b9aaa41a3b61c41796f3581d1";
const listing = (n: number) => `<p><a href="${gist}">Fragmento de código ${n} en GitHub Gist</a></p>`;

export const archiveEs: Record<string, ArchiveEntry> = {
  "ideas/my-finance": myFinanceEs,
  "ideas/common-procedures-and-troubleshooting": troubleshootingEs,
  "ideas/interactive-querying-kafka-streams": {
    title: "Consultas interactivas de datos espaciotemporales con Kafka Streams",
    description: "Un pipeline de Kafka Streams para consultar resúmenes continuos de datos de sensores por ubicación y tiempo.",
    html: `<div>
${querying.figure(0, 'Pipeline de datos de <a href="https://xkcd.com/2054/">xkcd.com</a>')}
<p>En un <a href="/es-co/ideas/continuous-aggregation-kafka-streams/">artículo anterior</a> exploramos un método para realizar agregación continua de un flujo de lecturas de sensores con la DSL de Kafka Streams. Esta vez quiero compartir <a href="https://github.com/LeandroOrdonez/kafka-streams-pipeline"><code>kafka-streams-pipeline</code></a>, una aplicación de Kafka Streams que aprovecha ese método y define un pipeline completo de procesamiento de flujos. Permite consultar los resúmenes continuos almacenados en una <code>KTable</code> materializada e incorporar al análisis las dimensiones espacial y temporal de los datos de sensores. Para entender cómo funciona, volvamos al topic <code>temperature-readings</code> del artículo anterior, donde se publican las mediciones de temperatura de varios sensores. Este es un extracto de las mediciones registradas:</p>
<p><a href="https://gist.github.com/LeandroOrdonez/04eb02301d15f9af942cf76faa9e99c3">Fragmento de código 4 en GitHub Gist</a></p>
<p>Cada objeto JSON de la lista representa una lectura de temperatura de un sensor. Los campos <code>timestamp</code> y <code>geohash</code> contienen el momento y la ubicación de cada medición. El geohashing es un mecanismo de codificación creado por Gustavo Niemeyer en 2008: reduce un par bidimensional de longitud y latitud a una cadena alfanumérica en base32, donde cada carácter añade precisión. Por ejemplo, <code>u155mz82dv33</code> corresponde al par de longitud y latitud <code>(4.47189873, 51.23760204)</code>. La idea es permitir consultas interactivas de baja latencia para tareas habituales de análisis visual exploratorio sobre los datos espaciotemporales de <code>temperature-readings</code>. Para ello aprovechamos propiedades de los geohashes como su estructura jerárquica, que subdivide recursivamente cada área geográfica en 32 celdas por nivel o carácter<sup><a href="#fn:1" id="fnref:1">1</a></sup>, como muestra el diagrama.</p>
${querying.figure(1, 'Geohashes de <a href="https://www.movable-type.co.uk/scripts/geohash.html">Movable Type Scripts</a>')}
<p>Al truncar el <code>geohash</code> de cada lectura a un número de caracteres, podemos definir una cuadrícula que particione los datos de temperatura en la dimensión espacial y realizar agregación continua en cada partición. El mismo principio se aplica a la dimensión temporal: truncar el <code>timestamp</code> a una unidad de tiempo organiza los datos en intervalos de duración fija, por ejemplo, de un minuto, una hora o un día.</p>
<p>La aplicación atiende dos tipos de consultas: (1) <strong>consultas históricas</strong>, que muestran cómo ha evolucionado la temperatura en una región geográfica durante un periodo; y (2) <strong>consultas instantáneas</strong>, que ofrecen una vista de la temperatura en un momento específico.</p>
${querying.figure(2, "Consultas históricas e instantáneas")}
<p>El siguiente esquema muestra la estructura del pipeline de procesamiento de flujos que constituye el núcleo de la aplicación.</p>
${querying.figure(3, "Pipeline de procesamiento de flujos para consultas interactivas con Kafka Streams")}
<p>Es posible desplegar varios procesadores de flujos. Cada uno aloja una instancia del almacén de estado que conserva una parte del estado global de la aplicación. En esta configuración distribuida, las consultas se resuelven combinando los resultados de cada procesador:</p>
${querying.figure(4, "Resolución distribuida de consultas")}
<p>El código fuente está disponible en <a href="https://github.com/LeandroOrdonez/kafka-streams-pipeline">GitHub</a>. Puedes desplegar el pipeline completo en tu equipo con Docker, incluida la aplicación que genera temperaturas sintéticas y que describo en una <a href="/es-co/ideas/mocking-sensor-data-generator/">nota reciente</a>. Clona el repositorio y sigue las instrucciones de <code>README.md</code>. ¡Espero que te resulte útil!</p>
<ol><li id="fn:1"><a href="https://www.movable-type.co.uk/scripts/geohash.html">Aquí</a> puedes encontrar una explicación más detallada de los geohashes. <a href="#fnref:1" aria-label="Volver a la referencia">↩</a></li></ol>
</div>`,
  },
  "ideas/mocking-sensor-data-generator": {
    title: "Generador de datos de sensores simulados",
    description: "Cómo generar lecturas sintéticas de temperatura geolocalizada y publicarlas en Kafka mediante Docker.",
    html: `<div>
${sensor.figure(0, 'Foto de <a href="https://unsplash.com/@terminath0r">Thor Alvis</a> en <a href="https://unsplash.com/photos/dWwZBcjw3GE">Unsplash</a>')}
<p>Si necesitas datos de ejemplo para empezar un proyecto de datos o probar ideas e implementaciones, puede resultarte útil la configuración de Docker de <a href="https://github.com/LeandroOrdonez/temp-readings-gen/">este repositorio</a>. Permite generar lecturas sintéticas de temperatura geolocalizada y publicar cada registro en un topic de Kafka. Las lecturas generadas siguen este formato:</p>
${sensor.code(0)}
<h2 id="usage">Uso</h2>
<p>El script generador requiere al menos una instancia de Kafka y Zookeeper en ejecución. También proporcionamos un archivo <code>docker-compose</code> para desplegar un entorno Kafka de pruebas en tu equipo, basado en <a href="https://github.com/wurstmeister/kafka-docker/blob/master/docker-compose-single-broker.yml">kafka-docker de wurstmeister</a>. Para usarlo, ejecuta:</p>
${sensor.code(1)}
<p>Una vez iniciado el entorno, puedes lanzar el contenedor Docker que ejecuta el generador y, opcionalmente, especificar variables de entorno. Por ejemplo, el área delimitadora (<code>BBOX</code>) donde se ubicarán las lecturas de temperatura, como una secuencia de coordenadas separadas por comas: <code>&lt;north&gt;,&lt;west&gt;,&lt;south&gt;,&lt;east&gt;</code>. También puedes indicar una temperatura de referencia (<code>AVG_TEMP</code>), en grados Celsius, alrededor de la cual oscilarán las lecturas:</p>
${sensor.code(2)}
<p>Si ya tienes una instalación de Kafka en ejecución, omite el argumento <code>--network="host"</code> y asigna la URL o las URLs correspondientes a la variable de entorno <code>KAFKA_BROKER</code>.</p>
<p>Ahora deberías poder consumir las lecturas publicadas en el topic <code>temperature-readings</code>. Para comprobarlo, accede al contenedor Docker de Kafka, o usa <code>ssh</code> para entrar al broker de tu instalación existente, y ejecuta:</p>
${sensor.code(3)}
<p>Este gráfico muestra una serie temporal de los valores típicos generados durante un día:</p>
${sensor.figure(1, "Serie temporal de los valores de temperatura generados")}
<p>Ya tienes una red de sensores móviles que genera datos de temperatura simulados y los envía a un topic de Kafka. Puedes usar esta configuración de Docker para probar, por ejemplo, la aplicación de Kafka Streams de <a href="/es-co/ideas/interactive-querying-kafka-streams/">este artículo</a>, que permite la agregación continua de un flujo de datos de sensores.</p>
</div>`,
  },
  "ideas/continuous-aggregation-kafka-streams": {
    title: "Agregación continua en Kafka Streams",
    description: "Cómo calcular la media continua de lecturas de sensores con KGroupedStream, Initializer y Aggregator en Kafka Streams.",
    html: `<div>
${aggregation.figure(0, "Lago el Bolsón en Popayán, Colombia, mi ciudad natal")}
<p>En este artículo muestro un método para calcular la media aritmética de un flujo de valores, como lecturas de sensores, usando la DSL de Kafka Streams. Estimar el promedio durante el procesamiento de un flujo requiere mantener otras dos medidas: el número de registros recibidos y la suma de sus valores. Pensemos en una aplicación Kafka Streams que consume mensajes de un topic donde se publican lecturas de varios sensores de temperatura (<code>temperature-readings</code>). Los mensajes usan el identificador del sensor como clave y queremos calcular el promedio acumulado de la temperatura registrada por cada dispositivo.</p>
<p>Primero creamos un <code>KGroupedStream</code> para agrupar las lecturas según el identificador de su sensor:</p>
${listing(1)}
<p>Podemos usar <code>KGroupedStream::aggregate</code> para calcular el promedio acumulado sobre el <code>perSensorStream</code> anterior. Según la <a href="https://docs.confluent.io/current/streams/javadocs/org/apache/kafka/streams/kstream/KGroupedStream.html#aggregate-org.apache.kafka.streams.kstream.Initializer-org.apache.kafka.streams.kstream.Aggregator-">documentación de Kafka</a>, este método requiere un <code>Initializer</code> y un <code>Aggregator</code> como argumentos:</p>
<blockquote><p>El <code>Initializer</code> se aplica una vez, justo antes de procesar el primer registro de entrada, para proporcionar un resultado intermedio de agregación inicial. El <code>Aggregator</code> se aplica a cada registro y calcula un nuevo agregado usando el agregado actual, o el resultado inicial para el primer registro, y el valor del registro. Así, <code>aggregate(Initializer, Aggregator)</code> permite calcular funciones de agregación como el conteo (<code>count()</code>).</p></blockquote>
<p>Creemos un POJO que proporcione la agregación inicial y almacene los valores intermedios:</p>
${listing(3)}
<p>Necesitamos implementar el método <code>apply</code> del argumento <code>Aggregator</code>, que calculará un nuevo agregado a partir de la clave <code>key</code> y el valor <code>value</code> de un registro entrante, y del <code>aggregate</code> actual de esa misma clave:</p>
${listing(4)}
<p>Por último, podemos llamar a <code>aggregate</code> sobre <code>perSensorStream</code>:</p>
${listing(5)}
<p>Aquí está el código relevante del método de agregación descrito en este artículo:</p>
${listing(6)}
<p>No incluí el código de serialización en esta nota, pero puedes encontrarlo aquí: <a href="${gist}#file-jsonpojoserializer-java">JsonPOJOSerializer</a> y <a href="${gist}#file-jsonpojodeserializer-java">JsonPOJODeserializer</a>.</p>
</div>`,
  },
};
