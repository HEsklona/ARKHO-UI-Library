import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Pagination } from '../../ui/atoms';
import { fn } from 'storybook/internal/test';

const meta: Meta<typeof Pagination> = {
  title: 'Ui/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de paginación para navegar entre páginas de datos.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    totalPages: {
      control: { type: 'number', min: 1, max: 20, step: 1 },
      description: 'Número total de páginas',
      defaultValue: 10,
    },
    currentPage: {
      control: { type: 'number', min: 1, max: 20, step: 1 },
      description: 'Página actual',
      defaultValue: 1,
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md'],
      description: 'Tamaño del componente',
      defaultValue: 'md',
    },
    totalRecords: {
      control: { type: 'number', min: 0, max: 1000, step: 10 },
      description: 'Número total de registros',
    },
    pageSize: {
      control: { type: 'number', min: 5, max: 100, step: 5 },
      description: 'Registros por página',
    },
    onPageChange: {
      action: 'page changed',
      description: 'Función que se ejecuta al cambiar de página',
    },
  },
  args: {
    totalPages: 10,
    currentPage: 1,
    onPageChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SmallSize: Story = {
  args: {
    size: 'sm',
    totalPages: 8,
    currentPage: 3,
  },
};

export const WithRecordsInfo: Story = {
  args: {
    totalPages: 15,
    currentPage: 5,
    totalRecords: 150,
    pageSize: 10,
  },
};

export const ManyPages: Story = {
  args: {
    totalPages: 25,
    currentPage: 12,
    totalRecords: 500,
    pageSize: 20,
  },
};

export const FirstPage: Story = {
  args: {
    totalPages: 8,
    currentPage: 1,
    totalRecords: 80,
    pageSize: 10,
  },
};

export const LastPage: Story = {
  args: {
    totalPages: 8,
    currentPage: 8,
    totalRecords: 80,
    pageSize: 10,
  },
};

export const SinglePage: Story = {
  args: {
    totalPages: 1,
    currentPage: 1,
    totalRecords: 5,
    pageSize: 10,
  },
};

export const LargeDataset: Story = {
  args: {
    totalPages: 50,
    currentPage: 25,
    totalRecords: 1000,
    pageSize: 20,
  },
};

export const DataTableExample: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = React.useState(1);
    const pageSize = 10;
    const totalRecords = 247;
    const totalPages = Math.ceil(totalRecords / pageSize);
    
    // Simular datos
    const startRecord = (currentPage - 1) * pageSize + 1;
    const endRecord = Math.min(currentPage * pageSize, totalRecords);
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow border">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Lista de usuarios</h3>
            <p className="text-sm text-gray-500">
              Mostrando {startRecord} - {endRecord} de {totalRecords} registros
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {Array.from({ length: pageSize }, (_, i) => {
                  const id = startRecord + i;
                  return (
                    <tr key={id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        Usuario {id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        usuario{id}@ejemplo.com
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          Activo
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="flex justify-center">
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            totalRecords={totalRecords}
            pageSize={pageSize}
          />
        </div>
      </div>
    );
  },
};
