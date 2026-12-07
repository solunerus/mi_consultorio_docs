---
sidebar_position: 2
title: Perfiles y permisos
description: Ver los perfiles, asignarles usuarios y ajustar qué puede hacer cada uno con la matriz de permisos.
---

# Perfiles y permisos (administración)

**Para qué sirve:** decidir **qué puede hacer cada perfil**. Qué permisos trae cada perfil de fábrica está en [Perfiles y permisos](/primeros-pasos/perfiles-y-permisos); aquí se explica cómo **verlos y cambiarlos**.

**Cómo llegar:** menú lateral ▸ **Administración ▸ Perfiles**.

**Permiso necesario:** Perfiles (Administrador).

![Lista de perfiles con sus botones Asignar, Relación, Editar e Inactivar](./img/perfiles.png)
*Lista de perfiles.*

## La lista

Cada perfil muestra su **ID**, su **Descripción**, cuándo se creó y cuándo se actualizó por última vez. Los botones de cada renglón:

| Botón | Qué hace |
|---|---|
| **Asignar** | Escoge **qué usuarios** tienen este perfil. |
| **Relación** | Abre la **matriz de permisos** del perfil. |
| **Editar** | Cambia el nombre del perfil. |
| **Inactivar** | Desactiva el perfil. |

Con **Nuevo** creas un perfil nuevo, y los filtros de arriba buscan por descripción y por fecha.

:::warning[Un perfil inactivo no da permisos]
Mientras un perfil está inactivo, quienes lo tienen **no ven ninguna pantalla** (solo el inicio). Reactívalo para devolverles el acceso.
:::

## Asignar usuarios a un perfil

1. Haz clic en **Asignar** en el renglón del perfil.
2. En la ventana **Asignar usuarios al perfil**, verás dos columnas: **Elementos asignados** (quienes ya lo tienen) y **Elementos por asignar**. Pasa a las personas de una a otra.
3. Haz clic en **Guardar**.

![Ventana para asignar usuarios a un perfil](./img/perfil-asignar.png)
*Asignar usuarios a un perfil.*

## La matriz de permisos

1. Haz clic en **Relación** en el renglón del perfil.
2. Se abre **Relacionar el perfil: (nombre)**, con una tabla de **pantallas × acciones**.

![Matriz de permisos de un perfil, con pantallas y acciones](./img/perfil-permisos.png)
*Matriz de permisos del perfil Médico.*

### Cómo leer la matriz

- Arriba, un contador: *«43 de 110 permisos · 10 de 23 pantallas»*.
- Cada **renglón** es una pantalla, agrupada por área (**Operación**, **Catálogos**, **Informática**…).
- Cada **columna** es una acción: **Ver**, **Crear**, **Editar**, **Inactivar**, **Imprimir** y **Otras**.
- Una casilla **marcada** es un permiso concedido. Un punto (·) significa que esa acción no existe en esa pantalla.
- Una casilla con un guion (−) en la pantalla o el área indica que tiene **algunos** permisos marcados.
- El signo **›** junto a una pantalla (como *Pacientes*) la despliega para ver sus detalles.

:::info[Al dar cualquier acción también se da «Ver»]
Si marcas, por ejemplo, **Editar**, el sistema marca **Ver** automáticamente: no se puede editar lo que no se ve.
:::

### Cambiar los permisos

1. Marca o desmarca las casillas.
2. Atajos de arriba:
   - **Copiar permisos de…**: escoge otro perfil y haz clic en **Copiar** para empezar con sus permisos.
   - **Marcar todo** y **Quitar todo**.
3. Haz clic en **Guardar**.

:::warning[Cuidado con tu propio perfil]
Nadie, salvo el Administrador, puede **darle más permisos** a su propio perfil (sí puede quitar). El perfil **Administrador** tiene todo el menú y no se modifica.
:::

## El menú del sistema

**Administración ▸ Menu** muestra la lista técnica de pantallas y permisos del sistema. Es una pantalla de referencia para el Administrador; **no necesitas cambiarla** para el trabajo diario.

![Lista del menú del sistema](./img/menu.png)
*Menú del sistema.*
