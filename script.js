const student = {  name: "Ivan",  age: 21,  skills: ["js", 'css'] }; 
const { name, age} = student;
const {skills:js, css}=student
function printStudent({name, age}) {
    console.log(`Student ${name}, age ${age}`);
    
}
printStudent(student)
function sumAndMultiply(...numbers){
    const sum = numbers.slice(1).reduce((acc, num) => (acc + num), 0)*numbers[0];
    return sum;
}
console.log(sumAndMultiply(2, 3, 4));
const arrayFirst = [4, 5, 6]
const arraySecond = [1, 2]
const arrayThird = [9, 10]
const arrayFourth = [3]
const arrayFiveth = [7, 8]
const spreadArray = [...arrayFirst, ...arraySecond, ...arrayThird, ...arrayFourth, ...arrayFiveth]
spreadArray.sort((a, b) => a - b);
console.log(spreadArray);