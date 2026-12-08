# Manual de usuario de Mi Consultorio

Manual de usuario del sistema **Mi Consultorio**, hecho con [Docusaurus](https://docusaurus.io/) 3. Está escrito en español y explica cada pantalla y cada función, con capturas.

## Cómo verlo

Requisitos: Node.js 20 o mayor.

```bash
npm install        # solo la primera vez
npm start          # abre el manual en http://localhost:3000 y se actualiza al guardar
```

Para generar el sitio final y probarlo tal como se publicará:

```bash
npm run build      # crea la carpeta build/ (revisa que no haya enlaces rotos)
npm run serve      # sirve build/ en http://localhost:3000
```

El buscador (arriba a la derecha) solo funciona sobre el sitio compilado (`npm run build` y `npm run serve`).

## Estructura

El menú lateral tiene cuatro grupos, en el orden en que se necesitan. Se define en `sidebars.js`:

| Grupo | Secciones y páginas | Carpetas de `docs/` |
|---|---|---|
| (inicio) | Bienvenida (ruta `/bienvenida`) | `intro.md` |
| **Empezar** | Primeros pasos (con el tablero) y Un día en el consultorio | `01-primeros-pasos/`, `02-inicio/`, `un-dia-en-el-consultorio.md` |
| **Trabajo diario** | Pacientes, Agenda, Consulta y expediente, Caja, Visitas de representantes | `03-pacientes/`, `06-agenda/`, `04-consulta/`, `05-expediente/`, `07-caja/`, `07-visitas-de-representantes/` |
| **Configuración** | Catálogos y Administración | `08-catalogos/`, `09-administracion/` |
| **Consulta rápida** | Impresos, Solución de problemas y Glosario | `10-impresos/`, `11-ayuda/` |

- **La portada** (ruta `/`) está en `src/pages/index.js`; sus tarjetas salen de `src/components/HomepageFeatures/` y sus imágenes de `static/img/inicio/`. Cita a Soluciones Nerus, igual que el encabezado y el pie de página (`docusaurus.config.js`). Las tarjetas de cada sección usan `src/theme/DocCard/`, que muestra las páginas que contiene cada una.
- **El orden, el nombre y la descripción** de los grupos y las secciones están en `sidebars.js`. Dentro de una sección, las páginas se ordenan con `sidebar_position` en su encabezado.
- **La dirección de cada página** sale de su carpeta y su nombre de archivo, sin el prefijo numérico. El número de la carpeta ya no decide el orden del menú.
- **Las capturas** viven junto a su página, en la carpeta `img/` de cada sección, y se escriben con ruta relativa (`./img/nombre.png`). Docusaurus las procesa y ajusta la dirección sola.

## Cómo agregar una página

1. Crea un archivo `.md` en la carpeta de la sección, por ejemplo `docs/03-pacientes/nueva-pagina.md`.
2. Empieza con el encabezado:

   ```md
   ---
   sidebar_position: 5
   title: Título de la página
   description: "Una frase que dice de qué trata."
   ---
   ```

   Si la descripción lleva dos puntos (`:`), escríbela entre comillas. El título dice la tarea (por ejemplo, *Confirmar citas*).
3. Escribe el contenido.
4. Si la página va en Primeros pasos, Consulta rápida o es una sección nueva, agrégala en `sidebars.js`. En las demás secciones aparece sola.
5. Ejecuta `npm run build`: avisa si algún enlace quedó roto.

## Guía de estilo

El manual es para el personal del consultorio, sin conocimientos técnicos: explica **cómo se usa** cada pantalla, nunca cómo está hecha. Solo lo importante.

Cada página lleva, en este orden: una línea de para qué sirve (con la ruta del menú), **Quién puede hacerlo**, los pasos numerados y, si hace falta, un aviso corto.

- Se habla de **tú**, con verbos en imperativo y frases cortas.
- Los **botones, pestañas y campos** van en **negrita**, tal como se ven en pantalla. Para decir cómo llegar a una pantalla se usan palabras: dirígete a **Caja**, en la sección **Operación** del menú.
- Siempre que algo se pueda decir con palabras, no se usan símbolos ni flechas.
- Pocos recuadros, con el título entre corchetes: `:::tip[Título]`, `:::info[Título]`, `:::warning[Título]`.
- Cada captura lleva texto alternativo y un pie corto entre comillas. El manual la enmarca, la centra y permite ampliarla con un clic (`src/components/Captura/`):

  ```md
  ![Descripción de lo que se ve](./img/archivo.png "Pie de la captura")
  ```

- No se usa `{`, `}` ni `<` en el texto corrido (Docusaurus los toma como código).
- El calendario externo se llama *el calendario de la secretaria*. Solo la página que explica cómo configurarlo lo nombra (Easy!Appointments).
- El repositorio es público: nunca se escriben claves ni la dirección del calendario.

## Las capturas

Todas las capturas son de una **base de demostración** con datos inventados (pacientes, doctores y teléfonos que no existen). **Nunca se usan datos reales de pacientes** en el manual. Si el sistema cambia de aspecto, hay que volver a tomar las capturas de esas pantallas.

## Publicar

Antes de publicarlo, cambia `url` en `docusaurus.config.js` por la dirección donde vivirá el manual. Después, `npm run build` genera la carpeta `build/`, que se puede subir a cualquier servidor de archivos estáticos.
