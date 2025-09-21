// sync  .............  step by step
// async ............. await

// async function greet(){
//     throw "404"; // throw is error
//     return "hello";
// }

// greet()
//     .then((result)=>
//     {
//         console.log("Promise success",result); //hello print
//     })
//      .catch((error)=>
//     {
//         console.log("Promise rejected",error); //error
//     })




    // --------------------------------------------------------------------



function getNum(){
    return new Promise((resolve,reject)=>{


        setTimeout(()=>{
            let num=Math.floor(Math.random()*10)+1;
            console.log(num);
            resolve();

        },1000);

    });
}


// async ---await 
    async function demo(){
        await getNum();
          await getNum();
            await getNum();
            
    }

    console.log(demo());


