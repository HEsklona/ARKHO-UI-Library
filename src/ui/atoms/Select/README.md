# Select Component

## Descripción

El componente `Select` es un dropdown personalizable que permite a los usuarios seleccionar una opción de una lista. Incluye funcionalidad de búsqueda, múltiples variantes de estilo, estados de error y soporte completo para accesibilidad. Es ideal para formularios, filtros y cualquier interfaz que requiera selección de opciones.

## Características

- ✅ Dropdown personalizable
- ✅ Búsqueda opcional
- ✅ Múltiples variantes (default, outlined, shadow)
- ✅ Estados de error visual
- ✅ Placeholder personalizable
- ✅ Diseño responsive
- ✅ Accesibilidad completa
- ✅ Navegación por teclado

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `options` | `Option[]` | ✅ | - | Array de opciones disponibles |
| `value` | `string` | ❌ | - | Valor seleccionado |
| `onChange` | `(value: string) => void` | ❌ | - | Función que se ejecuta al seleccionar |
| `placeholder` | `string` | ❌ | `"Selecciona un elemento"` | Texto del placeholder |
| `searchable` | `boolean` | ❌ | `false` | Habilita búsqueda en opciones |
| `variant` | `'default' \| 'outlined' \| 'shadow'` | ❌ | `'default'` | Estilo visual del select |
| `hasError` | `boolean` | ❌ | `false` | Muestra estado de error |
| `id` | `string` | ❌ | - | ID del elemento |
| `ariaLabel` | `string` | ❌ | - | Etiqueta ARIA |

### Option

| Propiedad | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `label` | `string` | ✅ | Texto visible de la opción |
| `value` | `string` | ✅ | Valor de la opción |

## Uso Básico

```tsx
import { Select } from '@/ui/atoms/Select';

function MyComponent() {
  const [selectedValue, setSelectedValue] = useState('');

  const options = [
    { label: 'Opción 1', value: 'option1' },
    { label: 'Opción 2', value: 'option2' },
    { label: 'Opción 3', value: 'option3' }
  ];

  return (
    <Select
      options={options}
      value={selectedValue}
      onChange={setSelectedValue}
      placeholder="Selecciona una opción"
    />
  );
}
```

## Ejemplos

### Ejemplo 1: Formulario de Usuario

```tsx
import { useState } from 'react';
import { Select } from '@/ui/atoms/Select';

function UserForm() {
  const [formData, setFormData] = useState({
    country: '',
    role: '',
    department: ''
  });

  const countries = [
    { label: 'España', value: 'es' },
    { label: 'México', value: 'mx' },
    { label: 'Argentina', value: 'ar' },
    { label: 'Colombia', value: 'co' }
  ];

  const roles = [
    { label: 'Usuario', value: 'user' },
    { label: 'Administrador', value: 'admin' },
    { label: 'Moderador', value: 'moderator' }
  ];

  const departments = [
    { label: 'Desarrollo', value: 'dev' },
    { label: 'Diseño', value: 'design' },
    { label: 'Marketing', value: 'marketing' },
    { label: 'Ventas', value: 'sales' }
  ];

  return (
    <form className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          País
        </label>
        <Select
          options={countries}
          value={formData.country}
          onChange={(value) => setFormData({...formData, country: value})}
          placeholder="Selecciona tu país"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rol
        </label>
        <Select
          options={roles}
          value={formData.role}
          onChange={(value) => setFormData({...formData, role: value})}
          placeholder="Selecciona tu rol"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Departamento
        </label>
        <Select
          options={departments}
          value={formData.department}
          onChange={(value) => setFormData({...formData, department: value})}
          placeholder="Selecciona tu departamento"
        />
      </div>
    </form>
  );
}
```

### Ejemplo 2: Select con Búsqueda

