import { Link } from '@inertiajs/react';

export default function NavLink({ href, active, icon, children }) {

    const activeClass = 'flex items-center gap-3 px-4 py-3 font-medium text-blue-700 rounded-xl bg-blue-50';
    const inactiveClass = 'flex items-center gap-3 px-4 py-3 text-gray-600 transition-all duration-200 rounded-xl hover:bg-gray-50 hover:text-blue-600 group';

    const iconActive = 'w-5 text-blue-600';
    const iconInactive = 'w-5 fas group-hover:text-blue-600';

    return (

        <Link
            href={href} className={active ? activeClass : inactiveClass}>
            <i className={(active ? iconActive : iconInactive) + ' ' + icon} ></i>
            <span>
                {children}
            </span>
        </Link>

    )
}
