
// // let newbut=document.createElement("button");
// // newbut.innerText="click me";

// // newbut.style.color="white";
// // newbut.style.backgroundColor="red";

// // document.querySelector("body").prepend(newbut);

// // let para =document.querySelector("p");
// let btn1= document.querySelector("#btn1");
// // btn1.onclick=()=>{
// //     console.log("btn1 was clicked");
// //     let a=25;
// //     a++;
// //     console.log(a);
// // };
// // let div=document.querySelector("div");
// // div.onmouseover=( event)=>{
// //     console.log("you are having mouse over the div");
// //     div.style.backgroundColor="red";
// //     console.log(event);
// //     console.log(event.type);

// // }

// btn1.addEventListener("click",()=>{
//     console.log("button was clicked");

// });
// btn1.addEventListener("click",()=>{
//     console.log("button was clicked1");

// });btn1.addEventListener("click",()=>{
//     console.log("button was clicked2");

// });btn1.addEventListener("click",()=>{
//     console.log("button was clicked3");

// });btn1.addEventListener("click",()=>{
//     console.log("button was clicked4");

// });
// btn1.remov  

let modebtn=document.querySelector("#mode");

let currmode="light";

mode.addEventListener("click",()=>{
    if(currmode==="light"){
        currmode="dark";
        document.querySelector("body").style.background ="black";
    }
   else{
    currmode="light";
     document.querySelector("body").style.background ="blue";
   }
})