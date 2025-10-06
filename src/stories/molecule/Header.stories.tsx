import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { fn } from 'storybook/internal/test';
import { Header } from '../../ui/molecule';

const meta: Meta<typeof Header> = {
  title: 'Ui/Molecule/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Encabezado de aplicación con menú de usuario y toggle de tema.',
      },
    },
  },
  argTypes: {
    user: { control: 'object', description: 'Información del usuario' },
    options: { control: 'object', description: 'Opciones del menú de usuario' },
    onLogout: { action: 'logout', description: 'Acción de cierre de sesión' },
    showThemeToggle: { control: 'boolean', description: 'Mostrar interruptor de tema' },
    rightContent: { control: 'text', description: 'Contenido a la derecha' },
  },
  args: {
    user: { name: 'Jane Doe', email: 'jane@acme.com', role: 'Admin', initials: 'JD' },
    options: [
      { label: 'Perfil', onClick: fn() },
      { label: 'Configuración', onClick: fn() },
    ],
    onLogout: fn(),
    showThemeToggle: true,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutThemeToggle: Story = {
  args: { showThemeToggle: false },
};

export const WithRightContent: Story = {
  args: {
    rightContent: (
      <div className="text-sm text-gray-500">Contenido derecho</div>
    ),
  },
};


