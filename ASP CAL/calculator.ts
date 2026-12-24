const fit: number = 10;
const secd: number = 5;

function add(first: number, second: number): number {
    return first + second;
}

console.log(`Sum: ${fit + secd}`);
console.log(`Difference: ${fit - secd}`);
console.log(`Product: ${fit * secd}`);
console.log(`Quotient: ${fit / secd}`);
console.log(`Remainder: ${fit % secd}`);
console.log(`10 / 3: ${10 / 3}`);
console.log(`10 / 0: ${10 / 0}`);
console.log(`Numeric add(10, 5): ${add(10, 5)}`);

const iterations: number = 10_000_000;
let total: number = 0;
const start: number = Date.now();

for (let i = 0; i < iterations; i++) {
    total += fit + secd;
    total += fit - secd;
    total += fit * secd;
    total += fit / secd;
}

const elapsedMilliseconds: number = Date.now() - start;
console.log(`Total: ${total}`);
console.log(`Elapsed milliseconds: ${elapsedMilliseconds}`);
