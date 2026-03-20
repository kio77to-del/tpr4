export default function SetupPanel({
                                       alternativesCount,
                                       criteriaCount,
                                       setAlternativesCount,
                                       setCriteriaCount,
                                       onBuild,
                                   }) {
    return (
        <section className="rounded-[30px] border border-[#d7dfec] bg-white/75 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.32em] text-[#7485a4]">
                Ввод данных
            </p>

            <h2 className="mb-6 text-3xl font-bold text-[#17233c]">
                Параметры задачи
            </h2>

            <div className="space-y-5">
                <div>
                    <label className="mb-2 block text-lg text-[#51617e]">
                        Количество альтернатив
                    </label>
                    <input
                        type="number"
                        min="2"
                        value={alternativesCount}
                        onChange={(e) => setAlternativesCount(Number(e.target.value))}
                        className="h-16 w-full rounded-[20px] border border-[#d7dfec] bg-white/80 px-5 text-xl text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-lg text-[#51617e]">
                        Количество критериев
                    </label>
                    <input
                        type="number"
                        min="2"
                        value={criteriaCount}
                        onChange={(e) => setCriteriaCount(Number(e.target.value))}
                        className="h-16 w-full rounded-[20px] border border-[#d7dfec] bg-white/80 px-5 text-xl text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                    />
                </div>

                <button
                    onClick={onBuild}
                    className="mt-2 w-full rounded-[20px] bg-[#0f1b3d] px-6 py-4 text-lg font-medium text-white shadow-[0_10px_24px_rgba(10,23,61,0.18)] transition hover:bg-[#1b2b5d]"
                >
                    Построить таблицы
                </button>
            </div>
        </section>
    );
}