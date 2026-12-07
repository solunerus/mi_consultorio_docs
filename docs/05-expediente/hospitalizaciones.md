---
sidebar_position: 2
title: Hospitalizaciones
description: Registrar los ingresos al hospital de un paciente y consultar su historial de hospitalizaciones.
---

# Hospitalizaciones

**Para qué sirve:** guardar cada vez que el paciente estuvo internado: dónde, cuándo, por qué y cuánto costó.

**Cómo llegar:** en el [resumen del paciente](/pacientes/resumen-del-paciente), el botón **Hospitalizaciones**.

**Permiso necesario:** Hospitalizaciones (perfiles Médico, Enfermería y Consulta, además del Administrador). Para registrar y editar se necesita el permiso de captura (Médico y Enfermería).

![Historial de hospitalizaciones de un paciente](./img/hospitalizaciones.png)
*Hospitalizaciones de un paciente.*

## Cómo se ve

- **Arriba**, la ficha (*«HOSPITALIZACIONES DE…»*) con la **Edad**, el número de **Hospitalizaciones** (y la última), los **Días en total** (en cuántos ingresos) y el **Teléfono**.
- **Nueva hospitalización** (naranja, a todo lo ancho): abre el formulario.
- **Hospitalizaciones**: una lista, de la más reciente a la más antigua. Cada renglón dice la fecha, el hospital y *«4 días · diagnóstico al ingresar → diagnóstico final»*.
- **Ver detalles** abre las casillas de **Ingreso**, **Egreso**, **Estancia** y **Costo**, además de lo que se anotó **Al ingresar** y **Al salir**, las **Observaciones** y los botones **Editar** y **Eliminar**.
- Se ven 4; la flecha **Ver más** muestra las demás.

## Registrar una hospitalización

1. Haz clic en **Nueva hospitalización**.
2. En **Hospital y fechas**, llena:
   - **Hospital\***: escoge de la lista. Si no está, se agrega primero en [Hospitales](/catalogos/otros-catalogos#hospitales).
   - **Fecha\***, **Costo\***, **Ingreso\*** y **Egreso\***.
3. En **Información médica**, llena **Diagnóstico de ingreso\***, **Diagnóstico final\*** y **Observaciones\***.
4. Haz clic en **Guardar**.

![Formulario para registrar una hospitalización](./img/hospitalizacion-nueva.png)
*Formulario de hospitalización.*

:::tip[Si no hay hospitales en la lista]
Al abrir el formulario por primera vez, el sistema puede avisar *«Primero agrega un hospital»*, con un enlace al catálogo (si tienes permiso). Agrégalo y vuelve.
:::

## Corregir o eliminar

Abre **Ver detalles** del renglón y usa **Editar** (mismo formulario, con los datos) o **Eliminar**.

## Qué se ve en el tablero

El panel **Seguimiento** del [tablero](/inicio/tablero) cuenta cuántos pacientes están **hospitalizados ahora** y muestra sus nombres.
