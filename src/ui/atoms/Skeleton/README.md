# Skeleton Component

## Descripción

El componente `Skeleton` es un placeholder animado que se muestra mientras se carga el contenido real. Proporciona una mejor experiencia de usuario al indicar que el contenido está cargando. Incluye múltiples variantes, tamaños y configuración personalizable.

## Características

- ✅ Múltiples variantes (text, avatar, rect, card)
- ✅ Tres tamaños (sm, md, lg)
- ✅ Animación de pulso
- ✅ Configuración personalizable
- ✅ Personalización completa con className
- ✅ Soporte para modo oscuro

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `variant` | `'text' \| 'avatar' \| 'rect' \| 'card'` | ❌ | `'rect'` | Forma del skeleton |
| `size` | `'sm' \| 'md' \| 'lg'` | ❌ | `'md'` | Tamaño del skeleton |
| `config` | `SkeletonConfig` | ❌ | `defaultConfig` | Configuración personalizada |
| `className` | `string` | ❌ | - | Clases CSS adicionales |

## Uso Básico

```tsx
import { Skeleton } from '@/ui/atoms/Skeleton';

function MyComponent() {
  return (
    <div className="space-y-4">
      <Skeleton variant="text" size="lg" />
      <Skeleton variant="rect" size="md" />
      <Skeleton variant="avatar" size="sm" />
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Lista de Usuarios Cargando

```tsx
import { Skeleton } from '@/ui/atoms/Skeleton';

function UserListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm">
          <Skeleton variant="avatar" size="md" />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" size="md" />
            <Skeleton variant="text" size="sm" />
          </div>
        </div>
      ))}
    </div>
  );
}
```

### Ejemplo 2: Tarjeta de Producto Cargando

```tsx
import { Skeleton } from '@/ui/atoms/Skeleton';

function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <Skeleton variant="rect" size="lg" className="w-full h-48 mb-4" />
      <Skeleton variant="text" size="lg" className="mb-2" />
      <Skeleton variant="text" size="md" className="mb-4" />
      <div className="flex justify-between items-center">
        <Skeleton variant="text" size="sm" />
        <Skeleton variant="rect" size="sm" className="w-20 h-8" />
      </div>
    </div>
  );
}
```

### Ejemplo 3: Tabla Cargando

```tsx
import { Skeleton } from '@/ui/atoms/Skeleton';

function TableSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4 border-b">
        <Skeleton variant="text" size="md" className="w-1/4" />
      </div>
      
      <div className="divide-y">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="p-4 flex items-center space-x-4">
            <Skeleton variant="rect" size="sm" className="w-8 h-8" />
            <Skeleton variant="text" size="md" className="flex-1" />
            <Skeleton variant="text" size="sm" className="w-1/4" />
            <Skeleton variant="rect" size="sm" className="w-16 h-6" />
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Ejemplo 4: Perfil de Usuario Cargando

```tsx
import { Skeleton } from '@/ui/atoms/Skeleton';

function UserProfileSkeleton() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <div className="text-center mb-6">
        <Skeleton variant="avatar" size="lg" className="mx-auto mb-4" />
        <Skeleton variant="text" size="lg" className="mb-2" />
        <Skeleton variant="text" size="sm" className="w-2/3 mx-auto" />
      </div>
      
      <div className="space-y-4">
        <div>
          <Skeleton variant="text" size="sm" className="w-1/4 mb-2" />
          <Skeleton variant="rect" size="md" className="w-full h-10" />
        </div>
        
        <div>
          <Skeleton variant="text" size="sm" className="w-1/4 mb-2" />
          <Skeleton variant="rect" size="md" className="w-full h-10" />
        </div>
        
        <div>
          <Skeleton variant="text" size="sm" className="w-1/4 mb-2" />
          <Skeleton variant="rect" size="md" className="w-full h-20" />
        </div>
      </div>
    </div>
  );
}
```

### Ejemplo 5: Configuración Personalizada

```tsx
import { Skeleton } from '@/ui/atoms/Skeleton';

function CustomSkeleton() {
  const customConfig = {
    variants: {
      variant: {
        text: "rounded bg-purple-300",
        avatar: "rounded-full bg-purple-300",
        rect: "rounded-md bg-purple-300",
        card: "rounded-lg bg-purple-300",
      },
      size: {
        sm: "h-3 w-20",
        md: "h-4 w-32",
        lg: "h-6 w-48",
      },
    },
    defaultVariants: {
      variant: "rect",
      size: "md",
    },
  };

  return (
    <div className="space-y-4">
      <Skeleton config={customConfig} variant="text" size="lg" />
      <Skeleton config={customConfig} variant="rect" size="md" />
      <Skeleton config={customConfig} variant="avatar" size="sm" />
    </div>
  );
}
```

## Variantes Disponibles

| Variante | Descripción | Uso Recomendado |
|----------|-------------|-----------------|
| `text` | Línea de texto | Títulos, párrafos, etiquetas |
| `avatar` | Círculo | Avatares de usuario, íconos circulares |
| `rect` | Rectángulo | Imágenes, botones, campos de entrada |
| `card` | Tarjeta redondeada | Tarjetas, contenedores |

## Tamaños Disponibles

| Tamaño | Altura | Ancho | Uso Recomendado |
|--------|--------|-------|-----------------|
| `sm` | 16px | 96px | Texto pequeño, elementos compactos |
| `md` | 24px | 128px | Uso general |
| `lg` | 32px | 192px | Títulos, elementos grandes |

## Configuración Personalizada

Puedes personalizar completamente los estilos usando la prop `config`:

```tsx
const customConfig = {
  variants: {
    variant: {
      // Define tus propias variantes
    },
    size: {
      // Define tus propios tamaños
    }
  },
  defaultVariants: {
    variant: "rect",
    size: "md"
  }
};
```

## Mejores Prácticas

### 1. Usar Variantes Apropiadas
```tsx
// ✅ Correcto - usar avatar para avatares
<Skeleton variant="avatar" size="md" />

// ❌ Incorrecto - usar rect para avatares
<Skeleton variant="rect" size="md" className="rounded-full" />
```

### 2. Mantener Proporciones
```tsx
// ✅ Correcto - proporciones realistas
<div className="flex items-center space-x-4">
  <Skeleton variant="avatar" size="md" />
  <div className="flex-1">
    <Skeleton variant="text" size="md" />
    <Skeleton variant="text" size="sm" />
  </div>
</div>
```

### 3. Usar Tamaños Consistentes
```tsx
// ✅ Correcto - tamaños consistentes
<Skeleton variant="text" size="lg" />  // Título
<Skeleton variant="text" size="md" />  // Subtítulo
<Skeleton variant="text" size="sm" />  // Descripción
```

## Accesibilidad

- ✅ Animación suave que no causa problemas de accesibilidad
- ✅ Contraste adecuado en modo claro y oscuro
- ✅ No interfiere con lectores de pantalla
- ✅ Se puede deshabilitar la animación si es necesario

## Consideraciones de UX

- Los skeletons deben reflejar la estructura del contenido real
- Usa duraciones de carga apropiadas (no demasiado largas)
- Considera mostrar skeletons progresivamente
- Los skeletons deben ser visualmente atractivos pero no distractores

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS:

- **Animación**: `animate-pulse`
- **Colores**: `bg-gray-300` (personalizable)
- **Bordes**: `rounded`, `rounded-full`, `rounded-md`, `rounded-lg`
- **Tamaños**: Configurables por variante

## Dependencias

- React 18+
- Tailwind CSS
- class-variance-authority (cva)
