---
sidebar_position: 8
title: Otros catálogos
description: Precios, tipos de paciente y de visita, hospitales, médicos externos, análisis, representantes e indicaciones.
---

# Otros catálogos

Estos catálogos se manejan igual que los demás (**Nuevo**, **Editar**, **Inactivar**; ver [Qué son los catálogos](./que-son-los-catalogos)). Aquí está lo que cada uno guarda y qué campos pide.

## Precios

**Cómo llegar:** **Catálogos ▸ Precios**. **Permiso:** Administración edita; Recepción y Consulta ven.

Los precios de las consultas. Se escogen en el cierre de [Nueva consulta](/consulta/nueva-consulta) y llenan el costo.

![Lista de precios](./img/precios.png)
*Catálogo de precios.*

- Campos: **Descripción\*** (por ejemplo, *Consulta* o *Consulta de seguimiento*) y **Costo\***.
- Los precios se **editan**, pero no se inactivan.
- Todas las citas duran **25 minutos**, sin importar el precio.

## Tipos de paciente

**Cómo llegar:** **Catálogos ▸ Tipo De Pacientes**. **Permiso:** Administración edita; Consulta ve.

Clasifica a los pacientes (por ejemplo, *Particular* o *Seguro médico*). Se escoge en el formulario del paciente.

![Lista de tipos de paciente](./img/tipos-de-paciente.png)
*Tipos de paciente.*

- Campos: **Descripción\*** y **Abrevia\*** (hasta **3 letras**, por ejemplo, *PAR*).

## Tipos de visita

**Cómo llegar:** **Catálogos ▸ Tipo De Visita**. **Permiso:** Administración edita; Consulta ve.

Clasifica la consulta (por ejemplo, *Primera vez*, *Seguimiento* o *Urgencia*).

![Lista de tipos de visita](./img/tipos-de-visita.png)
*Tipos de visita.*

- Campo: **Descripción\***.

## Hospitales

**Cómo llegar:** **Catálogos ▸ Hospitales**. **Permiso:** Administración edita; Consulta ve.

Los hospitales que se escogen al registrar una [hospitalización](/expediente/hospitalizaciones).

![Lista de hospitales](./img/hospitales.png)
*Catálogo de hospitales.*

- Campos: **Nombre\***, **Dirección\***, **Colonia\***, **CP\***, **Ciudad\*** y **Teléfono\***.

## Médicos externos

**Cómo llegar:** **Catálogos ▸ Medicos**. **Permiso:** Administración edita; Médico y Consulta ven.

El directorio de **laboratorios, gabinetes de rayos X y especialistas externos** a los que se manda al paciente. Se escoge en las [órdenes de estudios](/expediente/ordenes) y aparece en la orden impresa.

![Lista de médicos externos](./img/medicos.png)
*Directorio de médicos externos.*

![Formulario de un médico externo](./img/medico-nuevo.png)
*Formulario de nuevo médico.*

- Campos obligatorios: **Nombre\***, **Especialidad\***, **Dirección\***, **Colonia\***, **CP\***, **Ciudad\***, **Tipo\*** y **Costo\***.
- **Tipo**: *Médico*, *Laboratorio* o *RX*. Las órdenes de **laboratorio** ofrecen los de tipo *Laboratorio*; las de **radiología**, los de tipo *RX*.
- **Contacto**: captura **al menos uno** de **Teléfono personal**, **Teléfono alternativo**, **Email** o **Email secundario**. Ningún teléfono ni correo puede repetirse en otro médico.

## Análisis

**Cómo llegar:** **Catálogos ▸ Analisis**. **Permiso:** Médico edita; Consulta ve.

La lista de **estudios** que se pueden pedir en una [orden](/expediente/ordenes) (*Biometría hemática*, *Radiografía de tórax*…).

![Lista de análisis](./img/analisis.png)
*Catálogo de análisis.*

- Campos: **Descripción\*** y **Corto\*** (*RX* para radiología, *Laboratorio* para laboratorio clínico, o *Médico*). Con el **Corto** el sistema sabe en qué tipo de orden aparece cada estudio.
- Aquí **Eliminar** sí borra el registro.

## Representantes

**Cómo llegar:** **Catálogos ▸ Representantes**. **Permiso:** Administración edita; Consulta ve.

Las personas que visitan el consultorio de parte de laboratorios y farmacéuticas. Se escoge al registrar una [visita](/visitas-de-representantes).

![Lista de representantes](./img/representantes.png)
*Catálogo de representantes.*

- Campos obligatorios: **Nombre\***, **Laboratorio\***, **Dirección\***, **Colonia\***, **CP\***, **Ciudad\***, **Fecha de nacimiento\***, **Profesión\*** y **Estado civil\***.
- **Contacto**: basta **uno** de los teléfonos o correos.

## Indicaciones

**Cómo llegar:** **Catálogos ▸ Indicaciones**. **Permiso:** Médico edita; Consulta ve.

Una lista de indicaciones. Campo: **Descripción**. En la pantalla de consulta, las indicaciones se escriben libremente en el cierre.
