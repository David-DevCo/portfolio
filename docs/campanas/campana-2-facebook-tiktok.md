# Campaña 2 · Facebook y TikTok · One Person Company

**Talleres activos:** 01 Web Full Stack desde Cero con JavaScript · 02 Apps Móviles MVP con Flutter y Firebase
**Duración de cada taller:** 4 semanas · 80 horas · lunes a viernes, 4 h diarias
**Jornadas (sujetas a cupo):** Mañana 8:00 a. m. – 12:00 p. m. · Noche 6:00 p. m. – 10:00 p. m.
**Lugar:** Presencial · Instituto IDEGO · Cl. 16 #40A-40, Villavicencio
**Servicios B2B:** software a la medida, automatización e IA para empresas locales
**Meta de la campaña:** conversaciones por WhatsApp de personas interesadas en pre-inscribirse (cursos) o agendar un diagnóstico (servicios).

Los talleres no tienen fecha fija: hay pre-inscripción por jornada y el grupo abre cuando se llena el cupo. El precio se da por WhatsApp; no aparece en ninguna pieza.

---

## 1. Configuración en el Administrador de anuncios

| Campo | Valor |
|---|---|
| Objetivo | **Interacción → Mensajes** (destino: WhatsApp, número 323 280 52 47) |
| Presupuesto | Empieza con **COP 20.000–25.000 diarios** a nivel de campaña (Advantage+ / CBO) para cursos y un conjunto aparte de **COP 10.000–15.000 diarios** para servicios. Ajusta según el costo por conversación de la primera semana. |
| Ubicaciones | Advantage+ (automáticas). Las piezas 4:5 sirven para feed; las 9:16 para Stories y Reels. |
| Mensaje de bienvenida | Usa el mensaje prellenado de la sección 5 (cada enlace ya trae jornada y taller). |

### Públicos

| Conjunto | Ubicación | Edad | Notas |
|---|---|---|---|
| Cursos (Web, Flutter, OPC) | Villavicencio + 25 km | 16–35 | Intereses: programación, desarrollo de software, emprendimiento, inteligencia artificial, ChatGPT, estudiantes universitarios, ingeniería de sistemas. |
| Servicios | Villavicencio + 25 km | 25–55 | Dueños de negocio y pymes. Intereses: administración de empresas, pequeños negocios, contabilidad, facturación electrónica, comercio. |

- Los talleres aceptan desde 16 años, pero Meta solo permite segmentar a menores de 18 por edad y ubicación, sin intereses. Si quieres llegar a 16–17, crea un segundo conjunto de anuncios aparte, de 16 a 17 años, sin intereses y con poco presupuesto. El conjunto principal de cursos se configura de 18 a 35.
- Los talleres son presenciales: no conviene ampliar el radio más allá de 25 km. Servicios puede ir también virtual.
- Alternativa: deja Advantage+ Audience activado con estos intereses como sugerencia. Con poco presupuesto en una ciudad mediana suele funcionar mejor que un público muy cerrado.

---

## 2. Piezas (en `public/img/anuncios/<grupo>/{meta,tiktok}/`, sufijo `-oscuro`)

Se generan con `npm run campana-2`.

