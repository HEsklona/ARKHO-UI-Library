import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { Button } from '../../ui/atoms';
import { fn } from 'storybook/internal/test';
import { Icon } from '../../ui/atoms/Icons';

const meta: Meta<typeof Button> = {
  title: 'Ui/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de botón con diferentes variantes y tamaños.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Contenido del botón',
      required: true,
    },
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'outline', 'danger'],
      description: 'Variante de estilo del botón',
      required: true,
      defaultValue: 'primary',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del botón',
      required: true,
      defaultValue: 'md',
    },
    loading: {
      control: 'boolean',
      description: 'Estado de carga del botón',
    },
    className: {
      control: 'text',
      description: 'Clase CSS/Tailwind adicional para el botón',
    },
    onClick: {
      action: 'clicked',
      description: 'Función que se ejecuta al hacer clic en el botón',
    },
    type: {
      control: 'inline-radio',
      options: ['button', 'submit', 'reset'],
      description: 'Tipo de botón',
      required: true,
      defaultValue: 'button',
    },
  },
  args: {
    children: 'Guardar',
    variant: 'primary',
    size: 'md',
    className: '',
    onClick: fn(),
    type: 'button',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
  },
};


export const OnlyIcon: Story = {
  args: {
    children: <Icon name="Menu" size={20} />,
    onClick: fn(),
  },
};

//with icon and text
export const WithIconAndText: Story = {
  args: {
    children: <>
      <span className='mx-1'>Continuar</span>
      <Icon name="ArrowRight" size={20} />
    </>,
    onClick: fn(),
  },
};
//with icon and text and loading
export const WithIconAndTextAndLoading: Story = {
  args: {
    children: <>
      <span className='mx-1'>Continuar</span>
      <Icon name="ArrowRight" size={20} />
    </>,
    onClick: fn(),
    loading: true,
  },
};
//Button disabled
export const ButtonDisabled: Story = {
  args: {
    children: 'Guardar',
    onClick: fn(),
    disabled: true,
  },
};

//Button with custom config and size
export const ButtonWithCustomConfig: Story = {
  args: {
    children: 'Guardar',
    onClick: fn(),
    config: {
      variants: {
        variant: {
          primary: 'bg-purple-500 text-white border border-purple-500',
          secondary: 'bg-emerald-500 text-white border border-emerald-500',
          outline: 'border border-yellow-100 bg-white text-yellow-800',
          danger: 'bg-red-600 text-white border border-red-600',
        },
        size: {
          sm: 'h-8 px-3 text-xs',
          md: 'h-10 px-4 text-sm',
          lg: 'h-12 px-6 text-base',
        }
      },
      defaultVariants: {
        size: 'sm',
        variant: 'primary',
      }
    },
  },
};