---
sidebar_position: 1
title: Cartilla de vacunación
description: Registrar las vacunas aplicadas, ver las que le faltan al paciente por su edad e imprimir la cartilla.
---

# Cartilla de vacunación

**Para qué sirve:** llevar el registro de las vacunas del paciente, saber cuáles le faltan por su edad e imprimir su cartilla.

**Cómo llegar:** en el [resumen del paciente](/pacientes/resumen-del-paciente), el botón **Vacunas**. El número amarillo del botón dice cuántas vacunas le faltan por su edad.

**Permiso necesario:** Vacunas (perfiles Médico, Enfermería y Consulta, además del Administrador). Registrar, editar y eliminar requieren permiso de captura (Médico y Enfermería).

![Cartilla de vacunación con las vacunas pendientes y las aplicadas](./img/vacunas.png)
*Cartilla de vacunación de un paciente.*

## Cómo se ve

- **Arriba**, la ficha (*«CARTILLA DE VACUNACIÓN DE…»*) con la **Edad** (y la fecha en que nació), las **Vacunas aplicadas** (con la última), cuántas **Le faltan** y el **Teléfono**.
- **Tres botones**:
  - **Registrar vacuna** (naranja): agrega una vacuna aplicada.
  - **Imprimir cartilla**: abre el PDF con todas las vacunas.
  - **Catálogo de vacunas**: muestra el esquema (dosis, edades y reacciones). Allí hay un botón para volver a la cartilla.
- **Dos mitades iguales**:
  - **Le falta por su edad**: tarjetas amarillas con cada vacuna, su esquema, *«Desde los 2 meses»* y el botón **Registrar**. Si no falta ninguna, dice **Al corriente** en verde.
  - **Vacunas aplicadas**: la lista de lo ya aplicado, de la más reciente a la más antigua, con su fecha, lote y observaciones, y los botones **Editar** y **Eliminar**. Se ven 4; la flecha **Ver más** muestra 4 más.

## Registrar una vacuna aplicada

1. Haz clic en **Registrar vacuna** (o en **Registrar** dentro de una vacuna pendiente: así la vacuna ya viene escogida).
2. Llena el formulario:
   - **Vacuna\***: escoge del catálogo.
   - **Fecha de aplicación\***.
   - **Lote\***: el número de lote del frasco.
   - **Observaciones\***: por ejemplo, *Sin reacciones*.
3. Haz clic en **Guardar**.

![Formulario para registrar una vacuna aplicada](./img/vacuna-nueva.png)
*Formulario de vacuna aplicada.*

La vacuna sale de **Le falta por su edad** y aparece en **Vacunas aplicadas**.

## Corregir o eliminar

En **Vacunas aplicadas**, **Editar** abre el mismo formulario con los datos; **Eliminar** quita el registro (úsalo si lo capturaste por error).

:::info[Cómo calcula el sistema lo que «le falta»]
El aviso **Le falta por su edad** aparece cuando el paciente ya tiene la edad de una vacuna y **todavía no tiene ninguna aplicación** de ella. No revisa si faltan refuerzos o dosis posteriores (por ejemplo, la segunda o tercera dosis): eso lo valora el doctor con el esquema del [catálogo de vacunas](/catalogos/vacunas).
:::

## Imprimir la cartilla

Haz clic en **Imprimir cartilla**: se abre el PDF en una pestaña nueva, con el membrete del consultorio y todas las vacunas del paciente. Consulta [Impresos](/impresos/imprimir-documentos).
