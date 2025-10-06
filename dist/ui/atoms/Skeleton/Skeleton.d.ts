import React from "react";
import type { VariantProps } from "class-variance-authority";
import type { SkeletonConfig } from "./skeleton.types";
declare const createSkeletonVariants: (config: SkeletonConfig) => (props?: ({
    variant?: ("text" | "avatar" | "rect" | "card") | null | undefined;
    size?: ("sm" | "md" | "lg") | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<ReturnType<typeof createSkeletonVariants>> {
    config?: SkeletonConfig;
}
declare const Skeleton: ({ className, variant, size, config, ...props }: SkeletonProps) => import("react/jsx-runtime").JSX.Element;
export default Skeleton;
//# sourceMappingURL=Skeleton.d.ts.map