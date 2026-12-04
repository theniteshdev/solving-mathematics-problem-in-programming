/*
1. First change: first time i have write some basics for this programme
2. Future change: later i have planned to make it more perfect.
*/

const equation = "34+12-6x+55r=0"; // this message we will get from user, but i will implement this later
let answer;

// extracting terms, expression, LHS and RHS
const regenerateEquation = equation.split("=");
console.log("LHS: ",regenerateEquation[0]);
const allTerms = regenerateEquation[0].split(/[+,\-]/);
const whichTypeOfEquation = "";

const temp = [];
allTerms.forEach((term, i)=>{
    // console.log(i+1, "Term: ", term);
    if(term.match(/[a-zA-Z]/g)){
        temp.push(
            term.split("")[term.split("").length-1]);
    }
})
const temp2 = [... new Set([... temp])]
console.log(`The given equation ${temp2.length} Variable${temp2.length === 1 ? "" : "s"}.`)
console.log("All Terms are: ", allTerms);
