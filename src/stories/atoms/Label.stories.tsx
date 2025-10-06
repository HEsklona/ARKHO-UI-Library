import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Label } from '../../ui/atoms';

const meta: Meta<typeof Label> = {
  title: 'Ui/Label',
  component: Label,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Etiqueta accesible para inputs con estado de requerido.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    htmlFor: {
      control: 'text',
      description: 'Id del elemento al que referencia',
      defaultValue: 'input-1',
    },
    children: {
      control: 'text',
      description: 'Contenido del label',
      defaultValue: 'Nombre',
    },
    required: {
      control: 'boolean',
      description: 'Indica si el campo es requerido',
      defaultValue: false,
    },
    className: {
      control: 'text',
      description: 'Clases adicionales',
    },
  },
  args: {
    htmlFor: 'input-1',
    children: 'Nombre',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Required: Story = {
  args: {
    required: true,
  },
};


