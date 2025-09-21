// // sync  .............  step by step
// // async ............. await




// // async function greet(){
// //     throw "404"; // throw is error
// //     return "hello";
// // }

// // greet()
// //     .then((result)=>
// //     {
// //         console.log("Promise success",result); //hello print
// //     })
// //      .catch((error)=>
// //     {
// //         console.log("Promise rejected",error); //error
// //     })




//     // --------------------------------------------------------------------



// function getNum(){
//     return new Promise((resolve,reject)=>{


//         setTimeout(()=>{
//             let num=Math.floor(Math.random()*10)+1;
//             console.log(num);
//             resolve();

//         },1000);

//     });
// }


// // async ---await 
//     async function demo(){
//         await getNum();
//           await getNum();
//             await getNum();
            
//     }

//     console.log(demo());



//     // JSON(javascript object notation)
//     // AJAX(async javascript and xml) 


//     // get post delete--------  https........






// API 
let url="https://catfact.ninja/fact";
// fetch(url)
// .then((res)=>{
//     console.log(res);
//      return res.json();

// })
// .then((data)=>{
//     console.log(data.fact);
     

// })



// .catch((err)=>{
//     console.log(err);
// })
async function get(){
    try{
let res=await fetch(url);
let data=await res.json();
console.log(data.fact);
    }
    catch(e){
        console.log(e);
    }
}
console.log(get());





