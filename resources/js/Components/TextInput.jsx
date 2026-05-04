export default function TextInput({ className = '', type = 'text', path, icon, ...props }) {
    return (
        <div
            className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                {path &&
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                            d={path}>
                        </path>
                    </svg>}

                {icon &&
                    <i className={`text-xs text-gray-400 ${icon}`}></i>
                }
            </div>
            <input
                {...props}
                type={type}
                className={`w-full py-2 pl-10 pr-3 transition duration-200 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
            />
        </div>
    );
}
