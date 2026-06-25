# Contrato — `services/propiedadesService.js`

Capa única de acceso a la colección `propiedades`. Toda lectura/escritura del panel
pasa por acá (Principio V). Devuelve datos ya adaptados (`{ id, ...data }`).

```js
// Todas las funciones son async y lanzan en caso de error (el caller muestra feedback).

getPropiedades(): Promise<Propiedad[]>
// Lista todas las propiedades. Cada item: { id, ...campos }.

getPropiedad(id: string): Promise<Propiedad | null>
// Una propiedad por id, o null si no existe.

crearPropiedad(data: PropiedadInput): Promise<string>
// Crea con id autogenerado (addDoc). Devuelve el nuevo id.
// data NO incluye id. Debe venir validada y con img1..img10 ya mapeadas.

actualizarPropiedad(id: string, data: PropiedadInput): Promise<void>
// Actualiza por id existente (updateDoc / setDoc merge). Conserva identidad (FR-017).

eliminarPropiedad(id: string): Promise<void>
// Borra el documento (deleteDoc). No borra imágenes en Cloudinary (ver research §6).

setDisponible(id: string, disponible: boolean): Promise<void>
// Atajo: actualiza solo `stock`. (US3)

setDestacado(id: string, destacado: boolean): Promise<void>
// Atajo: actualiza solo `destacados`. (US6)
```

### Tipos

```ts
PropiedadInput = {
  nombre: string
  precio: number
  categoria: 'casas'|'departamentos'|'locales'|'terrenos'|'campos'
  subcategoria: string        // '' si no aplica
  descripcion: string
  ubicacion: string
  zona: string
  superficie: number
  ambientes: number           // 0 si no aplica
  dormitorios: number         // 0 si no aplica
  banios: number              // 0 si no aplica
  stock: boolean
  destacados: boolean
  img1: string; img2: string; ... img10: string   // '' los vacíos
}

Propiedad = PropiedadInput & { id: string }
```

### Reglas de comportamiento

- Las funciones **no** validan reglas de negocio (eso lo hace el formulario antes de
  llamar); sí asumen datos con tipos correctos.
- Los errores se propagan (throw) para que el componente muestre el mensaje al usuario.
- No cachea: cada `getPropiedades` consulta Firestore (la escala lo permite).
