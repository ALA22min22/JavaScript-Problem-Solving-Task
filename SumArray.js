
// 1. functional method with loop:

function sumArray (arr){
    let found = 0;

    for(let i = 0; i < arr.length; i++){
        let mainItem = arr[i];

        found = found + mainItem;
    }

    return found;
}

console.log(sumArray([1, 2, 3, 4]));

// 2. reduce method (morden ES6):

function mordenReduceMethod (arr){
    // acc = acumulator -> buscet.
    //curr = current value -> based on index item.
    let morden = arr.reduce((acc, curr) => acc + curr, 0);
    return morden;
}

console.log(mordenReduceMethod([1, 2, 3, 4]))
