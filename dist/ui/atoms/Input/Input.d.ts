import * as React from "react";
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    hasError?: boolean;
    className?: string;
    allowedPattern?: RegExp;
    disallowedChars?: string[];
    maxLength?: number;
}
declare const Input: ({ hasError, className, type, allowedPattern, disallowedChars, maxLength, ...props }: InputProps) => import("react/jsx-runtime").JSX.Element;
export default Input;
//# sourceMappingURL=Input.d.ts.map