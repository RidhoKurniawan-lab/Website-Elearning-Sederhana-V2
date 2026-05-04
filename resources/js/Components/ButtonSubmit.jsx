export default function ButtonSubmit({
    className = "",
    children,
    ...props
}) {
    return (
        <button
            {...props}
            type='submit'
            className={
                `w-full px-4 py-3 mt-10 font-bold text-white transition-all duration-200 transform shadow-md bg-linear-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg cursor-pointer ${className}`
            }
        >
            {props.icon &&
            <i className={`mr-2 text-xs fas fa-save ${props.icon}`}></i>
            }
            {children}
        </button>
    );
}
