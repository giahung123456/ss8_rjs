function findFirst<T>(arr: T[], predicate: (item: T) => boolean): T | undefined {
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}

const numbers: number[] = [1, 3, 5, 8, 11];
const isEven = (n: number) => n % 2 === 0;
const firstEven = findFirst<number>(numbers, isEven);

console.log(firstEven);
