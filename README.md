# Manual de usuario de MiConsultorio

Manual de usuario del sistema **MiConsultorio**, hecho con [Docusaurus](https://docusaurus.io/) 3. Está escrito en español y explica cada pantalla y cada función, con capturas.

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

Sigue la arquitectura que recomienda Docusaurus: una carpeta por sección dentro de `docs/`, cada una con su `_category_.json`, y la barra lateral se arma sola a partir de las carpetas (`sidebars.js`).

```text
docs/
├── intro.md                      Bienvenida (ruta "/bienvenida")
├── 01-primeros-pasos/            Entrar, conocer la pantalla, tu cuenta, perfiles
├── 02-inicio/                    El tablero
├── 03-pacientes/                 Buscar, registrar, resumen, editar e inactivar
├── 04-consulta/                  Nueva consulta e historia clínica
├── 05-expediente/                Vacunas, hospitalizaciones y órdenes
├── 06-agenda/                    Hoy, Semana, Por confirmar, citas, sobrecupo, liberar
├── 07-visitas-de-representantes/ Visitas de laboratorios (una sola página)
├── 08-catalogos/                 Empresa, doctores, medicamentos, diagnósticos…
├── 09-administracion/            Usuarios, perfiles, bitácora, sincronización
├── 10-impresos/                  Documentos en PDF
└── 11-ayuda/                     Preguntas frecuentes, problemas comunes, glosario
```

- **La portada** (ruta `/`) está en `src/pages/index.js`; sus tarjetas salen de `src/components/HomepageFeatures/` y sus imágenes de `static/img/inicio/`. Cita a Soluciones Nerus, igual que el encabezado y el pie de página (`docusaurus.config.js`). Las tarjetas de cada sección usan `src/theme/DocCard/`, que muestra las páginas que contiene cada una.
- **El orden** de las secciones y de las páginas sale del **prefijo numérico** de la carpeta (`01-`, `02-`…) y de `sidebar_position` en el encabezado de cada página. El prefijo no aparece en la dirección web.
- **Las capturas** viven junto a su página, en la carpeta `img/` de cada sección, y se escriben con ruta relativa (`./img/nombre.png`). Docusaurus las procesa y ajusta la dirección sola.
- **El orden del manual** va de lo general a lo particular: bienvenida → primeros pasos → uso diario (pacientes, consulta, expediente, agenda) → catálogos y administración → impresos → ayuda.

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

   Si la descripción lleva dos puntos (`:`), escríbela entre comillas.
3. Escribe el contenido. Para una sección nueva, crea la carpeta con prefijo numérico y su `_category_.json` (copia uno existente).
4. Ejecuta `npm run build`: avisa si algún enlace quedó roto.

## Guía de estilo

Cada página sigue el mismo orden: **para qué sirve**, **cómo llegar**, **permiso necesario**, **los pasos** y las **notas**.

- Se habla de **tú**, con verbos en imperativo (*«Haz clic en…»*), y con frases cortas.
- Los **botones, pestañas y campos** van en **negrita**, tal como se ven en pantalla. Los mensajes del sistema, en *cursiva* y entre «comillas».
- Las rutas del menú se escriben con ▸: **Operación ▸ Pacientes**.
- Un campo obligatorio lleva asterisco escapado: `**Nombre\***`.
- Los avisos usan recuadros con el título entre corchetes: `:::tip[Consejo]`, `:::info[Para saber]`, `:::warning[Cuidado]`.
- Cada captura lleva un texto alternativo y, abajo, un pie en cursiva:

  ```md
  ![Descripción de lo que se ve](./img/archivo.png)
  *Pie de la captura.*
  ```

- No se usa `{`, `}` ni `<` en el texto corrido (Docusaurus los toma como código).
- **No se nombra el calendario externo por su nombre**: se dice «el calendario de la secretaria».

## Las capturas

Todas las capturas son de una **base de demostración** con datos inventados (pacientes, doctores y teléfonos que no existen). **Nunca se usan datos reales de pacientes** en el manual. Si el sistema cambia de aspecto, hay que volver a tomar las capturas de esas pantallas.

## Publicar

Antes de publicarlo, cambia `url` en `docusaurus.config.js` por la dirección donde vivirá el manual. Después, `npm run build` genera la carpeta `build/`, que se puede subir a cualquier servidor de archivos estáticos.
# mi_consultorio_docs
