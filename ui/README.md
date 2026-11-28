# Cambios de UI sobre `Axo.html`

El repo solo tiene el `Axo.html` compilado. Mientras no esté el código fuente, las mejoras se hacen de dos formas:

1. **Archivos aparte** que `Axo.html` carga al final del `<body>`. Esto es lo preferido.
2. **Parches puntuales al bundle**, solo cuando no hay otra forma. Cada uno reemplaza un fragmento que aparece una sola vez.

Cuando llegue el código fuente de React, hay que **volver a aplicar** cada punto de este documento en los componentes. Si se regenera `Axo.html` desde el código fuente, todo lo de la tabla 2 se pierde.

## 1. Archivos que carga `Axo.html`

```html
<script src="mascots/mascot-switcher.js" defer></script>  <!-- selector de mascota y globos con preguntas -->
<script src="ui/teacher-link.js" defer></script>          <!-- acceso "Soy maestro →" en el encabezado -->
<link rel="stylesheet" href="ui/ux.css" />                <!-- estilos y animaciones del ajolote original -->
```

## 2. Parches dentro del bundle

| Qué | Antes | Después | Dónde iría en el código fuente |
|---|---|---|---|
| Router | `window.location.protocol==='file:' ? HashRouter : BrowserRouter` | Siempre `HashRouter` | `main.tsx` o el punto de entrada |
| Validación del progreso guardado | Respuestas del diagnóstico entre `0` y `options.length - 1` | Acepta también `-1` ("todavía no lo sé") | Cargador de `axo.learning.v1` |
| Diagnóstico | Solo las opciones | + botón **"Todavía no lo sé"**, que guarda `-1` (cuenta como no acertada) + nota de apoyo | Componente del diagnóstico |
| Inicio, sin diagnóstico | Título, texto y botón | + "17 preguntas · unos 10 minutos · puedes pausar" + 3 pasos | Hero de la ruta guiada |
| Título de Progreso | "Progreso de Axo" | "Tu progreso" | Página de progreso |
| Restablecer recompensas | Borra todo sin preguntar | `window.confirm(...)` antes de borrar | Página de progreso |

## 3. Por qué cada cambio

- **"Todavía no lo sé"**: con 3 opciones, adivinar acierta el 33% de las veces y esconde las brechas, que es lo que critica el reto. Decir "no sé" coloca al alumno con más precisión.
- **Duración y pasos**: saber cuánto falta y qué viene después reduce la ansiedad de empezar.
- **Confirmar restablecer**: es una acción destructiva e irreversible; tiene que verse distinta y pedir confirmación.
- **"Tu progreso"**: el progreso es del alumno, no de la mascota.
- **"Soy maestro →" fuera del menú**: el menú principal es solo para el alumno.
- **HashRouter**: funciona igual al abrirlo con doble clic, con `python -m http.server` y en GitHub Pages.
