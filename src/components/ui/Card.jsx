import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className }) => {
    return (
        <div className={twMerge("bg-white rounded-lg shadow-sm border border-border p-4", className)}>
            {children}
        </div>
    );
};
