const first = 10;
const second = 5;

console.log(`Sum: ${first + second}`);
console.log(`Difference: ${first - second}`);
console.log(`Product: ${first * second}`);
console.log(`Quotient: ${first / second}`);
console.log(`Remainder: ${first % second}`);

const iterations = 10_000_000;
let total = 0;
const start = Date.now();

for (let i = 0; i < iterations; i++) {
    total += first + second;
    total += first - second;
    total += first * second;
    total += first / second;
}

const elapsedMilliseconds = Date.now() - start;
console.log(`Total: ${total}`);
console.log(`Elapsed milliseconds: ${elapsedMilliseconds}`);
