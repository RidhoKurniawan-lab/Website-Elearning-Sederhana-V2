import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import TextInput from "@/Components/TextInput";
import InputLabel from "@/Components/InputLabel";
import InputSelect from "../../Components/InputSelect";
import ButtonSubmit from "@/Components/ButtonSubmit";
import { Link, useForm, usePage } from "@inertiajs/react";

const MahasiswaEdit = ({ jurusan, mahasiswa }) => {
    const { data, setData, put, processing, errors } = useForm({
        nama: mahasiswa.nama || "",
        jurusan_id: mahasiswa.jurusan_id || "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("mahasiswa.update", mahasiswa.id));
    }

    return (
        <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl">
            {/* Header Section */}
            <div className="px-4 py-4 border-b border-gray-200 md:px-6 md:py-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h3 className="text-base font-semibold text-gray-800 md:text-lg">
                            Edit Mahasiswa
                        </h3>
                        <p className="mt-0.5 text-xs text-gray-500 md:text-sm">
                            Isi formulir di bawah ini untuk mengedit data
                            mahasiswa
                        </p>
                    </div>
                    <Link
                        href={route("mahasiswa.index")}
                        className="inline-flex items-center gap-1.5 text-sm text-gray-600 transition hover:text-blue-600"
                    >
                        <i className="text-xs fas fa-arrow-left"></i>
                        <span>Kembali</span>
                    </Link>
                </div>
            </div>

            {/* Form Section */}
            <div className="p-4 md:p-6">
                <form
                    onSubmit={submit}
                    className="space-y-5 md:space-y-6"
                >
                    {/* Field Nama Mahasiswa */}
                    <div>
                        <InputLabel>Nama Mahasiswa</InputLabel>
                        <TextInput
                            required
                            type="text"
                            name="nama"
                            value={data.nama}
                            onChange={(e) => setData("nama", e.target.value)}
                            placeholder="Masukkan nama lengkap mahasiswa"
                            icon="fas fa-user text-xs text-gray-400"
                        />
                    </div>

                    {/* Field Jurusan (Dropdown) */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 md:text-base">
                            Jurusan <span className="text-red-500">*</span>
                        </label>
                        <div className="relative mt-1.5">
                            <InputSelect
                                icon="fas fa-graduation-cap text-xs text-gray-400"
                                name="jurusan_id"
                                value={data.jurusan_id}
                                onChange={(e) => setData("jurusan_id", e.target.value)}
                                label="Jurusan"
                                >
                                    {jurusan.map((j) => (
                                        <option key={j.id} value={j.id}>
                                            {j.nama_jurusan}
                                        </option>
                                    ))}
                            </InputSelect>
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                <i className="text-xs text-gray-400 fas fa-chevron-down md:text-sm"></i>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="my-4 border-t border-gray-200 md:my-6"></div>

                    {/* Action Buttons */}
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <a
                            href={route("mahasiswa.index")}
                            className="px-6 py-2 text-sm font-medium text-gray-700 transition bg-white border border-gray-300 rounded-lg hover:bg-gray-50 md:px-8 md:py-3.5"
                        >
                            Batal
                        </a>
                        <ButtonSubmit
                            icon="fas fa-save"
                            className="sm:mt-0 sm:w-auto"
                        >
                            Simpan Mahasiswa
                        </ButtonSubmit>
                    </div>
                </form>
            </div>
        </div>
    );
};

MahasiswaEdit.layout = (page) => <AuthenticatedLayout children={page} />;

export default MahasiswaEdit;
