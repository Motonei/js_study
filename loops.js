for (let i=1; i<=20; i++) {
    console.log(i)//1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20

}
// output using a loop values from 200 to 100

for (let i=200; i>=100; i--) {
    console.log(i)//200,199,198,197,196,195,194,193,192,191,190,189,188,187,186,185,184,183,182,181,180,179,178,177,176,175,174,173,172,171,170,169,168,167,166,165,164,163,162,161,160,159,158,157,156,155,154,153,152,151,150,
    //149,148,147,146,145,144,143,142,141,140,139,138,137,136,135,134,133,132,131,130,129,128,127,126,125,124,123,122,121,120,              
}

//looping through arrays
let fruits = ["apple", "banana", "orange", "grape"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}   

let evenNumbers = [];   
for (let i = 0; i <=50; i++) {
    if (i % 2 == 0) {
        evenNumbers.push(i);
    }
}
console.log(evenNumbers);//[ 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50 ]


//nested for loop
for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= 5; j++) {
        console.log(i, j);
    }
}  //output
// 1 1
// 1 2 
// 1 3
// 1 4
// 1 5