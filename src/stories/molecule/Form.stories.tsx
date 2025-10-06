import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { FormGrid, FormSection } from '../../ui/molecule';

const meta: Meta = {
  title: 'Ui/Molecule/Form',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componentes de Form: `FormGrid` y `FormSection` para construir formularios.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const GridWithTwoSections: Story = {
  render: () => (
    <div className="w-[640px]">
      <FormGrid>
        <FormSection title="Información básica" cols={2} fields={[
          { type: 'input', label: 'Nombre', value: '', placeholder: 'John' },
          { type: 'input', label: 'Apellido', value: '', placeholder: 'Doe' },
          { type: 'input', label: 'Email', value: '', inputType: 'email' },
          { type: 'select', label: 'Rol', value: '', options: [
            { value: 'admin', label: 'Admin' },
            { value: 'user', label: 'Usuario' },
          ] },
        ]} />
        <FormSection title="Detalles" cols={1} fields={[
          { type: 'input', label: 'Organización', value: '' },
        ]} />
      </FormGrid>
    </div>
  ),
};