| Archivo | Formato | Texto grande | Uso |
|---|---|---|---|
| `talleres/paraguas/meta/m4-no-se-por-donde-oscuro.png` | 4:5 (1080x1350) | ¿NO SABES DE TECNOLOGÍA? | Anuncio 0B |
| `talleres/paraguas/tiktok/m4-no-se-por-donde-oscuro.png` | 9:16 (1080x1920) | ¿NO SABES DE TECNOLOGÍA? | Publicación orgánica en TikTok (0B) |
| `talleres/web-fullstack/meta/a-aspiracion-oscuro.png` | 4:5 | NO NECESITAS 5 AÑOS PARA CREAR SOFTWARE. | Anuncios 0A y 1 |
| `talleres/web-fullstack/tiktok/a-aspiracion-oscuro.png` | 9:16 | NO NECESITAS 5 AÑOS PARA CREAR SOFTWARE. | Publicación orgánica en TikTok |
| `talleres/flutter-mvp/meta/a-idea-app-oscuro.png` | 4:5 | DE IDEA A APP EN TU CELULAR EN 4 SEMANAS. | Anuncio 2 |
| `talleres/flutter-mvp/tiktok/a-idea-app-oscuro.png` | 9:16 | DE IDEA A APP EN TU CELULAR EN 4 SEMANAS. | Publicación orgánica en TikTok |
| `empresas/meta/excel-oscuro.png` | 4:5 | ¿TU EMPRESA SIGUE OPERANDO EN EXCEL? | Anuncio 3 |
| `empresas/tiktok/excel-oscuro.png` | 9:16 | ¿TU EMPRESA SIGUE OPERANDO EN EXCEL? | Publicación orgánica en TikTok |

Las piezas de cursos llevan la franja "Mañana 8–12 · Noche 6–10 · Instituto IDEGO" y el WhatsApp 323 280 52 47. La de servicios lleva "10+ años en producción", "Diagnóstico gratis" y el WhatsApp. Ninguna muestra precio. Las 9:16 respetan las zonas seguras de TikTok (nada importante en los 140 px de arriba, los 420 px de abajo ni los 160 px de la derecha).

### Prueba A/B: anuncio 0A vs 0B

Pon los anuncios 0A y 0B en el mismo conjunto de anuncios de cursos (con los anuncios 1 y 2). A los 4–5 días, apaga el que tenga mayor costo por conversación de WhatsApp.

### Variante "Geométrico lima" (14 piezas)

Se generan con `npm run campana-2-lima` en `public/img/anuncios/<grupo>/{meta,tiktok}/` (sufijo `-lima`). Usan el mismo texto que las oscuras, sin foto ni precio. Plantilla: `scripts/plantillas/pieza.html` (+ `lima.css`); los textos compartidos están en `scripts/facebook/campana-2-temas.js`. Las 9:16 respetan las zonas seguras de TikTok.

| Archivo | Formato | Diseño | Uso / anuncio con el que se empareja |
|---|---|---|---|
| `talleres/paraguas/meta/m4-no-se-por-donde-lima.png` | 4:5 | Geométrico | Anuncio 0B (contra `talleres/paraguas/meta/m4-no-se-por-donde-oscuro.png` oscura) |
| `talleres/paraguas/tiktok/m4-no-se-por-donde-lima.png` | 9:16 | Geométrico | Orgánico TikTok (0B) |
| `talleres/web-fullstack/meta/a-aspiracion-lima.png` | 4:5 | Geométrico | Anuncios 0A y 1 (contra `talleres/web-fullstack/meta/a-aspiracion-oscuro.png` oscura) |
| `talleres/web-fullstack/tiktok/a-aspiracion-lima.png` | 9:16 | Geométrico | Orgánico TikTok |
| `talleres/flutter-mvp/meta/a-idea-app-lima.png` | 4:5 | Geométrico | Anuncio 2 (contra la oscura) |
| `talleres/flutter-mvp/tiktok/a-idea-app-lima.png` | 9:16 | Geométrico | Orgánico TikTok |
| `empresas/meta/excel-lima.png` | 4:5 | Geométrico | Anuncio 3 (contra la oscura) |
| `empresas/tiktok/excel-lima.png` | 9:16 | Geométrico | Orgánico TikTok |
| `talleres/web-fullstack/meta/a-resumen-bento.png` | 4:5 | Bento (tarjetas) | Anuncios 0A y 1; prueba Bento vs geométrica |
| `talleres/web-fullstack/tiktok/a-resumen-bento.png` | 9:16 | Bento | Orgánico TikTok |
| `talleres/flutter-mvp/meta/a-resumen-bento.png` | 4:5 | Bento | Anuncio 2; prueba Bento vs geométrica |
| `talleres/flutter-mvp/tiktok/a-resumen-bento.png` | 9:16 | Bento | Orgánico TikTok |
| `empresas/meta/excel-split.png` | 4:5 | Split (lima + tablero oscuro) | Anuncio 3; prueba Split vs geométrica |
| `empresas/tiktok/excel-split.png` | 9:16 | Split (vertical) | Orgánico TikTok |

