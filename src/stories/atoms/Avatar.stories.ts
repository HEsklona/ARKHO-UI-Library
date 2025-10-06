import type {  StoryObj } from '@storybook/react-webpack5';
import { Avatar } from '../../ui/atoms';

const meta = {
  title: 'Ui/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de avatar para mostrar las iniciales de un usuario.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    initials: {
      control: 'text',
      description: 'Iniciales del usuario',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl'],
    },
    variant: {
      control: 'select',
      options: ['primary', 'primary-gradient', 'primary-outline', 'secondary-gradient', 'secondary', 'secondary-outline'],
    },
    className: {
      control: 'text',
      description: 'Clase CSS/Tailwind para el avatar',
    },
  },
  args: {
    initials: 'JD',
    size: 'md',
    variant: 'primary',
    className: '',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;



// Historia por defecto
export const Default: Story = {
  args: {
    initials: 'JD',
    size: 'md',
    variant: 'primary',
    className: '',
  },
};
    
// Avatar con tamaño y variante personalizados
export const CustomColor: Story = {
  args: {
    initials: 'JD',
    size: 'md',
    variant: 'primary',
    className: 'bg-red-500',
  },
};

// Avatar con clase CSS personalizada
export const Sizing2XL: Story = {
  args: {
    initials: 'JD',
    size: '2xl',
    variant: 'primary-gradient',
  },
};




