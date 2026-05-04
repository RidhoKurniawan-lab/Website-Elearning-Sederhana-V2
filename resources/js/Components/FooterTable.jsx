import { Link } from "@inertiajs/react";
import { Children } from "react";

export default function FooterTable({ data }) {
    return (
        <div className="flex flex-col gap-3 px-4 py-3 border-t border-gray-200 md:px-5 bg-gray-50/50 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-[11px] md:text-xs text-gray-500">
                Menampilkan {data.current_page * data.per_page - 9}
                <span className="font-semibold text-gray-700"></span> -{" "}
                {data.current_page * data.per_page}
                <span className="font-semibold text-gray-700"></span> dari{" "}
                {data.total}
                <span className="font-semibold text-gray-700"> </span>
                Mahasiswa
            </div>
            <div className="flex items-center gap-1">
                {data.current_page > 3 && (
                    <a
                        href={data.first_page_url}
                        className="px-2 md:px-2.5 py-1 text-[11px] md:text-xs border border-gray-200 rounded-lg text-gray-500 hover:bg-white transition"
                    >
                        First
                    </a>
                )}

                {data.links.map((link, index) => {
                    // 1. Ubah label ke angka untuk pengecekan range
                    const pageNum = Number(link.label);
                    const isPageNumber = !isNaN(pageNum);

                    const isWithinRange =
                        isPageNumber &&
                        pageNum >= data.current_page - 2 &&
                        pageNum <= data.current_page + 2;

                    const isFirstOrLast =
                        index === 0 || index === data.links.length - 1;

                    if (isFirstOrLast || isWithinRange) {
                        if (link.active) {
                            return (
                                <button
                                    key={index}
                                    className="px-2.5 md:px-3 py-1 text-[11px] md:text-xs bg-blue-600 text-white rounded-lg shadow-sm"
                                >
                                    {link.label}
                                </button>
                            );
                        }

                        if (!link.url) {
                            return (
                                <span
                                    key={index}
                                    className="px-2.5 md:px-3 py-1 text-[11px] md:text-xs border border-gray-100 rounded-lg text-gray-300 cursor-not-allowed"
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            (link.label == "&laquo; Previous" &&
                                                "<") ||
                                            (link.label == "Next &raquo;" &&
                                                ">") ||
                                            link.label,
                                    }}
                                />
                            );
                        }

                        return (
                            <Link
                                key={index}
                                href={link.url}
                                className="px-2.5 md:px-3 py-1 text-[11px] md:text-xs border border-gray-200 rounded-lg text-gray-600 hover:bg-white transition"
                                dangerouslySetInnerHTML={{
                                    __html:
                                        (link.label == "&laquo; Previous" &&
                                            "<") ||
                                        (link.label == "Next &raquo;" && ">") ||
                                        link.label,
                                }}
                            />
                        );
                    }

                    return null; // Wajib return null jika tidak memenuhi syarat agar tidak muncul warning
                })}
                {data.current_page <= data.last_page - 3 && (
                    <a
                        href={data.last_page_url}
                        className="px-2 md:px-2.5 py-1 text-[11px] md:text-xs border border-gray-200 rounded-lg text-gray-500 hover:bg-white transition"
                    >
                        Lastest
                    </a>
                )}
            </div>
        </div>
    );
}