### Prueba A/B de estilo

1. **Oscura con foto vs. lima, mismo texto.** Para cada anuncio (0B, 1, 2, 3) crea dos versiones con el mismo texto principal: una con la pieza oscura con foto y otra con la lima geométrica.
2. **Después, entre diseños lima.** En cursos, Bento vs. geométrica (anuncios 1 y 2). En servicios, Split vs. geométrica (anuncio 3).
3. Ponlas en el mismo conjunto de anuncios y a los **4–5 días apaga la de mayor costo por conversación** de WhatsApp. Compara solo piezas que compartan texto para que el resultado se deba al estilo.

---

## 3. Textos de los anuncios

### Anuncio 0A · Gancho OPC "No necesitas 5 años"

Pieza: `talleres/web-fullstack/meta/a-aspiracion-oscuro.png` (o la que prefieras para el paraguas).

No necesitas 5 años de universidad ni un equipo de 10 personas para lanzar tus propias herramientas o apps.
Hoy el juego favorece a la One Person Company: una sola persona con bases reales, el stack correcto y apoyo de IA puede construir, probar y operar productos en semanas.
En CodeJar entrenas learning by doing (4 semanas / 80 horas, cupo piloto en Villavicencio):
Web Full Stack desde cero: entiende cómo funciona la web por dentro y arma sistemas completos con JavaScript.
Apps Móviles MVP (Flutter + Firebase): lleva una idea a tu celular con login, base de datos y archivos listos para validar.
Horarios sujetos a cupo: Mañana (8:00 a. m. – 12:00 p. m.) o Noche (6:00 p. m. – 10:00 p. m.).
Escríbenos por WhatsApp (323 280 52 47) y aparta tu lugar en el grupo piloto.

### Anuncio 0B · Gancho OPC "¿No sabes de tecnología?"

Pieza: `talleres/paraguas/meta/m4-no-se-por-donde-oscuro.png`.

¿No sabes de tecnología?
Eso no te detiene si tienes ganas de construir. No necesitas 5 años de universidad ni un equipo de 10 para empezar a crear tus propias ideas o automatizar procesos con las bases y herramientas necesarias.
En CodeJar aprendes haciendo en 4 semanas (80 horas), con la IA como multiplicador:
Web Full Stack desde Cero (JavaScript): entiende cómo funciona un sistema web y arma tu primera pieza operativa.
Apps Móviles MVP (Flutter + Firebase): lleva una idea a tu celular y valida con usuarios reales.
Horarios sujetos a cupo: Mañana (8:00 a. m. – 12:00 p. m.) o Noche (6:00 p. m. – 10:00 p. m.).
Escríbenos al WhatsApp 323 280 52 47 y te contamos del grupo piloto.

Pieza visual 0B: Texto grande "¿NO SABES DE TECNOLOGÍA?" · Subtexto "One Person Company · Bases reales + IA · 4 semanas · Villavicencio" · Franja "Mañana 8–12 · Noche 6–10 · Instituto IDEGO · WhatsApp 323 280 52 47".

### Anuncio 1 · Taller 01 Web Full Stack (ángulo: No esperes 5 años)

Pieza: `talleres/web-fullstack/meta/a-aspiracion-oscuro.png`.

