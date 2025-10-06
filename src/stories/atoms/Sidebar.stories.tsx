import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Sidebar } from '../../ui/atoms';
import { Icon } from '../../ui/atoms';
import { fn } from 'storybook/internal/test';

const meta: Meta<typeof Sidebar> = {
  title: 'Ui/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Barra lateral de navegación con menús colapsables y responsive.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: 'object',
      description: 'Array de elementos del menú',
    },
    platformName: {
      control: 'text',
      description: 'Nombre de la plataforma',
      defaultValue: 'Mi Plataforma',
    },
    isOpen: {
      control: 'boolean',
      description: 'Estado del sidebar (abierto/cerrado)',
      defaultValue: true,
    },
    onToggle: {
      action: 'toggled',
      description: 'Función que se ejecuta al alternar el sidebar',
    },
  },
  args: {
    platformName: 'Mi Plataforma',
    isOpen: true,
    onToggle: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const basicItems = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    icon: <Icon name="Home" size={20} />,
  },
  {
    label: 'Usuarios',
    to: '/users',
    icon: <Icon name="Users" size={20} />,
  },
  {
    label: 'Configuración',
    to: '/settings',
    icon: <Icon name="Settings" size={20} />,
  },
];

const complexItems = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    icon: <Icon name="Home" size={20} />,
  },
  {
    label: 'Gestión',
    icon: <Icon name="Users" size={20} />,
    children: [
      { label: 'Usuarios', to: '/users' },
      { label: 'Roles', to: '/roles' },
      { label: 'Permisos', to: '/permissions' },
    ],
  },
  {
    label: 'Contenido',
    icon: <Icon name="FileText" size={20} />,
    children: [
      { label: 'Artículos', to: '/articles' },
      { label: 'Categorías', to: '/categories' },
      { label: 'Etiquetas', to: '/tags' },
    ],
  },
  {
    label: 'Reportes',
    to: '/reports',
    icon: <Icon name="BarChart3" size={20} />,
  },
  {
    label: 'Configuración',
    to: '/settings',
    icon: <Icon name="Settings" size={20} />,
  },
];

export const Default: Story = {
  args: {
    items: basicItems,
  },
};

export const Collapsed: Story = {
  args: {
    items: basicItems,
    isOpen: false,
  },
};

export const WithSubmenus: Story = {
  args: {
    items: complexItems,
  },
};

export const CollapsedWithSubmenus: Story = {
  args: {
    items: complexItems,
    isOpen: false,
  },
};

export const EcommercePlatform: Story = {
  args: {
    platformName: 'Tienda Online',
    items: [
      {
        label: 'Dashboard',
        to: '/dashboard',
        icon: <Icon name="Home" size={20} />,
      },
      {
        label: 'Productos',
        icon: <Icon name="Package" size={20} />,
        children: [
          { label: 'Todos los productos', to: '/products' },
          { label: 'Categorías', to: '/categories' },
          { label: 'Inventario', to: '/inventory' },
          { label: 'Ofertas', to: '/offers' },
        ],
      },
      {
        label: 'Pedidos',
        icon: <Icon name="ShoppingCart" size={20} />,
        children: [
          { label: 'Todos los pedidos', to: '/orders' },
          { label: 'Pendientes', to: '/orders/pending' },
          { label: 'Enviados', to: '/orders/shipped' },
          { label: 'Entregados', to: '/orders/delivered' },
        ],
      },
      {
        label: 'Clientes',
        to: '/customers',
        icon: <Icon name="Users" size={20} />,
      },
      {
        label: 'Marketing',
        icon: <Icon name="Megaphone" size={20} />,
        children: [
          { label: 'Campañas', to: '/campaigns' },
          { label: 'Cupones', to: '/coupons' },
          { label: 'Newsletter', to: '/newsletter' },
        ],
      },
      {
        label: 'Finanzas',
        icon: <Icon name="DollarSign" size={20} />,
        children: [
          { label: 'Ventas', to: '/sales' },
          { label: 'Gastos', to: '/expenses' },
          { label: 'Reportes', to: '/reports' },
        ],
      },
      {
        label: 'Configuración',
        to: '/settings',
        icon: <Icon name="Settings" size={20} />,
      },
    ],
  },
};

export const AdminPanel: Story = {
  args: {
    platformName: 'Panel Admin',
    items: [
      {
        label: 'Inicio',
        to: '/admin',
        icon: <Icon name="Home" size={20} />,
      },
      {
        label: 'Sistema',
        icon: <Icon name="Server" size={20} />,
        children: [
          { label: 'Usuarios', to: '/admin/users' },
          { label: 'Roles', to: '/admin/roles' },
          { label: 'Logs', to: '/admin/logs' },
          { label: 'Backups', to: '/admin/backups' },
        ],
      },
      {
        label: 'Contenido',
        icon: <Icon name="FileText" size={20} />,
        children: [
          { label: 'Páginas', to: '/admin/pages' },
          { label: 'Blog', to: '/admin/blog' },
          { label: 'Media', to: '/admin/media' },
        ],
      },
      {
        label: 'Análisis',
        icon: <Icon name="BarChart3" size={20} />,
        children: [
          { label: 'Estadísticas', to: '/admin/stats' },
          { label: 'Reportes', to: '/admin/reports' },
          { label: 'Métricas', to: '/admin/metrics' },
        ],
      },
      {
        label: 'Configuración',
        to: '/admin/settings',
        icon: <Icon name="Settings" size={20} />,
      },
    ],
  },
};

