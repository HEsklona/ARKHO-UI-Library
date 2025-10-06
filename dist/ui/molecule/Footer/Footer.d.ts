import React from "react";
import { type VariantProps } from "class-variance-authority";
declare const footerVariants: (props?: ({
    variant?: "light" | "dark" | null | undefined;
    align?: "left" | "center" | "right" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
export interface FooterProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof footerVariants> {
    brand?: React.ReactNode;
    links?: {
        label: string;
        href: string;
    }[];
    socials?: {
        type: "facebook" | "twitter" | "instagram" | "youtube";
        href: string;
    }[];
    copyright?: string;
}
declare const Footer: React.FC<FooterProps>;
export default Footer;
//# sourceMappingURL=Footer.d.ts.map