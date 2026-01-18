// 1. heard way:  memory speach nei nah text gulake nie khele.

function palindrom(str) {
    let newStr = str.toLowerCase();
    let left = 0;
    let right = newStr.length - 1;

    while (left < right){

        if(newStr[left] !== newStr[right]){
            return false;
        }

        left++;
        right--;
    }

    return true;

}

console.log(palindrom("MADAM"));


// 2. easy way:  ----- memory space nei.

function isPalindrom (str){
    let text = str.toLowerCase();
    let flip = text.split('').reverse().join('');
    return text === flip;
}

console.log(isPalindrom("Hellow"))