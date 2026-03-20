const preferenceOptions = [
    { value: "usual", label: "Обычная" },
    { value: "u-shape", label: "U-образная" },
    { value: "v-shape", label: "V-образная" },
    { value: "level", label: "Уровневая" },
    { value: "v-shape-indifference", label: "V-образная с безразличием" },
    { value: "gaussian", label: "Гауссова" },
];

export default function CriteriaSettings({
                                             criteria,
                                             settings,
                                             onSettingChange,
                                         }) {
    return (
        <section className="rounded-[30px] border border-[#d7dfec] bg-white/75 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.32em] text-[#7485a4]">
                Настройки метода
            </p>

            <h2 className="mb-6 text-3xl font-bold text-[#17233c]">
                Параметры критериев
            </h2>

            <div
                className="grid gap-5"
                style={{
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                }}
            >
                {criteria.map((criterion, index) => (
                    <div
                        key={index}
                        className="rounded-[24px] border border-[#d7dfec] bg-[#fbfdff] p-5"
                    >
                        <h3 className="mb-5 text-2xl font-semibold text-[#22314f]">
                            {criterion}
                        </h3>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="mb-2 block text-base text-[#60708c]">
                                        Вес
                                    </label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={settings[index].weight}
                                        onChange={(e) =>
                                            onSettingChange(index, "weight", e.target.value)
                                        }
                                        className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-base text-[#60708c]">
                                        Направление
                                    </label>
                                    <select
                                        value={settings[index].direction}
                                        onChange={(e) =>
                                            onSettingChange(index, "direction", e.target.value)
                                        }
                                        className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                                    >
                                        <option value="max">Максимум</option>
                                        <option value="min">Минимум</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-base text-[#60708c]">
                                    Функция предпочтения
                                </label>
                                <select
                                    value={settings[index].preferenceType}
                                    onChange={(e) =>
                                        onSettingChange(index, "preferenceType", e.target.value)
                                    }
                                    className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                                >
                                    {preferenceOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="mb-2 block text-base text-[#60708c]">
                                        q
                                    </label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={settings[index].q}
                                        onChange={(e) =>
                                            onSettingChange(index, "q", e.target.value)
                                        }
                                        className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-base text-[#60708c]">
                                        p
                                    </label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={settings[index].p}
                                        onChange={(e) =>
                                            onSettingChange(index, "p", e.target.value)
                                        }
                                        className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-base text-[#60708c]">
                                        s
                                    </label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={settings[index].s}
                                        onChange={(e) =>
                                            onSettingChange(index, "s", e.target.value)
                                        }
                                        className="h-14 w-full rounded-[18px] border border-[#d7dfec] bg-white px-4 text-lg text-[#17233c] outline-none transition focus:border-[#9aaacf]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}