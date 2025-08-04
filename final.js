/* Problem -01 (divide  the asset)*/
// Code start
var area=60;

    area=area/2;{
    console.log(area)
}

/**Probles -02 (Laptop or Cycle)*/
var money=31000;
if(money>=25000){
    console.log("Laptop")
}
else if(money>=10000 && money<25000){
    console.log("Cycle")

}
else{
    console.log("Chocolate")
}

/** Problem 03 - (Medicine planner) */
var lastDay = 11;

for(i=1; i<=lastDay; i++)

if(i%3===1){
    console.log(i,"- rest")
}
else if(i%3===2){
    console.log(i,"- rest")
}
else{
    console.log(i,"- medicine")
}
/** Problem 05 - (Email Generator) */
var student ={
    name: "hashem",
    roll: 90204,
    department: "cse",

}
console.log(student.name+student.roll+'.'+student.department+'@ph.ac.bd')

/** Problem 06 - (current Salary) */
var startingSalary=15000;

var experience=3;

currentSalary=startingSalary*((1+0.05)**experience);{
console.log(currentSalary.toFixed(2));
    }

