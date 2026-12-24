first = 10
second = 5

def add(first: int, second: int) -> int:
    return first + second

print(f"Sum: {first + second}")
print(f"Difference: {first - second}")
print(f"Product: {first * second}")
print(f"Quotient: {first / second:g}")
print(f"Remainder: {first % second}")
print(f"10 / 3: {10 / 3:.2f}")

try:
    print(f"10 / 0: {10 / 0}")
except ZeroDivisionError as error:
    print(f"10 / 0 error: {error}")

try:
    print(f"Numeric add(10, \"5\"): {add(10, '5')}")
except TypeError as error:
    print(f"Numeric add(10, \"5\") error: {error}")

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
