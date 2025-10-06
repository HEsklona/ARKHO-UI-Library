import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Skeleton } from '../../ui/atoms';

const meta: Meta<typeof Skeleton> = {
  title: 'Ui/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Componente de carga con animación para mostrar estados de loading.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['text', 'avatar', 'rect', 'card'],
      description: 'Variante del skeleton',
      defaultValue: 'rect',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
      description: 'Tamaño del skeleton',
      defaultValue: 'md',
    },
    className: {
      control: 'text',
      description: 'Clases adicionales',
    },
  },
  args: {
    variant: 'rect',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TextVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Skeleton variant="text" size="sm" />
      <Skeleton variant="text" size="md" />
      <Skeleton variant="text" size="lg" />
    </div>
  ),
};

export const AvatarVariants: Story = {
  render: () => (
    <div className="flex space-x-4">
      <Skeleton variant="avatar" size="sm" />
      <Skeleton variant="avatar" size="md" />
      <Skeleton variant="avatar" size="lg" />
    </div>
  ),
};

export const RectVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Skeleton variant="rect" size="sm" />
      <Skeleton variant="rect" size="md" />
      <Skeleton variant="rect" size="lg" />
    </div>
  ),
};

export const CardVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Skeleton variant="card" size="sm" />
      <Skeleton variant="card" size="md" />
      <Skeleton variant="card" size="lg" />
    </div>
  ),
};

export const UserCardSkeleton: Story = {
  render: () => (
    <div className="max-w-sm bg-white rounded-lg shadow p-6">
      <div className="flex items-center space-x-4 mb-4">
        <Skeleton variant="avatar" size="md" />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" size="md" />
          <Skeleton variant="text" size="sm" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton variant="text" size="sm" />
        <Skeleton variant="text" size="sm" />
        <Skeleton variant="text" size="sm" className="w-3/4" />
      </div>
    </div>
  ),
};

export const TableSkeleton: Story = {
  render: () => (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Header */}
        <div className="bg-gray-50 px-6 py-3 border-b">
          <div className="flex space-x-4">
            <Skeleton variant="text" size="sm" className="w-24" />
            <Skeleton variant="text" size="sm" className="w-32" />
            <Skeleton variant="text" size="sm" className="w-28" />
            <Skeleton variant="text" size="sm" className="w-20" />
          </div>
        </div>
        
        {/* Rows */}
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="px-6 py-4 border-b border-gray-100">
            <div className="flex space-x-4">
              <Skeleton variant="rect" size="sm" className="w-16" />
              <Skeleton variant="text" size="sm" className="w-32" />
              <Skeleton variant="text" size="sm" className="w-28" />
              <Skeleton variant="rect" size="sm" className="w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const ArticleSkeleton: Story = {
  render: () => (
    <div className="max-w-2xl">
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Image */}
        <Skeleton variant="rect" size="lg" className="w-full h-48" />
        
        <div className="p-6">
          {/* Title */}
          <Skeleton variant="text" size="lg" className="mb-4" />
          
          {/* Meta info */}
          <div className="flex items-center space-x-4 mb-4">
            <Skeleton variant="avatar" size="sm" />
            <Skeleton variant="text" size="sm" className="w-24" />
            <Skeleton variant="text" size="sm" className="w-20" />
          </div>
          
          {/* Content */}
          <div className="space-y-3">
            <Skeleton variant="text" size="sm" />
            <Skeleton variant="text" size="sm" />
            <Skeleton variant="text" size="sm" />
            <Skeleton variant="text" size="sm" className="w-3/4" />
          </div>
          
          {/* Tags */}
          <div className="flex space-x-2 mt-6">
            <Skeleton variant="rect" size="sm" className="w-16 h-6" />
            <Skeleton variant="rect" size="sm" className="w-20 h-6" />
            <Skeleton variant="rect" size="sm" className="w-14 h-6" />
          </div>
        </div>
      </div>
    </div>
  ),
};

export const DashboardSkeleton: Story = {
  render: () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Skeleton variant="text" size="lg" className="w-48" />
        <Skeleton variant="rect" size="md" className="w-32 h-10" />
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow">
            <Skeleton variant="text" size="sm" className="w-24 mb-2" />
            <Skeleton variant="text" size="lg" className="w-16 mb-2" />
            <Skeleton variant="text" size="sm" className="w-32" />
          </div>
        ))}
      </div>
      
      {/* Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <Skeleton variant="text" size="md" className="w-32 mb-4" />
        <Skeleton variant="rect" size="lg" className="w-full h-64" />
      </div>
      
      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-3 border-b bg-gray-50">
          <Skeleton variant="text" size="md" className="w-40" />
        </div>
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="px-6 py-4 border-b border-gray-100">
            <div className="flex space-x-4">
              <Skeleton variant="rect" size="sm" className="w-12" />
              <Skeleton variant="text" size="sm" className="w-32" />
              <Skeleton variant="text" size="sm" className="w-24" />
              <Skeleton variant="rect" size="sm" className="w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const FormSkeleton: Story = {
  render: () => (
    <div className="max-w-md space-y-6">
      <div>
        <Skeleton variant="text" size="sm" className="w-20 mb-2" />
        <Skeleton variant="rect" size="md" className="w-full h-10" />
      </div>
      
      <div>
        <Skeleton variant="text" size="sm" className="w-24 mb-2" />
        <Skeleton variant="rect" size="md" className="w-full h-10" />
      </div>
      
      <div>
        <Skeleton variant="text" size="sm" className="w-28 mb-2" />
        <Skeleton variant="rect" size="lg" className="w-full h-24" />
      </div>
      
      <div className="flex space-x-3">
        <Skeleton variant="rect" size="md" className="w-24 h-10" />
        <Skeleton variant="rect" size="md" className="w-20 h-10" />
      </div>
    </div>
  ),
};

export const CustomConfig: Story = {
  args: {
    config: {
      variants: {
        variant: {
          text: "rounded bg-gradient-to-r from-gray-300 to-gray-400",
          avatar: "rounded-full bg-gradient-to-r from-blue-300 to-blue-400",
          rect: "rounded-md bg-gradient-to-r from-green-300 to-green-400",
          card: "rounded-lg bg-gradient-to-r from-purple-300 to-purple-400",
        },
        size: {
          sm: "h-3 w-20",
          md: "h-4 w-32",
          lg: "h-6 w-48",
        },
      },
      defaultVariants: {
        variant: "rect",
        size: "md",
      },
    },
  },
  render: (args) => (
    <div className="space-y-4">
      <Skeleton {...args} variant="text" />
      <Skeleton {...args} variant="avatar" />
      <Skeleton {...args} variant="rect" />
      <Skeleton {...args} variant="card" />
    </div>
  ),
};
