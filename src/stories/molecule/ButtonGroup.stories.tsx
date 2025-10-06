import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { fn } from 'storybook/internal/test';
import { ButtonGroup } from '../../ui/molecule';

const meta: Meta<typeof ButtonGroup> = {
  title: 'Ui/Molecule/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Grupo de botones con variantes, tamaños y estados.',
      },
    },
  },
  argTypes: {
    items: {
      description: 'Lista de botones del grupo',
      control: 'object',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño por defecto para los botones',
    },
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'outline', 'danger'],
      description: 'Variante por defecto para los botones',
    },
    className: {
      control: 'text',
      description: 'Clases adicionales para el contenedor',
    },
  },
  args: {
    items: [
      { label: 'Primero', onClick: fn() },
      { label: 'Segundo', onClick: fn() },
      { label: 'Tercero', onClick: fn() },
    ],
    size: 'md',
    variant: 'primary',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const MixedVariants: Story = {
  args: {
    items: [
      { label: 'Guardar', onClick: fn(), variant: 'primary' },
      { label: 'Editar', onClick: fn(), variant: 'secondary' },
      { label: 'Eliminar', onClick: fn(), variant: 'danger' },
    ],
  },
};

export const DisabledMiddle: Story = {
  args: {
    items: [
      { label: 'Atras', onClick: fn() },
      { label: 'Siguiente', onClick: fn(), disabled: true },
      { label: 'Finalizar', onClick: fn() },
    ],
  },
};


