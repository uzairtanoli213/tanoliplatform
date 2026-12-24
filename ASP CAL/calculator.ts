const fit: number = 10;
const secd: number = 5;

console.log(`Sum: ${fit + secd}`);
console.log(`Difference: ${fit - secd}`);
console.log(`Product: ${fit * secd}`);
console.log(`Quotient: ${fit / secd}`);
console.log(`Remainder: ${fit % secd}`);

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
