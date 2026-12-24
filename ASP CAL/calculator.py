first = 10
second = 5

print(f"Sum: {first + second}")
print(f"Difference: {first - second}")
print(f"Product: {first * second}")
print(f"Quotient: {first / second:g}")
print(f"Remainder: {first % second}")

import time

iterations = 10_000_000
total = 0
start = time.perf_counter()

for _ in range(iterations):
    total += first + second
    total += first - second
    total += first * second
    total += first / second

elapsed_milliseconds = (time.perf_counter() - start) * 1000
print(f"Total: {int(total)}")
print(f"Elapsed milliseconds: {elapsed_milliseconds:.3f}")
