# Empresa de bolsillo

**Una oficina en 3D donde un equipo de agentes de IA busca ideas de producto, intenta tumbarlas, construye las que aguantan y pregunta a una persona antes de hacer nada importante.**

[Read in English](README.md)

![La oficina con todo el equipo dentro](capturas/office.png)

> Las imágenes de la oficina son escenas de demostración, preparadas para enseñar al equipo completo. La del panel sale del modo de ejemplo, con agentes simulados y un aviso en pantalla.

## Qué es

25 agentes comparten una oficina, cada uno con su papel: investigación, rivales, cuentas, calidad, desarrollo, pruebas, revisión de código y ventas. Cuando alguien va a otra mesa con una carpeta, es una entrega real entre agentes. Cuando varios se sientan en la sala de reuniones, es que varios informan a la misma persona. Quien no hace falta se va a casa, y quien dirige le llama por teléfono cuando sale trabajo.

![Una reunión](capturas/meeting.png)

## Cómo funciona una ronda

```mermaid
flowchart LR
  A[Investigación<br>quejas y precios reales] --> B[Rivales<br>quién lo resuelve ya]
  B --> C[Calidad<br>intenta rechazarla]
  C --> D{Nota<br>la calcula el programa}
  D -- no pasa --> E[Archivada con el motivo]
  D -- pasa --> F[Tu bandeja]
  F -- la apruebas --> G[Construir, probar, revisar]
  G --> H[Lista para que la publiques]
```

La mayoría de las ideas se quedan por el camino. De eso se trata.

## Decisiones que volvería a tomar

- **El modelo valora y el programa decide.** Notas, sumas y límites son código normal. Un enlace que nadie abrió no cuenta como prueba.
- **Cada cambio se gana su sitio.** Un arreglo se prueba en un entorno real, no en la imaginación del modelo, y se deshace si rompe algo que funcionaba.
- **Cada tarea, con el modelo que le toca.** Lo repetitivo va a un modelo local o a servicios gratuitos. Los más capaces se quedan con el criterio y el código.
- **El dinero se reserva antes de gastarlo.** Los agentes trabajan a la vez, así que cada tarea aparta primero su peor caso.
- **La última palabra es de una persona.** Publicar, pagar, enviar mensajes y crear cuentas espera siempre su aprobación.

## La oficina

Toda la escena se dibuja con un pequeño motor WebGL hecho para este proyecto: muebles, plantas, personajes, ropa, luces y sombras salen del código. No hay archivos de modelos 3D ni dependencias de npm en la aplicación.

![Sala de proyectos y despacho principal](capturas/projects.png)

![El panel en modo de ejemplo](capturas/panel.png)

## Trozos de código

Tres ideas del proyecto, simplificadas para que funcionen solas con Node 24:

| Archivo | Qué enseña |
|---|---|
| [evidence-score.mjs](snippets/evidence-score.mjs) | Una nota que no cuenta las fuentes que nadie abrió |
| [undo-if-worse.mjs](snippets/undo-if-worse.mjs) | Cambios de un agente que solo se quedan si mejoran las pruebas |
| [budget.mjs](snippets/budget.mjs) | Un tope de gasto que aguanta con varios agentes a la vez |

```
node snippets/evidence-score.mjs
```

## En qué punto está

Funciona en mi propio ordenador y sigue en desarrollo.

Este repositorio es una muestra. El código completo no está incluido.

## Derechos

© 2026. Los textos, las imágenes y el código se pueden leer y enlazar. No se da licencia para reutilizarlos.
