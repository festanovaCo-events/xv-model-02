# Curso de Arquitecturas CSS

Notas de estudio del curso de Estefany Aguilar en Platzi: [Arquitecturas CSS](https://platzi.com/cursos/arquitecturas-css/). Publicado el 27 de julio de 2023. 19 clases.

En el audio se presenta como Stefany Aguilar, senior frontend en la startup colombiana Lahouse y profe en Platzi. En redes está como @devcode.

Estas notas siguen lo que se dice en cada clase, ordenadas por las secciones del temario. Van más al detalle de los ejemplos, las convenciones y los refactors. No son una transcripción literal. Quedan fuera las clases hechas sobre proyectos de Vue y de Angular. La práctica se queda en React: BEM con styled-components y Atomic Design sobre componentes.

El hilo del curso es que CSS tiene una sintaxis simple y por eso se vuelve un arma de doble filo: en un proyecto personal se aguanta, y en uno grande aparecen selectores que dependen unos de otros, propiedades repetidas y código que ya no se puede tocar. Lo que se busca son tres cosas a la vez: que sea limpio, escalable y mantenible.

Arquitectura, en este curso, es cómo se organizan carpetas y archivos. No va separada del nombrado de clases: a lo largo de las clases las dos decisiones se necesitan. Cada metodología se explica y, cuando hay refactor de React, se aplica sobre un proyecto de un estudiante. El código está en los recursos de la clase. Hay una rama de mejoras y un pull request para ver el diff. Ella insiste en que el ejercicio no es criticar el código de quien lo compartió, sino ver cómo quedaría con el método de esa clase.

## 1. Fundamentos de arquitectura en CSS

### Clase 1. Arquitectura CSS limpia y escalable (04:21)

La clase es el mapa del curso, no una metodología.

CSS parece sencillo. Esa sencillez es el problema: sin una regla, el archivo crece y nadie sabe qué clase cambia qué. En proyectos pequeños y personales la complejidad no aparece. Cuando los estilos y el proyecto crecen, hay que decidir cómo escribir y cómo guardar ese CSS para que siga siendo limpio, escalable y mantenible.

De la programación orientada a objetos trae tres ideas y avisa que la clase siguiente las baja a CSS, aunque no hayas visto POO:

- SOLID
- DRY
- inmutabilidad

Esas tres no son el curso entero. Son el filtro. El resto (BEM, Atomic Design, OOCSS, SMACSS, ITCSS, Tailwind) se juzga con ellas.

Arquitectura, dicho por ella, es la organización de carpetas y archivos para conseguir esas tres cualidades. Al lado está el nombrado de clases. No son temas aparte: en la práctica hace falta las dos cosas. Nombrar bien sin saber dónde vive el archivo, o ordenar carpetas con clases imposibles de leer, se queda a la mitad.

El método de las clases prácticas:

1. Un estudiante presta un proyecto de React ya hecho.
2. Se explica la metodología.
3. Se toma ese código y se le hace un refactor: una modificación del código existente.
4. Se compara el antes, sin el método, con el después.

### Clase 2. Principios SOLID aplicados a CSS (08:03)

Recorre las cinco letras con un botón o una card en pantalla, y cierra con DRY e inmutabilidad. Pide en los comentarios si ya los conocías y en qué proyecto de CSS los has visto, sobre todo el código repetido.

**S, Single Responsibility.** Una clase tiene una sola razón para cambiar.

En pantalla hay dos clases independientes:

- `button` solo declara `border-radius: 2rem`.
- `button secondary` solo declara `background-color` y `color`.

En el HTML se aplican las dos juntas. Cada una existe por un motivo. Lo que no quiere es una sola clase `button` que mezcle colores, bordes y tamaños.

**O, Open/Closed.** Las entidades se abren para extenderse y se cierran para modificarse.

Lo que marca como incorrecto es un `button` y, debajo, un `button--secondary` que además está heredando otra clase (en el ejemplo, una de tamaño). `secondary` puede ganar propiedades más adelante. No debería absorber ese otro tipo de modificación. La extensión sí. Colar otra responsabilidad dentro de la variación, no.

**L, Liskov.** Un objeto se puede reemplazar por un subobjeto sin romper el programa.

Aquí el mismo par sí es válido, y la diferencia con la O está en qué se hereda. `button` tiene el `border-radius`. `button--secondary` hereda de `button` porque ese radio es de todos los botones. En el HTML van las dos clases: la general y la secundaria. La secundaria puede ocupar el lugar de la general sin romper el resto, porque no está cambiando el contrato común.

**I, Interface Segregation.** Nadie debería depender de métodos que no usa.

`button` tiene `border-radius`. `button secondary` hereda esa clase y, acto seguido, vuelve a declarar `border-radius` con otro valor. Está sobrescribiendo lo que acaba de heredar. Si hay que pisar el valor, esa herencia no servía. Las arquitecturas del curso aparecen, dice, para dejar de vivir de sobrescrituras.

**D, Dependency Inversion.** Los módulos de alto nivel no dependen de los de bajo nivel. Los dos dependen de abstracciones.

El ejemplo que reconoce como algo que ella misma ha escrito: selectores anidados. Una clase `title` vive dentro de un `div`, ese `div` dentro de `card`, y ahí se pone el `font-size`. En un proyecto chico pasa. En uno robusto es especificidad: una cadena de selectores que después cuesta deshacer. Lo que propone es una clase con nombre propio, `text-md`, con su `font-size`, puesta directo en el HTML. Sin anidar etiquetas para llegar al título.

**DRY, Don't Repeat Yourself.** Es el principio que más le gusta.

A la izquierda, un padre con `display: flex`, `justify-content: center` y `align-items: center`. Más abajo, un `div` dentro de la card repite el mismo flex y el mismo centrado. Lo compartido sale a una clase global. La card y el `div` interior se quedan solo con lo suyo: borde, `width`, `height`, `padding`.

Si hay Sass, esa extracción se hace con `@extend`. Si no hay preprocesador, en el HTML se escriben las dos clases: `card center`.

**Inmutabilidad.** Un objeto no cambia de estado después de creado.

El caso en pantalla: una card con un párrafo de clase `gray`. El CSS primero pinta el color con el selector `.card p` y después lo pisa con `.gray`. Las dos reglas pelean por el mismo párrafo. Hay que evitar esa sobrescritura.

La clase siguiente empieza por BEM.

## 2. BEM

### Clase 3. Metodología BEM en CSS explicada (11:18)

BEM es bloque, elemento y modificador. Saber el significado de las tres letras no alcanza: hay escenarios en los que la convención se rompe si no se conoce el resto. Esta clase cubre cómo funciona, cómo se escribe, para qué sirve, un ejemplo, los casos raros, el uso con Sass (lo retoma en la clase 5) y el cierre. El hilo visual es el Falcon 9.

**Cómo está armado.**

- El bloque es el contenedor principal.
- El elemento es una parte interna de ese contenedor.
- El modificador es una variación pequeña del bloque o del elemento.

En el cohete: el Falcon 9 entero es el bloque. La punta cambia, y por eso es modificador: puede ser el fairing o puede ser Dragon. Las piezas de construcción (second stage, inner stage) son elementos.

En una interfaz:

- Bloques: card, botón, formulario, menú, navbar, footer. Estructuras grandes.
- Elementos: íconos, textos, ítems de una lista, imágenes, inputs, botones internos.
- Modificadores: estados. Activo o no, hover, rojo o verde, encendido o apagado, visible u oculto. Un botón seleccionado que pasa a verde es un modificador de ese elemento. El modificador puede colgar del bloque o del elemento.

**Cómo se escribe.** Muestra cuatro patrones:

- `bloque__elemento`
- `bloque--modificador`
- `elemento--modificador`
- `bloque__elemento--modificador`

El doble guion bajo separa el bloque del elemento. El doble guion medio separa el modificador, ya sea del bloque o del elemento.

Con el cohete, el bloque es `falcon-9`. La variación de la punta es `falcon-9--dragon`. Las piezas internas son `falcon-9__` más el nombre del elemento.

El mismo esquema en un botón real: el contenedor es `button`. `button--active` es el modificador. Dentro, `button__icon` y `button__text` son elementos.

BEM es versátil. También muestra una variante con un solo guion medio antes del modificador, y dice que puedes usar los guiones que quieras. La regla que no se negocia es la consistencia: en un proyecto, bloque, elemento y modificador se separan siempre igual. Si hay más gente, esa gente tiene que conocer la misma convención. Tres guiones o dos dan igual. Mezclarlos en el mismo código, no.

**Para qué, si con `card` y `text` basta.** En un padre con dos hijos, pensar en guiones es más trabajo y dan ganas de poner nombres sueltos. El método se justifica cuando el HTML ya es grande, y también se puede usar en piezas pequeñas. Tres motivos:

1. Se lee. Al ver el HTML o el CSS se entiende qué hace ese bloque y entrar a modificarlo es directo.
2. Las clases se organizan en módulos independientes. En el curso aparecen proyectos que son un mar de CSS en archivos enormes. Con BEM el HTML y el CSS quedan partidos en bloques más chicos.
3. Se evitan los selectores anidados, el código largo y las prácticas que SOLID, DRY e inmutabilidad ya habían marcado.

El reto: elegir un objeto que te guste, marcar bloque, elementos y modificadores, y si quieres escribir el HTML. La clase siguiente entra en qué sí y qué no.

### Clase 4. Errores comunes de BEM en HTML (09:20)

Primero lee tres interfaces y les pone nombre. Después da tres errores que se repiten al escribir el HTML.

**Card simple.** Bloque: `card`. Elementos: `image` y `text`. No hay variación, así que no hay modificador. El HTML es un `div.card`, una imagen `card__image` y dos párrafos `card__text`. Imagen y texto llevan la misma separación porque los dos son elementos.

**Navbar.** Hay un logo, una lista en horizontal y, a la derecha, unas piezas con otra opacidad o otro color de texto. Ese color distinto ya es un modificador.

- Bloque: `navbar`.
- Elementos: el logo y los ítems.
- Modificador: `gray`, el color de esa variación.

En el HTML el navbar envuelve todo. La lista puede llamarse también navbar si se quiere. Los ítems comparten `navbar__item`, porque el estilo es el mismo. El ícono no es un ítem: es `navbar__icon`. Los ítems que cambian de color llevan la clase del elemento y, además, `navbar__item--gray`.

**Una sección grande, con varias zonas.** No es un solo bloque. Ella va señalando: una zona que es bloque con modificadores y sin elementos, otra que es bloque con elementos y un modificador, y una pieza suelta que es otro elemento. La lectura que propone:

- Un bloque `section`, con textos e imágenes, y modificadores `primary` o `secondary` en los textos.
- Otro bloque que es una lista, con ítems y textos, y un modificador `gray`.

El HTML de la primera zona: la sección se llama `section`, un `div` agrupa el interior, y los textos son `section__text`. El que cambia lleva también `section__text--primary`. El nombre del modificador se puede elegir. Lo que importa es haber decidido antes quién es bloque, quién es elemento y quién es variación, y recién ahí escribir HTML y CSS. Maquetar no es echar código.

**Caso 1. El modificador no reemplaza al bloque.**

Sí: en el `div` van `card` y otra clase con el modificador, las dos.

No: el `div` solo tiene `card--flat`, como si el modificador fuera la clase principal. Esto aplica cuando ese nodo es el bloque, el padre.

**Caso 2. BEM no copia la profundidad del HTML.** Es el error que más marca. Ver hijos, nietos y bisnietos y creer que cada nivel es un tramo nuevo de guiones.

Sí, con tres niveles de HTML o más:

- el padre es `card`
- la imagen es `card__image`
- el párrafo es `card__text`
- el ícono que está dentro del párrafo sigue siendo un elemento: `card__icon`

El ícono está anidado y aun así no hereda el nombre del párrafo.

No: ese ícono escrito como `card__text__icon`. Solo existen tres niveles (bloque, elemento, modificador) y la clase no se llena de la ruta del DOM.

**Caso 3. Si el hijo necesita estilos, lleva clase.**

Sí: la imagen dentro de `card` es `card__image`.

No: dejar la imagen sin clase y alcanzarla con un selector de elemento colgando de `card`. Es el atajo por pereza. La convención se sostiene también en los hijos, no solo en el padre.

### Clase 5. Soluciones a problemas comunes de BEM (06:10)

Tres problemas. Pide pausar y contestar en comentarios antes de ver la respuesta.

**Problema 1.** El componente A ya tiene sus clases y lo quieres meter dentro del componente B. ¿Hay que reescribir A con la convención de B?

No. A puede ser un `button` con `button--active`. B puede ser una `card` con `card__image`. Se mete el botón tal cual dentro de la card. Son dos componentes con bloques distintos y pueden vivir juntos. No se rompe lo que ya estaba escrito solo porque uno quedó dentro del otro.

**Problema 2.** El HTML tiene padres, hijos, nietos y tataranietos, y BEM solo deja tres niveles. ¿Qué se hace con los nietos?

Ya lo había mostrado en la clase 4 y lo repite con una card, una `card__image`, y luego piezas que alguien escribiría `card__footer` y `card__footer__text`, encadenando guiones bajos. Como BEM no representa los niveles del HTML, el nieto no se nombra por el camino de etiquetas. Sigue siendo elemento del bloque, sin un guion bajo nuevo por cada generación.

**Problema 3.** Quieres `display: none` para ocultar desde JavaScript una card y un botón. ¿Hace falta `card--hidden` y `button--hidden`?

No. Una clase independiente de la estructura BEM, `hidden` con `display: none`, sirve para los dos. El JavaScript no tiene que conocer una clase de ocultar por cada bloque. Menos líneas, y las propiedades generales no se disfrazan de modificador.

**BEM con Sass.** El HTML es un `div.card` con una imagen y un botón. A la izquierda, el CSS plano: cada clase escrita entera, y está bien. A la derecha, el bloque es la regla padre y los elementos se anidan con la sintaxis del preprocesador. A ella le gusta cómo se lee. El anidado aquí es de la herramienta, no el selector largo que había prohibido en SOLID: al compilar siguen saliendo clases BEM.

Cierre de la teoría: un proyecto con BEM se lee, es intuitivo y evita selectores anidados. Las reglas se pueden personalizar. Lo que no se puede saltar son los sí y los no de estas dos clases. La siguiente ya es un proyecto.

### Clase 6. Refactor con BEM en HTML, CSS y JavaScript (08:26)

Proyecto de un estudiante, tal cual lo compartió, a la izquierda. A la derecha, el repositorio de Platzi que está en los recursos. Hay una rama `feature` de mejoras, donde se acumulan los cambios clase a clase, y un pull request para ver qué se tocó al aplicar BEM.

**Lo que ya estaba bien.** Aunque el proyecto es HTML, CSS y JavaScript, el estudiante armó una carpeta `styles` con módulos pequeños en lugar de un solo archivo. También hay una carpeta de JavaScript con un archivo. El HTML importa esos CSS. Ella lo marca como punto a favor: ya estaba agrupando para poder mantenerlo.

**Cómo está el header, antes.** Lo lee etiqueta por etiqueta.

- El `header` no tiene clase.
- Un `div` hijo lleva una clase tipo `logo-name`.
- La imagen tiene texto alternativo y una clase de logo que no dialoga con la del `div`.
- Un párrafo lleva una clase `name`.
- Hay un nav con una clase tipo `nav-header`, un `span` de ícono de menú, otra imagen, y una lista con ítems. Esos ítems tienen clases de link armadas con el nombre del nav.

No logra reconocer una metodología. Hay guion bajo y guion medio sin una regla, y los nombres parecen puestos sobre la marcha: esto es un nav, esto es un logo, esto es un name. Visualmente el proyecto está bien: navbar, logo, nombre e ítems. El problema es de lectura del código, no de que la pantalla falle.

Otra recomendación, aparte de BEM: el orden de los atributos en el HTML también se sostiene. Si en un elemento la clase va después de otra cosa, en el de al lado va igual. Los ids van primero.

**El refactor.** En el pull request abre el HTML con "View file". Los links externos de CSS se quedan. Solo cambia el marcado de esa zona, y el CSS de esos estilos sigue siendo el mismo.

- Ya no es un `header` sin clase. Es un `nav` con bloque `navbar`.
- Cada hijo empieza por `navbar` y sigue con `__` y el elemento: el logo, el nombre, el ícono.
- Ids primero, después la clase, en todas las etiquetas.
- La lista es `navbar__list`.
- Los links de dentro, aunque son hijos de hijos, no alargan la cadena. Siguen siendo elementos del mismo bloque: `navbar` más `__` más `link`. La pregunta de las clases anteriores (qué pasa con el hijo del hijo) se responde aquí en código real: se decide si esa pieza es bloque, elemento o modificador, y no se cuenta la profundidad.

El diff de esa zona: se agregan 46 líneas y se quitan 82. Menos código, y leyendo el HTML ya se ve la vista sin abrir el navegador. El cambio es de nombres y de una etiqueta, no de diseño.

El reto: tomar otra sección (footer o proyectos), hacer el mismo refactor y abrir un pull request. También pide cómo lo habrías hecho tú. El mismo nombrado es el que la clase siguiente lleva a un componente de React.

### Clase 8. BEM con Styled Components en React (06:32)

Proyecto tres, en los recursos. El pull request junta dos cambios: BEM y styled-components. Ella se cambia a la rama del pull request para ver las carpetas ya modificadas.

**Antes.** Una carpeta `components` con `card`, `header`, `loading` y `myApp`.

El refactor no se queda en renombrar clases. Pasa todo a CSS-in-JS, que es lo que dice ver a menudo en React.

**Carpetas nuevas.** Ya no es una lista plana de componentes.

- Bloques: los que ella considera principales. `card`, `header` y `pills`.
- Un contenedor: la vista de la derecha, la que llama a esos bloques.
- Elementos: solo el `loader`.

En la interfaz, la card es la tarjeta. Las pills están dentro de la card, en la parte de abajo, y aun así las trata como bloque propio.

**Cómo se lee en el JSX.** Ya no hay `__` ni `--` en el HTML. Esos guiones viven dentro del componente. Por fuera se ve `card`, y después `card.header`, `card.figure`, `card.title`. Se entiende que `card` es el bloque y lo que va después del punto es un elemento. Al lado puede haber otro bloque, `pills`, con elementos como `pill`.

**Dentro de la carpeta `card`.**

- `index` es el bloque.
- `style` es el archivo de styled-components, el CSS escrito en JavaScript.

El `index` importa los elementos que forman el bloque. El componente principal se crea con styled-components y ahí viven sus propiedades. Luego asigna los elementos que importó: `card.header` es el componente `header`, `card.figure` es `figure`, y exporta `card`. El contenedor solo escribe `card.header`, `card.figure`, `card.image`.

**Dentro de un elemento, por ejemplo `figure`.** Se importa la librería, se crea el componente con styled-components y al nombre le añade la palabra block, igual en todos los que son de ese tipo. Después arma un componente normal de React que retorna ese styled component. Se exporta y el contenedor lo puede usar. La misma cáscara se repite en cada elemento.

A ella le gusta porque el código se ve limpio y, al leerlo, el bloque y sus partes se entienden sin los guiones en el marcado. Pide si ya habías visto esta mezcla, si la usarías en un proyecto que ya existe, y si se te ocurre otra forma de juntar BEM con styled-components.

## 3. Atomic Design

### Clase 9. Atomic Design: átomos a páginas (03:46)

Metodología de Brad Frost. Cuenta que él buscaba una forma de ordenar la interfaz y se acordó de química del colegio. De ahí salen los nombres. En este curso importa porque obliga a decidir qué es un componente de React y, con eso, cómo se ordenan las carpetas: legible, mantenible, escalable. La teoría es esta clase. El refactor en React viene después. Advierte que en un proyecto real el corte puede variar.

Se construye de menos a más.

**Átomos.** La pieza que ya no conviene partir. Es la base de la que sale el resto. Un label, un input o un botón, cada uno por separado. Juntos todavía no son una molécula.

**Moléculas.** Un componente un poco más grande, hecho de átomos ya unidos. El ejemplo es un mini formulario: el label, el input y el botón como una sola pieza.

**Organismos.** Estructuras complejas. Pueden mezclar átomos y moléculas, o muchas piezas. El ejemplo en pantalla es un header: un logo, ítems como Home y About, y a la derecha la molécula del formulario (label, input y botón). El organismo no reescribe el formulario. Lo usa.

**Templates.** Aquí aparece el layout: cómo está armada la página. Si hay header, sección, menú, footer, esas estructuras grandes. Un template es el contenedor que dice dónde va cada cosa, todavía como esqueleto.

**Páginas.** El contenido real sobre esos templates. En el audio, al nombrar este último paso, el subtítulo vuelve a decir "plantillas". Por el orden que ella acaba de fijar (átomos, moléculas, organismos, templates y páginas), ese paso es la página: la misma estructura, ya con el contenido.

La organización de carpetas sigue ese mismo camino de menos a más.

### Clase 10. Atomic Design aplicado en React (03:05)

Remite a los recursos por si quieres más cursos de la metodología. Esta clase es el refactor.

Proyecto cuatro: Curso Arquitecturas CSS, proyecto cuatro. La interfaz se llama Beautiful Places. Son cards con imagen y texto. Antes, el código vive en `source/components` y ahí están todos los componentes juntos. Por eso le sirve a Atomic Design: hay suficientes piezas como para agruparlas.

El pull request no redibuja la pantalla. Cambia carpetas. Dentro de components aparecen:

- `atoms`
- `molecules`
- `organisms`
- `pages`
- `templates`

Los componentes que antes estaban sueltos se meten en una de esas carpetas según su tamaño, de menos a más, como en la clase anterior. En los organismos, o en cualquier componente grande que use piezas pequeñas, el cambio de código es la ruta del import: ahora el átomo vive en otra carpeta.

Con eso, un refactor siguiente (otra convención de clases, otro manejo de estilos, como el BEM de styled-components) tiene un lugar donde caer. El reto es decir si el corte te pareció simple o complejo, marcar qué es átomo, molécula y organismo en ese proyecto de React, o proponer otro orden y abrir un pull request.

## 4. OOCSS

### Clase 12. Principios de OOCSS en CSS (03:55)

OOCSS tiene dos principios. Para aplicarlos hay que saber ya qué propiedad es de estructura y cuál es de apariencia. Por eso dice que hablar de arquitectura CSS es un tema avanzado: hacen falta propiedades, valores y especificidad, no solo la sintaxis.

- Estructura: `width`, `height`, `margin`, `padding`.
- Apariencia: colores, fuentes y el resto de lo visual.

**Principio 1. Separar la estructura del diseño.**

Sin OOCSS hay dos clases, `card-gray` y `card-white`. Las dos traen `width` y `height`. Lo único que cambia es el `background-color`. En el HTML se usa una u otra.

Con OOCSS, `card` se queda con el ancho y el alto. `gray` y `white` se quedan con el color de fondo. En el HTML se componen. No es quitarle un guion al nombre anterior: es partir la clase según el tipo de propiedad.

**Principio 2. Separar el contenedor del contenido.**

Sin OOCSS, un `div` con un `p` adentro se estila con el selector `div p`. El párrafo depende del padre.

Con OOCSS, `text-sm` lleva un `font-size` y `text-gray` lleva el color. Esas clases van en el elemento. El texto ya no necesita saber dentro de qué contenedor está. Ahí se cumplen los dos principios a la vez, y es el mismo movimiento que la clase `text-md` de la inversión de dependencias.

En un componente de React se ve igual que en el JSX de las clases de BEM: en la card van `card` y, si hace falta, `gray` o `white`, no una sola clase `card-gray` que repita el tamaño. El color no se escribe con un selector `div p` dentro del componente. Va en una clase del propio nodo, o en el styled-component que solo se ocupa de esa apariencia.

## 5. SMACSS

### Clase 14. Arquitectura CSS con SMACSS explicada (05:21)

SMACSS son las siglas de Scalable and Modular Architecture for CSS: una arquitectura modular y escalable. La idea es separar el proyecto en categorías de carpetas. No hace falta cumplir las cinco si el proyecto no las usa. Las cinco son base, layout, módulos, estado y tema.

**Base.** Estilos por defecto de todo el proyecto. Casi no se nombran con clases ni con ids, porque esos selectores suben la especificidad y ella quiere bajar esa complejidad. Se usan selectores de tipo. En pantalla: `html` con `margin: 0`, un `a` sin la línea de subrayado, y un `button` con un color y un `border-radius` por defecto.

**Layout.** La estructura de la página, las secciones principales: un header, un footer. Aquí sí hay clases o ids. Muestra un `#footer` y, al lado, una clase de layout. La convención que asocia con SMACSS es una `l` al inicio. `l-center` se lee como centrar el texto en horizontal. Ver la `l` debería alcanzar para saber que esa clase es de layout y no de un componente.

**Módulos.** Un fragmento único: una card u otra pieza que no se repite como estructura de página. Llevan un prefijo y un elemento secundario. El ejemplo es una clase `section` con sus propiedades, y después `section-title` con `font-size: 1.2rem`. El título no es otro layout. Es la parte secundaria del módulo.

**State.** Cambiar el estado de un elemento. Un botón, al quedar seleccionado, recibe `is-selected` y dentro van las propiedades de ese momento. Un modal oculto que JavaScript tiene que mostrar recibe `is-visible`, con lo que haga falta para que se vea. El nombre dice el estado, no el componente.

**Theme.** Lo que define el tema de la aplicación: fuentes, colores, modo oscuro o claro. El ejemplo concreto es una escala tipográfica por clases: `text-xs` con `font-size: 1.2rem`, y si hacen falta más tamaños, `text-sm`, `text-md` o `text-lg`, cada una con su valor. Cambiar el tamaño es cambiar la clase, no reescribir la propiedad en cada componente.

En React, esas cinco categorías no viven dentro de cada componente. La base y el tema quedan en estilos globales. El layout son las clases `l-` del esqueleto de la página. El módulo es el componente (`card`, `header`). El estado es una clase que el componente recibe o se pone solo, `is-selected` o `is-visible`, sin mezclarla con los estilos de base. Es el mismo corte de carpetas que Atomic Design ya hizo en `components`: cada pieza tiene un sitio, y SMACSS dice de qué tipo de CSS es ese sitio.

## 6. ITCSS

### Clase 16. Capas de ITCSS y el triángulo invertido (06:45)

ITCSS es un triángulo invertido de CSS. Pensar el CSS al revés: lo ancho arriba y lo concreto en la punta. La recomienda para proyectos grandes. El recorrido de la clase es principios, métricas, beneficios, las capas y cómo se ven en el archivo principal.

**Tres principios.**

1. No usar ids en CSS. Es la misma razón que en las metodologías anteriores: bajar la complejidad de los selectores y no entrar en una guerra de especificidad.
2. Un patrón de componentes de UI. Partir el proyecto en secciones pequeñas.
3. Una arquitectura basada en clases.

**Tres métricas.** El orden importa y siempre va en el mismo sentido.

1. De estilos genéricos a estilos específicos.
2. De especificidad baja a especificidad alta.
3. De un alcance largo a un alcance concreto.

**El triángulo.** Tiene tres magnitudes.

- Magnitud: a cuántos elementos les pega el estilo. Se va de más a menos.
- Especificidad: la fuerza del selector. Se mantiene lo más baja que se pueda.
- Claridad: poca abstracción en el nombre. Que se lea fácil y que el selector no sea robusto. Mientras más simple, mejor.

**Qué se gana.** Los estilos globales se comparten con menos esfuerzo. Baja la batalla entre selectores. Baja la redundancia de estilos y de clases.

**Las capas, de la base a la punta.** En un `main` de CSS o de Sass se importan en este orden. Cada capa tiene su forma de verse en ese import.

| Capa | Qué va ahí | Cómo lo muestra en el import |
| --- | --- | --- |
| Settings | Variables globales: fuentes, colores, tamaños | El primer import del archivo principal |
| Tools | Funciones y mixins globales | Solo si hay preprocesador. Un mixin es de Sass. Sin preprocesador, esta capa no tiene sentido |
| Generic | CSS común, usado en varias partes de la app | Un import de lo genérico en el `main` |
| Elements | Selectores de elemento, a un nivel todavía global | `elements.forms`, `elements.table`. También nombra `nav` y `form` |
| Objects | Contenedores de estilos, objetos pequeños | `objects.container`, `objects.grid` |
| Components | Cada componente con sus propios estilos | `components.side-nav`, botones, carrusel |
| Trumps | Utilidades y clases de ayuda | El último import del `main` |

En trumps se detiene. Esas clases se suelen añadir desde JavaScript para mostrar u ocultar, y también se pueden usar desde CSS. Aquí sí acepta `!important`. Sabe que es una mala fama merecida, porque la especificidad es altísima. En esta capa sirve: existe para sobrescribir lo que las capas de arriba ya definieron. Por eso el nombre, trumps. No es un permiso para ponerlo en cualquier archivo.

La clase siguiente lo intenta en un proyecto real, y el resultado no es el que la arquitectura promete cuando el proyecto es chico.

### Clase 17. ITCSS en un proyecto pequeño (03:34)

La presenta como un caso de no éxito. No para descartar ITCSS, sino para dejar de asumir que toda arquitectura le queda a todo proyecto.

Proyecto ocho, en los recursos: "curso Arquitectura CSS, proyecto ocho". El pull request se llama ITCSS Methodology. Es un portafolio: perfil, educación, experiencia y poco más. A la izquierda, una sola carpeta `components` con los componentes juntos.

El refactor trata el hecho de que ITCSS es una arquitectura de archivos, no una convención de nombres. Crea la estructura de carpetas: componentes, páginas, y una carpeta `styles` donde irían las capas.

No entran. El proyecto tiene tan pocos componentes que solo se justifican la capa de componentes y la de settings. El resto quedaría vacío. Lo que sí consigue es partir los archivos en fracciones más claras y renombrar clases para que se entiendan. La organización se puede usar aunque no estén todas las capas. Para usarla completa, el proyecto tiene que ser más robusto.

Ese es el ejemplo al que vuelve en la última clase: ITCSS en este portafolio se queda corto. Pide, si tienes un proyecto donde sí quieras intentar el refactor, contarlo en los comentarios.

## 7. Tailwind CSS

### Clase 18. Tailwind y la arquitectura que le falta (04:45)

Los frameworks de CSS entran aquí porque se usan mucho y se pueden mezclar con las metodologías y arquitecturas del curso. No las reemplazan.

Abre State of CSS y va a la sección de CSS frameworks para ver los más votados y cómo se han movido de un año a otro: Bootstrap, Tailwind CSS, Materialize y otros. La idea es mirar el año en el que estás antes de elegir, no quedarte con el nombre que más se oye.

La diferencia que usa para decidir:

- Tailwind es un set de clases. Márgenes, paddings, flexbox, CSS grid. El HTML y el CSS terminan con muchas clases. Sirve cuando el proyecto se quiere armar rápido y el diseño lo pones tú, clase por clase.
- Bootstrap también está entre los más usados, y entrega componentes ya armados para meter en el proyecto. Sirve cuando no hay un diseño propio y hace falta la pieza lista. También cuando solo quieres clases y velocidad, que es el terreno donde vuelve a nombrar Tailwind.

Como en ese momento la tendencia es Tailwind, el ejemplo es un proyecto de un estudiante que ya lo trae. No hay pull request: no había una migración que hacer. Se puede clonar el repo. En el HTML se leen clases del framework (un redondeado, un ancho, un alto, un borde, una sombra) que están en la documentación oficial.

Al revisar ese HTML saca la conclusión de la clase. El framework no organiza archivos. Tener los nombres de las utilidades no dice en qué carpeta vive cada cosa. Tailwind se puede cruzar con una arquitectura ya vista, ITCSS o SMACSS entre otras. El reto es ese cruce: usar Tailwind en un proyecto y, además, una de las arquitecturas del curso, y contarlo.

### Clase 19. Cómo elegir arquitectura CSS según tu proyecto (04:31)

Cierre. El mapa que recorrió: BEM, SMACSS, OOCSS, ITCSS y los frameworks. La pregunta ya no es qué significa cada una, sino cuándo usar una y cuándo otra.

Vuelve al portafolio de la clase 17. ITCSS le quedó grande a un proyecto pequeño. Cada vez que elijas, hay que volver a mirar el escenario, no dar por hecho que la arquitectura anterior sirve.

Arquitectura, aquí, es entender el proyecto: qué alcance tiene, si ya existe o es nuevo, si trabajas con más gente o solo. De todo eso, ella se queda con cuatro criterios.

**1. El equipo.** No es solo "hay más personas" o "estoy solo". Es el nivel de cada quien, y que todos estén en la misma página. Si entra alguien nuevo, sobre todo en un rol junior, esa persona tiene que poder seguir la arquitectura, el patrón o la metodología que el proyecto ya fijó. No alcanza con que quien la eligió la entienda y la deje puesta. Hay que compartirla hasta que el equipo la conozca.

**2. El proyecto.** Si ya existe, el camino es el refactor, que es lo que hizo con los proyectos de estudiantes. Si es nuevo, se puede decidir desde el principio cómo tiene que quedar el código y cómo tiene que crecer.

**3. El tiempo.** Con poco plazo, se toma una arquitectura que el equipo ya conoce, o una que sea fácil de entender y dé tiempo de cumplirla. También corrige la idea de que el método siempre alarga el trabajo. Llenar el proyecto de selectores, especificidad y propiedades repetidas sale más caro mientras el proyecto avanza. Una arquitectura puede reducir el tiempo de seguir construyendo y el de refactorizar.

**4. Si hay diseño o no.** Con diseño, se puede ir a un framework como Tailwind, el de la clase anterior. Sin diseño, Bootstrap: los componentes ya existen y se colocan en el proyecto.

Esos cuatro son los que usa para decidir carpetas, nombres y framework. El objetivo sigue siendo el de la primera clase: que el CSS quede limpio, escalable y mantenible. Cierra pidiendo experiencias reales (equipos que ya usaban BEM, equipos que no, proyectos donde quieras aplicar alguna de estas) y deja el curso como un salto de nivel en frontend.
