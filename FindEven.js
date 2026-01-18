
// 1. 
function FindEvenNumber (arr){

    let even = [];

    for (let i = 0 ; i < arr.length; i++ ){
        let mainItem = arr[i];

        if(mainItem % 2 === 0){
            even.push(mainItem);
        }
    }

    return even;
}

console.log(FindEvenNumber([1, 2, 3, 4, 5, 6]))

// 2. filter

function mordenFilter (arr){

    return arr.filter(num => num % 2 === 0);
}

console.log(mordenFilter([1, 2, 3, 4, 5, 6]))