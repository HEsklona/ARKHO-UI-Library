import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Table } from '../../ui/atoms';
import { Button } from '../../ui/atoms';
import { Icon } from '../../ui/atoms';
import { fn } from 'storybook/internal/test';

// Tipos de datos de ejemplo
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
}

const meta: Meta<typeof Table> = {
  title: 'Ui/Table',
  component: Table,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Tabla de datos con ordenamiento, acciones y estados de carga.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    headers: {
      control: 'object',
      description: 'Array de cabeceras de la tabla',
    },
    data: {
      control: 'object',
      description: 'Array de datos a mostrar',
    },
    loading: {
      control: 'boolean',
      description: 'Estado de carga',
      defaultValue: false,
    },
    error: {
      control: 'text',
      description: 'Mensaje de error',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Datos de ejemplo
const usersData: User[] = [
  { id: 1, name: 'Juan Pérez', email: 'juan@ejemplo.com', role: 'Admin', status: 'active', lastLogin: '2024-01-15' },
  { id: 2, name: 'María García', email: 'maria@ejemplo.com', role: 'Usuario', status: 'active', lastLogin: '2024-01-14' },
  { id: 3, name: 'Carlos López', email: 'carlos@ejemplo.com', role: 'Editor', status: 'inactive', lastLogin: '2024-01-10' },
  { id: 4, name: 'Ana Martínez', email: 'ana@ejemplo.com', role: 'Usuario', status: 'active', lastLogin: '2024-01-13' },
  { id: 5, name: 'Luis Rodríguez', email: 'luis@ejemplo.com', role: 'Admin', status: 'active', lastLogin: '2024-01-12' },
];

const productsData: Product[] = [
  { id: 1, name: 'Laptop Dell XPS', category: 'Electrónicos', price: 1200, stock: 15, rating: 4.5 },
  { id: 2, name: 'Mouse Logitech', category: 'Accesorios', price: 25, stock: 50, rating: 4.2 },
  { id: 3, name: 'Teclado Mecánico', category: 'Accesorios', price: 80, stock: 30, rating: 4.8 },
  { id: 4, name: 'Monitor Samsung', category: 'Electrónicos', price: 300, stock: 8, rating: 4.3 },
  { id: 5, name: 'Auriculares Sony', category: 'Audio', price: 150, stock: 25, rating: 4.6 },
];

export const Default: Story = {
  args: {
    headers: [
      { key: 'id', label: 'ID', sortable: true },
      { key: 'name', label: 'Nombre', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Rol', sortable: true },
    ],
    data: usersData,
  },
};

export const WithActions: Story = {
  args: {
    headers: [
      { key: 'name', label: 'Nombre', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Rol', sortable: true },
      { key: 'status', label: 'Estado', sortable: true },
    ],
    data: usersData,
    actions: (row: User) => (
      <div className="flex space-x-2">
        <Button size="sm" variant="outline" onClick={fn()}>
          <Icon name="Edit" size={16} />
        </Button>
        <Button size="sm" variant="danger" onClick={fn()}>
          <Icon name="Trash2" size={16} />
        </Button>
      </div>
    ),
  },
};

export const WithCustomRender: Story = {
  args: {
    headers: [
      { key: 'name', label: 'Producto', sortable: true },
      { key: 'category', label: 'Categoría', sortable: true },
      { 
        key: 'price', 
        label: 'Precio', 
        sortable: true,
        render: (row: Product) => `$${row.price.toFixed(2)}`
      },
      { 
        key: 'stock', 
        label: 'Stock', 
        sortable: true,
        render: (row: Product) => (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            row.stock > 20 ? 'bg-green-100 text-green-800' : 
            row.stock > 10 ? 'bg-yellow-100 text-yellow-800' : 
            'bg-red-100 text-red-800'
          }`}>
            {row.stock} unidades
          </span>
        )
      },
      { 
        key: 'rating', 
        label: 'Calificación', 
        sortable: true,
        render: (row: Product) => (
          <div className="flex items-center">
            <span className="text-yellow-400">★</span>
            <span className="ml-1 text-sm">{row.rating}</span>
          </div>
        )
      },
    ],
    data: productsData,
    actions: (row: Product) => (
      <div className="flex space-x-2">
        <Button size="sm" variant="outline" onClick={fn()}>
          Ver
        </Button>
        <Button size="sm" variant="primary" onClick={fn()}>
          Editar
        </Button>
      </div>
    ),
  },
};

export const LoadingState: Story = {
  args: {
    headers: [
      { key: 'name', label: 'Nombre', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Rol', sortable: true },
    ],
    data: [],
    loading: true,
  },
};

export const ErrorState: Story = {
  args: {
    headers: [
      { key: 'name', label: 'Nombre', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Rol', sortable: true },
    ],
    data: [],
    error: 'Error al cargar los datos. Por favor, inténtalo de nuevo.',
  },
};

export const EmptyState: Story = {
  args: {
    headers: [
      { key: 'name', label: 'Nombre', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Rol', sortable: true },
    ],
    data: [],
    emptyState: {
      title: 'No hay usuarios registrados',
      description: 'Comienza agregando el primer usuario a tu sistema.',
      icon: <Icon name="Users" size={48} className="text-white" />,
    },
  },
};

export const ComplexTable: Story = {
  args: {
    headers: [
      { key: 'id', label: 'ID', sortable: true },
      { key: 'name', label: 'Usuario', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { 
        key: 'role', 
        label: 'Rol', 
        sortable: true,
        render: (row: User) => (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            row.role === 'Admin' ? 'bg-purple-100 text-purple-800' :
            row.role === 'Editor' ? 'bg-blue-100 text-blue-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {row.role}
          </span>
        )
      },
      { 
        key: 'status', 
        label: 'Estado', 
        sortable: true,
        render: (row: User) => (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            row.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {row.status === 'active' ? 'Activo' : 'Inactivo'}
          </span>
        )
      },
      { key: 'lastLogin', label: 'Último acceso', sortable: true },
    ],
    data: usersData,
    actions: (row: User) => (
      <div className="flex space-x-1">
        <Button size="sm" variant="outline" onClick={fn()}>
          <Icon name="Eye" size={14} />
        </Button>
        <Button size="sm" variant="outline" onClick={fn()}>
          <Icon name="Edit" size={14} />
        </Button>
        <Button size="sm" variant="danger" onClick={fn()}>
          <Icon name="Trash2" size={14} />
        </Button>
      </div>
    ),
  },
};

export const SalesReport: Story = {
  render: () => {
    const salesData = [
      { id: 1, product: 'Laptop Dell', sales: 45, revenue: 54000, growth: '+12%' },
      { id: 2, product: 'Mouse Logitech', sales: 120, revenue: 3000, growth: '+8%' },
      { id: 3, product: 'Teclado Mecánico', sales: 85, revenue: 6800, growth: '+15%' },
      { id: 4, product: 'Monitor Samsung', sales: 32, revenue: 9600, growth: '+5%' },
      { id: 5, product: 'Auriculares Sony', sales: 67, revenue: 10050, growth: '+22%' },
    ];

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Reporte de Ventas</h2>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Icon name="Download" size={16} className="mr-2" />
              Exportar
            </Button>
            <Button variant="primary" size="sm">
              <Icon name="Filter" size={16} className="mr-2" />
              Filtrar
            </Button>
          </div>
        </div>
        
        <Table
          headers={[
            { key: 'product', label: 'Producto', sortable: true },
            { key: 'sales', label: 'Ventas', sortable: true },
            { 
              key: 'revenue', 
              label: 'Ingresos', 
              sortable: true,
              render: (row: any) => `$${row.revenue.toLocaleString()}`
            },
            { 
              key: 'growth', 
              label: 'Crecimiento', 
              sortable: true,
              render: (row: any) => (
                <span className={`font-medium ${
                  row.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {row.growth}
                </span>
              )
            },
          ]}
          data={salesData}
          actions={(row: any) => (
            <Button size="sm" variant="outline" onClick={fn()}>
              Ver detalles
            </Button>
          )}
        />
      </div>
    );
  },
};

export const ResponsiveTable: Story = {
  args: {
    headers: [
      { key: 'name', label: 'Nombre', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Rol', sortable: true },
      { key: 'status', label: 'Estado', sortable: true },
      { key: 'lastLogin', label: 'Último acceso', sortable: true },
    ],
    data: usersData,
    actions: (row: User) => (
      <div className="flex space-x-1">
        <Button size="sm" variant="outline" onClick={fn()}>
          Editar
        </Button>
        <Button size="sm" variant="danger" onClick={fn()}>
          Eliminar
        </Button>
      </div>
    ),
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};
