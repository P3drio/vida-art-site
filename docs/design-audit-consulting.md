# Auditoría de diseño — VIDA Art Consulting

Fecha de auditoría: 5 de diciembre de 2026  
Base revisada: main en el commit 00d085eaf2e0871426b0876306d10e12eb9e6f88  
Alcance: portada /, las seis páginas bajo /consulting/ y sus seis equivalentes bajo /en/consulting/.

## 1. Arquitectura actual

El inicio es una portada compartida de Academy y Consulting. El selector de identidad divide las dos unidades y después presenta Academy, campus, Consulting, La Huella, About y contacto. El bloque Consulting resume seis líneas de trabajo y enlaza a un correo con asunto de colaboración, por lo que permite contactar antes de conocer la oferta completa.

| Página | Contenido actual | Observación |
|---|---|---|
| / | Portada común, selector Academy/Consulting, resumen de disciplinas de Academy, campus, bloque Consulting con seis temas, La Huella, About y contacto. | Es la entrada compartida. El bloque Consulting conduce por correo y no directamente a su página de servicios o contacto. |
| /consulting/ | Hero, bloque de fundadora, presentación institucional, seis tarjetas de servicios, mensaje sobre colaboración escolar y CTA a contacto. | Es una landing institucional y de conversión. La biografía se repite en About. |
| /consulting/services/ | Seis áreas: liderazgo y transformación; integración de artes; enrichment/After-School; inclusión/neurodiversidad; senior wellness; eventos y patrimonio. Incluye dos modelos de colaboración. | Es la página de mayor densidad. Tiene suficiente detalle para ser el catálogo principal, aunque cada área tiene un alcance de texto desigual. |
| /consulting/approach/ | Alineación curricular, coaching/desarrollo profesional, programación académica/cultural y un resumen del marco estratégico. | Es breve y parte de su contenido se solapa con liderazgo, arts integration y desarrollo profesional en Services. |
| /consulting/about/ | Historia/propósito, fundadora y CEO, experiencia profesional y organizaciones con las que trabaja VIDA. | Repite la presentación y los datos de la fundadora ya incluidos en Overview. |
| /consulting/la-huella/ | Descripción del proyecto, evolución a modelo educativo y enlaces a NBC6, Telemundo 51 y Consulado de España. | Tema diferenciado. Puede mantenerse como página propia, con un recorrido mejor conectado a los servicios escolares. |
| /consulting/contact/ | CTA de colaboración, bloque de información, enlace de regreso a Academy y datos de contacto. | Es breve, pero su objetivo es claro. No requiere formulario para el alcance actual. |

Las seis páginas tienen gemela en inglés: /en/consulting/, /en/consulting/services/, /en/consulting/approach/, /en/consulting/about/, /en/consulting/la-huella/ y /en/consulting/contact/. La estructura es equivalente; hay diferencias menores de copy y títulos, pero no una división de arquitectura distinta.

## 2. Problemas de organización

### Repetición y jerarquía

- Overview y About contienen prácticamente el mismo bloque de fundadora, incluyendo cargo y trayectoria. En Overview la biografía compite con la propuesta de valor; debe quedar completa solo en About.
- Services y Approach repiten alineación curricular, integración artística, coaching y desarrollo profesional. Services debe contestar «qué hacemos» y Approach «cómo trabajamos», sin volver a enumerar el catálogo.
- La portada / ya presenta seis temas de Consulting. Overview vuelve a presentar los mismos seis servicios. La portada debe actuar como resumen corto y conducir a Consulting; Overview debe desarrollar el posicionamiento institucional.
- La barra de navegación repite la ruta de entrada: «Overview» abre Consulting y el selector de identidad también contiene «VIDA Consulting». El selector identifica la unidad; el menú debe resolver la navegación interna.

### Longitud y profundidad

