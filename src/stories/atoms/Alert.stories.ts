import type {  StoryObj, Meta } from '@storybook/react-webpack5';
import { fn } from 'storybook/test';
import { Alert } from '../../ui/atoms/Alert';

const meta: Meta<typeof Alert> = {
  title: 'Ui/Alert',
  component: Alert,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Componente de alerta modal para confirmaciones y notificaciones importantes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Controla si el modal está visible o no',
      required: true,
      defaultValue: false,  
    },
    textDescription: {
      control: 'text',
      description: 'Texto descriptivo que se muestra en el modal',
    },
    labelConfirm: {
      control: 'text',
      description: 'Texto del botón de confirmación',
    },
    labelDismiss: {
      control: 'text',
      description: 'Texto del botón de cancelar',
    },
    onClose: {
      action: 'closed',
      description: 'Función que se ejecuta al cerrar el modal',
    },
    onHandleConfirm: {
      action: 'confirmed',
      description: 'Función que se ejecuta al confirmar',
    },
  },
  args: {
    isOpen: true,
    textDescription: '¿Estás seguro de que quieres continuar con esta acción?',
    labelConfirm: 'Sí, Confirmar',
    labelDismiss: 'Cancelar',
    onClose: fn(),
    onHandleConfirm: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;


// Historia por defecto
export const Default: Story = {
  args: {
    isOpen: true,
    textDescription: '¿Estás seguro de que quieres continuar con esta acción?',
    labelConfirm: 'Sí, Confirmar',
    labelDismiss: 'Cancelar',
  },
};

// Alerta de eliminación
export const DeleteConfirmation: Story = {
  args: {
    isOpen: true,
    textDescription: '¿Estás seguro de que quieres eliminar este elemento? Esta acción no se puede deshacer.',
    labelConfirm: 'Sí, Eliminar',
    labelDismiss: 'Cancelar',
  },
};

// Alerta de logout
export const LogoutConfirmation: Story = {
  args: {
    isOpen: true,
    textDescription: '¿Estás seguro de que quieres cerrar sesión?',
    labelConfirm: 'Cerrar Sesión',
    labelDismiss: 'Permanecer',
  },
};

// Etiquetas personalizadas
export const CustomLabels: Story = {
  args: {
    isOpen: true,
    textDescription: '¿Quieres guardar los cambios antes de salir?',
    labelConfirm: 'Guardar y Salir',
    labelDismiss: 'Salir sin Guardar',
  },
};

// Modal cerrado (para testing)
export const Closed: Story = {
  args: {
    isOpen: false,
    textDescription: 'Este modal está cerrado',
    labelConfirm: 'Confirmar',
    labelDismiss: 'Cancelar',
  },
};

// Con interacción realista
export const Interactive: Story = {
  args: {
    isOpen: true,
    textDescription: '¿Estás seguro de que quieres proceder?',
  },
  play: async ({ args, canvasElement, step }) => {
    // Puedes agregar interacciones automáticas aquí si lo deseas
    // Por ejemplo, simular clicks después de cierto tiempo
  },
}