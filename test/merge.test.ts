import { merge } from "../src/merge";

describe("Merge Three Sorted Arrays", () => {
    test("Normal case", () => {
        expect(
            merge([1, 4, 7], [8, 5, 2], [3, 6, 9])
        ).toEqual(
            [1, 2, 3, 4, 5, 6, 7, 8, 9]
        );
    });

    test("Single element", () => {
        expect(
            merge([1], [2], [3])
        ).toEqual(
            [1, 2, 3]
        );

    });

    test("Empty arrays", () => {
        expect(
            merge([], [], [])
        ).toEqual([]);
    });

    test("One array", () => {
        expect(
            merge([], [3, 2, 1], [])
        ).toEqual(
            [1, 2, 3]
        );
    });

    test("Two array", () => {
        expect(
            merge([5, 8, 9], [], [1, 3, 7])
        ).toEqual(
            [1, 3, 5, 7, 8, 9]
        );
    });

    test("Duplicate values", () => {
        expect(
            merge([1, 2, 2], [4, 2], [2, 3])
        ).toEqual(
            [1, 2, 2, 2, 2, 3, 4]
        );
    });

    test("Negative numbers", () => {
        expect(
            merge([-10, -5], [2, -1, -3], [-4, 5])
        ).toEqual(
            [-10, -5, -4, -3, -1, 2, 5]
        );
    });

    test("Different lengths", () => {
        expect(
            merge(
                [1],
                [9, 8, 7, 6],
                [2, 3, 4, 5, 10]
            )
        ).toEqual(
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        );
    });
});
