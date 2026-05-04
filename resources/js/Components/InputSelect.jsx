export default function InputSelect({path, icon, children, ...props }) {
    return (
        <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                {path && (
                    <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d={path}
                        ></path>
                    </svg>
                )}

                {icon && <i className={`text-xs text-gray-400 ${icon}`}></i>}
            </div>

            <select
                {...props}
                required
                className="w-full pr-3 pl-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white transition md:py-2.5 md:text-base"
            >
                <option disabled value="" hidden>
                    Pilih {props.label}
                </option>
                {children}
            </select>
        </div>
    );
}
