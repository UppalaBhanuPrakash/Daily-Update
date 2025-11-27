const Url = 'http://localhost:3000/employees'

// fetch(Url).then(res=>{
//    return res.json()}
// )
// .then((data)=>{
//     console.log("Comments Data",data);
// }).catch(err=>{
//     console.log("Error:",err);
// })

// fetch(Url)
//   .then(res => res.json())
//   .then(data => console.log(data))
//   .catch(err => console.error(err));

// async function getdata(){
//    try{
//     const res=await fetch(Url);
//     const data=await res.json();
//     console.log(data);
//    }
//    catch(err){
//     console.log("Error:",err);
//    }
// }

// getdata();

// async function postdata(){
//     try{
//         const data={
//                title: "My First Post",
//       body: "This is created using fetch POST",
//       userId: 1
//         };
//         const res=await fetch(Url,{
//             method:"POST",
//             header:{
//                 "Content-Type":"application/json"
//             },
//             body:JSON.stringify(data)
//         });
//         const dat=await res.json();
//         console.log("Post Response Data",data);
//     }catch(err){
// console.log("Error",err);
//     }
// }
// postdata();
// const data = {
//       id:3,
//       name:"Bhanu",
//       email:'b@gmail.com'
// };
// fetch(Url, {
//     method: "POST",
//     headers: {
//         "Content-type": "application/json"
//     },
//     body: JSON.stringify(data)
// }).then(res => res.json())
//     .then(data => console.log(data))
//     .catch((err) => {
//         console.log(err);
//     })

async function putData(){
    try{ 
        const data={
            id:4,
            name:"Bhanu",
            email:'b@gmail.com'
        }
        const ID=3
        const res=await fetch(`Url/${ID}`,{
        method:"PUT",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify(data)
    });
      const jsonData=await res.json();
      console.log(jsonData)
}
catch(err){
    console.log("Error:",err);
    }
}
putData()