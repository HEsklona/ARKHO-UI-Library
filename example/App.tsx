import React from 'react';
import { Button, ButtonConfig } from '../src';

// Example usage of the Button component
function App() {
  const customConfig: ButtonConfig = {
    variants: {
      variant: {
        primary: "bg-purple-500 text-white hover:bg-purple-700 focus:ring-purple-600",
        secondary: "bg-white text-purple-500 border border-purple-500 hover:bg-purple-50 focus:ring-purple-400",
        outline: "border border-purple-500 bg-gray-50 text-purple-800 hover:bg-purple-100",
        danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-600",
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

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold mb-6">Arkho Button Examples</h1>
      
      {/* Default buttons */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Default Variants</h2>
        <div className="flex gap-2 flex-wrap">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </div>

      {/* Different sizes */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Different Sizes</h2>
        <div className="flex gap-2 items-center flex-wrap">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </div>

      {/* Loading states */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Loading States</h2>
        <div className="flex gap-2 flex-wrap">
          <Button loading>Loading Primary</Button>
          <Button variant="secondary" loading>Loading Secondary</Button>
          <Button variant="outline" loading>Loading Outline</Button>
          <Button variant="danger" loading>Loading Danger</Button>
        </div>
      </div>

      {/* Disabled states */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Disabled States</h2>
        <div className="flex gap-2 flex-wrap">
          <Button disabled>Disabled Primary</Button>
          <Button variant="secondary" disabled>Disabled Secondary</Button>
          <Button variant="outline" disabled>Disabled Outline</Button>
          <Button variant="danger" disabled>Disabled Danger</Button>
        </div>
      </div>

      {/* Custom configuration */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Custom Configuration</h2>
        <div className="flex gap-2 flex-wrap">
          <Button config={customConfig} variant="primary">Custom Primary</Button>
          <Button config={customConfig} variant="secondary">Custom Secondary</Button>
          <Button config={customConfig} variant="outline">Custom Outline</Button>
          <Button config={customConfig} variant="danger">Custom Danger</Button>
        </div>
      </div>

      {/* With custom className */}
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">With Custom Classes</h2>
        <div className="flex gap-2 flex-wrap">
          <Button className="shadow-lg">With Shadow</Button>
          <Button variant="secondary" className="rounded-full">Rounded</Button>
          <Button variant="outline" className="border-2">Thick Border</Button>
        </div>
      </div>
    </div>
  );
}

export default App;
