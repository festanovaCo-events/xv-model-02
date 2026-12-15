# Audiocurso de Frameworks y Arquitecturas Frontend

Notas de estudio del curso de Miguel Ángel Durán en Platzi: [Arquitectura Frontend](https://platzi.com/cursos/arquitectura-frontend/). Publicado el 21 de noviembre de 2022. 15 clases, cerca de una hora de audio.

Estas notas siguen lo que se dice en cada clase, ordenadas por las secciones del temario. Sirven para repasar el curso. No son una transcripción literal.

## 1. Introducción

### Clase 1. ¿Qué aprenderás en este curso?

Midu se presenta como desarrollador con más de 15 años de experiencia. En su último puesto fue lead frontend architect durante más de cinco años en una multinacional, donde montaron una arquitectura de frontend para que más de 100 desarrolladores convergieran en una sola solución.

El curso promete esto, y el resto de las clases lo cumple en ese orden:

- Qué es la arquitectura en el frontend, qué objetivos persigue y qué patrones existen, cómo evolucionaron y cuáles se usan ahora.
- Cómo elegir framework, por qué existen y cómo se comparan.
- Prácticas de equipo: repositorios y estrategias de Git.
- Qué es una plataforma web cuando hay más de un equipo.
- Tendencias: la mala fama de los monolitos, Backend for Frontend y microfrontends.

Al terminar, la idea es tener criterio para elegir framework y arquitectura, no un proyecto construido en clase.

## 2. Arquitectura de frontend: conceptos

### Clase 2. ¿Qué es la arquitectura en el frontend?

Antes, la web era casi estática y el peso de construir la aplicación caía en el backend. Ahora las aplicaciones son dinámicas, se actualizan en tiempo real y son muy interactivas. Gran parte de la lógica de negocio vive también en el frontend. Frameworks universales como React, que corren en servidor y en cliente, empujaron esa responsabilidad hacia el cliente.

La arquitectura es la estructura fundamental de la aplicación. Sale de decisiones tomadas al empezar y durante el proyecto: patrones, reglas y prácticas que guían todo el desarrollo. Esas decisiones se pueden cambiar, pero cambiarlas con el proyecto en marcha es difícil, así que hay que tomarlas a conciencia.

El objetivo principal es dar una pauta para desarrollar e iterar lo más rápido posible y con garantías, y poder mantener la aplicación: que sea fácil de entender y de extender. Las aplicaciones están vivas: entran funcionalidades y tecnologías nuevas, así que la arquitectura tiene que poder adaptarse.

Objetivos que él llama secundarios:

- **Escalar.** Sumar desarrolladores sin perder coherencia, sumar funcionalidades sin volverla inmantenible y dar servicio a más usuarios.
- **Testear** de forma automática, no a mano.
- **Desplegar** rápido. Una arquitectura que no se puede poner en producción no sirve.
- **Ahorrar** coste de desarrollo y de mantenimiento.
- **Contratar.** Este punto lo subraya: se diseñan arquitecturas muy avanzadas y luego no hay gente en el mercado que las conozca. Hacen falta desarrolladores que puedan trabajar en ella.

Una arquitectura no es una receta mágica, no garantiza el éxito y no produce una aplicación perfecta, porque la perfección en software no existe. Es una guía para mantener coherencia y cumplir los objetivos que te marcaste.

### Clase 3. Patrones de arquitectura clásicos

Los patrones se han ido adaptando a cada época y a cada tecnología. Los que recorre, sobre todo del lado del frontend:

**MVC (1979).** Llegó a ser el estándar de facto en la web por frameworks como Ruby on Rails, Angular, Django o Backbone. Hoy se usa menos, y sigue sirviendo para entender arquitectura.

- **Modelo.** Procesa los datos, la lógica de negocio.
- **Vista.** Muestra esos datos, la interfaz.
- **Controlador.** Toma lo que hace la persona en la vista y se lo comunica al modelo.

El ejemplo es un restaurante: la cocina es el modelo, la carta es la vista y quien atiende la mesa es el controlador. Separar negocio y presentación permite cambiar cómo se muestran los datos sin tocar la lógica, y al revés.

**MVVM.** Evolución del MVC. En lugar de un controlador que sincroniza vista y modelo a mano, el view model lo hace solo.

El problema histórico de ambos, al llevarlos a la web, fue la falta de gestión del estado.

**Flux (Facebook, hoy Meta).** Un solo sentido para los datos:

1. La vista muestra los datos.
2. La persona interactúa y la vista manda una acción al dispatcher.
3. El dispatcher reparte la acción a todas las stores.
4. Las stores procesan la acción y actualizan el estado.
5. El estado cambia y las stores avisan a la vista para que se redibuje.

**Redux** añade el reducer: él procesa la acción y calcula el estado, en lugar de dejar esa lógica en las stores. El cambio queda en cascada, de forma automática. Es un patrón más reactivo.

Su experiencia de 15 años con estos patrones: aplicarlos al cien por cien es más difícil de lo que parece. Las restricciones de cada capa son manuales y, sin mala intención, se mezclan responsabilidades. Es típico ver lógica de negocio en la vista, o lógica de presentación en el modelo. Aun así, una aplicación que sigue un patrón se mantiene y se extiende mejor que una que no.

El coste hay que justificarlo. Flux tiene sentido en una aplicación del tamaño de Facebook. En la tuya, solo si lo que aporta compensa el coste de mantenerlo.

### Clase 4. Clean Architecture en el frontend

La idea de los patrones es separar responsabilidades. En 2012, Robert C. Martin (Uncle Bob) nombró Clean Architecture. También es por capas. El ejemplo es Platzi:

| Capa | Qué es | Ejemplo |
| --- | --- | --- |
| Entidades | Objetos de negocio | Cursos, profesores, estudiantes |
| Casos de uso | Reglas de negocio | Crear un curso, inscribirse, mostrar valoraciones |
| Adaptadores de interfaz | Controladores, presentadores, view models | Aquí puede vivir un MVC |
| Bibliotecas y drivers | Frameworks de terceros | React, Redux, el router |

Entidades y casos de uso son el núcleo: describen cómo se usa la aplicación en el mundo real y son lo que la diferencia de otra.

La regla de la dependencia: una capa interior no conoce nada de una capa exterior. La capa de entidades no conoce la de casos de uso. Esa regla es la base del patrón.

En Adevinta, la empresa donde estuvo los últimos cinco años, fueron evolucionando hacia este patrón. Le convence el resultado y señala estas desventajas:

- La curva es pronunciada. Que todo el equipo lo sepa aplicar no es fácil.
- Separar capas es trabajo manual y es muy fácil confundir responsabilidades.
- Encaja mejor en aplicaciones grandes. Si la UI no va a cambiar, o si siempre vas a usar la misma base de datos, tantas capas no dan valor y la gente se frustra.
- Al principio se desarrolla más lento. Es más rápido no seguir ningún patrón. Cuando la aplicación crece, se agradece.

Ventajas que apunta:

- El código se navega mejor y un cambio en una capa no obliga a tocar las demás.
- Si las peticiones a la API viven dentro de los componentes de React y mañana quieres pasar a Svelte, hay que reescribir esa lógica. Si la UI está desacoplada de los datos, solo cambias la capa de UI: la lógica de negocio y los casos de uso se quedan.
- Esa lógica se puede reutilizar para una app de React Native sin reescribir peticiones ni objetos de dominio.
- Se pueden probar solo las reglas de negocio, que es lo que diferencia al producto.

### Clase 5. Screaming Architecture

La pregunta habitual es qué estructura de carpetas recomienda. No hay una sola respuesta.

Screaming Architecture parte de algo que pasa al abrir un proyecto: en segundos se ve que usa React, Redux o MongoDB, y no se ve de qué va el negocio ni dónde está su lógica.

En lugar de carpetas `components`, `reducers`, `actions` o `api`, las carpetas son los objetos del negocio. En una tienda: `products`, `users`, `orders`. Dentro va la implementación del stack que hayas elegido.

El negocio queda arriba en la jerarquía porque es lo que no cambia. Si Platzi cambia de tecnología, sigue siendo una plataforma de educación online. Carpetas como cursos o estudiantes aguantan ese cambio. La tecnología está al servicio del negocio.

Él mismo admite que, por costumbre, al crear un proyecto sigue organizando por tecnología. El cambio de hábito no es fácil, y anima a probarlo.

## 3. Frameworks

### Clase 6. Tipos de renderizado

El tipo de renderizado cambia la aplicación más de lo que parece.

**Server Side Rendering.** Históricamente el servidor genera el HTML.

- Puede variar el HTML según la petición.
- Google indexa sin ejecutar JavaScript.
- Si JavaScript está desactivado, la página puede seguir funcionando.
- La persona ve contenido sin esperar a que baje todo el JavaScript. No se queda la pantalla en blanco.
- El servidor tiene que generar ese HTML. Si la página es muy compleja, la primera respuesta se alarga y eso también puede perjudicar rendimiento y SEO.

**Client Side Rendering.** Se popularizó después. El servidor manda un HTML vacío, o casi, y el JavaScript del navegador construye la página.

- El servidor trabaja menos y sale más barato.
- Google dedica un tiempo limitado a ejecutar JavaScript. Si la página tarda en mostrar el contenido, indexa solo lo que alcanzó.
- Sin JavaScript la aplicación no funciona.
- Hasta que ese JavaScript no descarga, no se ve la página.

**Static Site Generation.** Mezcla de los dos. El HTML se genera solo al compilar. El servidor lo entrega, no lo fabrica en cada visita. Se indexa bien y la persona ve algo sin esperar al JavaScript. No sirve cuando hay muchas variantes, como una búsqueda: habría que generar miles de ficheros y revalidarlos todo el tiempo.

**Incremental Static Regeneration.** Resuelve eso. El HTML estático se genera en la petición, solo si todavía no existe. La siguiente visita recibe el que ya está hecho. No es SSR: en SSR cada petición regenera el HTML; aquí se reutiliza.

**Islas.** Patrón muy reciente en la fecha del curso. Trozos pequeños de interactividad dentro de una página de servidor o estática. Él lo usó en la página de la MiduConf: casi todo era estático, y el contador de tiempo y el número de tickets eran islas.

Ejemplos con Platzi:

| Página | Modo | Por qué lo dice |
| --- | --- | --- |
| Búsqueda | SSR | «React» y «JavaScript» son búsquedas distintas. Hay demasiadas combinaciones para generarlas todas en estático |
| Portada | SSG | Cambia muy poco. Se genera al compilar |
| Ficha de un curso | ISR | Las valoraciones cambian, y no pasa nada si no están al segundo. Se regenera cada cierto tiempo |
| Comentarios de una clase | CSR | No importan para SEO y no son críticos para ver la clase |

### Clase 7. Next.js, Nuxt.js, Astro, Remix…

Hacer SSR, SSG e ISR a mano, más allá del renderizado en cliente, es complicado sin un framework. Un framework es un conjunto de herramientas y patrones ya decididos. A cambio de restricciones, da un entorno común y soluciones a problemas repetidos. La arquitectura es más amplia que el framework, y elegirlo cambia cómo se diseña.

Los que recorre, por impacto o por lo que veía prometedor:

**Next.js** (el de Platzi, sobre React). SSR, SSG e ISR. Las rutas salen de las carpetas, así que ordena el código. Lo que más valora: cero configuración, compilaciones rápidas, internacionalización de serie y crear endpoints del backend con archivos en `pages/api`. Con eso la arquitectura tiende a un monolito, porque cubre la aplicación completa, backend incluido. Lo retoma en la clase de monolitos.

**Remix** (de quienes hicieron React Router). Rutas anidadas, que en esa fecha Next.js todavía no tenía y ya anunciaba. Los formularios simplifican el estado que normalmente hace falta para validar.

**Nuxt** para Vue: servidor, cliente y estático incremental. **SvelteKit** para Svelte, a punto de su primera versión estable. **Angular Universal** para Angular. Sea cual sea la librería de UI, hay un framework para la aplicación completa.

**Islas.** Dos frameworks:

- **Astro.** Agnóstico de UI: React, Vue, Svelte, Preact, Solid, Lit. Una isla es un componente con una directiva que dice cuándo cobra vida en el cliente. Por defecto el componente es estático. Lo recomienda cuando hay poca interacción: un portafolio o una landing.
- **Fresh** (Deno y Preact). No hay paso de compilación: transforma el código al vuelo. El entorno de desarrollo y los despliegues son casi instantáneos.

Cuál elegir depende de necesidades y preferencias. La opción que considera más segura, por crecimiento y por impacto en la comunidad, es Next.js. Fuera de JavaScript nombra Django (Python), Laravel (PHP) y Ruby on Rails (Ruby). Rails sigue MVC de forma estricta. Esos encajan si el equipo ya domina ese lenguaje. Si no, prueba Next.js. Pese a ser más nuevo, tenía más descargas y más estrellas en GitHub que el resto de los que nombró.

## 4. Más allá del código

### Clase 8. Monorepositorios vs. multirepositorios

Estas decisiones parecen de organización y cambian la arquitectura.

**Multirepositorio.** Cada parte con vida propia va en su repo: frontend y backend, y dentro del frontend el design system, el tema, los tests end to end.

Ventajas que enumera:

- Versión independiente. Puedes iterar los tests sin tocar los componentes.
- Despliegue independiente. Cambias tokens de CSS del tema, publicas una versión y el continuous integration saca solo eso.
- Control de acceso. QA toca los tests, otro equipo los tokens, otro el backend.
- Autonomía: un repo evoluciona sin esperar al otro.
- Pull requests más pequeñas. Un rediseño puede caber solo en el repo del tema.

Desventajas:

- Casi no puedes usar las estrategias de Git de la clase siguiente.
- Sincronizar versiones es engorroso. Publicas el tema y luego hace falta otro pull request en la app para subir la dependencia. Aunque se automatice, pueden colarse cambios que no esperabas.
- Una funcionalidad nueva exige varios pull requests. Hay que enlazarlos, explicar el contexto y fusionarlos en orden. Lo llama una condición de carrera entre repos.
- Lo que más le pesa: fragmentación y silos. Los equipos se aíslan, cada repo tiene su propio CI y sus propias reglas (en uno el punto y coma es obligatorio y en otro no), y una mejora que beneficia a toda la aplicación queda partida.

Empresas que cita con esta estrategia: Netflix y Amazon. Su experiencia en Adevinta: durante años usaron multirepos y crear una funcionalidad podía suponer hasta cinco pull requests, compartidos por Slack. El feedback era lento. Publicaban en npm y luego abrían un pull request en la app principal para recoger la versión. Mucho trabajo manual. Por eso se movieron a monorepo.

**Monorepositorio.** Todo el código que la aplicación necesita para funcionar vive en un repo, partido en paquetes: frontend, backend, tema, tests. Montarlo es un reto: el CI es más grande, tiene que convivir mucho código y los equipos tienen que saber trabajar así. Cuando está resuelto:

- Quien entra clona un solo repo. El onboarding es corto.
- Refactorizar se hace con todo el contexto, los tests incluidos.
- Se acaba la configuración y las dependencias duplicadas.
- Una funcionalidad cabe en un solo pull request.
- Todos los equipos ven el mismo código y las conversaciones sobre el producto son más profundas.

No es perfecto. El CI puede sentirse más lento, aunque si sumas el tiempo de todos los CI separados el monorepo a menudo gana. Hay que descargar todo el código. Con miles de commits, clonar tarda más. Se puede evitar bajar todo el historial.

Google y Facebook lo usan con miles de componentes. En código abierto, Babel: una carpeta `packages` con todo lo que publican.

Al migrar en Adevinta, una feature (código, tests y CSS) cabía en un pull request, se podía desplegar a una URL para verla, y desaparecieron los repos abandonados con nombres parecidos que la gente clonaba por error. El consejo es migrar de a poco: si hay 25 repos, se van metiendo en uno.

Cuándo no meterlo todo junto: equipos enormes, frontend y backend que no van a colaborar (a veces el frontend en el monorepo y el backend fuera), miles de paquetes, lenguajes distintos, o una cultura que no quiere que los equipos hablen. Lo que mejor funciona dentro de un monorepo es el mismo stack, el mismo lenguaje, el mismo framework y las mismas reglas de linter. Si la empresa quiere que surjan conversaciones sobre el producto y sobre la experiencia de desarrollo, el monorepo es la opción que defiende.

### Clase 9. Flujos de trabajo en Git para trabajar en equipo

Cuatro estrategias: Gitflow, GitHub Flow, Trunk-Based Development y Ship/Show/Ask.

**Gitflow.** Durante años fue el estándar. Hoy, en aplicaciones web, ya no tanto.

Dos ramas largas: `main` (lo que está en producción) y `develop` (lo que se está validando para la próxima versión). Cada commit a `main` es una versión de producción. Además hay tres tipos de ramas de apoyo: feature, release y hotfix. El resultado suele ser un lío de ramas que hay que comprobar unas contra otras, con conflictos al fusionar. Todo está muy controlado y es poco ágil.

Sigue teniendo sentido en productos con versiones fuertes a la vez, como apps móviles o de escritorio. El creador, Vincent Driessen, añadió en 2020 una nota al artículo original: el desarrollo de software, sobre todo en frontend, evolucionó y Gitflow ya no es siempre la mejor opción.

**GitHub Flow.** De GitHub, para equipos que despliegan a menudo. Hay `main`, siempre desplegable, y el resto de ramas vuelven por pull request. Es habitual en código abierto porque simplifica la contribución de gente de fuera, y él lo usó años en empresa. Toda la organización ve lo que va a producción y puede comentar. Encaja con integración continua, pruebas, estándares y hasta un despliegue de la rama para ver los cambios. También vale en GitLab o Bitbucket. El coste es esperar el feedback antes de integrar.

**Trunk-Based Development.** La más antigua, de cuando no era fácil mantener ramas. Casi todo el trabajo ocurre en una sola rama, el tronco (`main`). Las ramas auxiliares, si existen, duran muy poco: cuanto más tiempo están fuera, más difícil es integrarlas. La consigna es hacer commit a `main` con frecuencia y con cambios pequeños. Pull requests solo cuando hagan falta, y cortas.

No es solo para proyectos pequeños. Google y Facebook lo usan en monorepos enormes, si se cumplen estas condiciones:

1. Integración continua que compruebe que el código funciona y cumple el estándar (linters, complejidad).
2. Pair programming o mob programming. No hace al equipo más lento: hay menos errores, se comparte el conocimiento y las tareas difíciles se vuelven factibles.
3. Commits constantes y pequeños. Un commit enorme, o una rama de miles de líneas, no se puede revisar ni integrar.
4. Una red de seguridad que deshaga un despliegue malo. El ejemplo es una tienda cuya conversión cae de golpe y vuelve sola a la versión anterior. De eso habló en la PlatziConf, en la charla de perderle el miedo a desplegar en viernes.
5. Que cada día sea igual: sin día de despliegue, sin code freeze, sin viernes prohibido. El tronco siempre se puede integrar y desplegar.

Pide un equipo maduro. A cambio: integración continua, menos fricción, menos trabajo manual y despliegue continuo.

**Ship / Show / Ask.** Junta los pull requests de GitHub Flow con la velocidad del tronco. Cada persona elige, con responsabilidad:

- **Ship.** Se fusiona a `main` sin revisión de compañeros. Siguen haciendo falta checks de tests y linter. Sirve para un arreglo pequeño, documentación, un test nuevo, una traducción, o una funcionalidad que ya sigue un patrón acordado. No sirve para la feature más grande que se te ocurra.
- **Show.** Se abre el pull request, corre el CI, los tests, el linter y el entorno de pruebas, y se fusiona sin esperar la revisión humana. La revisión puede ocurrir después, por ejemplo en una reunión. Sirve para bugs de los que se quiere dejar constancia, refactors pequeños y funcionalidades con pruebas.
- **Ask.** Igual que Show, pero aquí sí se espera la conversación antes de fusionar. Para alguien en onboarding, para un cambio grande o dudoso, o cuando falta algo externo (una API) para poder fusionar. No es pedir una aprobación general: es abrir el debate e indicar qué se está preguntando. La rama debe durar lo mínimo.

La idea es responsabilizar a cada persona, dar autonomía y no separar al equipo por años de experiencia. Hace falta confianza, y no todos los equipos la tienen el primer día. Puede ser la aspiración, porque obliga a tener tests, CI y despliegues rápidos.

### Clase 10. Objetivo: crear una plataforma web

Cada vez más empresas crean un equipo de plataforma. En Adevinta él lo lideraba.

El problema, con un ejemplo: el equipo A empaqueta con Webpack, el equipo B con Vite, y un tercero usa Webpack con una configuración distinta. Cada uno tiene su ESLint y su Prettier. Integrar y mantener eso no escala.

En Adevinta, con multirepos, cada repo tenía su linter. Un cambio de reglas exigía un pull request en todos, y no se hacía. Se multiplicaba por vertical: coches, pisos, empleo.

El equipo de plataforma construye la base común: el mismo linter, la misma configuración de empaquetado, y a veces una herramienta que esconde la implementación. Los equipos no ven Webpack; usan algo más simple que ya trae la arquitectura decidida.

No es el rol clásico de arquitecto. El arquitecto diseña. El equipo de plataforma construye software, herramientas, reglas y configuraciones para que los demás puedan seguir esa arquitectura. A veces conviene prescindir de la figura de arquitecto y que la plataforma diseñe a partir de lo que los equipos necesitan. La arquitectura se trata como un producto y los desarrolladores son quienes la usan. Así se adapta al negocio y al producto, no solo a un diseño previo.

Tiene sentido cuando hay varios equipos de frontend. Los de producto se centran en la experiencia y no reinventan soluciones que ya son comunes. Las mejoras de la plataforma llegan a todos casi al momento, y colaborar duele menos.

El roce: los perfiles senior quieren decidir por su cuenta. Conseguir que la gente se sienta parte de las decisiones de la plataforma es un reto, y no siempre se puede contentar a todo el mundo.

## 5. Tendencias en la arquitectura

### Clase 11. La mala fama de los monolitos

Empieza por la palabra: un monolito es un bloque de roca de una sola pieza. En software, una aplicación monolítica junta vistas, lógica de negocio y acceso a datos en el mismo código, con un despliegue unificado.

La mala fama viene de que se ven difíciles de mantener y de escalar, y de que las capas están tan acopladas que un cambio rompe otra cosa que no tenía que ver.

En Adevinta el monolito era C# con .NET. Tocar un trozo de frontend obligaba a desplegar toda la aplicación, APIs incluidas. El despliegue era lento y subir a producción daba miedo. Pasaron a microservicios en el backend, el frontend se separó en una solución propia con React y renderizado en servidor, y crearon un design system común para no redibujar el mismo botón en cada equipo. Mejoró la experiencia de desarrollo, la escala y los tiempos de despliegue.

El monolito no es malo por ser monolito. Con mala planificación se convierte en un plato de espagueti. Next.js o Ruby on Rails favorecen ese diseño y funcionan bien. Incluso dentro de un monolito se puede desplegar por partes: Vercel lo hace solo, y a mano se puede hacer con commits semánticos o mirando qué ficheros cambiaron.

No lo descartes de entrada. Para un proyecto pequeño, o uno que tiene que iterar muy rápido, puede ser la mejor opción.

### Clase 12. Microfrontends

Dividen la interfaz en aplicaciones independientes. En Spotify, la lista, el buscador y el reproductor podrían ser aplicaciones distintas, cada una con su despliegue. Quien usa la web sigue viendo una sola aplicación.

No resuelven todos los problemas. La idea de que cada equipo use su framework (React, Angular, Svelte y Vue en la misma página) es el ejemplo que más circula, y lo que produce es peor experiencia: más JavaScript y más tiempo de carga.

Para qué sí: desplegar más rápido, bajar la incertidumbre de cada salida a producción y dar autonomía a los equipos.

El coste es orquestarlos: compartir estado y hacer que se hablen añade complejidad. Si la aplicación es pequeña y hay pocos equipos, ni te lo plantees. Si es grande y una parte es muy compleja, se puede extraer solo esa parte. No hace falta partir toda la interfaz. El ejemplo es la búsqueda de alojamiento de Airbnb: es compleja y es central para el negocio. El resto de la página puede seguir igual.

No arregla problemas que en realidad son de diseño o de cómo están organizados los equipos.

### Clase 13. Backend for Frontend

Durante años las APIs fueron REST: cada endpoint es una operación sobre un recurso. Con el ejemplo de Medium, los datos de una persona salen de una petición, sus posts de otra y sus comentarios de otra. Esa cascada es under-fetching: no llega todo en una sola llamada. El caso contrario es over-fetching: pides los posts completos cuando solo querías la lista de identificadores, y pagas datos de más.

Un endpoint que devuelva justo lo que esa pantalla necesita, y solo esos campos, es un backend hecho para el frontend. El frontend no sabe cómo están implementadas las APIs de atrás, así que se pueden cambiar sin tocar la vista. También se escribe menos lógica en la interfaz, porque ya no hay que mapear y juntar objetos a mano.

Hacer un endpoint ad hoc por cada necesidad no escala. Una web y una app móvil acaban con dos APIs, y el trabajo se repite.

Se puede implementar con cualquier tecnología. La que destaca es **GraphQL** (Meta): un lenguaje de consulta en un solo endpoint. El cliente dice qué campos quiere, junta recursos en una petición y todos los equipos consumen la misma API. Mejora la autonomía y la experiencia, y añade una pieza que hay que mantener. Si hay pocos endpoints o los datos son simples, no compensa. A veces basta un endpoint pequeño en el propio framework, como en Next.js. Si la API es compleja y la consumen varios clientes, GraphQL ayuda.

La alternativa reciente que nombra es **tRPC**: APIs tipadas de punta a punta con TypeScript, sin escribir un esquema ni generar código.

### Clase 14. ¿Cómo elegir mi arquitectura de frontend y framework?

No hay una receta. Hay cinco pautas.

1. No te adelantes. Empieza simple y añade capas cuando la aplicación crezca. No pongas GraphQL el primer día si no sabes si lo vas a necesitar.
2. Evita tecnología que aporta poco y ata mucho. Redux se usó mucho para problemas que no lo necesitaban. Si no hay estado global, no lo uses. Si el estado global es pequeño, mira React Context o Zustand. Redux, cuando de verdad haga falta.
3. No te obsesiones con la tecnología. Si la aplicación funciona con algo que tiene 20 años, no lo cambies por la novedad. A eso lo llama hype driven development.
4. Como mínimo, separa las llamadas a APIs de la vista. Aunque Clean Architecture o MVC te den vértigo, no dejes un `axios` o un `fetch` dentro del `useEffect` de un componente de React. Sácalo a una función en otro archivo e impórtala. Desde ahí se puede ir a patrones más complejos.
5. Mira al equipo y al mercado de tu zona. La arquitectura parece un reto técnico y acaba siendo de personas. No tiene sentido Clean Architecture si nadie del equipo puede liderarla. Cuenta el caso de un equipo que usó Ramda para programar en funcional: se fueron dos personas y no encontraron a nadie que pudiera mantener ese código, así que lo reescribieron.

Cada proyecto y cada equipo son distintos. Equivocarse es normal: la arquitectura también se itera, muchas veces a partir del error. La experiencia es lo que mejora la siguiente decisión.

## 6. Siguientes pasos

### Clase 15. ¿Y ahora por dónde sigo?

En los recursos del curso deja rutas para seguir con lo que se nombró, entre ello Next.js y GraphQL, y el curso de Fundamentos de Arquitectura de Software, para el papel de quien diseña y para analizar requerimientos.

Lecturas:

- *Clean Architecture*, Robert C. Martin. Léelo y no lo trates como biblia. Aporta ideas y no es la única forma de hacer las cosas. Mucha gente se obsesiona con él.
- *The Pragmatic Programmer*, Andrew Hunt y David Thomas. Anécdotas y consejos sobre cómo se trata el código.
- *Patterns.dev*, Addy Osmani y Lydia Hallie. Gratuito. Patrones de diseño del frontend.
- *Aprendiendo Git*, del propio Midu. Sobre todo la parte de estrategias de ramas y de fusión, con ventajas, desventajas y lo que le pasó al usarlas.

Cierra invitándote a probar las ideas del curso. Está en redes como Midudev y hace stream en Twitch.

## Lo que el curso repite

Tres ideas vuelven en el audio y atan el resto:

- La arquitectura es una guía, no una garantía. La perfección no existe y equivocarse forma parte de iterarla.
- Separar responsabilidades (vista, datos, negocio) es el objetivo de los patrones. El mínimo exigible, aunque no adopts Clean Architecture, es no mezclar la llamada a la API con el componente que pinta.
- Elige por el equipo, el tamaño del producto y lo que ya duele. Monolito, monorepo, microfrontend, GraphQL o Redux entran cuando el problema ya está, no porque estén de moda.
