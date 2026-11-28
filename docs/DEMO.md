# Guion de demo: 3 minutos

## Antes de subir al escenario
- [ ] Servidor corriendo: `python -m http.server 8000` en la carpeta del repo.
- [ ] Pestaña 1: http://localhost:8000/Axo.html. Pestaña 2: http://localhost:8000/maestro.html.
- [ ] **Empezar limpio:** en la pestaña 1, abrir la consola (F12) y correr `localStorage.clear()`, luego recargar.
- [ ] Elegir el **jaguar** con el botón redondo de abajo a la derecha.
- [ ] Zoom del navegador al 110–125% para que se lea en el proyector.
- [ ] Respaldo sin internet: todo funciona con doble clic en `Axo.html`.

---

## 0:00–0:20 · El problema
> "En México, solo 34% de los estudiantes alcanza el nivel mínimo en matemáticas y 53% en lectura (PISA 2022). Y las herramientas que dan respuestas esconden esas brechas: el alumno 'acierta' sin entender."

## 0:20–1:00 · Diagnóstico honesto (pestaña 1)
1. En **Inicio**, señalar la línea "17 preguntas · unos 10 minutos" y los 3 pasos.
   > "Antes de empezar, el alumno sabe cuánto dura y qué viene después."
2. Clic en **Empezar diagnóstico**. Contestar 2 o 3 preguntas.
3. En una, clic en **"Todavía no lo sé"**.
   > "Con 3 opciones, adivinar acierta 1 de cada 3. Axo prefiere la honestidad a la suerte: decir 'no sé' coloca al alumno donde de verdad está."

## 1:00–1:50 · Practicar razonando, no copiando
4. Terminar el diagnóstico rápido (o tener uno ya hecho) e ir a **Inicio → Las semillas de Lupita**.
5. Elegir una respuesta **incorrecta** ("Con su mamá").
   > "El jaguar no da la respuesta. Pregunta: '¿En qué párrafo está la pista?'. Y la app da una pista que guía, sin resolver."
6. Elegir la correcta y mostrar que la mascota celebra y pide explicar cómo lo resolvió.
7. Opcional: botón de **compañero** para cambiar a quetzal o ajolote.
   > "Ajolote, jaguar y quetzal: fauna mexicana. Cada alumno elige con quién aprender."

## 1:50–2:40 · El maestro con 45 alumnos (pestaña 2, o "Soy maestro →")
8. **Resumen:** 41/45 diagnosticados y el porcentaje con nivel mínimo.
9. **Grupos de apoyo para hoy:**
   > "Cada alumno cae en su primera brecha: 10 empiezan en sumar. El maestro forma 3 grupos en vez de revisar 45 cuadernos."
   Clic en **Asignar práctica de refuerzo**.
10. **Señales de razonamiento:**
    > "Itzel responde en menos de 3 segundos el 62% de las veces: posible adivinanza. Bruno usa pistas y luego acierta: está razonando."
11. Clic en un alumno del **mapa de habilidades** para ver su detalle y la siguiente actividad recomendada.

## 2:40–3:00 · Cierre
> "Axo diagnostica de verdad, enseña a pensar con pistas en lugar de respuestas, y le da al maestro un plan para hoy. Funciona sin internet, en cualquier navegador."

---

## Cosas que **no** hay que decir
- Que hay IA: los globos y las pistas son reglas escritas a mano, no un modelo.
- Que los datos del maestro son reales: son 45 alumnos ficticios, y la página lo dice.
- Que está validado pedagógicamente: es un prototipo.

## Si algo falla en vivo
- **Página en blanco o "no encontrada":** abrir `Axo.html` con doble clic.
- **No aparece la mascota nueva:** recargar con Ctrl+F5.
- **El diagnóstico ya estaba hecho:** `localStorage.clear()` y recargar.