- /consulting/services/ es la página más larga y puede seguir siendo una sola página por ahora: las seis descripciones actuales no justifican seis páginas autónomas con contenido suficiente.
- /consulting/approach/ es corta. Conviene mantenerla si se desarrolla como método de trabajo por etapas y responsabilidades; en este PR se conserva compacta, sin inventar procesos, entregables ni plazos.
- /consulting/about/ tiene un propósito válido, pero debe dejar de repetir el bloque de fundadora en Overview.
- /consulting/la-huella/ es breve, pero su contenido es un programa propio y tiene referencias externas verificables; debe conservar página independiente.
- /consulting/contact/ puede seguir siendo corta. Es una página de acción, no necesita contenido editorial ni un formulario adicional.

### Servicios: páginas propias o agrupación

Con el contenido que existe hoy, recomiendo mantener seis áreas como anclas dentro de Services, agrupadas visualmente por necesidad institucional:

1. Estrategia escolar: liderazgo, transformación y desarrollo profesional.
2. Currículo y práctica: integración de las artes y proyectos interdisciplinarios.
3. Enrichment: After-School, clubes, programas y coordinación/supervisión.
4. Participación y acceso: inclusión y neurodiversidad.
5. Bienestar: senior wellness y creative aging.
6. Cultura institucional: eventos, patrimonio y programación cultural.

No dividiría todavía estas áreas en seis páginas. Las fuentes actuales no proporcionan alcance, casos, metodología, requisitos ni resultados específicos para sostener páginas individuales sin rellenar con afirmaciones no verificadas. Inclusión/neurodiversidad y senior wellness podrían merecer páginas propias en una fase posterior, porque atienden públicos y decisores diferentes, siempre que VIDA facilite contenido y alcance específicos.

### Recorrido del visitante institucional

Recorrido actual observado:

Inicio → selector VIDA Consulting / resumen Consulting → Overview → Services o Approach → Contact → correo/teléfono.

Fricciones:
- El CTA de la portada abre un correo directamente y puede saltarse la explicación del servicio.
- La navegación de Consulting muestra seis anclas bajo Servicios, pero no separa claramente catálogo, enfoque y perfil institucional.
- En páginas interiores el CTA «Solicitar servicios» conduce a Contact, pero el enlace no siempre diferencia entre una consulta institucional y una consulta general.
- El visitante tiene que relacionar por sí mismo las tarjetas de servicios con los dos modelos de colaboración explicados al final de Services.

Recorrido recomendado:

Inicio → VIDA Consulting → Servicios / Enfoque → About (opcional) → Contacto → email o llamada.

El CTA «Solicitar servicios» permanece visible y conduce siempre a /consulting/contact/; el mismo flujo existe bajo /en/.

## 3. Nueva división propuesta y menú

### Arquitectura recomendada

Se conserva la arquitectura de rutas existente para no romper enlaces y se define un papel más claro para cada página:

- Overview: propuesta de valor, para quién trabaja VIDA, resumen breve de servicios y CTA.
- Services: catálogo agrupado, dos modelos de colaboración y CTA.
- Approach: principios y marco de trabajo, sin repetir descripciones del catálogo.
- About: historia institucional y bloque completo de fundadora.
- La Huella: programa cultural/educativo y sus referencias externas.
- Contact: información de contacto y acción clara para solicitar una conversación.

### Árbol del sitio

VIDA
├── Academy
│   └── (fuera del alcance de este PR)
└── Consulting
    ├── Overview          /consulting/
    ├── Services           /consulting/services/
    │   ├── School leadership & transformation
    │   ├── Arts integration & curriculum
    │   ├── Enrichment & After-School
    │   ├── Inclusion & neurodiversity
    │   ├── Senior wellness
    │   └── Cultural events & heritage
    ├── Approach           /consulting/approach/
    ├── About us           /consulting/about/
    ├── La Huella           /consulting/la-huella/
    └── Contact             /consulting/contact/

La versión inglesa mantiene las mismas rutas bajo /en/consulting/.

### Menú de Consulting

- Overview
- Services (desplegable con una entrada general y accesos a las seis áreas mediante anclas)
- Approach
- About us
- La Huella
- Contact
- CTA persistente: «Solicitar servicios» / “Request services”
- Selector Academy / Consulting para cambiar de unidad; Academy sigue enlazando a su espacio existente.

