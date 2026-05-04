import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link, usePage } from '@inertiajs/react';
import { showToast } from "../Utils/swal";
import { useEffect } from "react";

const Dashboard = () => {

    return (
        <>
            {/* Welcome Banner */}
            <div className="p-5 mb-6 bg-white border border-gray-100 shadow-sm rounded-2xl md:p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-gray-800 md:text-2xl lg:text-3xl">Selamat datang, </h1>
                        <p className="mt-1 text-sm text-gray-500 md:text-base">Berikut ringkasan performa platform e-learning Anda hari ini.</p>
                    </div>
                </div>
            </div>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-6 md:mb-8">
                <div className="p-5 transition bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Mahasiswa</p>
                            <p className="mt-1 text-2xl font-bold text-gray-800 md:text-3xl"></p>
                        </div>
                        <div className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-blue-50 rounded-xl">
                            <i className="text-lg text-blue-600 fas fa-users md:text-xl"></i>
                        </div>
                    </div>
                </div>

                <div className="p-5 transition bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Mata Kuliah</p>
                            <p className="mt-1 text-2xl font-bold text-gray-800 md:text-3xl"></p>
                        </div>
                        <div className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-indigo-50 rounded-xl">
                            <i className="text-lg text-indigo-600 fas fa-chalkboard-teacher md:text-xl"></i>
                        </div>
                    </div>
                </div>

                <div className="p-5 transition bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Jurusan</p>
                            <p className="mt-1 text-2xl font-bold text-gray-800 md:text-3xl"></p>
                        </div>
                        <div className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-purple-50 rounded-xl">
                            <i className="text-lg text-purple-600 fas fa-chalkboard md:text-xl"></i>
                        </div>
                    </div>
                </div>

                <div className="p-5 transition bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Jurusan Ungulan</p>
                            <p className="mt-1 text-2xl font-bold text-gray-800 md:text-xl"></p>
                        </div>
                        <div className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-emerald-50 rounded-xl">
                            <i className="text-lg fas fa-chart-line text-emerald-600 md:text-xl"></i>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page) => <AuthenticatedLayout children={page} />;

export default Dashboard;
