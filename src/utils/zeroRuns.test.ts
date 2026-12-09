import { describe, expect, it } from "vitest";
import { ChartRow } from "./partialPeriod";
import { hideZeroRuns } from "./zeroRuns";

const series = (values: (number | null)[]) => values.map((a, i) => ({ date: `2026-01-0${i + 1}`, a }));
const values = (rows: ReturnType<typeof hideZeroRuns>) => rows.map((row) => row.a);

describe("hideZeroRuns", () => {
	it("hides zero runs but keeps the zeros bordering non-zero values", () => {
		expect(values(hideZeroRuns(series([0, 0, 0, 5, 3, 0, 0, 0])))).toEqual([null, null, 0, 5, 3, 0, null, null]);
	});

	it("keeps a lone non-zero day drawable", () => {
		expect(values(hideZeroRuns(series([0, 0, 4, 0, 0])))).toEqual([null, 0, 4, 0, null]);
	});

	it("hides an all-zero series entirely", () => {
		expect(values(hideZeroRuns(series([0, 0, 0])))).toEqual([null, null, null]);
	});

	it("leaves the date and series absent from a row untouched", () => {
		const rows: ChartRow[] = [{ date: "d1", a: 0 }, { date: "d2" }, { date: "d3", a: 0 }];
		expect(hideZeroRuns(rows)).toEqual([{ date: "d1", a: null }, { date: "d2" }, { date: "d3", a: null }]);
	});

	it("only touches the given keys", () => {
		const rows = [
			{ date: "d1", a: 0, b: 0 },
			{ date: "d2", a: 0, b: 0 },
		];
		expect(hideZeroRuns(rows, ["a"])).toEqual([
			{ date: "d1", a: null, b: 0 },
			{ date: "d2", a: null, b: 0 },
		]);
	});
});
