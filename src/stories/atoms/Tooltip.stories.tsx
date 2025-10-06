import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Tooltip } from '../../ui/atoms';
import { Button } from '../../ui/atoms';
import { Icon } from '../../ui/atoms';

const meta: Meta<typeof Tooltip> = {
  title: 'Ui/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Tooltip informativo que aparece al hacer hover sobre elementos.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Texto del tooltip',
      defaultValue: 'Este es un tooltip de ejemplo',
    },
    position: {
      control: 'inline-radio',
      options: ['top', 'bottom'],
      description: 'Posición del tooltip',
      defaultValue: 'top',
    },
    className: {
      control: 'text',
      description: 'Clases adicionales',
    },
  },
  args: {
    text: 'Este es un tooltip de ejemplo',
    position: 'top',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};

export const BottomPosition: Story = {
  args: {
    position: 'bottom',
    text: 'Tooltip en la parte inferior',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};

export const WithIcon: Story = {
  args: {
    text: 'Información adicional sobre esta función',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Icon name="Info" size={24} className="text-blue-500 cursor-help" />
    </Tooltip>
  ),
};

export const LongText: Story = {
  args: {
    text: 'Este es un tooltip con texto más largo que explica en detalle la funcionalidad del elemento sobre el que se hace hover.',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="outline">Información detallada</Button>
    </Tooltip>
  ),
};

export const ButtonGroup: Story = {
  render: () => (
    <div className="flex space-x-4">
      <Tooltip text="Guardar cambios">
        <Button variant="primary">
          <Icon name="Save" size={16} className="mr-2" />
          Guardar
        </Button>
      </Tooltip>
      
      <Tooltip text="Deshacer última acción">
        <Button variant="outline">
          <Icon name="Undo" size={16} className="mr-2" />
          Deshacer
        </Button>
      </Tooltip>
      
      <Tooltip text="Eliminar elemento permanentemente">
        <Button variant="danger">
          <Icon name="Trash2" size={16} className="mr-2" />
          Eliminar
        </Button>
      </Tooltip>
    </div>
  ),
};

export const IconTooltips: Story = {
  render: () => (
    <div className="flex space-x-6">
      <Tooltip text="Configuración del sistema">
        <Icon name="Settings" size={24} className="text-gray-600 cursor-help" />
      </Tooltip>
      
      <Tooltip text="Notificaciones">
        <Icon name="Bell" size={24} className="text-gray-600 cursor-help" />
      </Tooltip>
      
      <Tooltip text="Ayuda y soporte">
        <Icon name="HelpCircle" size={24} className="text-gray-600 cursor-help" />
      </Tooltip>
      
      <Tooltip text="Cerrar sesión">
        <Icon name="LogOut" size={24} className="text-red-600 cursor-help" />
      </Tooltip>
    </div>
  ),
};

export const FormFieldTooltips: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Contraseña
          <Tooltip text="La contraseña debe tener al menos 8 caracteres, incluir mayúsculas, minúsculas y números">
            <Icon name="Info" size={16} className="ml-1 text-gray-400 cursor-help" />
          </Tooltip>
        </label>
        <input
          type="password"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ingresa tu contraseña"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Código de verificación
          <Tooltip text="Ingresa el código de 6 dígitos que enviamos a tu teléfono">
            <Icon name="Info" size={16} className="ml-1 text-gray-400 cursor-help" />
          </Tooltip>
        </label>
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="123456"
        />
      </div>
    </div>
  ),
};

export const StatusIndicators: Story = {
  render: () => (
    <div className="flex space-x-6">
      <Tooltip text="Estado: Activo - El usuario puede acceder al sistema">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm">Activo</span>
        </div>
      </Tooltip>
      
      <Tooltip text="Estado: Inactivo - El usuario no puede acceder al sistema">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-sm">Inactivo</span>
        </div>
      </Tooltip>
      
      <Tooltip text="Estado: Pendiente - Esperando aprobación del administrador">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <span className="text-sm">Pendiente</span>
        </div>
      </Tooltip>
    </div>
  ),
};

export const NavigationTooltips: Story = {
  render: () => (
    <div className="flex space-x-4">
      <Tooltip text="Ir al inicio">
        <Button variant="outline" size="sm">
          <Icon name="Home" size={16} />
        </Button>
      </Tooltip>
      
      <Tooltip text="Buscar contenido">
        <Button variant="outline" size="sm">
          <Icon name="Search" size={16} />
        </Button>
      </Tooltip>
      
      <Tooltip text="Ver perfil">
        <Button variant="outline" size="sm">
          <Icon name="User" size={16} />
        </Button>
      </Tooltip>
      
      <Tooltip text="Configuración de cuenta">
        <Button variant="outline" size="sm">
          <Icon name="Settings" size={16} />
        </Button>
      </Tooltip>
    </div>
  ),
};

export const DataTableTooltips: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium">Filtros aplicados:</span>
        <Tooltip text="Filtrar por fecha de creación">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 cursor-help">
            Fecha: Últimos 30 días
            <Icon name="X" size={12} className="ml-1" />
          </span>
        </Tooltip>
        
        <Tooltip text="Filtrar por estado del usuario">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 cursor-help">
            Estado: Activo
            <Icon name="X" size={12} className="ml-1" />
          </span>
        </Tooltip>
      </div>
      
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium">Acciones:</span>
        <Tooltip text="Exportar datos a Excel">
          <Button variant="outline" size="sm">
            <Icon name="Download" size={16} className="mr-1" />
            Exportar
          </Button>
        </Tooltip>
        
        <Tooltip text="Actualizar datos">
          <Button variant="outline" size="sm">
            <Icon name="RefreshCw" size={16} className="mr-1" />
            Actualizar
          </Button>
        </Tooltip>
      </div>
    </div>
  ),
};

export const CustomStyling: Story = {
  args: {
    text: 'Tooltip con estilo personalizado',
    className: 'bg-purple-600 text-white border-purple-700',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="primary">Tooltip personalizado</Button>
    </Tooltip>
  ),
};
