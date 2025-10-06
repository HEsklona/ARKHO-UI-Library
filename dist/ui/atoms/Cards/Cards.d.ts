import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import type { CardConfig } from "./cards.types";
declare const createCardVariants: (config: CardConfig) => (props?: ({
    variant?: ("default" | "outlined" | "shadow") | null | undefined;
    orientation?: ("vertical" | "horizontal") | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<ReturnType<typeof createCardVariants>> {
    config?: CardConfig;
}
declare const Card: ({ className, children, variant, orientation, config, ...props }: CardProps) => import("react/jsx-runtime").JSX.Element;
export default Card;
//# sourceMappingURL=Cards.d.ts.map