```tsx
import { useState } from 'react';
import { Select } from '@/ui/atoms/Select';

function SearchableSelect() {
  const [selectedCity, setSelectedCity] = useState('');

  const cities = [
    { label: 'Madrid', value: 'madrid' },
    { label: 'Barcelona', value: 'barcelona' },
    { label: 'Valencia', value: 'valencia' },
    { label: 'Sevilla', value: 'sevilla' },
    { label: 'Bilbao', value: 'bilbao' },
    { label: 'Málaga', value: 'malaga' },
    { label: 'Zaragoza', value: 'zaragoza' },
    { label: 'Murcia', value: 'murcia' }
  ];

  return (
    <div className="max-w-md mx-auto p-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Ciudad
      </label>
      <Select
        options={cities}
        value={selectedCity}
        onChange={setSelectedCity}
        placeholder="Busca una ciudad..."
        searchable={true}
        variant="outlined"
      />
    </div>
  );
}
```

### Ejemplo 3: Estados de Error

```tsx
import { useState } from 'react';
import { Select } from '@/ui/atoms/Select';

function ErrorStateExample() {
  const [selectedOption, setSelectedOption] = useState('');
  const [hasError, setHasError] = useState(false);

  const options = [
    { label: 'Opción 1', value: 'option1' },
    { label: 'Opción 2', value: 'option2' },
    { label: 'Opción 3', value: 'option3' }
  ];

  const handleChange = (value) => {
    setSelectedOption(value);
    setHasError(false); // Limpiar error al seleccionar
  };

  const handleSubmit = () => {
    if (!selectedOption) {
      setHasError(true);
    } else {
      console.log('Seleccionado:', selectedOption);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Selecciona una opción *
        </label>
        <Select
          options={options}
          value={selectedOption}
          onChange={handleChange}
          placeholder="Elige una opción"
          hasError={hasError}
        />
        {hasError && (
          <p className="text-red-500 text-sm mt-1">
            Por favor selecciona una opción
          </p>
        )}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
      >
        Enviar
      </button>
    </div>
  );
}
```

### Ejemplo 4: Diferentes Variantes

```tsx
import { Select } from '@/ui/atoms/Select';

function VariantShowcase() {
  const options = [
    { label: 'Opción 1', value: 'option1' },
    { label: 'Opción 2', value: 'option2' },
    { label: 'Opción 3', value: 'option3' }
  ];

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Default</h3>
        <Select
          options={options}
          placeholder="Estilo por defecto"
          variant="default"
        />
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Outlined</h3>
        <Select
          options={options}
          placeholder="Estilo con borde"
          variant="outlined"
        />
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Shadow</h3>
        <Select
          options={options}
          placeholder="Estilo con sombra"
          variant="shadow"
        />
      </div>
    </div>
  );
}
```

## Variantes de Estilo

| Variante | Descripción | Estilo Visual |
|----------|-------------|---------------|
| `default` | Estilo por defecto | Borde gris, fondo blanco |
| `outlined` | Borde más prominente | Borde gris más grueso |
| `shadow` | Con sombra sutil | Sombra suave, sin borde |

## Funcionalidad de Búsqueda

Cuando `searchable={true}`:
- Se muestra un campo de búsqueda en la parte superior del dropdown
- Las opciones se filtran en tiempo real
- La búsqueda es case-insensitive
- Se muestra "No se encontraron resultados" si no hay coincidencias

## Estados Visuales

| Estado | Descripción | Estilo Visual |
|--------|-------------|---------------|
| **Normal** | Estado por defecto | Borde gris, fondo blanco |
| **Focus** | Al hacer clic | Borde azul, anillo de enfoque |
| **Error** | Cuando `hasError={true}` | Fondo rojo claro, borde rojo |
| **Open** | Dropdown abierto | Sombra, borde resaltado |

## Accesibilidad

- ✅ Uso correcto de `aria-label`
- ✅ Navegación por teclado (Arrow keys, Enter, Escape)
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Estados de error claramente indicados

## Consideraciones de UX

- Usa placeholders descriptivos
- Proporciona opciones claras y concisas
- La búsqueda es útil para listas largas
- Los estados de error deben ser claros
- Mantén consistencia en el estilo

## Dependencias

- React 18+
- Tailwind CSS
