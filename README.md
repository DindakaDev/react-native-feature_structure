# 📱 React Native – Feature-based Architecture

Una arquitectura moderna, escalable y validada por la industria para **React Native + TypeScript**.

> **Feature-based Architecture + Hooks (ViewModel) + Service Layer**

Esta estructura está inspirada en prácticas reales usadas por **Meta, Shopify, Microsoft, Expo** y equipos que construyen apps grandes y mantenibles.

---

## 🎯 Objetivos

* Separar claramente **UI**, **lógica de negocio** y **acceso a datos**
* Facilitar el **escalado por features**
* Reducir acoplamiento
* Mejorar testabilidad y legibilidad
* Mantener una experiencia cercana a **MVVM** (para devs Android / Flutter)

---

## 🧠 Conceptos clave

| Concepto   | En React Native    |
| ---------- | ------------------ |
| View       | Screen / Component |
| ViewModel  | Custom Hook        |
| Model      | Types / Entities   |
| Repository | Service            |

---

## 📁 Estructura del proyecto

```
src/
 ├─ features/
 │   ├─ auth/
 │   │   ├─ screens/
 │   │   │   └─ LoginScreen.tsx
 │   │   ├─ hooks/
 │   │   │   └─ useLogin.ts
 │   │   ├─ services/
 │   │   │   └─ authService.ts
 │   │   ├─ mappers/
 │   │   │   └─ authMapper.ts
 │   │   ├─ types/
 │   │   │   └─ Auth.ts
 │   │   └─ index.ts
 │   └─ profile/
 │
 ├─ shared/
 │   ├─ components/
 │   ├─ hooks/
 │   ├─ services/
 │   ├─ utils/
 │   └─ constants/
 │
 ├─ navigation/
 ├─ store/
 └─ App.tsx
```

---

## 🔄 Flujo de datos

```
Screen (View)
  → useFeatureHook (ViewModel)
      → Service
          → API
      ← Mapper
  ← State
```

---

## 🪝 Ejemplo: Feature de Login

### 1️⃣ Types

```ts
// features/auth/types/Auth.ts
export interface LoginPayload {
  email: string
  password: string
}
```

---

### 2️⃣ Service Layer

```ts
// features/auth/services/authService.ts
import { LoginPayload } from '../types/Auth'

export const authService = {
  login: async (payload: LoginPayload) => {
    return api.post('/login', payload)
  },
}
```

---

### 3️⃣ Hook (ViewModel)

```ts
// features/auth/hooks/useLogin.ts
import { useState } from 'react'
import { authService } from '../services/authService'

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false)

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    await authService.login({ email, password })
    setIsLoading(false)
  }

  return { login, isLoading }
}
```

---

### 4️⃣ Screen (View)

```tsx
// features/auth/screens/LoginScreen.tsx
import { useLogin } from '../hooks/useLogin'

export const LoginScreen = () => {
  const { login, isLoading } = useLogin()

  return (
    <LoginView
      onSubmit={login}
      loading={isLoading}
    />
  )
}
```

---

## 🧪 Testing (recomendado)

* Hooks: `@testing-library/react-hooks`
* Services: mocks de API
* Screens: tests de integración

Ejemplo:

```ts
renderHook(() => useLogin())
```

---

## 🗃️ State Management

| Tipo de estado  | Herramienta           |
| --------------- | --------------------- |
| Local UI        | useState / useReducer |
| Global simple   | Zustand ⭐             |
| Global complejo | Redux Toolkit         |
| Server state    | React Query ⭐⭐⭐       |

---

## 🚫 Anti-patrones

* ❌ Lógica de negocio en Screens
* ❌ Llamadas a API en JSX
* ❌ Context para todo
* ❌ DTOs directos en UI
* ❌ Arquitectura por tipo de archivo

---

## ✅ Beneficios

* Código organizado por dominio
* Fácil onboarding de nuevos devs
* Escala sin refactors grandes
* Compatible con Clean Architecture
* Ideal para equipos móviles

---

## 📌 Conclusión

> Esta arquitectura no es una moda.
> Es la **forma natural en la que React Native escala bien**.

Combina:

* Simplicidad
* Buenas prácticas
* Estándares reales de la industria

---

## 🚀 Próximos pasos

* Integrar React Query
* Agregar lint + convenciones
* Crear template base
* Agregar CI/CD

---

**Happy coding 🚀**
