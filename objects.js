let person={
    name:"John",
    age:30,
    city:"New York", 
    'address'  :"123 Main St"   
}

console.log(person)//{ name: 'John', age: 30, city: 'New York', address: '123 Main St' }
console.log(person.name)//dot notation is used to access the property of an object
console.log(person['age'])//30
console.log(person['city'])//New York
console.log(person['address'])//brackets notation is used when the property name has spaces or special characters


person.country="USA"//adds a new property to the object
console.log(person)//{ name: 'John', age: 30, city: 'New York', address: '123 Main St', country: 'USA' }


console.log(Object.keys(person))//[ 'name', 'age', 'city', 'address', 'country' ]//returns an array of the object's property names
console.log(Object.values(person))//[ 'John', 30, 'New York', '123 Main St', 'USA' ]//returns an array of the object's property values 
console.log(Object.entries(person))//[ [ 'name', 'John' ], [ 'age', 30 ], [ 'city', 'New York' ], [ 'address', '123 Main St' ], [ 'country', 'USA' ] ]//returns an array of the object's key-value pairs             


function calculate_nssf(gross) {
    let nssf;  
    if (gross <= 18000) {
        nssf = gross * 0.06;
    }   
    else if (gross > 18000) {
        nssf = 1080;
    }
    return nssf;
}
 let nssf = calculate_nssf(gross_salary)
console.log(nssf)

function calculate_nhdf(gross) {
    let nhdf;   

}

let nhdf = calculate_nhdf(gross_salary) 
console.log(nhdf)

function calculate_taxable_income(gross, nssf, nhif, nhdf) {
    let taxable_income = gross - nssf - nhif - nhdf;
    return taxable_income;
}
let taxable_income = calculate_taxable_income(gross_salary, nssf, nhif, nhdf);
console.log(taxable_income);
