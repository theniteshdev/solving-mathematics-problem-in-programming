// #1 find the numbers by given ration and their sum OR diff
function findRationNums(r1, r2, val, sumORdiff = "sum" | "diff") {
    const answers = [];
    if (sumORdiff === "diff") {
        // checking the large number
        let smallerNum = Math.min(r1, r2);
        let largerNum = Math.max(r1, r2);
        console.log(`Larger number is: ${largerNum}`);
        let diffR1R2 = r2 - r1;
        console.log(`Difference between them: ${diffR1R2}`);
        let x = val / diffR1R2;

        answers[0] = r1 * x;
        answers[1] = r2 * x;

        return answers;
    }
    let sumR1R2 = r1 + r2;
    let x = val / sumR1R2;

    answers[0] = r1 * x;
    answers[1] = r2 * x;

    return answers;
};

const result = findRationNums(3, 7, 32, "diff");
console.log(result);