Texto principal:
No necesitas ir 5 años a la universidad para empezar a construir tus propias ideas ni para entender cómo funciona el software real. 🚀
Mientras muchos se quedan atrapados viendo tutoriales sueltos o dependiendo de que la IA "adivine" el código, en CodeJar aprendes construyendo desde el día 1 (learning by doing).
En 4 semanas intensivas (80 horas) armas un sistema web completo desde cero con JavaScript:
✅ Lógica real, protocolo HTTP y asincronía (async/await).
✅ Tu propia API REST con Node.js/Express y base de datos SQL.
✅ Interfaz web conectada y desplegada en internet.
📍 Presencial en Villavicencio (Instituto IDEGO).
⏰ Dos jornadas disponibles según cupo: Mañana (8:00 a. m. – 12:00 p. m.) o Noche (6:00 p. m. – 10:00 p. m.).
🎯 Grupo piloto reducido con precio de lanzamiento.
Escríbenos ahora por WhatsApp y reserva tu horario antes de que se cierren los cupos 👇
Título: Crea software real en 4 semanas (Sin relleno)
Descripción: Grupo piloto en Villavicencio · Mañana o Noche
Botón: Enviar mensaje de WhatsApp

### Anuncio 2 · Taller 02 Flutter + Firebase (ángulo: velocidad de producto)

Pieza: `talleres/flutter-mvp/meta/a-idea-app-oscuro.png`.

Texto principal:
¿Tienes una idea de app móvil y sigues posponiéndola porque crees que tomará meses o un equipo gigante? 📱⚡
Hoy con las herramientas correctas puedes construir y lanzar tu Producto Mínimo Viable (MVP) en semanas, no en años.
En este taller práctico de 4 semanas en Villavicencio construyes tu propia app móvil funcional en Android/iOS usando Flutter y Firebase:
✅ Pantallas fluidas y navegación real desde cero.
✅ Registro de usuarios, base de datos en tiempo real y subida de archivos.
✅ Sales con la app instalada y funcionando en tu propio teléfono.
📍 Instituto IDEGO, Villavicencio (Lunes a viernes, 4 h/día).
⏰ Elige tu jornada: 8:00 a. m. – 12:00 p. m. o 6:00 p. m. – 10:00 p. m. (apertura sujeta a cupo mínimo).
Cupos piloto limitados. Toca el botón y aparta tu lugar 👇
Título: Lanza tu App Móvil MVP en 4 semanas
Descripción: Flutter + Firebase · Taller 100% práctico
Botón: Enviar mensaje de WhatsApp

### Anuncio 3 · Servicios B2B (empresarios locales)

Pieza: `empresas/meta/excel-oscuro.png`. Público: conjunto de servicios (25–55 años).

Texto principal:
¿Tu empresa en Villavicencio sigue controlando inventarios, pedidos o cartera en hojas de cálculo sueltas? ⚠️
Cada hora que tu equipo pierde digitando datos a mano o respondiendo lo mismo por WhatsApp es dinero y clientes que se pierden todos los meses.
En CodeJar desarrollamos software web a la medida e implementamos automatización e Inteligencia Artificial solo donde realmente genera ahorro y control:
🔹 Sistemas internos de inventario, facturación y operación.
🔹 Integración con WhatsApp, pasarelas de pago y facturación electrónica.
🔹 Asistentes con IA entrenados con los datos de tu empresa.
Más de 10 años llevando sistemas reales a producción.
Agenda hoy un diagnóstico presencial en Villavicencio o virtual sin compromiso 👇
Título: Automatiza tu empresa y deja el Excel atrás
Descripción: Software a la medida e IA en Villavicencio
Botón: Enviar mensaje de WhatsApp

### Correcciones sugeridas (no aplicadas)

Los textos de arriba se copiaron tal cual. Cambios que conviene considerar:

- "Bootcamp" cambia a "Taller".
- "learning by doing" cambia a "aprendes haciendo" (anuncios 0A y 1).
- "IA entrenada con los datos" cambia a "que trabaja con los datos" (anuncio 3, "Asistentes con IA entrenados con los datos de tu empresa" pasaría a "Asistentes con IA que trabajan con los datos de tu empresa").

---

## 4. Mensaje prellenado de WhatsApp y enlaces

Mensaje para cursos:

> Hola David, vi la publicidad de CodeJar. Me interesa el taller de [Web Full Stack / Apps Flutter MVP] y prefiero el horario de [Mañana 8am–12pm / Noche 6pm–10pm]. ¿Me das más info del grupo piloto?

