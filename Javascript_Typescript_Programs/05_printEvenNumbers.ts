function getEvenNumber(numbers: number[]): void {
    const evenNumbers = numbers.filter((num) => num % 2 === 0);
    console.log(evenNumbers);
}

const result = getEvenNumber([2.56, 7, 8]);