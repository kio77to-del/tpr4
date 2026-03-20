import { calculatePreferenceValue } from "./preferenceFunctions";

function getDifference(aValue, bValue, direction) {
    if (direction === "min") {
        return bValue - aValue;
    }

    return aValue - bValue;
}

function roundValue(value) {
    return Number(value.toFixed(6));
}

export function calculatePromethee({
                                       alternatives,
                                       criteria,
                                       matrix,
                                       criteriaSettings,
                                   }) {
    const n = alternatives.length;
    const m = criteria.length;

    if (n < 2 || m < 1) {
        throw new Error("Недостаточно данных для расчёта.");
    }

    const weights = criteriaSettings.map((item) => Number(item.weight) || 0);
    const weightsSum = weights.reduce((sum, value) => sum + value, 0);

    if (weightsSum === 0) {
        throw new Error("Сумма весов критериев не должна быть равна нулю.");
    }

    const differencesByCriterion = [];
    const preferencesByCriterion = [];

    for (let k = 0; k < m; k += 1) {
        const diffMatrix = Array.from({ length: n }, () => Array(n).fill(0));
        const prefMatrix = Array.from({ length: n }, () => Array(n).fill(0));

        for (let i = 0; i < n; i += 1) {
            for (let j = 0; j < n; j += 1) {
                if (i === j) {
                    diffMatrix[i][j] = 0;
                    prefMatrix[i][j] = 0;
                    continue;
                }

                const aValue = Number(matrix[i][k]) || 0;
                const bValue = Number(matrix[j][k]) || 0;

                const d = getDifference(
                    aValue,
                    bValue,
                    criteriaSettings[k].direction
                );

                const preference = calculatePreferenceValue(
                    d,
                    criteriaSettings[k].preferenceType,
                    {
                        q: Number(criteriaSettings[k].q) || 0,
                        p: Number(criteriaSettings[k].p) || 0,
                        s: Number(criteriaSettings[k].s) || 1,
                    }
                );

                diffMatrix[i][j] = roundValue(d);
                prefMatrix[i][j] = roundValue(preference);
            }
        }

        differencesByCriterion.push(diffMatrix);
        preferencesByCriterion.push(prefMatrix);
    }

    const aggregatedPreferenceMatrix = Array.from({ length: n }, () =>
        Array(n).fill(0)
    );

    for (let i = 0; i < n; i += 1) {
        for (let j = 0; j < n; j += 1) {
            if (i === j) {
                aggregatedPreferenceMatrix[i][j] = 0;
                continue;
            }

            let sum = 0;

            for (let k = 0; k < m; k += 1) {
                sum += weights[k] * preferencesByCriterion[k][i][j];
            }

            aggregatedPreferenceMatrix[i][j] = roundValue(sum / weightsSum);
        }
    }

    const denominator = n - 1;
    const flows = [];

    for (let i = 0; i < n; i += 1) {
        let phiPlusSum = 0;
        let phiMinusSum = 0;

        for (let j = 0; j < n; j += 1) {
            if (i === j) continue;

            phiPlusSum += aggregatedPreferenceMatrix[i][j];
            phiMinusSum += aggregatedPreferenceMatrix[j][i];
        }

        const phiPlus = denominator > 0 ? phiPlusSum / denominator : 0;
        const phiMinus = denominator > 0 ? phiMinusSum / denominator : 0;
        const phi = phiPlus - phiMinus;

        flows.push({
            name: alternatives[i],
            phiPlus: roundValue(phiPlus),
            phiMinus: roundValue(phiMinus),
            phi: roundValue(phi),
        });
    }

    const ranking = [...flows]
        .sort((a, b) => b.phi - a.phi)
        .map((item, index) => ({
            ...item,
            rank: index + 1,
        }));

    return {
        differencesByCriterion,
        preferencesByCriterion,
        aggregatedPreferenceMatrix,
        flows,
        ranking,
        message: "Расчёт PROMETHEE выполнен успешно.",
    };
}