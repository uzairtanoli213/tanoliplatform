const first = 10;
const second = 5;

function add(first, second) {
    return first + second;
}

console.log(`Sum: ${first + second}`);
console.log(`Difference: ${first - second}`);
console.log(`Product: ${first * second}`);
console.log(`Quotient: ${first / second}`);
console.log(`Remainder: ${first % second}`);
console.log(`10 / 3: ${10 / 3}`);
console.log(`10 / 0: ${10 / 0}`);
console.log(`Numeric add(10, "5"): ${add(10, "5")}`);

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
