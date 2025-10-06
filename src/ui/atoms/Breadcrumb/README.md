# Breadcrumb Component

## Descripción

El componente `Breadcrumb` es un elemento de navegación que muestra la ubicación actual del usuario dentro de la jerarquía del sitio web. Ayuda a los usuarios a entender dónde se encuentran y navegar fácilmente a secciones superiores. Incluye un ícono de inicio y separadores visuales entre los elementos.

## Características

- ✅ Navegación jerárquica clara
- ✅ Ícono de inicio automático
- ✅ Separadores visuales (chevron)
- ✅ Enlaces clickeables para navegación
- ✅ Diseño responsive
- ✅ Soporte para modo oscuro
- ✅ Accesibilidad completa (ARIA labels)
- ✅ Indicador de página actual

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `items` | `BreadcrumbItem[]` | ✅ | - | Array de elementos del breadcrumb |

### BreadcrumbItem

| Propiedad | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `label` | `string` | ✅ | Texto que se muestra para el elemento |
| `href` | `string` | ❌ | URL de navegación (opcional) |
| `current` | `boolean` | ❌ | Indica si es la página actual |

## Uso Básico

```tsx
import { Breadcrumb } from '@/ui/atoms/Breadcrumb';

function MyComponent() {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Productos', href: '/productos' },
    { label: 'Categoría', href: '/productos/categoria' },
    { label: 'Producto Actual', current: true }
  ];

  return (
    <Breadcrumb items={breadcrumbItems} />
  );
}
```

## Ejemplos

### Ejemplo 1: Navegación de E-commerce

```tsx
import { Breadcrumb } from '@/ui/atoms/Breadcrumb';

function ProductPage({ product }) {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Electrónicos', href: '/electronics' },
    { label: 'Smartphones', href: '/electronics/smartphones' },
    { label: 'iPhone', href: '/electronics/smartphones/iphone' },
    { label: product.name, current: true }
  ];

  return (
    <div className="bg-white p-6">
      <Breadcrumb items={breadcrumbItems} />
      <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
      {/* Resto del contenido del producto */}
    </div>
  );
}
```

### Ejemplo 2: Navegación de Documentación

```tsx
import { Breadcrumb } from '@/ui/atoms/Breadcrumb';

function DocumentationPage({ section, subsection, page }) {
  const breadcrumbItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Documentación', href: '/docs' },
    { label: section, href: `/docs/${section}` },
    { label: subsection, href: `/docs/${section}/${subsection}` },
    { label: page, current: true }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Breadcrumb items={breadcrumbItems} />
      <article className="mt-6">
        <h1 className="text-3xl font-bold mb-4">{page}</h1>
        {/* Contenido de la documentación */}
      </article>
    </div>
  );
}
```

### Ejemplo 3: Navegación de Panel de Administración

```tsx
import { Breadcrumb } from '@/ui/atoms/Breadcrumb';

function AdminPanel({ currentPath }) {
  const getBreadcrumbItems = (path) => {
    const segments = path.split('/').filter(Boolean);
    const items = [{ label: 'Inicio', href: '/admin' }];
    
    let currentPath = '/admin';
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segments.length - 1;
      
      items.push({
        label: segment.charAt(0).toUpperCase() + segment.slice(1),
        href: isLast ? undefined : currentPath,
        current: isLast
      });
    });
    
    return items;
  };

  const breadcrumbItems = getBreadcrumbItems(currentPath);

  return (
    <div className="bg-gray-50 p-4 border-b">
      <Breadcrumb items={breadcrumbItems} />
    </div>
  );
}
```

### Ejemplo 4: Breadcrumb Dinámico

```tsx
import { useState, useEffect } from 'react';
import { Breadcrumb } from '@/ui/atoms/Breadcrumb';

function DynamicBreadcrumb() {
  const [breadcrumbItems, setBreadcrumbItems] = useState([]);

  useEffect(() => {
    // Simular carga de datos de navegación
    const loadBreadcrumb = async () => {
      const response = await fetch('/api/navigation/current-path');
      const data = await response.json();
      setBreadcrumbItems(data.breadcrumb);
    };

    loadBreadcrumb();
  }, []);

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-3">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>
    </nav>
  );
}
```

## Estructura Visual

El breadcrumb se compone de:

1. **Ícono de Inicio**: Se muestra automáticamente en el primer elemento
2. **Elementos de Navegación**: Cada elemento puede ser un enlace o texto
3. **Separadores**: Flechas (chevron) entre elementos
4. **Elemento Actual**: Se muestra en negrita sin enlace

## Comportamiento Responsive

- En pantallas pequeñas, el breadcrumb se puede desplazar horizontalmente
- El ícono de inicio se oculta en móviles para ahorrar espacio
- Los separadores se adaptan al tamaño de pantalla

## Accesibilidad

- ✅ Uso correcto de `aria-label="Breadcrumb"`
- ✅ Navegación por teclado
- ✅ Enlaces semánticamente correctos
- ✅ Indicador de página actual
- ✅ Soporte para lectores de pantalla

## Consideraciones de UX

- Mantén los breadcrumbs concisos (máximo 5-6 elementos)
- Usa nombres descriptivos para cada nivel
- El último elemento debe ser la página actual
- Los enlaces deben funcionar correctamente
- Considera el contexto del usuario al generar breadcrumbs

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS:

- **Ícono de inicio**: `Home` de Lucide React
- **Separadores**: `ChevronRight` de Lucide React
- **Enlaces**: `text-gray-500 hover:text-blue-400`
- **Elemento actual**: `text-gray-800 font-bold`
- **Responsive**: `hidden md:block` para el ícono de inicio

## Dependencias

- React 18+
- Tailwind CSS
- Lucide React (para íconos)
