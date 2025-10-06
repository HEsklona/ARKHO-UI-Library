import type { StoryObj, Meta } from '@storybook/react-webpack5';
import { Footer } from '../../ui/molecule';

const meta: Meta<typeof Footer> = {
  title: 'Ui/Molecule/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Pie de página configurable con marca, enlaces y redes sociales.',
      },
    },
  },
  argTypes: {
    brand: { control: 'text', description: 'Contenido de marca o logotipo' },
    links: { control: 'object', description: 'Enlaces de navegación' },
    socials: {
      control: 'object',
      description: 'Enlaces a redes sociales (facebook, twitter, instagram, youtube)'
    },
    variant: {
      control: 'inline-radio',
      options: ['light', 'dark'],
      description: 'Variante de estilo',
    },
    align: {
      control: 'inline-radio',
      options: ['left', 'center', 'right'],
      description: 'Alineación del contenido',
    },
    className: { control: 'text' },
    copyright: { control: 'text' },
  },
  args: {
    brand: 'Arkho UI',
    links: [
      { label: 'Inicio', href: '#' },
      { label: 'Productos', href: '#' },
      { label: 'Contacto', href: '#' },
    ],
    socials: [
      { type: 'facebook', href: '#' },
      { type: 'twitter', href: '#' },
      { type: 'instagram', href: '#' },
      { type: 'youtube', href: '#' },
    ],
    variant: 'light',
    align: 'center',
    copyright: '© 2025 Arkho. Todos los derechos reservados.',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DarkRightAligned: Story = {
  args: {
    variant: 'dark',
    align: 'right',
  },
};


