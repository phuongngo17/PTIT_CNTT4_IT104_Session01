function check(number) {
    if (!Number.isInteger(number)) {
        return `${number} is not a number`;
    }
    if (number % 2 == 0) {
        return `${number} is even`;
    } else {
        return `${number} is odd`;
    }
}
console.log(check("a"));
console.log(check(10));
console.log(check(7));


