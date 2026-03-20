export default function AlternativesCriteriaEditor({
                                                       alternatives,
                                                       criteria,
                                                       onAlternativeChange,
                                                       onCriterionChange,
                                                   }) {
    return (
        <section className="rounded-[30px] border border-[#d7dfec] bg-white/75 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.32em] text-[#7485a4]">
                Основные данные
            </p>

            <h2 className="mb-6 text-3xl font-bold text-[#17233c]">
                Альтернативы и критерии
            </h2>

            <div className="grid gap-8 xl:grid-cols-2">
                <div>
                    <h3 className="mb-4 text-xl font-semibold text-[#22314f]">
                        Названия альтернатив
                    </h3>
                    <div className="space-y-3">
                        {alternatives.map((alternative, index) => (
                            <input
                                key={index}
                                type="text"
                                value={alternative}
                                onChange={(e) => onAlternativeChange(index, e.target.value)}
                                className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white/80 px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                            />
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="mb-4 text-xl font-semibold text-[#22314f]">
                        Названия критериев
                    </h3>
                    <div className="space-y-3">
                        {criteria.map((criterion, index) => (
                            <input
                                key={index}
                                type="text"
                                value={criterion}
                                onChange={(e) => onCriterionChange(index, e.target.value)}
                                className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white/80 px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}