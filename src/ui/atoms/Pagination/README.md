# Pagination Component

## Descripción

El componente `Pagination` permite a los usuarios navegar a través de páginas de contenido. Incluye botones de navegación anterior/siguiente, números de página clickeables, información de registros y soporte para diferentes tamaños. Es ideal para tablas, listas y cualquier contenido paginado.

## Características

- ✅ Navegación anterior/siguiente
- ✅ Números de página clickeables
- ✅ Información de registros opcional
- ✅ Dos tamaños (sm, md)
- ✅ Estados disabled para navegación
- ✅ Diseño responsive
- ✅ Soporte para modo oscuro
- ✅ Accesibilidad completa

## Propiedades

| Propiedad | Tipo | Requerido | Valor por defecto | Descripción |
|-----------|------|-----------|-------------------|-------------|
| `totalPages` | `number` | ✅ | - | Número total de páginas |
| `currentPage` | `number` | ✅ | - | Página actual |
| `onPageChange` | `(page: number) => void` | ✅ | - | Función que se ejecuta al cambiar página |
| `size` | `'sm' \| 'md'` | ❌ | `'sm'` | Tamaño de los botones |
| `totalRecords` | `number` | ❌ | - | Total de registros (opcional) |
| `pageSize` | `number` | ❌ | - | Registros por página (opcional) |

## Uso Básico

```tsx
import { Pagination } from '@/ui/atoms/Pagination';

function MyComponent() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  return (
    <Pagination
      totalPages={totalPages}
      currentPage={currentPage}
      onPageChange={setCurrentPage}
    />
  );
}
```

## Ejemplos

### Ejemplo 1: Tabla con Paginación

```tsx
import { useState, useEffect } from 'react';
import { Pagination } from '@/ui/atoms/Pagination';

function DataTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const pageSize = 10;
  const totalRecords = 150;
  const totalPages = Math.ceil(totalRecords / pageSize);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setData(Array.from({ length: pageSize }, (_, i) => ({
        id: (currentPage - 1) * pageSize + i + 1,
        name: `Usuario ${(currentPage - 1) * pageSize + i + 1}`,
        email: `user${(currentPage - 1) * pageSize + i + 1}@example.com`
      })));
      setLoading(false);
    };

    fetchData();
  }, [currentPage]);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-sm border">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={3} className="px-6 py-4 text-center">Cargando...</td>
              </tr>
            ) : (
              data.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        totalRecords={totalRecords}
        pageSize={pageSize}
        size="md"
      />
    </div>
  );
}
```

### Ejemplo 2: Lista de Productos

```tsx
import { useState } from 'react';
import { Pagination } from '@/ui/atoms/Pagination';

function ProductList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [products] = useState(Array.from({ length: 45 }, (_, i) => ({
    id: i + 1,
    name: `Producto ${i + 1}`,
    price: Math.floor(Math.random() * 1000) + 100
  })));

  const pageSize = 12;
  const totalPages = Math.ceil(products.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentProducts = products.slice(startIndex, endIndex);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {currentProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-sm border p-4">
            <h3 className="font-semibold text-gray-900">{product.name}</h3>
            <p className="text-lg font-bold text-blue-600">${product.price}</p>
          </div>
        ))}
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        totalRecords={products.length}
        pageSize={pageSize}
      />
    </div>
  );
}
```

### Ejemplo 3: Diferentes Tamaños

```tsx
import { useState } from 'react';
import { Pagination } from '@/ui/atoms/Pagination';

function SizeComparison() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 8;

  return (
    <div className="space-y-8 p-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Tamaño Pequeño</h3>
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          size="sm"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Tamaño Mediano</h3>
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          size="md"
        />
      </div>
    </div>
  );
}
```

## Tamaños Disponibles

| Tamaño | Altura | Padding | Texto | Uso Recomendado |
|--------|--------|---------|-------|-----------------|
| `sm` | 32px | px-3 | text-sm | Tablas compactas, listas |
| `md` | 40px | px-4 | text-base | Uso general |

## Información de Registros

Cuando se proporcionan `totalRecords` y `pageSize`, se muestra información como:
- "1 – 10 de 150 registros" (con pageSize)
- "Total de registros: 150" (sin pageSize)

## Accesibilidad

- ✅ Uso correcto de `aria-label="Page navigation"`
- ✅ Navegación por teclado
- ✅ Estados disabled claramente indicados
- ✅ Screen reader friendly
- ✅ Indicador de página actual con `aria-current`

## Consideraciones de UX

- Usa tamaños apropiados para el contexto
- Proporciona información de registros cuando sea útil
- Los botones disabled deben ser claramente distinguibles
- Considera el número máximo de páginas visibles
- Mantén consistencia en toda la aplicación

## Dependencias

- React 18+
- Tailwind CSS
