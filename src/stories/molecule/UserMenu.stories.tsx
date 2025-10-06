import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { fn } from 'storybook/internal/test';
import { UserMenu } from '../../ui/molecule';

const meta: Meta<typeof UserMenu> = {
  title: 'Ui/Molecule/UserMenu',
  component: UserMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Menú de usuario con opciones, avatar y acción de logout.',
      },
    },
  },
  argTypes: {
    user: { control: 'object', description: 'Datos del usuario' },
    isOpen: { control: 'boolean', description: 'Estado abierto/cerrado del menú' },
    onToggle: { action: 'toggle', description: 'Alterna el menú' },
    onClose: { action: 'close', description: 'Cierra el menú' },
    onLogout: { action: 'logout', description: 'Cierra sesión' },
    options: { control: 'object', description: 'Opciones del menú' },
    showAvatar: { control: 'boolean' },
    avatarSize: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: {
    user: { initials: 'JD', name: 'Jane Doe', role: 'Admin', email: 'jane@acme.com' },
    isOpen: true,
    onToggle: fn(),
    onClose: fn(),
    onLogout: fn(),
    options: [
      { label: 'Perfil', onClick: fn() },
      { label: 'Ajustes', onClick: fn() },
      { label: 'Borrar cuenta', onClick: fn(), danger: true },
    ],
    showAvatar: true,
    avatarSize: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Closed: Story = {
  args: { isOpen: false },
};


