import React from "react";
interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    htmlFor: string;
    children: React.ReactNode;
    required?: boolean;
}
declare const Label: React.FC<LabelProps>;
export default Label;
//# sourceMappingURL=Label.d.ts.map