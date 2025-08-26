const readline = require('readline');

function fib(n) { 
    if (n == 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Type an integer from 2 to 45: ", (input) => {
    const num = parseInt(input);
    const phi = 1.618033988749895;

    if (num >= 2 && num <= 45) {
        console.log(`\nPhi ~ ${phi.toFixed(15)}\n`);
        for (let i = 2; i <= num; i++) {
            let ratio = fib(i) / fib(i - 1);
            let difference = Math.abs(ratio - phi);
            console.log(`Fib(${i}) / Fib(${i - 1}) ~ ${ratio.toFixed(15)} [+/- ${difference.toFixed(15)}]`);
        }
        console.log(`\nFib(${num}) = ${fib(num)}`);
        console.log(`Fib(${num - 1}) = ${fib(num - 1)}`);
    } else {
        console.log("Input is out of range");
    }

    rl.close();
});
