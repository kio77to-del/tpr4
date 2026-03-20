export default function MatrixPreview({ title, alternatives, matrix }) {
    return (
        <div className="rounded-[24px] border border-[#d7dfec] bg-[#fbfdff] p-6">
            <h3 className="mb-4 text-2xl font-semibold text-[#22314f]">{title}</h3>

            <div className="overflow-x-auto rounded-[20px] border border-[#d7dfec] bg-white">
                <table className="min-w-full">
                    <thead>
                    <tr className="bg-[#eef3fb]">
                        <th className="border-b border-r border-[#d7dfec] px-4 py-3 text-left font-semibold text-[#3a4a68]">
                            —
                        </th>
                        {alternatives.map((alternative, index) => (
                            <th
                                key={index}
                                className="border-b border-r border-[#d7dfec] px-4 py-3 text-left font-semibold text-[#3a4a68] last:border-r-0"
                            >
                                {alternative}
                            </th>
                        ))}
                    </tr>
                    </thead>

                    <tbody>
                    {matrix.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            <td className="border-b border-r border-[#d7dfec] px-4 py-3 font-semibold text-[#1f2d49]">
                                {alternatives[rowIndex]}
                            </td>

                            {row.map((value, colIndex) => (
                                <td
                                    key={colIndex}
                                    className="border-b border-r border-[#d7dfec] px-4 py-3 text-[#51617e] last:border-r-0"
                                >
                                    {Number(value).toFixed(4)}
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}