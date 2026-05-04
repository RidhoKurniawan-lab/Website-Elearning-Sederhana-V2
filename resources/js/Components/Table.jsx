import React from 'react'
import ButtonLink from '@/Components/ButtonLink'
import TextInput from '@/Components/TextInput'
import HeaderTable from '@/Components/HeaderTable'
import { Link } from '@inertiajs/react'
import FooterTable from './FooterTable'

export default function Table({
    title,
    subTitle,
    searchSubmit,
    header,
    children,
    data
}) {

    return (
        <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl">

            {/* Header Table */}
            <div
                className="flex flex-col gap-3 px-4 py-4 border-b border-gray-200 md:px-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-base font-semibold text-gray-800 md:text-lg">{title}</h3>
                    <p className="text-xs md:text-sm text-gray-500 mt-0.5">{subTitle}</p>
                </div>
                <div className="flex gap-2">
                    <ButtonLink
                        href={route('mahasiswa.create')}
                        icon="fas fa-plus"
                    >
                        Mahasiswa Baru
                    </ButtonLink>
                </div>
            </div>

            {/* Search & Filter Bar */}
            <div
                className="flex flex-col gap-3 px-4 py-3 border-b border-gray-100 md:px-5 bg-gray-50/50 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:w-64">
                    <form onSubmit={searchSubmit} method="GET">

                        <TextInput
                            type="text"
                            name="search"
                            placeholder="Cari NIM atau Nama..."
                            icon="fas fa-search text-xs text-gray-400"
                        />

                    </form>
                </div>
            </div>

            {/* Container tabel dengan scroll horizontal hanya untuk mobile */}
            <div className="overflow-x-auto table-container lg:overflow-x-visible">
                {/* Lebar tabel ditentukan: di desktop mengikuti container, di mobile lebar penuh agar bisa discroll */}
                <table className="w-full table-auto md:min-w-500 lg:min-w-0 lg:w-full">
                    {/* Table Header - padding responsif */}
                    <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                            <HeaderTable columns={header} />
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className="divide-y divide-gray-100">
                            {children}
                    </tbody>
                </table>
            </div>

            {/* Footer Table: Pagination & Info */}
            <FooterTable data={data} />
        </div >
    )
}

