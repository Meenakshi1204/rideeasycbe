import clsx from 'clsx';

export const Button = ({ children, variant = 'primary', className, ...props }) => {
    return (
        <button
            className={clsx('btn', `btn-${variant}`, className, { 'btn-full': className?.includes('w-full') })}
            {...props}
        >
            {children}
        </button>
    );
};
