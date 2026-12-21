function isPrime(num) {
    if (num < 2) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

function getPrimeNumbers(n, p) {
    let arr = [];
    let num = n + 1;

    while (arr.length < p) {
        if (isPrime(num)) {
            arr.push(num);
        }

        num++;
    }

    return arr;
}

console.log(getPrimeNumbers(10, 5));