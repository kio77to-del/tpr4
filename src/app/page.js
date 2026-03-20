"use client";

import { useState } from "react";
import SetupPanel from "../components/SetupPanel";
import AlternativesCriteriaEditor from "../components/AlternativesCriteriaEditor";
import DataMatrixTable from "../components/DataMatrixTable";
import CriteriaSettings from "../components/CriteriaSettings";
import ResultsPanel from "../components/ResultsPanel";
import FileActions from "../components/FileActions";
import { calculatePromethee } from "../lib/promethee";

function createDefaultCriterionSetting() {
  return {
    weight: 1,
    direction: "max",
    preferenceType: "usual",
    q: 0,
    p: 0,
    s: 1,
  };
}

export default function Home() {
  const [alternativesCount, setAlternativesCount] = useState(3);
  const [criteriaCount, setCriteriaCount] = useState(3);

  const [alternatives, setAlternatives] = useState(["A1", "A2", "A3"]);
  const [criteria, setCriteria] = useState(["K1", "K2", "K3"]);

  const [matrix, setMatrix] = useState([
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ]);

  const [criteriaSettings, setCriteriaSettings] = useState([
    createDefaultCriterionSetting(),
    createDefaultCriterionSetting(),
    createDefaultCriterionSetting(),
  ]);

  const [results, setResults] = useState(null);

  const buildData = () => {
    const newAlternatives = Array.from(
        { length: alternativesCount },
        (_, i) => `A${i + 1}`
    );

    const newCriteria = Array.from(
        { length: criteriaCount },
        (_, i) => `K${i + 1}`
    );

    const newMatrix = Array.from({ length: alternativesCount }, () =>
        Array.from({ length: criteriaCount }, () => 0)
    );

    const newCriteriaSettings = Array.from(
        { length: criteriaCount },
        createDefaultCriterionSetting
    );

    setAlternatives(newAlternatives);
    setCriteria(newCriteria);
    setMatrix(newMatrix);
    setCriteriaSettings(newCriteriaSettings);
    setResults(null);
  };

  const handleAlternativeNameChange = (index, value) => {
    const updated = [...alternatives];
    updated[index] = value;
    setAlternatives(updated);
  };

  const handleCriterionNameChange = (index, value) => {
    const updated = [...criteria];
    updated[index] = value;
    setCriteria(updated);
  };

  const handleMatrixChange = (rowIndex, colIndex, value) => {
    const updated = matrix.map((row) => [...row]);
    updated[rowIndex][colIndex] = Number(value);
    setMatrix(updated);
  };

  const handleCriteriaSettingChange = (index, field, value) => {
    const updated = [...criteriaSettings];
    updated[index] = {
      ...updated[index],
      [field]:
          field === "weight" || field === "q" || field === "p" || field === "s"
              ? Number(value)
              : value,
    };
    setCriteriaSettings(updated);
  };

  const handleCalculate = () => {
    try {
      const calculated = calculatePromethee({
        alternatives,
        criteria,
        matrix,
        criteriaSettings,
      });

      setResults(calculated);
    } catch (error) {
      setResults({
        ranking: [],
        message: error.message || "Ошибка при расчёте.",
      });
    }
  };

  const handleImport = (data) => {
    if (
        !data ||
        !Array.isArray(data.alternatives) ||
        !Array.isArray(data.criteria) ||
        !Array.isArray(data.matrix) ||
        !Array.isArray(data.criteriaSettings)
    ) {
      alert("Файл имеет неверную структуру.");
      return;
    }

    const importedAlternatives = data.alternatives.map((item, index) =>
        String(item || `A${index + 1}`)
    );

    const importedCriteria = data.criteria.map((item, index) =>
        String(item || `K${index + 1}`)
    );

    const rows = importedAlternatives.length;
    const cols = importedCriteria.length;

    if (rows < 2 || cols < 1) {
      alert("В файле недостаточно данных.");
      return;
    }

    const normalizedMatrix = Array.from({ length: rows }, (_, rowIndex) =>
        Array.from({ length: cols }, (_, colIndex) => {
          const value = data.matrix?.[rowIndex]?.[colIndex];
          return Number(value) || 0;
        })
    );

    const normalizedSettings = Array.from({ length: cols }, (_, index) => {
      const current = data.criteriaSettings?.[index] || {};

      return {
        weight: Number(current.weight) || 1,
        direction: current.direction === "min" ? "min" : "max",
        preferenceType: current.preferenceType || "usual",
        q: Number(current.q) || 0,
        p: Number(current.p) || 0,
        s: Number(current.s) || 1,
      };
    });

    setAlternativesCount(rows);
    setCriteriaCount(cols);
    setAlternatives(importedAlternatives);
    setCriteria(importedCriteria);
    setMatrix(normalizedMatrix);
    setCriteriaSettings(normalizedSettings);
    setResults(null);
  };

  return (
      <main className="min-h-screen px-6 py-8 md:px-10 lg:px-14">
        <div className="mx-auto max-w-7xl space-y-8">
          <section className="rounded-[34px] border border-[#d7dfec] bg-white/70 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur md:p-10">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#7485a4]">
              Лабораторная работа
            </p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight text-[#17233c] md:text-6xl">
              Метод PROMETHEE
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[#5e6f8f]">
              Система поддержки принятия решений для ранжирования альтернатив по
              нескольким критериям с пошаговым выводом результатов.
            </p>
          </section>

          <div className="grid gap-8 lg:grid-cols-[1fr_1.65fr]">
            <div className="space-y-8">
              <SetupPanel
                  alternativesCount={alternativesCount}
                  criteriaCount={criteriaCount}
                  setAlternativesCount={setAlternativesCount}
                  setCriteriaCount={setCriteriaCount}
                  onBuild={buildData}
              />

              <AlternativesCriteriaEditor
                  alternatives={alternatives}
                  criteria={criteria}
                  onAlternativeChange={handleAlternativeNameChange}
                  onCriterionChange={handleCriterionNameChange}
              />

              <CriteriaSettings
                  criteria={criteria}
                  settings={criteriaSettings}
                  onSettingChange={handleCriteriaSettingChange}
              />

              <div className="rounded-[30px] border border-[#d7dfec] bg-white/75 p-7 shadow-[0_12px_30px_rgba(28,45,94,0.08)] backdrop-blur">
                <button
                    onClick={handleCalculate}
                    className="w-full rounded-[20px] bg-[#0f1b3d] px-6 py-4 text-lg font-medium text-white shadow-[0_10px_24px_rgba(10,23,61,0.18)] transition hover:bg-[#1b2b5d]"
                >
                  Вычислить
                </button>
              </div>

              <FileActions
                  alternatives={alternatives}
                  criteria={criteria}
                  matrix={matrix}
                  criteriaSettings={criteriaSettings}
                  onImport={handleImport}
              />
            </div>

            <div className="space-y-8">
              <DataMatrixTable
                  alternatives={alternatives}
                  criteria={criteria}
                  matrix={matrix}
                  onMatrixChange={handleMatrixChange}
              />

              <ResultsPanel
                  results={results}
                  alternatives={alternatives}
                  criteria={criteria}
              />
            </div>
          </div>
        </div>
      </main>
  );
}