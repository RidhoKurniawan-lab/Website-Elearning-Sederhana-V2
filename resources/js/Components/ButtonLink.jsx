import { Link } from "@inertiajs/react"

export default function ButtonLink({ className, href, children, icon }) {
    return (
        <Link href={href}
            className={`px-2.5 md:px-3 py-1.5 text-xs md:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-1 md:gap-2 shadow-sm cursor-pointer ${className}`}>
            <i className={`text-xs ${icon}`}></i>
            <span className="hidden sm:inline">
                {children}
            </span>
        </Link>
    )
}



