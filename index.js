
// question no 1. 



// solution type 1.
function word(str) {
    
    let newText = "";

    for(let i = 0; i < str.length; i++){
        newText =   str[i] + newText;
    }

    return newText
}

console.log(word("hello"));


// solution type 2.
function matrix (str){

    return str.split('').reverse().join('');
}

console.log(matrix("world"));