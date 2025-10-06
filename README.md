# Arkho Button

A customizable React Button component built with TypeScript and Tailwind CSS.

## Features

- 🎨 Multiple variants (primary, secondary, outline, danger)
- 📏 Three sizes (sm, md, lg)
- ⚡ Loading state with spinner
- 🎯 Fully customizable with custom configurations
- 📱 Responsive and accessible
- 🎭 Built with class-variance-authority for type-safe variants

## Installation

```bash
npm install @tu-usuario/arkho-button
```

### Peer Dependencies

This library requires the following peer dependencies:

```bash
npm install react react-dom tailwindcss
```

## Usage

### Basic Usage

```tsx
import { Button } from '@tu-usuario/arkho-button';

function App() {
  return (
    <div>
      <Button>Click me</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline" size="lg">Large Outline</Button>
      <Button variant="danger" loading>Loading...</Button>
    </div>
  );
}
```

### Available Variants

- `primary` - Blue background with white text
- `secondary` - White background with blue text and border
- `outline` - Gray background with border
- `danger` - Red background with white text

### Available Sizes

- `sm` - Small button (h-8)
- `md` - Medium button (h-10) - default
- `lg` - Large button (h-12)

### Custom Configuration

You can provide custom styling by passing a `config` prop:

```tsx
import { Button, ButtonConfig } from '@tu-usuario/arkho-button';

const customConfig: ButtonConfig = {
  variants: {
    variant: {
      primary: "bg-purple-500 text-white hover:bg-purple-700",
      secondary: "bg-gray-100 text-purple-500 border border-purple-500",
      outline: "border border-purple-500 text-purple-500 hover:bg-purple-50",
      danger: "bg-red-500 text-white hover:bg-red-600",
    },
    size: {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
};

function App() {
  return (
    <Button config={customConfig} variant="primary">
      Custom Styled Button
    </Button>
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"primary" \| "secondary" \| "outline" \| "danger"` | `"primary"` | Button variant |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Button size |
| `loading` | `boolean` | `false` | Show loading spinner |
| `config` | `ButtonConfig` | `defaultConfig` | Custom button configuration |
| `className` | `string` | - | Additional CSS classes |
| `disabled` | `boolean` | `false` | Disable the button |
| `children` | `ReactNode` | - | Button content |

## Styling

This component uses Tailwind CSS classes. You need to have Tailwind CSS installed and configured in your project.

### Tailwind Configuration

Make sure your `tailwind.config.js` includes the library's content:

```js
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tu-usuario/arkho-button/**/*.{js,ts,jsx,tsx}", // Add this line
  ],
  // ... rest of your config
}
```

### Required Tailwind Classes

The component uses these Tailwind classes:
- Layout: `inline-flex`, `items-center`, `justify-center`
- Sizing: `h-8`, `h-10`, `h-12`, `px-3`, `px-4`, `px-6`
- Typography: `text-xs`, `text-sm`, `text-base`, `font-medium`
- Colors: Various background and text colors
- Effects: `hover:`, `focus:`, `disabled:`, `transition-colors`
- Borders: `border`, `rounded-lg`
- Animations: `animate-spin`

## Development

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Development mode with watch
npm run dev
```

## License

MIT

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request