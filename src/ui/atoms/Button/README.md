# Button Component

## Descripción

El componente `Button` es un elemento interactivo fundamental que permite a los usuarios realizar acciones. Es altamente personalizable y soporta múltiples variantes, tamaños, estados de carga y configuraciones personalizadas. Ideal para formularios, navegación, confirmaciones y cualquier interacción del usuario.

## Características

- ✅ Múltiples variantes (primary, secondary, outline, danger)
- ✅ Tres tamaños (sm, md, lg)
- ✅ Estado de carga con spinner animado
- ✅ Configuración personalizable
- ✅ Diseño responsive
- ✅ Soporte para modo oscuro
- ✅ Accesibilidad completa
- ✅ Estados disabled y focus

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `children` | `React.ReactNode` | ✅ | - | Contenido del botón (texto, íconos, etc.) |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'danger'` | ❌ | `'primary'` | Estilo visual del botón |
| `size` | `'sm' \| 'md' \| 'lg'` | ❌ | `'md'` | Tamaño del botón |
| `loading` | `boolean` | ❌ | `false` | Muestra un spinner de carga |
| `config` | `ButtonConfig` | ❌ | `defaultConfig` | Configuración personalizada de estilos |
| `className` | `string` | ❌ | - | Clases CSS adicionales |
| `disabled` | `boolean` | ❌ | `false` | Deshabilita el botón |
| `onClick` | `() => void` | ❌ | - | Función que se ejecuta al hacer clic |

## Uso Básico

```tsx
import { Button } from '@/ui/atoms/Button';

function MyComponent() {
  return (
    <div className="flex items-center space-x-4">
      <Button variant="primary">Guardar</Button>
      <Button variant="secondary">Cancelar</Button>
      <Button variant="outline">Ver más</Button>
      <Button variant="danger">Eliminar</Button>
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Formulario con Estados de Carga

```tsx
import { useState } from 'react';
import { Button } from '@/ui/atoms/Button';

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Simular envío de formulario
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Formulario enviado:', formData);
    } catch (error) {
      console.error('Error al enviar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-4 p-6 bg-white rounded-lg shadow-sm">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nombre
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex justify-end space-x-3">
        <Button variant="outline" disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button 
          variant="primary" 
          loading={isSubmitting}
          onClick={handleSubmit}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar'}
        </Button>
      </div>
    </form>
  );
}
```

### Ejemplo 2: Diferentes Tamaños y Variantes

```tsx
import { Button } from '@/ui/atoms/Button';

function ButtonShowcase() {
  return (
    <div className="space-y-8 p-6">
      {/* Tamaños */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Tamaños</h3>
        <div className="flex items-center space-x-4">
          <Button variant="primary" size="sm">Pequeño</Button>
          <Button variant="primary" size="md">Mediano</Button>
          <Button variant="primary" size="lg">Grande</Button>
        </div>
      </div>

      {/* Variantes */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Variantes</h3>
        <div className="flex items-center space-x-4">
          <Button variant="primary">Primario</Button>
          <Button variant="secondary">Secundario</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Peligro</Button>
        </div>
      </div>

      {/* Estados */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Estados</h3>
        <div className="flex items-center space-x-4">
          <Button variant="primary">Normal</Button>
          <Button variant="primary" loading>Cargando</Button>
          <Button variant="primary" disabled>Deshabilitado</Button>
        </div>
      </div>
    </div>
  );
}
```

### Ejemplo 3: Botones con Íconos

```tsx
import { Button } from '@/ui/atoms/Button';

function ActionButtons() {
  return (
    <div className="flex items-center space-x-3">
      <Button variant="primary" size="sm">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Agregar
      </Button>
      
      <Button variant="secondary" size="sm">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
        Editar
      </Button>
      
      <Button variant="danger" size="sm">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        Eliminar
      </Button>
    </div>
  );
}
```

### Ejemplo 4: Configuración Personalizada

```tsx
import { Button } from '@/ui/atoms/Button';

function CustomButtons() {
  const customConfig = {
    variants: {
      variant: {
        primary: "bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500",
        secondary: "bg-pink-100 text-pink-800 border border-pink-200 hover:bg-pink-200",
        outline: "border border-purple-300 bg-white text-purple-600 hover:bg-purple-50",
        danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary" as const,
      size: "md" as const,
    },
  };

  return (
    <div className="flex items-center space-x-4">
      <Button config={customConfig} variant="primary">
        Botón Personalizado
      </Button>
      <Button config={customConfig} variant="secondary">
        Secundario Personalizado
      </Button>
    </div>
  );
}
```

## Tamaños Disponibles

| Tamaño | Altura | Padding | Texto | Uso Recomendado |
|--------|--------|---------|-------|-----------------|
| `sm` | 32px | px-3 | text-xs | Botones compactos, iconos |
| `md` | 40px | px-4 | text-sm | Uso general |
| `lg` | 48px | px-6 | text-base | Botones principales, CTAs |

## Variantes de Estilo

| Variante | Descripción | Uso Recomendado |
|----------|-------------|-----------------|
| `primary` | Fondo azul sólido | Acciones principales, CTAs |
| `secondary` | Fondo blanco con borde azul | Acciones secundarias |
| `outline` | Borde gris, fondo blanco | Acciones terciarias |
| `danger` | Fondo rojo | Acciones destructivas |

## Estado de Carga

El botón incluye un spinner animado que se muestra cuando `loading={true}`:

- El spinner se adapta al color de la variante
- El botón se deshabilita automáticamente durante la carga
- Incluye texto de accesibilidad para lectores de pantalla

## Configuración Personalizada

Puedes personalizar completamente los estilos del botón usando la prop `config`:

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
    variant: "primary",
    size: "md"
  }
};
```

## Estilos y Personalización

El componente utiliza clases de Tailwind CSS y está diseñado para integrarse perfectamente con el sistema de diseño:

- **Primary**: `bg-blue-900 text-white hover:bg-blue-700`
- **Secondary**: `bg-white text-blue-500 border border-blue-500`
- **Outline**: `border border-gray-100 bg-white text-gray-800`
- **Danger**: `bg-red-400 text-white hover:bg-red-500`
- Transiciones: `transition-colors`
- Focus: `focus:ring-2 focus:ring-offset-2`

## Accesibilidad

- ✅ Uso correcto de `aria-label` y `aria-disabled`
- ✅ Navegación por teclado
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Estados disabled claramente indicados
- ✅ Spinner con texto de accesibilidad

## Consideraciones de UX

- Los botones primarios deben usarse para la acción principal
- Los botones de peligro deben usarse con moderación
- El estado de carga mejora la percepción de respuesta
- Los tamaños deben ser consistentes con la jerarquía visual
- Los botones deshabilitados deben ser claramente distinguibles

## Dependencias

- React 18+
- Tailwind CSS
- class-variance-authority (cva)