Mensaje para servicios:

> Hola David, vi la publicidad de CodeJar. Quiero agendar un diagnóstico para mi empresa.

Usa un enlace distinto por anuncio y jornada. Así mides qué combinación se llena primero.

| Uso | Enlace |
|---|---|
| Web · Mañana | https://wa.me/573232805247?text=Hola%20David%2C%20vi%20la%20publicidad%20de%20CodeJar.%20Me%20interesa%20el%20taller%20de%20Web%20Full%20Stack%20y%20prefiero%20el%20horario%20de%20Ma%C3%B1ana%208am%E2%80%9312pm.%20%C2%BFMe%20das%20m%C3%A1s%20info%20del%20grupo%20piloto%3F |
| Web · Noche | https://wa.me/573232805247?text=Hola%20David%2C%20vi%20la%20publicidad%20de%20CodeJar.%20Me%20interesa%20el%20taller%20de%20Web%20Full%20Stack%20y%20prefiero%20el%20horario%20de%20Noche%206pm%E2%80%9310pm.%20%C2%BFMe%20das%20m%C3%A1s%20info%20del%20grupo%20piloto%3F |
| Flutter · Mañana | https://wa.me/573232805247?text=Hola%20David%2C%20vi%20la%20publicidad%20de%20CodeJar.%20Me%20interesa%20el%20taller%20de%20Apps%20Flutter%20MVP%20y%20prefiero%20el%20horario%20de%20Ma%C3%B1ana%208am%E2%80%9312pm.%20%C2%BFMe%20das%20m%C3%A1s%20info%20del%20grupo%20piloto%3F |
| Flutter · Noche | https://wa.me/573232805247?text=Hola%20David%2C%20vi%20la%20publicidad%20de%20CodeJar.%20Me%20interesa%20el%20taller%20de%20Apps%20Flutter%20MVP%20y%20prefiero%20el%20horario%20de%20Noche%206pm%E2%80%9310pm.%20%C2%BFMe%20das%20m%C3%A1s%20info%20del%20grupo%20piloto%3F |
| Servicios | https://wa.me/573232805247?text=Hola%20David%2C%20vi%20la%20publicidad%20de%20CodeJar.%20Quiero%20agendar%20un%20diagn%C3%B3stico%20para%20mi%20empresa. |

Los anuncios 0A y 0B presentan los dos talleres: usa el enlace de Web (o Flutter) de la jornada que quieras medir, o el número sin texto prellenado.

---

## 5. TikTok

TikTok Ads exige video. Los PNG 9:16 sirven para **publicaciones orgánicas de foto** (carrusel o foto única). Si quieres pautar en TikTok, el paso opcional es adaptar `scripts/video/generar.js` para generar un video 9:16 con estos mismos textos.

### Caption por pieza

| Pieza | Caption |
|---|---|
| `talleres/paraguas/tiktok/m4-no-se-por-donde-oscuro.png` | ¿No sabes de tecnología? Con bases reales y la IA como multiplicador puedes construir tus ideas en 4 semanas. Cupo piloto en Villavicencio. Escríbenos al 323 280 52 47. #Villavicencio #OnePersonCompany #AprenderAProgramar #IA #CodeJar |
| `talleres/web-fullstack/tiktok/a-aspiracion-oscuro.png` | No necesitas 5 años para crear software. 4 semanas, JavaScript de punta a punta y un sistema web real. Mañana o noche en Villavicencio. WhatsApp 323 280 52 47. #Villavicencio #OnePersonCompany #JavaScript #DesarrolloWeb #CodeJar |
| `talleres/flutter-mvp/tiktok/a-idea-app-oscuro.png` | De idea a app en tu celular en 4 semanas con Flutter y Firebase. Cupos piloto. WhatsApp 323 280 52 47. #Villavicencio #OnePersonCompany #Flutter #Firebase #AppsMoviles |
| `empresas/tiktok/excel-oscuro.png` | ¿Tu empresa sigue operando en Excel? Software a la medida e IA con 10+ años en producción. Diagnóstico gratis. WhatsApp 323 280 52 47. #Villavicencio #OnePersonCompany #Automatizacion #Pymes #CodeJar |

