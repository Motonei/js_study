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


