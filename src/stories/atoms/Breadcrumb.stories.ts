import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { Breadcrumb } from '../../ui/atoms';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Ui/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de breadcrumb para mostrar la navegación jerárquica.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: 'object',
      description: 'Array de elementos del breadcrumb',
    },
  },
  args: {
    items: [
      { label: 'Inicio', href: '/' },
      { label: 'Productos', href: '/productos' },
      { label: 'Categoría', current: true },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Historia por defecto
export const Default: Story = {
  args: {
    items: [
      { label: 'Inicio', href: '/' },
      { label: 'Productos', href: '/productos' },
      { label: 'Categoría', current: true },
    ],
  },
};
