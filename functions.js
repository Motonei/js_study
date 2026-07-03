 
let email = prompt("Enter email");

function verify_email(email) {
    let result;
    if (email.includes("@") && email.includes(".")) {
        result = "valid email";
    } else {
        result = "Invalid email";
    }
    return result;
}

let check_mail = verify_email(email);
console.log(check_mail);


let add = (a, b) => {
    return a + b;
}

let sum4 = add(12, 12);
console.log(sum4);

// Shorter arrow functions

let add2 = (a, b) => a + b;

let double = x => x * 2;