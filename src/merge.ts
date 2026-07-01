export function merge(collection1: number[], collection2: number[], collection3: number[]): number[] {
    const reversed2 = [...collection2].reverse();

    const firstMerge = mergeTwoSortedArrays(collection1, reversed2);

    return mergeTwoSortedArrays(firstMerge, collection3);
}

function mergeTwoSortedArrays(a: number[], b: number[]): number[] {
    let i = 0;
    let j = 0;

    const result: number[] = [];

    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result.push(a[i]);
            i++;
        } else {
            result.push(b[j]);
            j++;
        }
    }

    while (i < a.length) {
        result.push(a[i]);
        i++;
    }

    while (j < b.length) {
        result.push(b[j]);
        j++;
    }

    return result;
}
