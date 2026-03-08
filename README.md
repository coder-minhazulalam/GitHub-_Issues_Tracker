1️⃣ What is the difference between var, let, and const?
Answer :
         var : It's functional scope . We can change its value anytime .
         Let : It's block scope but we can change its values.
         Const : It's block scope and we can't redeclare and change its values.

2️⃣ What is the spread operator (...)?
Answer : The spread operator expands elements of an array or object into individual items.
         let arr = [ 1 , 2, 3 , 4 , 5 ]
         console.log(...arr) ;

3️⃣ What is the difference between map(), filter(), and forEach()?
Answer : map () => Its operate an array and return with a new array .
         filter() => Its filter out all element under certain condition and return those elements.
         forEach() => It's take every element of an array and perform operation of this element .

4️⃣ What is an arrow function?
Answer : A short way to write a function in JS .
         const sum = (a,b) => a+b ;

5️⃣ What are template literals?
Answer : A way to write strings with variables easily using backticks (``).
         
         let name = "John";
         console.log(`${name} is an honest person.`)