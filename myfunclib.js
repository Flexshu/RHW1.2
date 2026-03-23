import fs from "fs";

const text = fs.readFileSync("./numbers.txt", "utf-8");
const numbers = text.split("\n").map(el => Number(el));

export function sum(){
    let sum = 0;
    numbers.forEach(el => sum += el);
    return sum;
}

export const numberOfNumbers = numbers.length;

export function sumEven(){
    let sum = 0;
    numbers.forEach(el => {
        if (el % 2 === 0) {
            sum += el;
        }
    });
    return sum;
}