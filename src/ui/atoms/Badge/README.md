# Badge Component

## Descripción

El componente `Badge` es un elemento visual pequeño que se utiliza para mostrar información de estado, categorías, contadores o etiquetas. Es ideal para indicar el estado de elementos, mostrar números de notificaciones, categorizar contenido o destacar información importante de manera compacta.

## Características

- ✅ Múltiples variantes de color (success, error, info, danger)
- ✅ Tres tamaños diferentes (sm, md, lg)
- ✅ Diseño responsive
- ✅ Transiciones suaves
- ✅ Personalización completa con className
- ✅ Soporte para contenido personalizado

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `children` | `React.ReactNode` | ✅ | - | Contenido del badge (texto, número, etc.) |
| `variant` | `'success' \| 'error' \| 'info' \| 'danger'` | ❌ | `'success'` | Color y estilo del badge |
| `size` | `'sm' \| 'md' \| 'lg'` | ❌ | `'md'` | Tamaño del badge |
| `className` | `string` | ❌ | - | Clases CSS adicionales para personalización |

## Uso Básico

```tsx
import { Badge } from '@/ui/atoms/Badge';

function MyComponent() {
  return (
    <div className="flex items-center space-x-4">
      <Badge variant="success">Activo</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="info">Nuevo</Badge>
      <Badge variant="danger">Advertencia</Badge>
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Estados de Usuario

```tsx
import { Badge } from '@/ui/atoms/Badge';

const users = [
  { name: 'Juan Pérez', status: 'active' },
  { name: 'Ana Martínez', status: 'inactive' },
  { name: 'Luis Sánchez', status: 'pending' },
];

function UserList() {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm">Activo</Badge>;
      case 'inactive':
        return <Badge variant="error" size="sm">Inactivo</Badge>;
      case 'pending':
        return <Badge variant="danger" size="sm">Pendiente</Badge>;
      default:
        return <Badge variant="info" size="sm">Desconocido</Badge>;
    }
  };

  return (
    <div className="space-y-3">
      {users.map((user, index) => (
        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
          <span className="font-medium text-gray-900">{user.name}</span>
          {getStatusBadge(user.status)}
        </div>
      ))}
    </div>
  );
}
```

### Ejemplo 2: Contadores y Notificaciones

```tsx
import { Badge } from '@/ui/atoms/Badge';

function NotificationCenter() {
  const notifications = {
    messages: 5,
    alerts: 2,
    tasks: 12,
    updates: 0
  };

  return (
    <div className="flex items-center space-x-6">
      <div className="relative">
        <button className="p-2 text-gray-600 hover:text-gray-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
        {notifications.messages > 0 && (
          <Badge 
            variant="error" 
            size="sm" 
            className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center"
          >
            {notifications.messages}
          </Badge>
        )}
      </div>

      <div className="relative">
        <button className="p-2 text-gray-600 hover:text-gray-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.5 19.5h15a2 2 0 002-2V6a2 2 0 00-2-2h-15a2 2 0 00-2 2v11.5a2 2 0 002 2z" />
          </svg>
        </button>
        {notifications.alerts > 0 && (
          <Badge 
            variant="danger" 
            size="sm" 
            className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center"
          >
            {notifications.alerts}
          </Badge>
        )}
      </div>
    </div>
  );
}
```

### Ejemplo 3: Categorías y Etiquetas

```tsx
import { Badge } from '@/ui/atoms/Badge';

function ArticleCard({ article }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{article.title}</h3>
        <Badge variant="info" size="sm">{article.category}</Badge>
      </div>
      
      <p className="text-gray-600 mb-4">{article.excerpt}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          {article.tags.map((tag, index) => (
            <Badge key={index} variant="secondary" size="sm">{tag}</Badge>
          ))}
        </div>
        <Badge variant="success" size="sm">{article.status}</Badge>
      </div>
    </div>
  );
}
```

### Ejemplo 4: Diferentes Tamaños y Variantes

```tsx
import { Badge } from '@/ui/atoms/Badge';

function BadgeShowcase() {
  return (
    <div className="grid grid-cols-2 gap-6 p-6">
      {/* Tamaños */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Tamaños</h3>
        <div className="flex items-center space-x-4">
          <Badge variant="success" size="sm">Pequeño</Badge>
          <Badge variant="success" size="md">Mediano</Badge>
          <Badge variant="success" size="lg">Grande</Badge>
        </div>
      </div>

      {/* Variantes */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Variantes</h3>
        <div className="flex items-center space-x-4">
          <Badge variant="success">Éxito</Badge>
          <Badge variant="error">Error</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="danger">Peligro</Badge>
        </div>
      </div>
    </div>
  );
}
```

## Tamaños Disponibles

| Tamaño | Padding | Texto | Uso Recomendado |
|--------|---------|-------|-----------------|
| `sm` | px-2 py-0.5 | text-xs | Contadores, notificaciones pequeñas |
| `md` | px-3 py-1 | text-sm | Uso general, etiquetas |
| `lg` | px-4 py-1.5 | text-base | Estados importantes, categorías |

## Variantes de Color

| Variante | Color | Uso Recomendado |
|----------|-------|-----------------|
| `success` | Verde | Estados exitosos, activo, completado |
| `error` | Rojo | Errores, inactivo, eliminado |
| `info` | Azul | Información, nuevo, actualizado |
| `danger` | Amarillo | Advertencias, pendiente, atención |

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS y está diseñado para integrarse perfectamente con el sistema de diseño:

- **Success**: `bg-green-500 text-white hover:bg-green-600`
- **Error**: `bg-red-500 text-white hover:bg-red-600`
- **Info**: `bg-blue-500 text-white hover:bg-blue-600`
- **Danger**: `bg-yellow-500 text-white hover:bg-yellow-600`
- Transiciones: `transition-colors`
- Bordes redondeados: `rounded-full`

## Accesibilidad

- ✅ Contraste adecuado en todas las variantes
- ✅ Texto legible en todos los tamaños
- ✅ Soporte para lectores de pantalla
- ✅ Uso semántico apropiado para estados

## Consideraciones de UX

- Usar colores consistentes para los mismos estados en toda la aplicación
- Los badges pequeños son ideales para contadores
- Los badges grandes son mejores para categorías importantes
- Evitar texto muy largo en badges
- Considerar el contraste con el fondo donde se coloquen

## Dependencias

- React 18+
- Tailwind CSS
- class-variance-authority (cva)
