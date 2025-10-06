/// <reference types="react" />
import type { TableHeader as Header } from "../../atoms/Table";
export type FilterField = {
    key: string;
    label: string;
    type: "text" | "select" | "date" | "daterange";
    options?: {
        value: string;
        label: string;
    }[];
    placeholder?: string;
    searchable?: boolean;
    required?: boolean;
    error?: string;
    showError?: boolean;
};
export type FilterValues = {
    [key: string]: string | {
        start: string;
        end: string;
    };
};
export type SearchTableTemplateProps<T> = {
    title?: string;
    subtitle?: string;
    filterFields: FilterField[];
    onFiltersChange: (filters: FilterValues) => void;
    onSearch: () => void;
    onClearFilters: () => void;
    headers: Header<T>[];
    data: T[];
    loading?: boolean;
    error?: string | null;
    actions?: (row: T) => React.ReactNode;
    showResults?: boolean;
    resultsInfo?: string;
};
//# sourceMappingURL=filterGridTemplate.types.d.ts.map