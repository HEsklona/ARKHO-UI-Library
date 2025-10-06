/// <reference types="react" />
import type { ButtonConfig, AllowedVariants } from "./button.types";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: AllowedVariants;
    size?: "md" | "sm" | "lg";
    loading?: boolean;
    config?: ButtonConfig;
}
declare const Button: ({ className, variant, size, loading, children, config, ...props }: ButtonProps) => import("react/jsx-runtime").JSX.Element;
export default Button;
//# sourceMappingURL=Button.d.ts.map