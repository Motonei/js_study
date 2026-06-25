 let x=prompt("Enter a number")
    if(x>0){
        console.log("The number is positive")
    }
 let age=18
    if(age>=18){
        console.log("You are eligible to vote")
    }else{
        console.log("You are not eligible to vote")
    }

    let marks=75
    if(marks>=90){
        console.log("A+")
    }else if(marks>=80){
        console.log("A")
    }else if(marks>=70){
        console.log("B+")
    }else if(marks>=60){
        console.log("B")
    }else if(marks>=50){
        console.log("C")
    }else{
        console.log("Fail")
    }
 let num1=prompt("Enter a number1")
 let num2=prompt("Enter a number2")
 let num3=prompt("Enter a number3")

 if(num1>num2 && num1>num3){
    console.log("num1 is the largest")
 }
        else if(num2>num1 && num2>num3){   
    console.log("num2 is the largest")
         }
    else{
        console.log("num3   is the largest")
    }

    let even=x%2==0?console.log("The number is even"):console.log("The number is odd")

    let age=18
    let eligible=age>=18?true:false
    if(eligible){
        console.log("You are eligible to vote")
    }else{
        console.log("You are not eligible to vote")
    }