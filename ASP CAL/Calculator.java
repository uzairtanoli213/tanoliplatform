public class Calculator {
    public static int add(int first, int second) {
        return first + second;
    }

    public static void main(String[] args) {
        int first = 10;
        int second = 5;

        System.out.println("Numeric add(10, 5): " + add(10, 5));

        System.out.println("Sum: " + (first + second));
        System.out.println("Difference: " + (first - second));
        System.out.println("Product: " + (first * second));
        System.out.println("Quotient: " + (first / second));
        System.out.println("Remainder: " + (first % second));

        int ten = 10;
        int three = 3;
        int zero = 0;

        System.out.println("10 / 3 (integers): " + (ten / three));
        System.out.println("10 / 3 (decimal): " +
                String.format("%.2f", (double) ten / three));
        try {
            System.out.println("10 / 0: " + (ten / zero));
        } catch (ArithmeticException error) {
            System.out.println("10 / 0 error: " + error.getMessage());
        }

        int iterations = 10_000_000;
        long total = 0;
        long start = System.nanoTime();

        for (int i = 0; i < iterations; i++) {
            total += first + second;
            total += first - second;
            total += first * second;
            total += first / second;
        }

        long elapsedMilliseconds =
                (System.nanoTime() - start) / 1_000_000;
        System.out.println("Total: " + total);
        System.out.println("Elapsed milliseconds: " + elapsedMilliseconds);
    }
}