## 4. Problemas visuales por prioridad

### P0 — Identidad visual mezclada

- El CSS base y las dos capas finales aplican la estética flamenca al sitio completo. Consulting hereda la banda ondulada animada, variables decorativas rojo/dorado, fondos con gradientes, botón rojo global y acentos dorados en algunos elementos.
- La regla de hero actual conserva un fondo verde con gradiente, mientras la foto recibe una esquina asimétrica de hasta 120px y una sombra roja pronunciada. El resultado es más editorial/festivo que institucional.
- Hay una animación de entrada aplicada a los títulos y párrafos del hero. No aporta información y distrae en un sitio dirigido a líderes escolares y organizaciones.

### P1 — Jerarquía, tipografía y lectura

- Los encabezados Fraunces son apropiados como display, pero el tamaño del H1 puede llegar a 76px; en Consulting conviene una escala contenida y pesos 500–600.
- El texto de párrafo usa Source Sans 3 y una base global de 18px/1.55. Las tarjetas de servicios bajan a 14px; conviene mantener lectura cómoda y limitar el ancho de texto a unas 75 letras por línea.
- Varias páginas repiten rótulos en mayúsculas y separados por puntos (por ejemplo, «VIDA ART CONSULTING · ESCUELAS Y DISTRITOS») encima de títulos que ya explican el tema.
- Services utiliza prefijos 01–06 en áreas que son categorías, no una secuencia. Los dos modelos A/B tampoco necesitan parecer pasos. Se deben retirar esos marcadores.
- La estructura Overview → About repite el bloque de fundadora y crea dos puntos de entrada con la misma información.

### P2 — Espaciado, imágenes y superficies

- Las fotos usan radios muy redondos/asimétricos heredados de la capa general. Para Consulting se recomienda una proporción uniforme y radio de 8px.
- Las tarjetas y bloques con fondos cálidos/acentos decorativos no forman un sistema institucional consistente. Se recomienda fondos neutrales, bordes finos y sombras mínimas.
- Los párrafos carecen de una medida de lectura uniforme en todas las páginas. Los bloques largos necesitan un ancho máximo estable.
- El pie de página es compartido y conserva elementos de redes sociales. En este PR no se cambiarán logos, enlaces ni el contenido del pie salvo estilos estrictamente contenidos en Consulting.

### P2 — Menús y móvil

- Los desplegables actuales son paneles sencillos sin separación suficiente entre opciones ni descripción de su estado accesible.
- El HTML usa <details>, por lo que el teclado puede llegar al summary y a los enlaces, pero no hay comportamiento explícito de cierre al hacer clic fuera o pulsar Escape.
- No existe un aria-current="page" coherente en los enlaces del menú.
- En móvil la navegación se convierte en una fila horizontal con scroll. El panel del desplegable usa posicionamiento fijo y una altura superior predeterminada; según la altura real del encabezado puede quedar separado del control que lo abre.
- Hay un foco visible global, pero el desplegable no actualiza aria-expanded para reflejar su estado.

### Contraste y WCAG 2.2 AA

Los ratios siguientes son cálculos de luminancia sRGB para los colores declarados en el CSS, no una auditoría automática de cada estado de interacción. Para texto normal, WCAG AA requiere 4.5:1; para texto grande, 3:1.

| Combinación actual | Contraste | Evaluación para texto |
|---|---:|---|
| Teal #076B6F sobre blanco cálido #FFFCF7 | 6.14:1 | Pasa AA |
| Teal #076B6F sobre papel #FBF3E6 | 5.71:1 | Pasa AA |
| Tinta #231814 sobre papel #FBF3E6 | 15.73:1 | Pasa AA |
| Texto secundario #685A55 sobre papel #FBF3E6 | 5.99:1 | Pasa AA |
| Dorado #E8A317 sobre blanco #FFFFFF | 2.17:1 | No pasa AA ni para texto grande |
| Blanco #FFFFFF sobre teal #076B6F | 6.28:1 | Pasa AA |

