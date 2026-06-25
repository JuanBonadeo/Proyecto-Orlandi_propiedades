# Contrato — `context/AuthContext.jsx`

Provee el estado de sesión a toda la app y los métodos de login/logout. Envuelve la app
en `App.jsx`.

```js
// Provider
<AuthProvider> ... </AuthProvider>

// Hook de consumo
const { user, loading, login, logout } = useAuth()
```

### Valores expuestos

| Nombre | Tipo | Descripción |
|--------|------|-------------|
| `user` | `User \| null` | Usuario de Firebase Auth, o `null` si no hay sesión. |
| `loading` | `boolean` | `true` mientras se resuelve el estado inicial de sesión. |
| `login` | `(email, password) => Promise<void>` | Inicia sesión; lanza si falla. |
| `logout` | `() => Promise<void>` | Cierra sesión. |

### Comportamiento

- Internamente usa `onAuthStateChanged` para mantener `user` sincronizado y resolver
  `loading` en el primer evento.
- La sesión **persiste** entre recargas (persistencia local por defecto del SDK).
- `login` lanza el error de Firebase; `AdminLogin` lo traduce a un mensaje claro en
  español (FR-004).

## Contrato — `components/Admin/ProtectedRoute.jsx`

```jsx
<ProtectedRoute>
  <AdminPanel />
</ProtectedRoute>
```

- Mientras `loading` es `true` → muestra `<Loader />`.
- Si `user` es `null` → renderiza `<AdminLogin />` (no la pantalla protegida).
- Si hay `user` → renderiza los `children`.
