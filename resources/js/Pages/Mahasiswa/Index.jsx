import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import TextInput from "@/Components/TextInput";
import ButtonLink from "@/Components/ButtonLink";
import Table from "@/Components/Table";
import { Link, usePage, router } from "@inertiajs/react";
import { showConfirm } from "@/Utils/swal";

const MahasiswaIndex = () => {
    const { mahasiswa } = usePage().props;

    const handleDelete = (id) => {

        showConfirm(
            "Hapus?",
            "Apakah kamu yakin ingin menghapus data ini?",
            "Ya, Hapus",
        ).then((result) => {
            if (result.isConfirmed) {
                router.delete(route("mahasiswa.destroy", id));
            }
        });
    };

    const header = [
        { label: "#" },
        { label: "NIM" },
        { label: "Nama Mahasiswa" },
        { label: "Jurusan" },
        { label: "Action" },
    ];

    return (
        <Table
            title="Daftar Mahasiswa"
            subTitle="Menampilkan semua mahasiswa yang tersedia di Database"
            header={header}
            data={mahasiswa}
        >
            {mahasiswa.data.map((item, index) => (
                <tr
                    key={item.id}
                    className="transition duration-150 hover:bg-gray-50/80"
                >
                    {/* Checkbox Column */}
                    <td className="px-2 py-2 align-middle md:px-4 md:py-3">
                        <div className="text-xs font-medium text-gray-900 md:text-sm">
                            {index +
                                1 +
                                (mahasiswa.current_page - 1) *
                                    mahasiswa.per_page}
                        </div>
                    </td>

                    {/* NIM Column */}
                    <td className="px-2 py-2 align-middle md:px-4 md:py-3">
                        <div className="text-xs font-medium text-gray-900 md:text-sm">
                            {item.nim}
                        </div>
                    </td>

                    {/* Nama Mahasiswa Column */}
                    <td className="px-2 py-2 align-middle md:px-4 md:py-3">
                        <div className="text-xs font-semibold text-gray-900 md:text-sm">
                            {item.nama}
                        </div>
                    </td>

                    {/* Jurusan Column */}
                    <td className="px-2 py-2 align-middle md:px-4 md:py-3">
                        <div className="text-xs text-gray-700 md:text-sm">
                            {item.jurusan.nama_jurusan}
                        </div>
                    </td>

                    {/* Aksi Column */}
                    <td className="px-2 py-2 align-middle md:px-4 md:py-3">
                        <div className="flex items-center gap-0.5 md:gap-1.5">
                            <Link
                                href={route("mahasiswa.edit", item.id)}
                                className="p-1 text-gray-400 transition rounded-lg hover:text-amber-600 hover:bg-amber-50 md:p-1.5 cursor-pointer"
                            >
                                <i className="text-xs fas fa-edit md:text-sm"></i>
                            </Link>

                            <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="delete p-1 text-gray-400 transition rounded-lg hover:text-red-600 hover:bg-red-50 md:p-1.5 cursor-pointer"
                            >
                                <i className="text-xs fas fa-trash-alt md:text-sm"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            ))}
        </Table>
    );
};

MahasiswaIndex.layout = (page) => <AuthenticatedLayout children={page} />;

export default MahasiswaIndex;
