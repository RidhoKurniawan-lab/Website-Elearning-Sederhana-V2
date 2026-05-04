export default function InputLabel({ className = '', children, ...props }) {
    return (
        <label
            {...props}
            className={`block mb-2 text-sm font-semibold text-gray-700` + className

            }
        >
            {children}
        </label>
    );
}
