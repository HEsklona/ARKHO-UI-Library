import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Checkbox } from '../../ui/atoms';

const meta: Meta<typeof Checkbox> = {
  title: 'Ui/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Checkbox accesible con label, descripción y estados.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    id: {
      control: 'text',
      description: 'Identificador del input',
      defaultValue: 'chk-1',
    },
    label: {
      control: 'text',
      description: 'Texto del label',
      defaultValue: 'Acepto términos y condiciones',
    },
    description: {
      control: 'text',
      description: 'Texto opcional debajo del label',
      defaultValue: 'Puedes cambiar esto cuando quieras.',
    },
    checked: {
      control: 'boolean',
      description: 'Estado marcado',
      defaultValue: false,
    },
    disabled: {
      control: 'boolean',
      description: 'Deshabilita el checkbox',
      defaultValue: false,
    },
    onChange: {
      action: 'changed',
      description: 'Evento al cambiar el estado',
    },
  },
  args: {
    id: 'chk-1',
    label: 'Acepto términos y condiciones',
    description: 'Puedes cambiar esto cuando quieras.',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  
};

export const Checked: Story = {
  args: {
    checked: true,
    description: ""
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const CheckedDisabled: Story = {
  args: {
    checked: true,
    disabled: true,
  },
};



