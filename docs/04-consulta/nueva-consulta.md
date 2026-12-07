---
sidebar_position: 1
title: Nueva consulta
description: Cómo registrar una consulta en tres partes (consulta, receta y cierre) y dejar la próxima cita.
---

# Nueva consulta

**Para qué sirve:** registrar lo que pasó en una consulta —signos, padecimiento, diagnóstico, receta, indicaciones y próxima cita— y dejarlo guardado en el expediente.

**Permiso necesario:** Nueva consulta (perfil Médico y Administrador). Un paciente **inactivo** no tiene este botón.

## Cómo abrirla

Cualquiera de estas formas lleva a la misma pantalla:

- En el [resumen del paciente](/pacientes/resumen-del-paciente), el botón naranja **Nueva consulta**.
- En el tablero, en el aviso *«X pasó contigo a consulta»*, el botón **Abrir la consulta**.
- En la [Agenda](/agenda/paciente-llega-y-pasa-a-consulta), el botón **Abrir la consulta** de un paciente que ya está en consulta.

:::info[Al abrirla, el paciente queda «en consulta»]
Desde que abres **Nueva consulta**, el paciente aparece como *en consulta* con el doctor que lo atiende en **Doctores ahora**. La consulta **se guarda hasta el final**, con **Guardar consulta**. Si abriste una consulta y no la vas a registrar, haz clic en **Cancelar consulta** (arriba a la derecha): el paciente deja de estar *en consulta* y regresas a su resumen. Y si la consulta quedó abierta y ya nadie está en esa pantalla, recepción puede [liberar al doctor](/agenda/paciente-llega-y-pasa-a-consulta#liberar-al-doctor).
:::

:::warning[Un doctor solo atiende a su paciente]
Si tu cuenta está [ligada a un doctor](/administracion/usuarios), el sistema **no te deja abrir ni guardar** la consulta de un paciente que está con otro doctor, o que tiene cita hoy con otro doctor y la secretaria no lo ha pasado contigo. Aparece un aviso, por ejemplo *«Este paciente está en consulta con (doctor) desde las 10:30 h. Pide a la secretaria que lo pase contigo.»* o *«Este paciente tiene una cita con (doctor): (día y hora). Pide a la secretaria que lo pase contigo.»*

La salida es con recepción: en la Agenda usa **Más ▸ Regresar a la espera** y luego **Pasar a consulta** con tu nombre ([ver cómo](/agenda/paciente-llega-y-pasa-a-consulta)). Las cuentas sin doctor ligado (por ejemplo, la del administrador) no tienen esta restricción.
:::

## La pantalla

![Primera parte de la consulta, con la ficha del paciente, los signos y el diagnóstico](./img/consulta-signos.png)
*La consulta abre en la parte 1.*

- **Arriba**, la ficha del paciente: sus alergias (franja amarilla), nombre, **Edad**, **Última consulta**, **Diagnóstico anterior** (con quién lo atendió) y **Teléfono**, más sus antecedentes.
- **La barra de avance** (**1. Consulta · 2. Receta · 3. Cierre**) se queda fija arriba. Es **verde** si esa parte está completa, **naranja** si es la que ves, y **gris** si falta. Haz clic en una parte para ir a ella.
- Cada parte muestra una etiqueta con lo que falta (*«Faltan 6 datos»*) o **Completa**.
- **Abajo**, una barra fija con **Anterior** y **Siguiente**. En la última parte aparece **Guardar consulta**.
- Arriba a la derecha, **Cancelar consulta** sale **sin guardar nada** y deja al paciente de nuevo fuera de consulta; **Volver al paciente** regresa al resumen.

## Parte 1 · Consulta

### Signos de hoy

1. Revisa la **Fecha** y la **Hora de entrada**: el sistema las llena con el momento en que abriste la consulta. Puedes cambiarlas.
2. Escribe los cuatro signos: **Peso (kg)**, **Talla**, **P. cefálico (cm)** y **Temperatura (°C)**. Debajo de cada uno ves el valor de la **consulta anterior** (*«Anterior: 24.80 kg»*) para comparar.

### Padecimiento y diagnóstico

1. En **¿Qué tiene el paciente? Síntomas y desde cuándo\***, describe el motivo de la consulta. El cuadro **crece** conforme escribes, sin límite.
2. En **Diagnóstico**, escoge hasta **5 diagnósticos**. Solo está activa la siguiente línea vacía: busca y escoge el diagnóstico principal en la línea 1, y después los demás. **El primero es el principal.**
3. Si necesitas cambiar el texto de un diagnóstico solo en esta consulta, usa **Editar**; para quitarlo, **Quitar**.

:::tip[No encuentras el diagnóstico]
Si el diagnóstico no está en la lista, pídele a quien administra los catálogos que lo agregue en [Diagnósticos](/catalogos/diagnosticos).
:::

Cuando termines, haz clic en **Siguiente: Receta**.

## Parte 2 · Receta

Aquí indicas los medicamentos que se lleva el paciente. Si hoy **no se receta nada**, sigue directo a **Cierre**.

![Segunda parte de la consulta: el formulario para agregar medicamentos y la hoja de la receta](./img/receta.png)
*Receta: a la izquierda el formulario; a la derecha, la receta de hoy.*

1. En **① Medicamento\***, busca y escoge el medicamento.
2. En **② Presentación**, escoge cómo se presenta (gotas, jarabe, suspensión…).
3. En **③ Dosis**, escoge la dosis. Al hacerlo, **Cantidad** y **Cómo tomarlo** se llenan solos. Puedes corregirlos.
4. Revisa la **Fecha** y haz clic en **Agregar a la receta**.

A la derecha, **Receta de hoy** va armando la hoja:

- Caben **3 medicamentos por hoja**. Con más, usa **Hoja anterior** y **Hoja siguiente** (los puntos y *«Hoja 1 de 2»* te indican en cuál estás).
- Para **cambiar** un medicamento ya agregado, haz clic en **Editar**: sus datos regresan al formulario, el renglón se marca *Editando*, y los botones cambian a **Cancelar** y **Guardar cambios**.
- Para **quitar** uno, usa su botón de quitar.

:::warning[La cantidad tiene un límite]
La **Cantidad** admite hasta **30 caracteres**. Si la dosis que se llenó sola es más larga, el sistema avisa *«Esta dosis tiene N caracteres y la cantidad admite 30. Acórtala para guardar»* y no deja agregarla hasta que la acortes.
:::

Cuando termines, haz clic en **Siguiente: Cierre**.

## Parte 3 · Cierre

![Tercera parte de la consulta: datos del cierre y resumen de la consulta](./img/cierre.png)
*Cierre: a la izquierda los datos; a la derecha, el resumen.*

A la izquierda, **Datos del cierre**:

1. **Próxima cita:** escoge **No requiere** o **Requiere**.
   - Si **Requiere**, escribe el **Día sugerido** (solo el día; la hora la pone la secretaria), **Con** qué doctor (por defecto, quien atendió) y, si quieres, una nota. Los botones **Mañana**, **Tarde** y **Cualquier hora** escriben la preferencia del paciente en la nota.
   - Debajo aparece **Así sale en la receta**: el texto de la próxima cita que se imprime (*«Día sugerido: Martes 01/DIC/2026. Pase con la secretaria para confirmar la hora.»*).
   - Si la cita ya está agendada, aparece *«La secretaria ya la tiene. Si hay que cambiarla, se hace en la Agenda.»*
2. **¿Quién atendió?\***: escoge al doctor.
3. **Precio**: escoge el precio de la consulta (*Consulta*, *Consulta de seguimiento*…). El **Costo** se llena con él.
4. Revisa o escribe el **Costo\***, la **Edad en la consulta\***, las **Indicaciones\*** y las **Observaciones\*** (los cuadros crecen al escribir).

A la derecha, **Resumen de la consulta** muestra un renglón por dato (signos, diagnóstico, receta, próxima cita, costo, indicaciones y observaciones). Lo que falta se marca; el enlace **Revisar** te lleva a esa parte. Abajo dice **Todo listo para guardar** o cuántos datos faltan.

Cuando todo esté listo, haz clic en **Guardar consulta**.

## Qué pasa al guardar

- La consulta se guarda con su receta, y el sistema pone la **hora de salida** automáticamente. Regresas al [resumen del paciente](/pacientes/resumen-del-paciente), donde ya aparece la nueva consulta.
- El paciente **deja de estar «en consulta»** y el doctor vuelve a aparecer disponible.
- Si venía de una cita de hoy, la cita queda como **atendida**.
- Si pediste **próxima cita**, aparece en [Por confirmar](/agenda/por-confirmar) para que la secretaria le ponga la hora.
- La consulta aparece en el historial del paciente y en su [historia clínica](./historia-clinica), listas para imprimir ([ver Impresos](/impresos)).

## Si algo falla

- Si el sistema no deja guardar, **abre la parte donde está el error** y lo marca. Corrígelo y vuelve a guardar.
- Si se corta tu conexión a internet, al reconectarse el sistema **recupera lo que habías escrito** (la parte en la que estabas, los diagnósticos y la receta).
- Si te equivocas al guardar, puedes [corregir la consulta](./historia-clinica#corregir-una-consulta) después.
