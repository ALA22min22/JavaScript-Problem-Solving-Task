
// 1. loop with functional way:

function removeDuplicate (arr){

    let filtered = [];

    for (let i = 0 ; i < arr.length; i++){
        let mainItem = arr[i];

        if(!filtered.includes(mainItem)){
            filtered.push(mainItem);
        }
    }

    return filtered;
}

console.log(removeDuplicate([1, 2, 2, 3, 4, 4]));

// 2. pro and morder JS(ES6) way:

function morderRemoveDuplicates (arr){

    return [...new Set(arr)]   // Set Do not alowes duplicates.
}

console.log(morderRemoveDuplicates([1, 3, 5, 3, 5, 5]))