import { useState } from "react";
import NavLink from "@/Components/NavLink";
import { router } from "@inertiajs/react";
import { showConfirm } from "@/Utils/swal";

export default function Sidebar({ toggleOverlay, isOpen, ...props }) {

    const handleLogout = (e) => {
        e.preventDefault();

        showConfirm('Logout?', 'Apakah kamu yakin ingin keluar?', 'Keluar').then((result) => {
            if (result.isConfirmed) {
                router.post(route('logout'));
            }
        });
    }

    return (
        <>
            <aside id="sidebar"
                className={`fixed inset-y-0 left-0 z-30 flex flex-col overflow-y-auto transform bg-white shadow-2xl sidebar-transition lg:relative w-72 lg:shadow-md sidebar-scroll lg:translate-x-0 ${isOpen ? '-translate-x-full' : ''}`}>

                {/* Header Sidebar dengan logo */}
                <div className="sticky top-0 z-10 px-6 pt-6 pb-4 bg-white border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 bg-blue-600 shadow-md rounded-xl">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253">
                                </path>
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">E-Learning <span className="text-blue-600">Admin</span></h1>
                            <p className="text-xs text-gray-400">Platform Management</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 px-4 py-6 space-y-1.5">

                    <NavLink href={route('dashboard')} active={route().current('dashboard')} icon={'fas fa-tachometer-alt'}>
                        Dashboard
                    </NavLink>

                    <NavLink href={route('mahasiswa.index')} active={route().current('mahasiswa.index')} icon={'fas fa-users'}>
                        Mahasiswa
                    </NavLink>

                    {/* <NavLink href={} active={route().current('')} icon={'fas fa-chalkboard-teacher'}>
                        Mata Kuliah
                    </NavLink>

                    <NavLink href={} active={route().current('')} icon={'fas fa-graduation-cap'}>
                        Jurusan
                    </NavLink> */}
                </nav>

                {/* Bottom Section Sidebar */}
                <div className="sticky bottom-0 p-4 bg-white border-t border-gray-100">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full gap-3 px-4 py-3 text-gray-600 transition-all duration-200 cursor-pointer rounded-xl hover:bg-red-50 hover:text-red-600 group">
                        <i className="w-5 fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </button>
                    <div className="px-4 py-3 mt-4 bg-gray-50 rounded-xl">
                        <p className="text-xs text-gray-500">Versi 2.0.0</p>
                        <p className="text-xs text-gray-400 mt-0.5">© 2026 E-Learning</p>
                    </div>
                </div>
            </aside>

            {/* Overlay untuk mobile (gelap) */}
            {!isOpen &&
                <div
                    onClick={toggleOverlay}
                    className="fixed inset-0 z-20 transition-opacity duration-300 cursor-pointer bg-black/50 lg:hidden"></div>
            }
        </>
    );
}
