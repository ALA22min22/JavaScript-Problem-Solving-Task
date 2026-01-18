
function PingPong (point){
    
    for (let i = 1; i <= point; i++){

        if(i % 3 === 0 && i % 5 === 0){
            console.log("PingPong")
        }
        else if(i % 5 === 0){
            console.log("Pong")
        }
        else if(i % 3 === 0){
            console.log("Ping")
        }
        else{
            console.log(i)
        }
    }
}

PingPong(20);