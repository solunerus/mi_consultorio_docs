---
sidebar_position: 7
title: Percentiles y ponderador
description: Las tablas de percentiles que dibujan el rango normal en la gráfica de medidas, y la tabla del ponderador.
---

# Percentiles y ponderador

## Percentiles

**Para qué sirve:** guardar las **tablas de percentiles** de peso, talla y perímetro cefálico por edad y sexo. Con ellas, la gráfica de [medidas del paciente](/pacientes/resumen-del-paciente#ver-las-medidas-del-paciente) dibuja el **rango normal** (de P3 a P97) y la línea del percentil 50.

**Cómo llegar:** menú lateral ▸ **Catálogos ▸ Percentiles**.

**Permiso necesario:** Percentiles (Médico y Consulta pueden ver).

![Pantalla de percentiles con sus filtros y la tabla](./img/percentiles.png)
*Catálogo de percentiles.*

### Cómo se ve

- **Filtros:** **Tipo de percentil** (peso, talla, perímetro cefálico…) y **Sexo** (ambos, masculino, femenino). Haz clic en **Filtrar**.
- **Tabla de percentiles:** una fila por mes de edad, con las columnas **P3, P10, P25, P50, P75, P90 y P97**, agrupadas por tipo y sexo (azul para masculino y rosa para femenino).
- **Mostrar gráfica:** dibuja la tabla. Solo está disponible cuando filtras por **un tipo y un sexo**.

### Agregar un percentil

1. Haz clic en **Nuevo**.
2. Llena **Tipo de percentil\***, **Sexo\***, **Meses\*** y los siete percentiles: **Percentil 3\***, **10\***, **25\***, **50\***, **75\***, **90\*** y **97\***.
3. Haz clic en **Guardar**.

### Los tipos de percentil

El botón **Gestionar tipos de percentil** permite crear o editar los tipos (por ejemplo, *PESO*, *TALLA* y *PERIMETRO CEFALICO*) con su **Descripción\***.

:::warning[Los nombres de los tipos importan]
Para que la gráfica del paciente reconozca la tabla, el tipo debe llamarse **PESO**, **TALLA** o **PERIMETRO CEFALICO**.
:::

:::info[Si no hay percentiles]
Sin percentiles cargados, la gráfica de medidas sigue funcionando: muestra la línea del paciente, pero sin la franja del rango normal.
:::

## Ponderador

**Cómo llegar:** menú lateral ▸ **Catálogos ▸ Ponderador**.

El **ponderador** es una tabla de referencia por **edad en meses**, con valores de peso y talla máximos, medios y mínimos. Se puede **consultar** y **capturar** (botón **Nuevo**, con **Editar** en cada renglón), pero las pantallas diarias del consultorio **no la usan**.

![Pantalla del ponderador](./img/ponderador.png)
*Catálogo del ponderador.*
