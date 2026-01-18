function Factorial (num) {
    let FectoResult = 1;

    for(let i = num; i >= 1; i--){
        FectoResult = FectoResult * i
    }
    return FectoResult;
}

console.log(Factorial(5));