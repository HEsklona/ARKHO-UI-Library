# Table Component

## Descripción

El componente `Table` es una tabla de datos altamente funcional que incluye ordenamiento, acciones personalizables, estados de carga y error, y un estado vacío personalizable. Es ideal para mostrar datos tabulares con funcionalidades avanzadas de interacción.

## Características

- ✅ Ordenamiento por columnas
- ✅ Acciones personalizables por fila
- ✅ Estados de carga y error
- ✅ Estado vacío personalizable
- ✅ Headers configurables
- ✅ Renderizado personalizado de celdas
- ✅ Diseño responsive
- ✅ Accesibilidad completa

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `headers` | `TableHeader<T>[]` | ✅ | - | Configuración de las columnas |
| `data` | `T[]` | ✅ | - | Datos de la tabla |
| `loading` | `boolean` | ❌ | `false` | Estado de carga |
| `error` | `string \| null` | ❌ | `null` | Mensaje de error |
| `actions` | `(row: T) => React.ReactNode` | ❌ | - | Acciones por fila |
| `emptyState` | `EmptyStateProps` | ❌ | - | Estado vacío personalizado |

### TableHeader<T>

| Propiedad | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `key` | `keyof T` | ✅ | Clave de la columna |
| `label` | `string` | ✅ | Etiqueta de la columna |
| `sortable` | `boolean` | ❌ | Si la columna es ordenable |
| `render` | `(row: T) => React.ReactNode` | ❌ | Renderizado personalizado |
| `visible` | `boolean` | ❌ | Si la columna es visible |

### EmptyStateProps

| Propiedad | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `title` | `string` | ❌ | Título del estado vacío |
| `description` | `string` | ❌ | Descripción del estado vacío |
| `icon` | `React.ReactNode` | ❌ | Ícono personalizado |

## Uso Básico

```tsx
import { Table } from '@/ui/atoms/Table';

function MyComponent() {
  const headers = [
    { key: 'name', label: 'Nombre', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Rol' }
  ];

  const data = [
    { name: 'Juan Pérez', email: 'juan@example.com', role: 'Admin' },
    { name: 'Ana García', email: 'ana@example.com', role: 'User' }
  ];

  return (
    <Table
      headers={headers}
      data={data}
    />
  );
}
```

## Ejemplos

### Ejemplo 1: Tabla de Usuarios con Acciones

```tsx
import { useState } from 'react';
import { Table } from '@/ui/atoms/Table';
import { Button } from '@/ui/atoms/Button';

function UserTable() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Juan Pérez', email: 'juan@example.com', role: 'Admin', status: 'active' },
    { id: 2, name: 'Ana García', email: 'ana@example.com', role: 'User', status: 'inactive' },
    { id: 3, name: 'Luis Martínez', email: 'luis@example.com', role: 'Moderator', status: 'active' }
  ]);

  const headers = [
    { key: 'name', label: 'Nombre', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { 
      key: 'role', 
      label: 'Rol',
      render: (user) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          user.role === 'Admin' ? 'bg-red-100 text-red-800' :
          user.role === 'Moderator' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {user.role}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Estado',
      render: (user) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {user.status === 'active' ? 'Activo' : 'Inactivo'}
        </span>
      )
    }
  ];

  const handleEdit = (user) => {
    console.log('Editar usuario:', user);
  };

  const handleDelete = (user) => {
    setUsers(prev => prev.filter(u => u.id !== user.id));
  };

  const actions = (user) => (
    <div className="flex space-x-2">
      <Button
        size="sm"
        variant="outline"
        onClick={() => handleEdit(user)}
      >
        Editar
      </Button>
      <Button
        size="sm"
        variant="danger"
        onClick={() => handleDelete(user)}
      >
        Eliminar
      </Button>
    </div>
  );

  return (
    <Table
      headers={headers}
      data={users}
      actions={actions}
    />
  );
}
```

### Ejemplo 2: Tabla con Estado de Carga

```tsx
import { useState, useEffect } from 'react';
import { Table } from '@/ui/atoms/Table';

function DataTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simular llamada a API
        await new Promise(resolve => setTimeout(resolve, 2000));
        setData([
          { id: 1, product: 'Laptop', price: 999, stock: 15 },
          { id: 2, product: 'Mouse', price: 25, stock: 50 },
          { id: 3, product: 'Teclado', price: 75, stock: 30 }
        ]);
      } catch (err) {
        setError('Error al cargar los datos');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const headers = [
    { key: 'product', label: 'Producto', sortable: true },
    { key: 'price', label: 'Precio', sortable: true },
    { key: 'stock', label: 'Stock', sortable: true }
  ];

  return (
    <Table
      headers={headers}
      data={data}
      loading={loading}
      error={error}
    />
  );
}
```

