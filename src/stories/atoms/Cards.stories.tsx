import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Cards, Icon } from '../../ui/atoms';

const meta: Meta<typeof Cards> = {
  title: 'Ui/Cards',
  component: Cards,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de tarjeta con variantes y orientación configurables.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: 'Clase CSS/Tailwind adicional',
    },
    children: {
      control: 'text',
      description: 'Contenido interno de la tarjeta',
      defaultValue: 'Contenido de la tarjeta',
    },
    variant: {
      control: 'inline-radio',
      options: ['default', 'outlined', 'shadow'],
      description: 'Variante de estilo de la tarjeta',
      defaultValue: 'default',
    },
    orientation: {
      control: 'inline-radio',
      options: ['vertical', 'horizontal'],
      description: 'Orientación del contenido',
      defaultValue: 'vertical',
    },
    config: {
      control: 'object',
      description: 'Configuración opcional para personalizar variantes',
    },
  },
  args: {
    children: (
      <div className="p-6 space-y-2">
        <h3 className="text-base font-semibold">Título</h3>
        <p className="text-sm text-gray-600">Descripción de ejemplo para el componente Cards.</p>
      </div>
    ),
    variant: 'default',
    orientation: 'vertical',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
  },
};

export const Shadow: Story = {
  args: {
    variant: 'shadow',
  },
};

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    children: (
      <div className="w-[420px] md:w-[560px]">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3">
            <img className="h-full w-full object-cover" alt="img" src="https://picsum.photos/seed/cards/300/200" />
          </div>
          <div className="p-6 md:w-2/3">
            <h3 className="text-base font-semibold">Título horizontal</h3>
            <p className="text-sm text-gray-600">Contenido con orientación horizontal.</p>
          </div>
        </div>
      </div>
    ),
  },
};

export const exampleMenuCards: Story = {
  args: {
  },
  render: () => (
    <div className="grid grid-cols-2  gap-6 bg-blue-100">
      <Cards className="p-6 hover:shadow-lg transition-shadow cursor-pointer m-2">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Filter" size={24} className='text-blue-600' />
          </div>
          <h3 className="text-xl font-semibold mb-2">Filtros</h3>
          <p className="text-gray-600">Ir a pantallas con filtros de datos</p>
        </div>
      </Cards>

      <Cards className="p-6 hover:shadow-lg transition-shadow cursor-pointer m-2">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="BarChart3" size={24} className='text-green-600' />

          </div>
          <h3 className="text-xl font-semibold mb-2">Estadísticas</h3>
          <p className="text-gray-600">Ir a pantallas de estadísticas</p>
        </div>
      </Cards>

      <Cards className="p-6 hover:shadow-lg transition-shadow cursor-pointer m-2">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Table" size={24} className='text-red-600' />

          </div>
          <h3 className="text-xl font-semibold mb-2">Tablas</h3>
          <p className="text-gray-600">Ir a pantallas con tablas</p>
        </div>
      </Cards>

      <Cards className="p-6 hover:shadow-lg transition-shadow cursor-pointer m-2">
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Puzzle" size={24} className='text-purple-600' />
          </div>
          <h3 className="text-xl font-semibold mb-2">Formularios</h3>
          <p className="text-gray-600">Ir a pantallas con formularios</p>
        </div>
      </Cards>
    </div>



  )
};


