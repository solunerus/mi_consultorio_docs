---
sidebar_position: 2
title: Solución de problemas
description: Problemas comunes al usar MiConsultorio, su causa probable y qué hacer.
---

# Solución de problemas

Cada problema se describe igual: **qué ves**, **por qué pasa** y **qué hacer**.

## No puedo entrar

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| El sistema dice que el email o la contraseña no son correctos. | Hay un error al escribirlos. | Revisa mayúsculas y espacios. Si no la recuerdas, usa **¿Olvidaste tu contraseña?** ([ver cómo](/primeros-pasos/iniciar-sesion#si-olvidaste-tu-contraseña)). |
| Entro pero solo veo el inicio. | Tu cuenta no tiene perfil. | Pídele al administrador que te asigne uno. |
| No me deja entrar aunque mis datos son correctos. | Tu cuenta está **inactiva**. | Pídele al administrador que la active. |

## No encuentro una pantalla o un botón

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| Falta una pantalla en el menú. | Tu perfil no la incluye. | Pide el permiso al administrador. |
| Falta un botón (**Editar**, **Imprimir**…). | Tu perfil no tiene esa acción. | Pide el permiso al administrador. |
| Intento abrir una pantalla y me regresa al inicio con un aviso. | No tienes permiso para esa pantalla. | Igual: revisa tus permisos con el administrador. |

## No me deja guardar

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| Campos en rojo con *«Este campo es requerido»*. | Falta un dato obligatorio (marcado con \*). | Llena los campos marcados y guarda de nuevo. |
| En **Nueva consulta**, el sistema abre otra parte y marca un error. | Un dato de esa parte no es válido. | Corrige lo que marca y guarda. |
| *«Esta dosis tiene N caracteres y la cantidad admite 30.»* | La dosis del medicamento es muy larga para el campo **Cantidad**. | Acorta el texto de **Cantidad** y agrega el medicamento. |
| *«Este doctor ya existe»* o un correo/teléfono repetido. | Ya hay un registro igual. | Revisa la lista: probablemente ya está capturado. |
| *«El paciente está inactivo…»* | No se registran consultas ni citas a pacientes inactivos. | [Activa al paciente](/pacientes/editar-e-inactivar#activar-de-nuevo). |
| *«Este paciente está en consulta con (doctor)…»* o *«Este paciente tiene una cita con (doctor)…»* | Tu cuenta es de un doctor y el paciente es de otro (está con él o tiene cita hoy con él). | Pide a recepción que use **Regresar a la espera** y **Pasar a consulta** contigo ([ver](/consulta/nueva-consulta)). |

## No aparece lo que busco en una lista

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| No sale un diagnóstico, medicamento, doctor u hospital en el formulario. | No está en el catálogo, o está **inactivo**. | Pide que lo agreguen o lo activen en [Catálogos](/catalogos). |
| La pantalla dice *«Primero agrega un doctor»* (u hospital, representante…). | El catálogo está vacío. | Usa el enlace del aviso (si tienes permiso) o pide al administrador que lo agregue. |
| La lista parece vacía. | Hay un texto en **Buscar** o un filtro activo. | Borra el texto y los filtros. |

## La Agenda

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| *«A esa hora el doctor ya tiene una cita»*. | La hora está ocupada. | Escoge otra hora, o usa [sobrecupo](/agenda/cambiar-o-cancelar-una-cita#sobrecupo) si tienes permiso. |
| Un día aparece como **Cerrado**. | Es domingo, o el día está fuera del horario. | Escoge otro día. Los sábados atienden hasta las 14:00. |
| La hora que necesito no está en la lista. | La lista va de media en media hora. | Usa **Otra hora** y escribe la hora exacta. |
| El paciente no sale al agendar. | No está registrado o está inactivo. | [Regístralo](/pacientes/nuevo-paciente) o [actívalo](/pacientes/editar-e-inactivar#activar-de-nuevo). |
| Un doctor aparece **En consulta** y no está atendiendo a nadie. | Quedó una consulta abierta sin registrar. | [Libera al doctor](/agenda/paciente-llega-y-pasa-a-consulta#liberar-al-doctor). |
| Marqué **Llegó** por error. | — | **Más ▸ Deshacer «Llegó»**. |
| Pasé al paciente con el doctor equivocado. | — | **Más ▸ Regresar a la espera** y vuelve a pasarlo. |

## Los impresos

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| No se abre el PDF. | El navegador bloqueó la ventana nueva. | Permite las ventanas emergentes de MiConsultorio. |
| Me manda a **Catálogos ▸ Empresa** con un aviso. | Faltan los datos del consultorio. | Captúralos en [Empresa](/catalogos/empresa). |
| El botón **Imprimir receta** está apagado. | La consulta no tiene medicamentos. | Es normal: no hay receta que imprimir. |
| En el membrete aparece un recuadro con la palabra *Imagen*. | No hay logo cargado. | Sube un logo en [Empresa](/catalogos/empresa#el-logo) (opcional). |

## La pantalla se ve rara

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| Algo no se actualiza, o un botón no responde. | La página se quedó con una versión vieja. | Recarga con **Ctrl+Shift+R** (**Cmd+Shift+R** en Mac). |
| Aparece un aviso de que se perdió la conexión. | Se cortó el internet. | Espera a que se reconecte: el sistema recupera lo que escribías. Si no, recarga la página. |
| Las citas no coinciden con el calendario de la secretaria. | Un cambio está pendiente de llegar. | Revisa [Sincronización](/administracion/sincronizacion). |

## Si nada funciona

Anota **qué hacías**, **qué pantalla era** y **qué mensaje apareció** (una captura de pantalla ayuda mucho) y avisa a quien da soporte al sistema.
