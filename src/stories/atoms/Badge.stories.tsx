import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { Badge, Icon } from '../../ui/atoms';

const meta: Meta<typeof Badge> = {
  title: 'Ui/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de badge para mostrar etiquetas con diferentes variantes y tamaños.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Texto/label del badge',
    },
    variant: {
      control: 'select',
      options: ['success', 'error', 'info', 'danger'],
      description: 'Variante de color del badge',
      required: true,
      defaultValue: 'success',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del badge',
      required: true,
      defaultValue: 'md',

    },
    className: {
      control: 'text',
      description: 'Clase CSS/Tailwind adicional para el badge',
    },
  },
  args: {
    children: 'Badge',
    variant: 'success',
    size: 'md',
    className: '',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Historia por defecto
export const Default: Story = {
  args: {
    children: 'Success',
    variant: 'success',
    size: 'md',
  },
};

// Badge de éxito
export const Success: Story = {
  args: {
    children: 'Activo',
    variant: 'success',
    size: 'md',
  },
};

// Badge de error
export const Error: Story = {
  args: {
    children: 'Error',
    variant: 'error',
    size: 'md',
  },
};

// Badge de información
export const Info: Story = {
  args: {
    children: 'Nuevo',
    variant: 'info',
    size: 'md',
  },
};

// Badge de peligro/advertencia
export const Danger: Story = {
  args: {
    children: 'Pendiente',
    variant: 'danger',
    size: 'md',
  },
};

// Diferentes tamaños
export const Small: Story = {
  args: {
    children: 'Pequeño',
    variant: 'info',
    size: 'sm',
  },
};

export const Medium: Story = {
  args: {
    children: 'Mediano',
    variant: 'success',
    size: 'md',
  },
};

export const Large: Story = {
  args: {
    children: 'Grande',
    variant: 'error',
    size: 'lg',
  },
};

export const WithIcon: Story = {
  args: {
    children: (
      <Icon name="Heart" size={16} />
    ),
    variant: 'error',
    size: 'lg',
    className: 'shadow-lg rounded-full cursor-pointer',
  },
};
