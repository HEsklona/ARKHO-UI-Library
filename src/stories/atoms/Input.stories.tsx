import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Input, Label } from '../../ui/atoms';
import { fn } from 'storybook/internal/test';

const meta: Meta<typeof Input> = {
  title: 'Ui/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Campo de entrada con control de errores, límite y reglas opcionales.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['text', 'password', 'email', 'number'],
      description: 'Tipo de input',
      defaultValue: 'text',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder del input',
      defaultValue: 'Escribe aquí...',
    },
    hasError: {
      control: 'boolean',
      description: 'Marca el input con estilo de error',
      defaultValue: false,
    },
    maxLength: {
      control: { type: 'number', min: 1, max: 200, step: 1 },
      description: 'Longitud máxima permitida',
      defaultValue: 30,
    },
    className: {
      control: 'text',
      description: 'Clases adicionales',
    },
    onChange: { action: 'changed' },
    onBlur: { action: 'blurred' },
  },
  args: {
    type: 'text',
    placeholder: 'Escribe aquí...',
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Contraseña',
  },
};

export const ErrorState: Story = {
  args: {
    hasError: true,
    placeholder: 'Campo con error',
  },
};

export const LimitedLength: Story = {
  args: {
    maxLength: 10,
    placeholder: 'Máximo 10 caracteres',
  },
};

//Example con label
export const ExampleWithLabel: Story = {
  args: {
    placeholder: 'Escribe tu nombre',
    type: 'text',
  },
  render: () => (
    <div className="flex flex-col">
      <Label htmlFor="name" required>Nombre</Label>
      <Input key="name" id="name" placeholder="Escribe tu nombre" type="text" />
    </div>
  ),
};
