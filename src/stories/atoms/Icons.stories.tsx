import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Icon } from '../../ui/atoms/Icons';

const meta: Meta<typeof Icon> = {
  title: 'Ui/Icons',
  component: Icon,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Wrapper para iconos de lucide-react con propiedades de tamaño y color.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Nombre del ícono de lucide-react',
      defaultValue: 'Menu',
    },
    size: {
      control: { type: 'range', min: 12, max: 120, step: 2 },
      description: 'Tamaño del ícono',
      defaultValue: 24,
    },
    color: {
      control: 'color',
      description: 'Color del ícono',
      defaultValue: '#111827',
    },
    strokeWidth: {
      control: { type: 'range', min: 1, max: 4, step: 0.5 },
      description: 'Grosor del trazo',
      defaultValue: 2,
    },
    className: {
      control: 'text',
      description: 'Clases adicionales',
    },
  },
  args: {
    name: 'Menu',
    size: 24,
    color: '#111827',
    strokeWidth: 2,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Examples: Story = {
  render: (args) => (
    <div className="flex items-center gap-6 text-gray-900">
      <Icon {...args} name="Menu" />
      <Icon {...args} name="Search" />
      <Icon {...args} name="Bell" />
      <Icon {...args} name="User" />
      <Icon {...args} name="Settings" />
    </div>
  ),
};