El problema principal de contraste no es el teal institucional: es el uso decorativo del dorado como posible texto/indicador sobre fondos claros, y algunos acentos visuales que no deben funcionar como el único indicador de estado. En el rediseño, los estados activos usarán texto y fondo teal/tinta con contraste suficiente; las descripciones seguirán en gris oscuro.

## 5. Cambios de este PR

- Crear una capa CSS nueva al final de styles.css, titulada exactamente «/* Consulting: tono institucional */», sin borrar ni reescribir los bloques «VIDA flamenco skin» y «VIDA redesign layer».
- Limitar la identidad institucional de las páginas Consulting con .consulting-site: teal, tinta y neutros; Fraunces solo en títulos, Source Sans 3 en lectura, ancho máximo de texto, radios de 8px, sombras mínimas y fotos con proporción uniforme.
- Ocultar la banda ondulada y la bailaora en Consulting, retirar animaciones decorativas y neutralizar gradientes, dorado y rojo heredados dentro de ese espacio.
- Dar al menú desplegable un panel claro, borde fino, sombra discreta, separación entre opciones, títulos en negrita, foco visible e indicador de estado.
- Añadir un script local pequeño /assets/nav.js con cierre al hacer clic fuera o pulsar Escape y sincronización de aria-expanded; no usa librerías ni servicios externos.
- Actualizar las seis páginas ES y sus seis gemelas EN: menú Servicios/Academy, estados aria-current="page", CTA institucional, títulos/rótulos, y retirada de numeración de categorías.
- Eliminar la repetición visual del bloque de fundadora en Overview y conservar la biografía en About, sin añadir datos nuevos ni perfiles personales.
- Mantener inscripción/pagos fuera de este sitio en Studio Pro y no introducir formularios, iframes, scripts de terceros, analítica ni píxeles.
- No editar archivos de /assets/img, /brand, páginas de Academy ni la portada compartida.

## 6. Propuestas que se dejan para decisión de Pedro

- Decidir si inclusión/neurodiversidad merece una página propia y si senior wellness/creative aging debe presentarse como una línea separada, una vez que VIDA facilite descripción, público, alcance y condiciones verificables.
- Decidir si eventos y patrimonio cultural deben permanecer como una categoría dentro de Services o integrarse en una página de programas culturales junto a La Huella.
- Aportar la metodología real de Consulting (etapas, entregables, coordinación, evaluación y responsabilidades) para enriquecer Approach sin inventar un proceso.
- Confirmar si la biografía de la fundadora debe presentarse en primera persona, tercera persona o con una versión institucional aprobada; este PR conserva la voz institucional.
- Confirmar el enlace comercial definitivo de Consulting para el CTA, si debe seguir abriendo correo/teléfono o existe un proceso oficial distinto. No se crea un formulario.
- Revisar los textos finales de servicios y traducciones con el equipo de VIDA antes de que el sitio se use como propuesta comercial definitiva.
- Las capturas del preview de escritorio (1366px) y móvil (390px), incluidas las vistas con el menú desplegado, se adjuntan en la descripción del PR. Se tomaron sobre el deployment de preview de esta rama.


## Ajuste posterior: navegación directa y footer

La navegación definitiva de Consulting usa enlaces directos a las seis páginas existentes: Inicio/Overview, Servicios/Services, Enfoque/Approach, Nosotros/About us, La Huella y Contacto/Contact. No se mantienen desplegables para Servicios ni para Academy: cada elemento visible conduce a una página real. El selector central VIDA Academy / VIDA Consulting es el único acceso entre las dos áreas; no se duplica Academy dentro del menú de Consulting.

El encabezado mantiene el selector centrado y la navegación centrada en una posición consistente entre las seis páginas, con una distribución específica para escritorio, tablet y móvil. El footer se reorganiza en identidad, navegación de Consulting, contacto y redes. Contacto tiene una columna propia con la página, el correo y el teléfono ya publicados en la página de contacto. Los seis iconos sociales permanecen en una sola fila.
