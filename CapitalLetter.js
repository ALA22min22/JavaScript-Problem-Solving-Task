// 1. that is functional and more logical

function capital (text) {
    const reDesign = text.toLowerCase();

    let finalUpperCase = "";

    for(let i = 0 ; i < reDesign.length; i++ ){
        let mainItem = reDesign[i];

        let capUp = mainItem.toUpperCase();

        finalUpperCase = finalUpperCase + capUp;
    }

    return finalUpperCase;
}

console.log(capital("hello world"));

