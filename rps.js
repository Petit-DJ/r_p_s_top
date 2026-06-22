
function getCompChoice () {
    let c_choice = Math.floor(Math.random()*3) +1;
    let cc;
    // switch (c_choice){
    //     case 1:
    //         cc = "rock";
    //         break;
    //     case 2:
    //         cc = "paper";
    //         break;
    //     case 3:
    //         cc = "Scissors"
    //         break;
    // }
    return c_choice;
}

let final_choice = getCompChoice();

console.log(final_choice);


let n = prompt("how many rounds do you want to play?");





function getHumanChoice() {
    let input = prompt("What do you choose? (Rock/paper/scissor)");
    let i = input.toLowerCase();
    switch (i){
        case "rock":
            i = 1;
            break;
        case "paper":
            i = 2;
            break;
        case "scissors":
            i=3;
            break;
    }
    return i;

}

// let humanChoice = getHumanChoice();

// console.log(humanChoice);

let humanScore = 0;
let computerSore = 0;

function playRound(getHumanChoice
    , getCompChoice)  {
    let humanChoice = getHumanChoice();
    let final_choice = getCompChoice();
    if (humanChoice == null){
        console.log ("Ok, maybe next time.");
    }    
    else if (humanChoice == ""){
        console.log ("come on, don't be shy");
    }
    else if (humanChoice == 1 && final_choice == 1){
        console.log ("It's a tie!");
    }
    else if (humanChoice == 1 && final_choice == 2){
        console.log ("Ha ha ha I win")
        computerSore = computerSore+1;
    }
    else if (humanChoice == 1 && final_choice == 3){
        console.log ("Lucky chance, you win");
        humanScore = humanScore+1;
    }
    else if (humanChoice == 2 && final_choice == 1){
        console.log ("Lucky chance, you win");
        humanScore +=1;
    }
    else if (humanChoice == 2 && final_choice == 2){
        console.log ("It's a tie!");    }
    else if (humanChoice == 2 && final_choice == 3){
        console.log ("Ha ha ha I win")
        computerSore +=1;
    }
    else if (humanChoice == 3 && final_choice == 1){
        console.log ("Ha ha ha I win")
        computerSore +=1;
    }
    else if (humanChoice == 3 && final_choice == 2){
        console.log ("Lucky chance, you win");
        humanScore +=1;
    }
    else
    {
        console.log ("It's a tie!");
    }
    console.log("human score is " +humanScore);
    console.log("Computer score is " + computerSore);
    console.log("Human:", humanChoice);
    console.log("Computer:", final_choice);
    return 
    {
        humanScore,
        computerSore
    };
}


for (let i=1;i<=n;i++)
{
    let result = playRound(getHumanChoice, getCompChoice) 
// console.log(result)s

}