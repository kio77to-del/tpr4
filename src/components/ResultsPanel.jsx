import MatrixPreview from "./MatrixPreview";
import FlowsTable from "./FlowsTable";

export default function ResultsPanel({ results, alternatives, criteria }) {
    return (
        <section className="rounded-[30px] border border-[#d7dfec] bg-white/75 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur">
            <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.32em] text-[#7485a4]">
                        Вывод алгоритма
                    </p>
                    <h2 className="text-3xl font-bold text-[#17233c]">Результаты</h2>
                </div>

                {results && (
                    <div className="rounded-full bg-[#0f1b3d] px-5 py-3 text-base text-white shadow-[0_10px_24px_rgba(10,23,61,0.18)]">
                        Готово
                    </div>
                )}
            </div>

            {!results ? (
                <div className="rounded-[24px] border border-[#d7dfec] bg-[#fbfdff] p-8">
                    <p className="text-lg leading-8 text-[#687895]">
                        Пока расчёт не выполнен. Заполни данные, задай параметры и нажми
                        кнопку «Вычислить».
                    </p>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="rounded-[24px] border border-[#d7dfec] bg-[#f8fbff] p-5 text-lg leading-8 text-[#5c6d8b]">
                        {results.message}
                    </div>

                    {results.ranking && results.ranking.length > 0 && (
                        <div className="rounded-[24px] border border-[#d7dfec] bg-[#fbfdff] p-6">
                            <h3 className="mb-4 text-2xl font-semibold text-[#22314f]">
                                Итоговое ранжирование
                            </h3>

                            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
                                {results.ranking.map((item, index) => (
                                    <div
                                        key={index}
                                        className="rounded-[20px] border border-[#d7dfec] bg-white p-5"
                                    >
                                        <div className="mb-2 text-base text-[#7a89a4]">
                                            Место {item.rank}
                                        </div>
                                        <div className="text-2xl font-bold text-[#17233c]">
                                            {item.name}
                                        </div>
                                        <div className="mt-4 space-y-1 text-lg text-[#51617e]">
                                            <p>Φ+ = {Number(item.phiPlus).toFixed(4)}</p>
                                            <p>Φ- = {Number(item.phiMinus).toFixed(4)}</p>
                                            <p>Φ = {Number(item.phi).toFixed(4)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {results.flows && results.flows.length > 0 && (
                        <FlowsTable flows={results.flows} />
                    )}

                    {results.aggregatedPreferenceMatrix && (
                        <MatrixPreview
                            title="Агрегированная матрица предпочтений"
                            alternatives={alternatives}
                            matrix={results.aggregatedPreferenceMatrix}
                        />
                    )}

                    {results.differencesByCriterion &&
                        results.differencesByCriterion.map((matrix, index) => (
                            <MatrixPreview
                                key={`diff-${index}`}
                                title={`Матрица разностей по критерию ${criteria[index]}`}
                                alternatives={alternatives}
                                matrix={matrix}
                            />
                        ))}

                    {results.preferencesByCriterion &&
                        results.preferencesByCriterion.map((matrix, index) => (
                            <MatrixPreview
                                key={`pref-${index}`}
                                title={`Матрица предпочтений по критерию ${criteria[index]}`}
                                alternatives={alternatives}
                                matrix={matrix}
                            />
                        ))}
                </div>
            )}
        </section>
    );
}