/// <reference types="react" />
import type { StoryObj } from '@storybook/react-webpack5';
declare const meta: {
    title: string;
    component: import("react").FC<import("../../ui/atoms").AvatarProps>;
    parameters: {
        layout: string;
        docs: {
            description: {
                component: string;
            };
        };
    };
    tags: string[];
    argTypes: {
        initials: {
            control: string;
            description: string;
        };
        size: {
            control: string;
            options: string[];
        };
        variant: {
            control: string;
            options: string[];
        };
        className: {
            control: string;
            description: string;
        };
    };
    args: {
        initials: string;
        size: string;
        variant: string;
        className: string;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const CustomColor: Story;
export declare const Sizing2XL: Story;
//# sourceMappingURL=Avatar.stories.d.ts.map