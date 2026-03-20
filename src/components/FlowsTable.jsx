export default function FlowsTable({ flows }) {
    return (
        <div className="rounded-[24px] border border-[#d7dfec] bg-[#fbfdff] p-6">
            <h3 className="mb-4 text-2xl font-semibold text-[#22314f]">
                Таблица потоков
            </h3>

            <div className="overflow-x-auto rounded-[20px] border border-[#d7dfec] bg-white">
                <table className="min-w-full">
                    <thead>
                    <tr className="bg-[#eef3fb]">
                        <th className="border-b border-r border-[#d7dfec] px-4 py-3 text-left font-semibold text-[#3a4a68]">
                            Альтернатива
                        </th>
                        <th className="border-b border-r border-[#d7dfec] px-4 py-3 text-left font-semibold text-[#3a4a68]">
                            Φ+
                        </th>
                        <th className="border-b border-r border-[#d7dfec] px-4 py-3 text-left font-semibold text-[#3a4a68]">
                            Φ-
                        </th>
                        <th className="border-b px-4 py-3 text-left font-semibold text-[#3a4a68]">
                            Φ
                        </th>
                    </tr>
                    </thead>

                    <tbody>
                    {flows.map((item, index) => (
                        <tr key={index}>
                            <td className="border-b border-r border-[#d7dfec] px-4 py-3 font-semibold text-[#1f2d49]">
                                {item.name}
                            </td>
                            <td className="border-b border-r border-[#d7dfec] px-4 py-3 text-[#51617e]">
                                {Number(item.phiPlus).toFixed(4)}
                            </td>
                            <td className="border-b border-r border-[#d7dfec] px-4 py-3 text-[#51617e]">
                                {Number(item.phiMinus).toFixed(4)}
                            </td>
                            <td className="border-b px-4 py-3 font-semibold text-[#17233c]">
                                {Number(item.phi).toFixed(4)}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}