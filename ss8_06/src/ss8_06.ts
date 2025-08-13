function findElement<T>(arr: T[], value: T): T | undefined {
    for (const item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}

const numbers = [10, 20, 30, 40];
const result1 = findElement<number>(numbers, 30);
console.log(result1);

const names = ["Alice", "Bob", "Charlie"];
const result2 = findElement<string>(names, "David");
console.log(result2); 