---

## 6. Respuesta en WhatsApp (cuando escriban por un taller)

### Web Full Stack

> ¡Hola! Gracias por escribir. Te cuento del taller:
>
> 💻 *Desarrollo Web Full Stack desde Cero con JavaScript*
> ⏱ 4 semanas, 80 horas, lunes a viernes (4 h diarias)
> 📍 Presencial en Instituto IDEGO, Cl. 16 #40A-40, Villavicencio
> ✅ Terminas con tu primera pieza operativa: un sistema web full stack con API propia y base de datos, desplegado en internet
>
> Jornadas (sujetas a cupo): Mañana 8:00 a. m. – 12:00 p. m. o Noche 6:00 p. m. – 10:00 p. m. ¿Cuál prefieres?
>
> Valor del taller: [PRECIO]. Formas de pago: [FORMAS DE PAGO].
>
> Para dejarte pre-inscrito necesito tu nombre completo y número de documento.
>
> Temario y brochure: https://codejar.me/cursos/fullstack-js

### Apps Flutter MVP

> ¡Hola! Gracias por escribir. Te cuento del taller:
>
> 📱 *Creación de Apps Móviles y MVPs con Flutter y Firebase*
> ⏱ 4 semanas, 80 horas, lunes a viernes (4 h diarias)
> 📍 Presencial en Instituto IDEGO, Cl. 16 #40A-40, Villavicencio
> ✅ Terminas con tu MVP instalado en tu celular, con registro de usuarios, base de datos en tiempo real y archivos
>
> Jornadas (sujetas a cupo): Mañana 8:00 a. m. – 12:00 p. m. o Noche 6:00 p. m. – 10:00 p. m. ¿Cuál prefieres?
>
> Valor del taller: [PRECIO]. Formas de pago: [FORMAS DE PAGO].
>
> Este taller pide bases de programación o haber hecho el taller Web. Cuéntame tu experiencia para orientarte mejor.
>
> Para dejarte pre-inscrito necesito tu nombre completo y número de documento.
>
> Temario y brochure: https://codejar.me/cursos/flutter-firebase-mvp

Si no indicó jornada, pregúntala. Cuando confirme, da el precio y la forma de pago, y pide nombre completo y documento para la pre-inscripción.

---

## 7. Qué medir cada semana

| Métrica | Dónde | Para qué |
|---|---|---|
| Costo por conversación iniciada | Administrador de anuncios | Saber qué anuncio apagar (0A vs 0B a los 4–5 días) |
| Conversaciones por enlace (Web/Flutter × mañana/noche) | WhatsApp | Ver qué taller y jornada se llena primero |
| Pre-inscripciones (nombre y documento recibidos) | Tu registro | La métrica que importa |
| Diagnósticos agendados (servicios) | WhatsApp / agenda | Resultado del anuncio 3 |
| CTR del enlace / frecuencia | Administrador de anuncios | Si la frecuencia pasa de 3, rota las piezas |
| Vistas y comentarios en TikTok | TikTok | Qué caption y pieza orgánica funcionan |

---

## 8. Antes de lanzar

- [ ] Desplegar la web para que `codejar.me/cursos/fullstack-js` y `codejar.me/cursos/flutter-firebase-mvp` estén en línea.
- [ ] Confirmar que los brochures estén en línea: `/brochures/fullstack-js.pdf` y `/brochures/flutter-firebase-mvp.pdf`.
- [ ] Definir el precio, las formas de pago y cuántos cupos hay por jornada.
- [ ] Conectar WhatsApp a la página de Facebook (Configuración → Cuentas vinculadas).
- [ ] Cargar las respuestas del punto 6 como mensajes rápidos en WhatsApp Business.
- [ ] Probar los 5 enlaces `wa.me` desde un celular.
