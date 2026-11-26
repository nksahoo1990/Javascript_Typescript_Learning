function findLargest(numbers: number[]): number {
    if (numbers.length === 0) {
        throw new Error("Array cannot be empty");
    }

    let largest = numbers[0];

    for (const num of numbers) {
        if (num > largest) {
            largest = num;
        }
    }
    return largest;
}