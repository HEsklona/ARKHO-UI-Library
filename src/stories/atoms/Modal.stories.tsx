import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon, Modal } from '../../ui/atoms';
import { Button } from '../../ui/atoms';
import { fn } from 'storybook/internal/test';

const meta: Meta<typeof Modal> = {
  title: 'Ui/Modal',
  component: Modal,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Modal para confirmaciones, formularios y contenido emergente.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Controla si el modal está visible',
      defaultValue: true,
    },
    title: {
      control: 'text',
      description: 'Título del modal',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Tamaño del modal',
      defaultValue: 'md',
    },
    onClose: {
      action: 'closed',
      description: 'Función que se ejecuta al cerrar el modal',
    },
  },
  args: {
    isOpen: true,
    onClose: fn(),
    title: 'Modal de ejemplo',
    children: (
      <div className="space-y-4">
        <p>Este es un modal básico con contenido simple.</p>
        <p>Puedes cerrarlo haciendo clic en la X o fuera del modal.</p>
      </div>
    ),
    footerActions: [
      {
        label: 'Cancelar',
        onClick: fn(),
        variant: 'outline',
      },
      {
        label: 'Guardar',
        onClick: fn(),
        variant: 'primary',
      },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Modal de ejemplo',
    isOpen: false,
    children: (
      <div className="space-y-4">
        <p>Este es un modal básico con contenido simple.</p>
        <p>Puedes cerrarlo haciendo clic en la X o fuera del modal.</p>
      </div>
    ),
  },
};

export const ConfirmationCapacityModal: Story = {
  args: {
    title: "",
    children: (

      <div className="p-4 md:p-5">
        <Icon name="Database" size={30} className='text-orange-500' />
        <h3 className="mb-1 text-xl font-bold text-gray-900 dark:text-white">Approaching Full Capacity</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Choosing the right server storage solution is essential for maintaining data integrity.</p>
        <div className="flex justify-between mb-1 text-gray-500 dark:text-gray-400">
          <span className="text-base font-normal">My storage</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-white">376,3 of 500 GB used</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-600">
          <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: '85%' }} />
        </div>

      </div>

    ),
    footerActions: [
      {
        label: 'Upgrade to PRO',
        onClick: fn(),
        variant: 'primary',
      },
      {
        label: 'Cancel',
        onClick: fn(),
        variant: 'outline',
      },
    ],
  },
};

export const FormModal: Story = {
  args: {
    title: 'Crear nuevo usuario',
    isOpen: true,
    size: 'lg',
    children: (
      <form className="space-y-4">
        <div className="grid grid-cols-1 gap-2">
          <div className='flex flex-col'>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre
            </label>
            <input
              type="text"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ingresa el nombre"
            />
          </div>
          <div className='flex flex-col'>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Apellido
            </label>
            <input
              type="text"
              className=" px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ingresa el apellido"
            />
          </div>
        </div>
        <div className='flex flex-col'>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="usuario@ejemplo.com"
          />
        </div>
        <div className='flex flex-col'>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Rol
          </label>
          <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Selecciona un rol</option>
            <option value="admin">Administrador</option>
            <option value="user">Usuario</option>
            <option value="viewer">Visualizador</option>
          </select>
        </div>
      </form>
    ),
    footerActions: [
      {
        label: 'Cancelar',
        onClick: fn(),
        variant: 'outline',
      },
      {
        label: 'Crear usuario',
        onClick: fn(),
        variant: 'primary',
      },
    ],
  },
};

export const InfoModal: Story = {
  args: {
    title: 'Información del sistema',
    size: 'sm',
    children: (
      <div className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Actualización disponible
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>Se ha lanzado una nueva versión del sistema con mejoras de rendimiento y nuevas funcionalidades.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          <p><strong>Versión actual:</strong> 2.1.4</p>
          <p><strong>Nueva versión:</strong> 2.2.0</p>
          <p><strong>Fecha de lanzamiento:</strong> 15 de enero, 2024</p>
        </div>
      </div>
    ),
    footerActions: [
      {
        label: 'Cerrar',
        onClick: fn(),
        variant: 'primary',
      },
    ],
  },
};

export const LargeContentModal: Story = {
  args: {
    title: 'Términos y condiciones',
    size: 'xl',
    children: (
      <div className="max-h-96 overflow-y-auto space-y-4">
        <div className="prose prose-sm max-w-none">
          <h3>1. Aceptación de términos</h3>
          <p>
            Al acceder y utilizar este servicio, usted acepta estar sujeto a los términos y condiciones
            de uso establecidos en este documento. Si no está de acuerdo con alguna parte de estos
            términos, no debe utilizar nuestro servicio.
          </p>

          <h3>2. Descripción del servicio</h3>
          <p>
            Nuestro servicio proporciona una plataforma para la gestión de datos y procesos empresariales.
            Nos reservamos el derecho de modificar, suspender o discontinuar cualquier aspecto del servicio
            en cualquier momento.
          </p>

          <h3>3. Responsabilidades del usuario</h3>
          <p>
            El usuario es responsable de mantener la confidencialidad de su cuenta y contraseña.
            Debe notificar inmediatamente cualquier uso no autorizado de su cuenta.
          </p>

          <h3>4. Privacidad y protección de datos</h3>
          <p>
            Respetamos su privacidad y nos comprometemos a proteger sus datos personales de acuerdo
            con nuestra política de privacidad y las leyes aplicables.
          </p>

          <h3>5. Limitación de responsabilidad</h3>
          <p>
            En la máxima medida permitida por la ley, no seremos responsables por daños indirectos,
            incidentales o consecuenciales que puedan resultar del uso de nuestro servicio.
          </p>
        </div>
      </div>
    ),
    footerActions: [
      {
        label: 'Rechazar',
        onClick: fn(),
        variant: 'outline',
      },
      {
        label: 'Aceptar términos',
        onClick: fn(),
        variant: 'primary',
      },
    ],
  },
};

export const NoTitleModal: Story = {
  args: {
    children: (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-medium text-gray-900">¡Operación exitosa!</h3>
          <p className="text-sm text-gray-500 mt-1">
            Los cambios se han guardado correctamente.
          </p>
        </div>
      </div>
    ),
    footerActions: [
      {
        label: 'Continuar',
        onClick: fn(),
        variant: 'primary',
      },
    ],
  },
};
