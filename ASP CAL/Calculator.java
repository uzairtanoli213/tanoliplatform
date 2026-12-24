public class Calculator {
    public static void main(String[] args) {
        int first = 10;
        int second = 5;

        System.out.println("Sum: " + (first + second));
        System.out.println("Difference: " + (first - second));
        System.out.println("Product: " + (first * second));
        System.out.println("Quotient: " + (first / second));
        System.out.println("Remainder: " + (first % second));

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
