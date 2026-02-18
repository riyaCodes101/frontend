// let a= 2;
// let b= 4;
// let sum = a+b;
// console.log("sum:", sum);

//2.  wap to check the no is even or 

// let a=8;
// if( a%2==0 )
// {
//     console.log("even");
// }
// else{
//     console.log("odd");
// }


//3. wap to find a largest no among 3 no.

// let a=2;
// let b=4;
// let c=6;
// if(a>b && a>c)
// {
//     console.log("a is largest no");
// }
// else if(b>a && b>c)
// {
//     console.log(" b is largest no");
// }
// else (c>a && c>b)
// {
//     console.log("c is largest no");
// }

// 4. print numbers from 1 to 10 using loop.
// let a=1;
// for(a=1; a<= 10; a++)
// {
//     console.log(a++);
// }

//  6. wap to reverse a string in js. 
//  let a="RIYA";
//  let rev= a.split('').reverse(a).join('');
//  {
//     console.log(rev);
//  }

// 7.wap to check if the string is a palindrome

// let a="madam";
// let reversestr=a.split("").reverse(a).join("");
// if(a===reversestr)
// {
//     console.log("palindrome no");
// }
// else{
//     console.log("not a palidrome no");
// }

// factorial of 2 No
// let a=5;
// let b=1;
// let fact1= 1;
// let fact2= 1;
// for (let i=1; i<=a; i++)
// {
//     fact1*=i;
// }
// for (let i=1; i<=b; i++)
// {
//     fact2*=i;
// }
// console.log(fact1);
// console.log(fact2);

// functions question

// 9. write a function to add 3 No .
// function add(a,b,c){
//     return a+b+c;
// }
// console.log(add(45,67,87));

// 10. write a function to return the square of a no.
// function square(a)
// {
//     return a*a;
// }
// console.log(square(5));

// 11. write a function that greets a user by name 
// function greets(name)
// {
//     return "hii ," +name+ '?'
// }
// console.log(greets("riya"));

// 12. write a fuction to check if the no is positive 
// function ispositive(a)
// {
//     return a>0;
// }
// console.log(ispositive(7));

// 13. write a fuction to return the largest of two no.
// function max(a,b)
// {
//     return (a>b) ? a:b;
// }
// console.log(max(12,7));

// 14. largest of 3 No
// function max(a,b,c)
// {
//     return Math.max(a,b,c)
// }
// let largest=max(12,5,7);
// console.log(largest);

// function max(a,b,c)
// {
//     return (a>b) ? ((a>c)?a:c):((b>c)?b:c);
// }
// let result=max(6,9,12)
// console.log(result);

// Event handling
// 15. print a msg when a button is clicked 
// function showMessage()
// {
//     console.log("Button was clicked!");
// }
// document.addEventListener("DOMContentLoaded", function () {
//   const btn = document.getElementById("clickBtn");

//   btn.addEventListener("click", function () {
//     console.log("Button was clicked!");
//   });
// });


// sir
// document.getElementById("clickbtn").addEventListener("click",function(){
//   document.getElementById("Boss").textContent= "Hiii"
// });


// 16. change the text on button when clicked
// document.getElementById("clickbtn").onclick =function() {
//   this.textContent= "Hello!";
// };
// 17. print the value of an input field when a button is clicked
// document.getElementById("clickbtn").onclick = function(){ 
//   let val = document.getElementById("inp").value ;
//   console.log(val);
// }


// 18. change the background color of a div on mouse over
// 19. give a alert msg when  a form is submitted.

// 20. form validation(client sides)
// a.  wap to check an input is empty.
// function CheckEmpty() 
// {
//   const value = document.getElementById("input1").value;
//   if(value.trim()===""){
//     alert("input is empty!");
//    } else{
//       alert("input is not empty.")
//     }
  document.getElementById("btn").addEventListener('click', function(){
    const input = document.getElementById("inp").value ;
    if(!input.trim()){
      alert("input is empty");
    }
    else{
      alert("input is not empty");
    }
  });

// b.  wap to check if input length is atleast 3 character
 document.getElementById("btn").addEventListener('click', function(){
    const input = document.getElementById("input2").value ;
    if(!input.trim()){
      alert("input is empty");
    }
    else{
      alert("input is not empty");
    }
  });
function checkLength(){
  const value = document.getElementById("input2").value;
  if(value.length<3){
    alert("Input must be atleast 3 characters long!");
  }
}
// c.  wap to validate if input contains only letter
document.getElementById("btn").onclick = function () {
    if (!document.getElementById("inp").checked)
    {
        document.getElementById("msg").textContent = "field required";
    }

    else {
        document.getElementById("msg").textContent = "";
        alert("thank u");
    }
};
// d.  wap to check weather input has both 
// eg:- upper case or lower case
function hasBothCases(str) {
  const hasUpper = /[A-Z]/.test(str);
  const hasLower = /[a-z]/.test(str);
  
  if (hasUpper && hasLower) {
    console.log("Input has both uppercase and lowercase letters.");
  } else {
    console.log("Input does not have both cases.");
  }
}

// e.  wap to make sure a checkbox is checked before submitting.