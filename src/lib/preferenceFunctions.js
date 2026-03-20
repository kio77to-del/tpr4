export function calculatePreferenceValue(d, type, params = {}) {
    const { q = 0, p = 0, s = 1 } = params;

    switch (type) {
        case "usual":
            return d <= 0 ? 0 : 1;

        case "u-shape":
            return d <= q ? 0 : 1;

        case "v-shape":
            if (d <= 0) return 0;
            if (d >= p) return 1;
            return d / p;

        case "level":
            if (d <= q) return 0;
            if (d <= p) return 0.5;
            return 1;

        case "v-shape-indifference":
            if (d <= q) return 0;
            if (d >= p) return 1;
            return (d - q) / (p - q);

        case "gaussian":
            if (d <= 0) return 0;
            return 1 - Math.exp(-(d * d) / (2 * s * s));

        default:
            return 0;
    }
}