export default function HeaderTable({ columns }) {
    return (
        <>
            {columns.map((column, index) => (
                <th key={index} className={`px-3 py-3 text-left text-[11px] font-semibold text-gray-600 uppercase tracking-wider md:px-4 md:text-xs ${column.className}`}>
                    {column.label}
                </th>
            ))}
        </>
    )
}
