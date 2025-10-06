import React from "react";
import { type VariantProps } from "class-variance-authority";
type AllowedVariants = "success" | "error" | "info" | "danger";
type AllowedSizes = "sm" | "md" | "lg";
declare const badgeVariants: (props?: ({
    variant?: "success" | "error" | "info" | "danger" | null | undefined;
    size?: "sm" | "md" | "lg" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
    variant?: AllowedVariants;
    size?: AllowedSizes;
}
declare const Badge: React.FC<BadgeProps>;
export default Badge;
//# sourceMappingURL=Badge.d.ts.map