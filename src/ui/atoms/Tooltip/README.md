# Tooltip Component

## Descripción

El componente `Tooltip` muestra información adicional cuando el usuario pasa el mouse sobre un elemento. Es ideal para proporcionar contexto, explicaciones o información adicional sin saturar la interfaz.

## Características

- ✅ Posicionamiento superior o inferior
- ✅ Animación suave de aparición
- ✅ Texto personalizable
- ✅ Diseño responsive
- ✅ Accesibilidad básica

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `children` | `React.ReactNode` | ✅ | - | Elemento que activa el tooltip |
| `text` | `string` | ✅ | - | Texto del tooltip |
| `position` | `'top' \| 'bottom'` | ❌ | `'top'` | Posición del tooltip |
| `className` | `string` | ❌ | - | Clases CSS adicionales |

## Uso Básico

```tsx
import { Tooltip } from '@/ui/atoms/Tooltip';

function MyComponent() {
  return (
    <div className="flex space-x-4">
      <Tooltip text="Información adicional">
        <button className="p-2 bg-blue-600 text-white rounded">
          Botón
        </button>
      </Tooltip>
      
      <Tooltip text="Más información" position="bottom">
        <span className="text-blue-600 cursor-help">?</span>
      </Tooltip>
    </div>
  );
}
```

## Ejemplos

### Ejemplo 1: Botones con Tooltips

```tsx
import { Tooltip } from '@/ui/atoms/Tooltip';

function ActionButtons() {
  return (
    <div className="flex space-x-2">
      <Tooltip text="Agregar nuevo elemento">
        <button className="p-2 bg-green-600 text-white rounded hover:bg-green-700">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </Tooltip>
      
      <Tooltip text="Editar elemento seleccionado">
        <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
      </Tooltip>
      
      <Tooltip text="Eliminar elemento (acción irreversible)">
        <button className="p-2 bg-red-600 text-white rounded hover:bg-red-700">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </Tooltip>
    </div>
  );
}
```

### Ejemplo 2: Formulario con Ayuda

```tsx
import { Tooltip } from '@/ui/atoms/Tooltip';

function FormWithTooltips() {
  return (
    <form className="max-w-md mx-auto p-6 space-y-4">
      <div>
        <label className="flex items-center space-x-2">
          <span>Contraseña</span>
          <Tooltip text="Debe tener al menos 8 caracteres, incluir mayúsculas, minúsculas y números">
            <span className="text-gray-400 cursor-help">?</span>
          </Tooltip>
        </label>
        <input
          type="password"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      
      <div>
        <label className="flex items-center space-x-2">
          <span>Teléfono</span>
          <Tooltip text="Formato: +1 (555) 123-4567" position="bottom">
            <span className="text-gray-400 cursor-help">?</span>
          </Tooltip>
        </label>
        <input
          type="tel"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
    </form>
  );
}
```

### Ejemplo 3: Tabla con Información Adicional

```tsx
import { Tooltip } from '@/ui/atoms/Tooltip';

function DataTable() {
  const data = [
    { name: 'Juan Pérez', status: 'active', lastLogin: '2024-01-15' },
    { name: 'Ana García', status: 'inactive', lastLogin: '2024-01-10' }
  ];

  return (
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
            Nombre
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
            <div className="flex items-center space-x-1">
              <span>Estado</span>
              <Tooltip text="Indica si el usuario está activo o inactivo en el sistema">
                <span className="text-gray-400 cursor-help text-xs">?</span>
              </Tooltip>
            </div>
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
            Último Acceso
          </th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {data.map((user, index) => (
          <tr key={index}>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {user.name}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <Tooltip text={user.status === 'active' ? 'Usuario activo' : 'Usuario inactivo'}>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  user.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user.status === 'active' ? 'Activo' : 'Inactivo'}
                </span>
              </Tooltip>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {user.lastLogin}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

## Posiciones Disponibles

| Posición | Descripción | Uso Recomendado |
|----------|-------------|-----------------|
| `top` | Arriba del elemento | Uso general, cuando hay espacio arriba |
| `bottom` | Debajo del elemento | Cuando el elemento está en la parte superior |

## Mejores Prácticas

### 1. Texto Conciso
```tsx
// ✅ Correcto - texto conciso
<Tooltip text="Guardar cambios">
  <button>Guardar</button>
</Tooltip>

// ❌ Incorrecto - texto muy largo
<Tooltip text="Este botón te permite guardar todos los cambios que hayas realizado en el formulario actual">
  <button>Guardar</button>
</Tooltip>
```

### 2. Uso Apropiado
```tsx
// ✅ Correcto - información adicional útil
<Tooltip text="Formato: YYYY-MM-DD">
  <input type="date" />
</Tooltip>

// ❌ Incorrecto - información obvia
<Tooltip text="Este es un botón">
  <button>Click aquí</button>
</Tooltip>
```

## Accesibilidad

- ✅ Funciona con hover (mouse)
- ✅ Contraste adecuado
- ✅ No interfiere con navegación por teclado
- ⚠️ Limitado para usuarios que no usan mouse

## Consideraciones de UX

- Usa tooltips para información adicional, no esencial
- Mantén el texto conciso y útil
- Considera la posición según el contexto
- No abuses de los tooltips
- Asegúrate de que la información sea accesible de otra manera

## Dependencias

- React 18+
- Tailwind CSS
