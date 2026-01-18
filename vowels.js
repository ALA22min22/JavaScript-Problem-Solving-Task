
function vowel (str){
    let count = 0;

    const  vowels = "aeiou";

    let lowStr = str.toLowerCase();

    for (let i = 0; i< lowStr.length; i++){
        let checkText = lowStr[i];

        if(vowels.includes(checkText)){
            count = count + 1;
        }
    }

    return count;

}

console.log(vowel("programming"))