---
sidebar_position: 3
title: Órdenes de estudios
description: Crear órdenes de rayos X y de laboratorio para el paciente, editarlas e imprimirlas.
---

# Órdenes de estudios

**Para qué sirve:** pedir estudios al paciente —**radiología** (rayos X) o **laboratorio clínico**— y entregarle la orden impresa.

**Cómo llegar:** en el [resumen del paciente](/pacientes/resumen-del-paciente), el botón **Órdenes**.

**Permiso necesario:** Órdenes (perfil Médico, y Consulta para verlas e imprimirlas, además del Administrador).

![Pantalla de órdenes con los dos tipos: Radiología y Laboratorio clínico](./img/ordenes.png)
*Órdenes de un paciente.*

## Cómo se ve

- **Arriba**, la ficha (*«ÓRDENES DE…»*) con la **Edad**, una casilla por tipo de orden (con la cuenta y la última) y el **Teléfono**.
- **Dos botones iguales**: **Radiología** y **Laboratorio clínico**, cada uno con su número de órdenes. Escoge el tipo que quieres ver.
- **Nueva orden de…** (naranja): crea una orden del tipo escogido.
- **Órdenes de…**: la lista de órdenes de ese tipo, de la más reciente a la más antigua. Cada una dice *«Orden #N · médico»* y los análisis. **Ver detalles** muestra la fecha, el médico, los análisis numerados y las observaciones, con los botones **Imprimir** y **Editar**. Se ven 4; **Ver más** muestra las demás.

## Crear una orden

1. Escoge el tipo: **Radiología** o **Laboratorio clínico**.
2. Haz clic en **Nueva orden de radiología** (o de laboratorio).
3. En **Datos de la orden**, llena:
   - **Fecha\***: en el calendario.
   - **Médico\***: escoge el laboratorio o gabinete de rayos X al que se manda al paciente. Solo salen los de este tipo.
   - **Análisis a realizar\***: marca los estudios que pides. El contador dice cuántos llevas.
   - **Observaciones**: opcional.
4. Haz clic en **Guardar**.

![Formulario para crear una orden de radiología](./img/orden-nueva.png)
*Formulario de una orden.*

Al guardar, la orden nueva queda **marcada con borde azul** en la lista.

:::info[De dónde salen los médicos y los análisis]
El **Médico** y los **Análisis** salen de los catálogos [Médicos externos](/catalogos/otros-catalogos#médicos-externos) y [Análisis](/catalogos/otros-catalogos#análisis). Si falta alguno, pídele al administrador que lo agregue.
:::

## Imprimir una orden

En la orden, haz clic en **Ver detalles** y luego en **Imprimir**. Se abre un PDF con los datos del paciente, los análisis y el laboratorio o gabinete, con la dirección y los teléfonos. Consulta [Impresos](/impresos/imprimir-documentos).

## Editar

**Ver detalles ▸ Editar** abre el mismo formulario con los datos. Las órdenes **no se eliminan**.
