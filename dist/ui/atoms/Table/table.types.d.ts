/// <reference types="react" />
export interface TableHeader<T> {
    key: keyof T;
    label: string;
    sortable?: boolean;
    render?: (row: T) => React.ReactNode;
    visible?: boolean;
}
export interface EmptyStateProps {
    title?: string;
    description?: string;
    icon?: React.ReactNode;
}
export interface TableProps<T> {
    headers: TableHeader<T>[];
    data: T[];
    loading?: boolean;
    error?: string | null;
    actions?: (row: T) => React.ReactNode;
    emptyState?: EmptyStateProps;
}
//# sourceMappingURL=table.types.d.ts.map