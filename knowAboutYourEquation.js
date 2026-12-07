// This Version of programme is able to solve ******LINEAR EQUATION IN ONE VARIABLES******

/*
1. First change: first time i have write some basics for this programme
2. Future change: later i have planned to make it more perfect.
*/

const equation = "34+12+55r=0"; // this message we will get from user, but i will implement this later
let answer;

// extracting terms, expression, LHS and RHS
const regenerateEquation = equation.split("=");
// console.log("LHS: ", regenerateEquation[0]);
const allTerms = regenerateEquation[0].split(/[+,\-]/);
const whichTypeOfEquation = "";

const temp = [];
allTerms.forEach((term, i) => {
    // console.log(i+1, "Term: ", term);
    if (term.match(/[a-zA-Z]/g)) {
        temp.push(
            term.split("")[term.split("").length - 1]);
    }
})
const temp2 = [... new Set([...temp])]
// console.log(`The given equation ${temp2.length} Variable${temp2.length === 1 ? "" : "s"}.`)
// console.log("All Terms are: ", allTerms);

// **********************************//
// Now from here i will try to solve the equation
// analyzing the equation and create proper tree structure of terms
const infoTree = {};

function infoTreeGenerator(infoObj={
    termType: "constant" | null
}) {
    try {
        infoTree.push(infoObj);
        console.log("Info Tree Generated Successfully 💡");
    } catch (error) {
        console.log("Info Tree Not Generated!! 🪛");
        console.error(Error);
    }
};

function sumOfLikeTerms(terms){
    let sum = 0;
    const temp = terms[0].toString().split("");;
    const variableName = temp[temp.length-1];
    terms.forEach((term)=>{
        sum += parseInt(term);
    });
    return `${sum}${variableName}`;
};

function differenceOfLikeTerms(term1, term2){
   return term1 > term2 ? term1 - term2 : term2 - term1;
}

const formattedLHSExpression = regenerateEquation[0].split("").map((val)=>{
    if(val === ("+" || "-" )){
        return ` ${val}`
    };
    return val;
}).join("");

formattedLHSExpression.split(" ").forEach((term, termIndex)=>{
    console.log(term);
    temp2.forEach((vari)=>{
        if(term.includes(vari)){
            if(termIndex == 0) infoTree.vari = {
                terms : []
            };
        }
    })
})

console.log(infoTree)

// console.log(formattedLHSExpression);
// console.log(sumOfLikeTerms(["45k", "895k"]));
