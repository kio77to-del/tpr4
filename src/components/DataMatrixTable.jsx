export default function DataMatrixTable({
                                            alternatives,
                                            criteria,
                                            matrix,
                                            onMatrixChange,
                                        }) {
    return (
        <section className="rounded-[30px] border border-[#d7dfec] bg-white/75 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.32em] text-[#7485a4]">
                Основные данные
            </p>

            <h2 className="mb-6 text-3xl font-bold text-[#17233c]">
                Матрица значений
            </h2>

            <div className="overflow-x-auto rounded-[24px] border border-[#d7dfec] bg-white/70">
                <table className="min-w-full">
                    <thead>
                    <tr className="bg-[#eef3fb]">
                        <th className="border-b border-r border-[#d7dfec] px-5 py-4 text-left text-lg font-semibold text-[#3a4a68]">
                            Альтернатива
                        </th>
                        {criteria.map((criterion, colIndex) => (
                            <th
                                key={colIndex}
                                className="border-b border-r border-[#d7dfec] px-5 py-4 text-left text-lg font-semibold text-[#3a4a68] last:border-r-0"
                            >
                                {criterion}
                            </th>
                        ))}
                    </tr>
                    </thead>

                    <tbody>
                    {alternatives.map((alternative, rowIndex) => (
                        <tr key={rowIndex}>
                            <td className="border-b border-r border-[#d7dfec] px-5 py-4 font-semibold text-[#1f2d49]">
                                {alternative}
                            </td>

                            {criteria.map((_, colIndex) => (
                                <td
                                    key={colIndex}
                                    className="border-b border-r border-[#d7dfec] px-4 py-3 last:border-r-0"
                                >
                                    <input
                                        type="number"
                                        value={matrix[rowIndex][colIndex]}
                                        onChange={(e) =>
                                            onMatrixChange(rowIndex, colIndex, e.target.value)
                                        }
                                        className="h-14 w-28 rounded-[18px] border border-[#d7dfec] bg-white px-4 text-center text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}