### Ejemplo 3: Tabla con Estado Vacío Personalizado

```tsx
import { Table } from '@/ui/atoms/Table';
import { Icon } from '@/ui/atoms/Icons';

function EmptyTable() {
  const headers = [
    { key: 'name', label: 'Nombre', sortable: true },
    { key: 'email', label: 'Email', sortable: true }
  ];

  const data = []; // Datos vacíos

  const emptyState = {
    title: 'No hay usuarios registrados',
    description: 'Comienza agregando tu primer usuario para ver la lista aquí.',
    icon: <Icon name="Users" size={48} className="text-gray-400" />
  };

  return (
    <Table
      headers={headers}
      data={data}
      emptyState={emptyState}
    />
  );
}
```

### Ejemplo 4: Tabla con Columnas Ocultas

```tsx
import { Table } from '@/ui/atoms/Table';

function ConditionalTable() {
  const headers = [
    { key: 'name', label: 'Nombre', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'phone', label: 'Teléfono', visible: false }, // Columna oculta
    { key: 'address', label: 'Dirección', visible: false } // Columna oculta
  ];

  const data = [
    { name: 'Juan Pérez', email: 'juan@example.com', phone: '123-456-7890', address: 'Calle 123' },
    { name: 'Ana García', email: 'ana@example.com', phone: '098-765-4321', address: 'Avenida 456' }
  ];

  return (
    <Table
      headers={headers}
      data={data}
    />
  );
}
```

### Ejemplo 5: Tabla Compleja con Múltiples Funcionalidades

```tsx
import { useState, useEffect } from 'react';
import { Table } from '@/ui/atoms/Table';
import { Button } from '@/ui/atoms/Button';
import { Badge } from '@/ui/atoms/Badge';

function AdvancedTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Simular carga de datos
    setOrders([
      {
        id: 1,
        customer: 'Juan Pérez',
        product: 'Laptop Gaming',
        amount: 1299,
        status: 'completed',
        date: '2024-01-15'
      },
      {
        id: 2,
        customer: 'Ana García',
        product: 'Mouse Inalámbrico',
        amount: 45,
        status: 'pending',
        date: '2024-01-16'
      }
    ]);
  }, []);

  const headers = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'customer', label: 'Cliente', sortable: true },
    { key: 'product', label: 'Producto', sortable: true },
    {
      key: 'amount',
      label: 'Monto',
      sortable: true,
      render: (order) => `$${order.amount}`
    },
    {
      key: 'status',
      label: 'Estado',
      render: (order) => (
        <Badge
          variant={order.status === 'completed' ? 'success' : 'danger'}
          size="sm"
        >
          {order.status === 'completed' ? 'Completado' : 'Pendiente'}
        </Badge>
      )
    },
    { key: 'date', label: 'Fecha', sortable: true }
  ];

  const actions = (order) => (
    <div className="flex space-x-2">
      <Button size="sm" variant="outline">
        Ver
      </Button>
      {order.status === 'pending' && (
        <Button size="sm" variant="primary">
          Procesar
        </Button>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Órdenes</h2>
        <Button variant="primary">
          Nueva Orden
        </Button>
      </div>

      <Table
        headers={headers}
        data={orders}
        actions={actions}
        loading={loading}
      />
    </div>
  );
}
```

## Funcionalidades Avanzadas

### Ordenamiento
- Click en header para ordenar
- Indicador visual de columna ordenada
- Ordenamiento ascendente/descendente
- Soporte para strings y números

### Renderizado Personalizado
```tsx
{
  key: 'status',
  label: 'Estado',
  render: (row) => (
    <Badge variant={row.status === 'active' ? 'success' : 'error'}>
      {row.status}
    </Badge>
  )
}
```

### Columnas Condicionales
```tsx
{
  key: 'sensitive',
  label: 'Datos Sensibles',
  visible: userRole === 'admin' // Solo visible para admins
}
```

## Accesibilidad

- ✅ Uso correcto de `aria-label` y `aria-current`
- ✅ Navegación por teclado
- ✅ Headers asociados correctamente
- ✅ Screen reader friendly
- ✅ Estados de carga y error claramente indicados

## Consideraciones de UX

- Usa ordenamiento en columnas relevantes
- Proporciona acciones claras y consistentes
- Los estados de carga mejoran la percepción de respuesta
- El estado vacío debe ser útil y orientativo
- Considera la paginación para tablas grandes

## Dependencias

- React 18+
- Tailwind CSS
- Lucide React (para íconos)
- Icon component (para estado vacío)
