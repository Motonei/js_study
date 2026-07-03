 let arr=[12,45,67,89,90,"hello",true]
 console.log(arr)
 console.log(arr.at(-3))

 let subarr=arr.slice(1,5)
 console.log(subarr)

 arr.unshift("23,45,67,true")//adds the element at the beginning of the array
 console.log(arr)

 arr.push("34,34,56,false")//adds the element at the end of the array
 console.log(arr)

arr.pop()//removes the last element of the array
console.log(arr)

arr.shift()//removes the first element of the array
console.log(arr)


arr.splice(2,0,'green',)//removes the element at index 2 and adds 'green' at that index
console.log(arr)//[12, 45, 'green', 67, 89, 90, 'hello', true]

arr.splice(3,3,'blue','yellow')//removes the element at index 3 and adds 'blue' and 'yellow' at that index
console.log(arr)//[12, 45, 'green', 'blue', 'yellow', 90, 'hello', true]

arr.includes(90)//checks if the element 90 is present in the array or not
console.log(arr.includes(90))//true 

arr.reverse()//reverses the array
console.log(arr)//[true, 'hello', 90, 'yellow', 'blue', 'green', 45, 12]    

let new_array=[1,100,3,20,123]
console.log(new_array.sort())//sorts the array in ascending order  [1, 3, 20, 100, 123]

let new_array1=[1,100,3,20,123]
console.log(new_array1.sort((a,b)=>b-a))//sorts the array in descending order  [123, 100, 20, 3, 1]     

let my_arr = [23, 'Jane', 560, ['Lesson', 'Maths', {'currency' : 'KES'}], 987, 76, 'John']

my_arr[4] = Number(String(my_arr[4]).split('').reverse().join(''))

console.log(my_arr[4]) // 789

console.log(my_arr) // [23, 'Jane', 560, Array(3), 789, 76, 'John']