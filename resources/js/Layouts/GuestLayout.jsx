import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from "react";
import { showToast } from "@/Utils/swal";
import useFlashMessages from '../Hooks/useFlashMessage';

export default function GuestLayouts({ children }) {

    useFlashMessages();

    return (
        <div className="flex min-h-screen">

            {/* left content */}
            <div className="relative hidden overflow-hidden lg:flex lg:w-1/2 bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute w-64 h-64 bg-white rounded-full top-20 left-10 blur-3xl"></div>
                    <div className="absolute bg-white rounded-full bottom-20 right-10 w-80 h-80 blur-3xl"></div>
                    <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-blue-300 rounded-full top-1/2 left-1/2 w-96 h-96 blur-3xl">
                    </div>
                </div>


                <div className="relative z-10 flex flex-col items-center justify-center w-full px-8 py-12 text-center">

                    <div
                        className="flex items-center justify-center w-24 h-24 mx-auto mb-6 shadow-lg bg-white/20 rounded-2xl backdrop-blur-sm">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253">
                            </path>
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold text-white lg:text-5xl">E-Learning Platform</h1>
                    <p className="mt-4 text-lg text-blue-100">Akses materi belajar kapan saja</p>

                    <div className="w-full max-w-sm mt-12 space-y-4">
                        <div className="flex items-center gap-3 text-left">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 bg-white/20">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <span className="text-sm text-blue-50">1000+ Video Pembelajaran Interaktif</span>
                        </div>
                        <div className="flex items-center gap-3 text-left">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 bg-white/20">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <span className="text-sm text-blue-50">Sertifikat Resmi Setiap Materi</span>
                        </div>
                        <div className="flex items-center gap-3 text-left">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 bg-white/20">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <span className="text-sm text-blue-50">Akses Seumur Hidup + Update Gratis</span>
                        </div>
                    </div>

                </div>

            </div>

            {/* right content  */}
            <div className="flex items-center justify-center w-full px-6 py-12 lg:w-1/2 lg:px-12">
                <div className="w-full max-w-md">
                    {/*Logo mobile (hanya tampil di mobile) */}
                    <div className="flex flex-col items-center mb-8 lg:hidden">
                        <div
                            className="flex items-center justify-center w-16 h-16 mb-4 shadow-lg bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253">
                                </path>
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">Selamat Datang Kembali!</h2>
                        <p className="mt-1 text-sm text-gray-500">Masuk ke akun e-learning Anda</p>
                    </div>

                    {/*Header form untuk desktop */}
                    <div className="hidden mb-12 lg:block">
                        <h2 className="text-3xl font-bold text-gray-800">Masuk ke Akun</h2>
                        <p className="mt-2 text-gray-500">Silakan masukkan kredensial Anda untuk melanjutkan belajar</p>
                    </div>

                    {children}

                    {/* Footer mini */}
                    <div className="pt-6 mt-8 text-center border-t border-gray-200">
                        <p className="text-xs text-gray-400">
                            © 2026 E-Learning Platform. Semua hak dilindungi.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
