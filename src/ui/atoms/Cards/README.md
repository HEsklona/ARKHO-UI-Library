# Cards Component

## Descripción

El componente `Cards` es un contenedor versátil que se utiliza para agrupar contenido relacionado de manera visual. Proporciona una estructura consistente para mostrar información, imágenes, texto y acciones en un formato organizado y atractivo. Es ideal para tarjetas de productos, perfiles de usuario, artículos, y cualquier contenido que necesite ser presentado de forma estructurada.

## Características

- ✅ Múltiples variantes (default, outlined, shadow)
- ✅ Orientaciones (vertical, horizontal)
- ✅ Configuración personalizable
- ✅ Diseño responsive
- ✅ Soporte para modo oscuro
- ✅ Bordes redondeados
- ✅ Transiciones suaves
- ✅ Personalización completa con className

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `children` | `React.ReactNode` | ✅ | - | Contenido de la tarjeta |
| `variant` | `'default' \| 'outlined' \| 'shadow'` | ❌ | `'default'` | Estilo visual de la tarjeta |
| `orientation` | `'vertical' \| 'horizontal'` | ❌ | `'vertical'` | Orientación del contenido |
| `config` | `CardConfig` | ❌ | `defaultConfig` | Configuración personalizada |
| `className` | `string` | ❌ | - | Clases CSS adicionales |

## Uso Básico

```tsx
import { Card } from '@/ui/atoms/Cards';

function MyComponent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card variant="default">
        <h3 className="text-lg font-semibold mb-2">Título de la Tarjeta</h3>
        <p className="text-gray-600">Contenido de la tarjeta aquí.</p>
      </Card>
      
      <Card variant="outlined">
        <h3 className="text-lg font-semibold mb-2">Tarjeta con Borde</h3>
        <p className="text-gray-600">Esta tarjeta tiene un borde más prominente.</p>
      </Card>
      
      <Card variant="shadow">
        <h3 className="text-lg font-semibold mb-2">Tarjeta con Sombra</h3>
        <p className="text-gray-600">Esta tarjeta tiene una sombra sutil.</p>
      </Card>
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Tarjetas de Producto

```tsx
import { Card } from '@/ui/atoms/Cards';

function ProductCard({ product }) {
  return (
    <Card variant="shadow" className="hover:shadow-lg transition-shadow">
      <div className="aspect-w-16 aspect-h-9 mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-xl"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            ${product.price}
          </span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Agregar al Carrito
          </button>
        </div>
      </div>
    </Card>
  );
}
```

### Ejemplo 2: Tarjetas de Usuario

```tsx
import { Card } from '@/ui/atoms/Cards';
import { Avatar } from '@/ui/atoms/Avatar';

function UserCard({ user }) {
  return (
    <Card variant="outlined" className="text-center">
      <div className="p-6">
        <div className="flex justify-center mb-4">
          <Avatar 
            initials={user.initials} 
            size="xl" 
            variant="primary-gradient"
          />
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {user.name}
        </h3>
        <p className="text-gray-600 mb-4">{user.role}</p>
        
        <div className="flex justify-center space-x-4">
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Ver Perfil
          </button>
          <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
            Enviar Mensaje
          </button>
        </div>
      </div>
    </Card>
  );
}
```

### Ejemplo 3: Tarjetas Horizontales

```tsx
import { Card } from '@/ui/atoms/Cards';

function ArticleCard({ article }) {
  return (
    <Card 
      variant="default" 
      orientation="horizontal"
      className="hover:shadow-md transition-shadow"
    >
      <div className="flex-shrink-0">
        <img
          src={article.thumbnail}
          alt={article.title}
          className="w-32 h-32 object-cover rounded-l-xl"
        />
      </div>
      
      <div className="flex-1 p-6">
        <div className="flex items-center space-x-2 mb-2">
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {article.category}
          </span>
          <span className="text-gray-500 text-sm">{article.date}</span>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {article.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">
          {article.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Por {article.author}
          </span>
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Leer más →
          </button>
        </div>
      </div>
    </Card>
  );
}
```

### Ejemplo 4: Tarjetas con Configuración Personalizada

```tsx
import { Card } from '@/ui/atoms/Cards';

function CustomCard() {
  const customConfig = {
    variants: {
      variant: {
        default: "bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200",
        outlined: "bg-white border-2 border-purple-300",
        shadow: "bg-white shadow-lg shadow-purple-100",
      },
      orientation: {
        vertical: "flex flex-col",
        horizontal: "flex flex-col md:flex-row",
      },
    },
    defaultVariants: {
      variant: "default",
      orientation: "vertical",
    },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card config={customConfig} variant="default">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-2">
            Tarjeta Personalizada
          </h3>
          <p className="text-purple-700">
            Esta tarjeta usa una configuración personalizada con colores púrpura.
          </p>
        </div>
      </Card>
      
      <Card config={customConfig} variant="outlined">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-2">
            Con Borde Púrpura
          </h3>
          <p className="text-purple-700">
            Borde más prominente con el tema personalizado.
          </p>
        </div>
      </Card>
      
      <Card config={customConfig} variant="shadow">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-2">
            Con Sombra Púrpura
          </h3>
          <p className="text-purple-700">
            Sombra sutil con colores del tema personalizado.
          </p>
        </div>
      </Card>
    </div>
  );
}
```

## Variantes de Estilo

| Variante | Descripción | Uso Recomendado |
|----------|-------------|-----------------|
| `default` | Fondo blanco con borde sutil | Uso general, contenido estándar |
| `outlined` | Fondo blanco con borde más prominente | Contenido que necesita destacar |
| `shadow` | Fondo blanco con sombra sutil | Contenido elevado, tarjetas flotantes |

## Orientaciones

| Orientación | Descripción | Uso Recomendado |
|-------------|-------------|-----------------|
| `vertical` | Contenido apilado verticalmente | Tarjetas estándar, perfiles |
| `horizontal` | Contenido en fila (responsive) | Artículos, listas con imágenes |

## Configuración Personalizada

Puedes personalizar completamente los estilos usando la prop `config`:

```tsx
const customConfig = {
  variants: {
    variant: {
      // Define tus propias variantes
    },
    orientation: {
      // Define tus propias orientaciones
    }
  },
  defaultVariants: {
    variant: "default",
    orientation: "vertical"
  }
};
```

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS:

- **Default**: `bg-white border border-gray-200`
- **Outlined**: `bg-white border-2 border-gray-200`
- **Shadow**: `bg-white shadow-md`
- **Vertical**: `flex flex-col`
- **Horizontal**: `flex flex-col md:flex-row`
- **Bordes**: `rounded-xl`
- **Overflow**: `overflow-hidden`

## Accesibilidad

- ✅ Estructura semántica correcta
- ✅ Soporte para lectores de pantalla
- ✅ Contraste adecuado en todas las variantes
- ✅ Navegación por teclado para elementos interactivos

## Consideraciones de UX

- Usa variantes consistentes en toda la aplicación
- Las tarjetas con sombra crean jerarquía visual
- Las orientaciones horizontales son buenas para contenido con imágenes
- Mantén el contenido de las tarjetas conciso y relevante
- Considera el espaciado interno para legibilidad

## Dependencias

- React 18+
- Tailwind CSS
- class-variance-authority (cva)
