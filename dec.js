function convertbase(value, fromBase, toBase) {
    const decimalValue = parseInt(value, fromBase);
    return decimalValue.toString(toBase);
}
console.log(convertbase('1010', 2, 10)); // Output: 10
console.log(convertbase('17', 10, 2)); // Output: 10001
console.log(convertbase('255', 10, 16)); // Output: FF