export default function FileActions({
                                        alternatives,
                                        criteria,
                                        matrix,
                                        criteriaSettings,
                                        onImport,
                                    }) {
    const handleExport = () => {
        const data = {
            alternatives,
            criteria,
            matrix,
            criteriaSettings,
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], {
            type: "application/json",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "promethee-data.json";
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleImportFile = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        try {
            const text = await file.text();
            const parsed = JSON.parse(text);

            onImport(parsed);
        } catch (error) {
            alert("Не удалось загрузить JSON-файл.");
        } finally {
            event.target.value = "";
        }
    };

    return (
        <section className="rounded-[30px] border border-[#d7dfec] bg-white/75 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur">
            <h2 className="mb-5 text-3xl font-bold text-[#17233c]">Действия</h2>

            <div className="flex flex-wrap gap-4">
                <button
                    onClick={handleExport}
                    className="rounded-[20px] bg-[#0f1b3d] px-8 py-4 text-lg font-medium text-white shadow-[0_10px_24px_rgba(10,23,61,0.18)] transition hover:bg-[#1b2b5d]"
                >
                    Экспорт JSON
                </button>

                <label className="cursor-pointer rounded-[20px] border border-[#cfd8e8] bg-white px-8 py-4 text-lg font-medium text-[#22314f] transition hover:bg-[#f7faff]">
                    Импорт JSON
                    <input
                        type="file"
                        accept=".json,application/json"
                        className="hidden"
                        onChange={handleImportFile}
                    />
                </label>
            </div>

            <p className="mt-5 max-w-md text-lg leading-8 text-[#6b7b97]">
                Можно сохранить расчёт в файл и позже загрузить его обратно.
            </p>
        </section>
    );
}