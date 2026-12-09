import { ChartRow } from "./partialPeriod";

const isZero = (value: ChartRow[string] | undefined) => value == null || Number(value) === 0;

/**
 * Nulls a series' zero values so recharts draws nothing there (no line, no fill, no
 * tooltip entry), stacked areas included. A zero next to a non-zero value is kept: it
 * anchors the line's rise from the baseline, and lets a lone non-zero day still render.
 */
export const hideZeroRuns = (rows: ChartRow[], keys?: Iterable<string>): ChartRow[] => {
	const seriesKeys = keys
		? [...keys]
		: [...new Set(rows.flatMap((row) => Object.keys(row)))].filter((key) => key !== "date");

	return rows.map((row, index) => {
		const out: ChartRow = { ...row };
		for (const key of seriesKeys) {
			if (!(key in row) || !isZero(row[key])) continue;
			if (isZero(rows[index - 1]?.[key]) && isZero(rows[index + 1]?.[key])) out[key] = null;
		}
		return out;
	});
};
