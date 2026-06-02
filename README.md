# Ruta Clara - Panel accesible de rutas urbanas

## Descripción general

Ruta Clara es una aplicación web estática creada con HTML, CSS y JavaScript.
Su objetivo es mostrar un panel operativo para consultar rutas urbanas,
filtrar niveles de riesgo, revisar puntos críticos y registrar incidentes de
accesibilidad en una sesión de trabajo.

El proyecto no requiere frameworks, librerías externas ni instalación de
dependencias. Para usarlo basta con abrir `index.html` en un navegador moderno.

## Usuario avanzado al que está orientado

Este código fue orientado principalmente a un usuario avanzado de gestión de
accesibilidad urbana, como:

- Coordinadores de movilidad inclusiva.
- Auditores de accesibilidad en espacios públicos.
- Equipos técnicos que verifican rutas peatonales.
- Responsables de monitoreo, priorización y reporte de incidentes urbanos.

Se considera un usuario avanzado porque la aplicación no se limita a mostrar
información básica para un pasajero ocasional. El panel está pensado para
personas que necesitan interpretar datos operativos, comparar niveles de riesgo,
ordenar rutas por prioridad, revisar alertas y registrar información útil para
la toma de decisiones.

## Por qué se eligió ese tipo de usuario

El código fue orientado a este perfil porque combina funciones propias de un
entorno de monitoreo:

- Filtros por búsqueda, nivel de riesgo y criterio de ordenamiento.
- Indicadores resumidos de rutas activas, alertas críticas y tiempo medio.
- Mapa esquemático con rutas diferenciadas por estado.
- Tarjetas con información técnica de cada ruta: tiempo estimado, punto clave,
  nivel de riesgo y estado de revisión.
- Acciones para enviar resumen de ruta y marcar verificaciones.
- Formulario para registrar incidentes con validación accesible.
- Bitácora de reportes generados durante la sesión.

Estas características requieren que el usuario comprenda conceptos como
prioridad, riesgo, revisión en campo, barreras físicas, señalización accesible y
seguimiento operativo. Por eso el proyecto encaja mejor con un usuario avanzado
que participa en la evaluación o gestión de accesibilidad, no con una persona
que solo busca una indicación rápida para desplazarse.

## Enfoque de accesibilidad

El proyecto también fue escrito para demostrar buenas prácticas de accesibilidad
web:

- Estructura semántica con encabezados, secciones, tablas, formularios y listas.
- Enlace para saltar directamente al contenido principal.
- Navegación completa con teclado.
- Indicadores de foco visibles.
- Textos alternativos y descripciones en elementos gráficos SVG.
- Regiones `aria-live` para comunicar cambios dinámicos.
- Validación de formularios con mensajes claros.
- Contraste alto y estados visuales que no dependen solo del color.
- Diseño adaptable para pantallas de escritorio y dispositivos móviles.

## Archivos principales

- `index.html`: estructura principal del panel y contenido semántico.
- `styles.css`: estilos visuales, responsive design y reglas de accesibilidad.
- `script.js`: datos de rutas, filtros, ordenamiento, validaciones y actualización
  dinámica de la interfaz.

## Alcance

Este proyecto es académico y demostrativo. No se conecta a una base de datos ni
representa información real en tiempo real. Su valor principal está en mostrar
cómo una interfaz web puede apoyar tareas avanzadas de accesibilidad urbana con
una estructura clara, navegable y usable.
