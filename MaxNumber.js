// 1. Looping system:

function findMax (arr){
    let max = arr[0];

    for (let i = 1; i < arr.length; i++ ){

        if(arr[i] > max ){
            max = arr[i];
        }
    }

    return max;
}

console.log(findMax([5, 1, 9, 3]));


// 2. morden and simple system:

function mordenFindMax (arr){

    return Math.max(...arr);
}

console.log(mordenFindMax([5, 1, 9, 3]))

