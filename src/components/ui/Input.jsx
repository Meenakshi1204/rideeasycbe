import { forwardRef } from 'react';

export const Input = forwardRef(({ label, className, ...props }, ref) => {
    return (
        <div className="form-group">
            {label && <label className="form-label">{label}</label>}
            <input
                ref={ref}
                className={`form-input ${className || ''}`}
                {...props}
            />
        </div>
    );
});

Input.displayName = 'Input';
