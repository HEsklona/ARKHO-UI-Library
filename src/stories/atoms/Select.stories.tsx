import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Select } from '../../ui/atoms';
import { fn } from 'storybook/internal/test';

const meta: Meta<typeof Select> = {
  title: 'Ui/Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de selección con opciones, búsqueda y variantes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: 'object',
      description: 'Array de opciones disponibles',
    },
    placeholder: {
      control: 'text',
      description: 'Texto placeholder',
      defaultValue: 'Selecciona una opción',
    },
    value: {
      control: 'text',
      description: 'Valor seleccionado',
    },
    searchable: {
      control: 'boolean',
      description: 'Permite búsqueda en las opciones',
      defaultValue: false,
    },
    variant: {
      control: 'inline-radio',
      options: ['default', 'outlined', 'shadow'],
      description: 'Variante de estilo',
      defaultValue: 'default',
    },
    hasError: {
      control: 'boolean',
      description: 'Estado de error',
      defaultValue: false,
    },
    onChange: {
      action: 'changed',
      description: 'Función que se ejecuta al cambiar la selección',
    },
  },
  args: {
    options: [
      { label: 'Opción 1', value: 'option1' },
      { label: 'Opción 2', value: 'option2' },
      { label: 'Opción 3', value: 'option3' },
    ],
    placeholder: 'Selecciona una opción',
    onChange: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSearch: Story = {
  args: {
    searchable: true,
    options: [
      { label: 'Argentina', value: 'ar' },
      { label: 'Brasil', value: 'br' },
      { label: 'Chile', value: 'cl' },
      { label: 'Colombia', value: 'co' },
      { label: 'México', value: 'mx' },
      { label: 'Perú', value: 'pe' },
      { label: 'Uruguay', value: 'uy' },
      { label: 'Venezuela', value: 've' },
    ],
    placeholder: 'Buscar país...',
  },
};

export const OutlinedVariant: Story = {
  args: {
    variant: 'outlined',
    options: [
      { label: 'Pequeño', value: 'sm' },
      { label: 'Mediano', value: 'md' },
      { label: 'Grande', value: 'lg' },
    ],
  },
};

export const ShadowVariant: Story = {
  args: {
    variant: 'shadow',
    options: [
      { label: 'Lunes', value: 'monday' },
      { label: 'Martes', value: 'tuesday' },
      { label: 'Miércoles', value: 'wednesday' },
      { label: 'Jueves', value: 'thursday' },
      { label: 'Viernes', value: 'friday' },
    ],
  },
};

export const ErrorState: Story = {
  args: {
    hasError: true,
    options: [
      { label: 'Opción 1', value: 'option1' },
      { label: 'Opción 2', value: 'option2' },
    ],
    placeholder: 'Campo requerido',
  },
};

export const ManyOptions: Story = {
  args: {
    searchable: true,
    options: Array.from({ length: 50 }, (_, i) => ({
      label: `Ciudad ${i + 1}`,
      value: `city_${i + 1}`,
    })),
    placeholder: 'Buscar ciudad...',
  },
};

export const FormExample: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      country: '',
      city: '',
      role: '',
    });

    const countries = [
      { label: 'Argentina', value: 'ar' },
      { label: 'Brasil', value: 'br' },
      { label: 'Chile', value: 'cl' },
      { label: 'México', value: 'mx' },
    ];

    const cities = {
      ar: [
        { label: 'Buenos Aires', value: 'buenos_aires' },
        { label: 'Córdoba', value: 'cordoba' },
        { label: 'Rosario', value: 'rosario' },
      ],
      br: [
        { label: 'São Paulo', value: 'sao_paulo' },
        { label: 'Río de Janeiro', value: 'rio_janeiro' },
        { label: 'Brasilia', value: 'brasilia' },
      ],
      cl: [
        { label: 'Santiago', value: 'santiago' },
        { label: 'Valparaíso', value: 'valparaiso' },
        { label: 'Concepción', value: 'concepcion' },
      ],
      mx: [
        { label: 'Ciudad de México', value: 'mexico_city' },
        { label: 'Guadalajara', value: 'guadalajara' },
        { label: 'Monterrey', value: 'monterrey' },
      ],
    };

    const roles = [
      { label: 'Administrador', value: 'admin' },
      { label: 'Editor', value: 'editor' },
      { label: 'Visualizador', value: 'viewer' },
    ];

    return (
      <div className="max-w-md space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Formulario de registro</h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            País *
          </label>
          <Select
            options={countries}
            placeholder="Selecciona tu país"
            value={formData.country}
            onChange={(value) => {
              setFormData(prev => ({ ...prev, country: value, city: '' }));
            }}
            searchable
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ciudad *
          </label>
          <Select
            options={cities[formData.country as keyof typeof cities] || []}
            placeholder="Selecciona tu ciudad"
            value={formData.city}
            onChange={(value) => setFormData(prev => ({ ...prev, city: value }))}
            disabled={!formData.country}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Rol
          </label>
          <Select
            options={roles}
            placeholder="Selecciona tu rol"
            value={formData.role}
            onChange={(value) => setFormData(prev => ({ ...prev, role: value }))}
            variant="outlined"
          />
        </div>

        <div className="pt-4 border-t">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Datos seleccionados:</h4>
          <pre className="text-xs bg-gray-100 p-2 rounded">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      </div>
    );
  },
};

export const MultiSelectExample: Story = {
  render: () => {
    const [selectedSkills, setSelectedSkills] = React.useState<string[]>([]);

    const skills = [
      { label: 'JavaScript', value: 'javascript' },
      { label: 'TypeScript', value: 'typescript' },
      { label: 'React', value: 'react' },
      { label: 'Vue.js', value: 'vue' },
      { label: 'Angular', value: 'angular' },
      { label: 'Node.js', value: 'nodejs' },
      { label: 'Python', value: 'python' },
      { label: 'Java', value: 'java' },
      { label: 'C#', value: 'csharp' },
      { label: 'Go', value: 'go' },
    ];

    const toggleSkill = (skillValue: string) => {
      setSelectedSkills(prev => 
        prev.includes(skillValue)
          ? prev.filter(s => s !== skillValue)
          : [...prev, skillValue]
      );
    };

    return (
      <div className="max-w-md space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Selección de habilidades</h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Habilidades técnicas
          </label>
          <div className="space-y-2">
            {skills.map(skill => (
              <label key={skill.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedSkills.includes(skill.value)}
                  onChange={() => toggleSkill(skill.value)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{skill.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Habilidades seleccionadas ({selectedSkills.length}):
          </h4>
          <div className="flex flex-wrap gap-2">
            {selectedSkills.map(skillValue => {
              const skill = skills.find(s => s.value === skillValue);
              return (
                <span
                  key={skillValue}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                >
                  {skill?.label}
                  <button
                    onClick={() => toggleSkill(skillValue)}
                    className="ml-1 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    );
  },
};
