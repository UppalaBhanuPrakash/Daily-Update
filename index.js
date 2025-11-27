// // console.log("Hello");

// // let a = 10;
// // a += 5;   


// // let age = 20;
// // if (age >= 18) {
// //   console.log("Adult");
// // } else {
// //   console.log("Minor");
// // }


// // let day = 2;
// // switch (day) {
// //   case 1: console.log("Mon"); break;
// //   case 2: console.log("Tue"); break;
// //   default: console.log("Other");
// // }

// // for (let val of [1,2,3]) {
// //   console.log(val);
// // }


// // let obj = {a:1, b:2};
// // for (let key in obj) {
// //   console.log(key, obj[key]);
// // }


// // function greet(name) {
// //   return "Hello " + name;
// // }

// // console.log(greet('ravi'));


// // const gret = (name) => "Hi " + name;

// // console.log(gret('bhanu'))


// // let geet = function(name) {
// //   return "Hey " + name;
// // };

// // console.log(geet("Raju"));



// // //IIFE immediate invoke function effective.THIS function is runned without any calling required.We can Write 
// // //code that we always wants to run
// // (function() {
// //   console.log("Run immediately");
// // })();


// // let arr = [10, 20, 30];

      


// // console.log(arr.push(40));
// // console.log(arr.slice(1, 3))
// // console.log(arr)
// // console.log(arr.splice(1, 1));
// // console.log(arr)
// // console.log(arr.push(50));
// // console.log(arr.push(60));
// // console.log(arr)
// // console.log(arr.splice(1,2,12))
// // console.log(arr)
// // console.log(arr.splice(1,2,1,3,5))
// // console.log(arr)

// // console.log(arr.splice(3))
// // console.log(arr)


// // name='bhanu'
// // console.log(`hi I am ${name}`)





// // function outerFunction() {
// //   let counter = 0;

// //   return function innerFunction() {
// //     counter++;
// //     console.log(`Counter: ${counter}`);
// //   };
// // }

// // const count = outerFunction();

// // count(); 
// // count(); 
// // count(); 

// // let a=10;
// // var a=20;


// // users ={
// //     students:['bhanu','Ravi'],
// //     id:[1,2],
// //     marks:[90,99]
// // }
// // for(let user in users){
// //     for(let i=0;i<users[user].length;i++){
// //        console.log(users[user][i])
// //     }
// // }
// // users.students.forEach(ele => {
// //     console.log(ele);
// // });

// // for(let key in users){
// //     console.log(key);
// //     setTimeout(()=>{
// //        console.log(users[key]);
// //     },1000);
// //     setTimeout(()=>{
// //         users[key].forEach(ele => {
// //             console.log(ele);
// //         });
// //     },1000)
// // }

// // for(let key in users){
// //     console.log(key);
// //     setTimeout(()=>{
// //        console.log(users[key]);
// //         setTimeout(()=>{
// //         users[key].forEach(ele => {
// //             console.log(ele);
// //         });
// //     },1000)
// //     },1000);
   
// //  }
// // for (let key in users) {
// //   console.log(key);          
// //   console.log(users[key]);   

// //   users[key].forEach(item => {
// //     console.log(item);        
// //   });
// // }

// // Object.entries(users).forEach(([key, value]) => {
// //   console.log(key, value);
// // });

// // Object.entries(users).forEach((ele)=>{
// //     console.log(ele[0],ele[1]);
// // })

// // for(let i=0;i<users.length;i++){
// //     console.log(users[i]);
// // }// Loop never runs bcz users.length will be undefine

// // for (let i = 0; i < users.students.length; i++) {
// //   console.log(users.students[i], users.id[i]);
// // }


// // for(let user of users.students){
// //     console.log(user);
// // }

// // for(let user in users){
// //     console.log(user);
// // }

// // const users={
// //     name:["bhanu","prakash"],
// //     id:1,
// //     address:{
// //         city:"karimnagar",
// //         state:"Hyderabad",
// //         pincode:{
// //             number:'505001'
// //         }
// //     },
// //     person:1
// // }
// // const{name}=users
// // for(let user in users){
// //     console.log(user)
// // }
// // for(let user in users){
// //    for(let d in users.d){
// //     console.log(d)
// //    }
// // }

// // function printKeys(obj) {
// //     for (let key in obj) {
// //         console.log(key);

// //         if (typeof obj[key] === "object") {
// //             printKeys(obj[key]);
// //         }
// //     }
// // }

// // printKeys(users);


// // function printKeyValues(obj) {
// //     for (let key in obj) {
// //         console.log(key, ":", obj[key]);

// //         if (typeof obj[key] === "object") {
// //             printKeyValues(obj[key]);
// //         }
// //     }
// // }
// // function printKeyValues(obj) {
// //     for (let key in obj) {
// //         console.log(key, ":", obj[key]);

// //         if (typeof obj[key] === "object" && !Array.isArray(obj[key])) {
// //             printKeyValues(obj[key]);
// //         }
// //     }
// // }


// // printKeyValues(users);




// // function printKeyValues(obj) {
// //     for (let key in obj) {
// //         console.log(key, ":", obj[key]);
// //     }
// // }
// //  printKeyValues(users)


// // const user = {
// //   name: "Bhanu",
// //   age: 21,
// //   address: {
// //     city: "Hyderabad",
// //     pincode: 500001
// //   },
// //   hobbies: ["coding", "cricket"]
// // };
// // console.log(user.address.city);       
// // console.log(user.hobbies[1]);         
// // const {name,age}=user;
// // console.log(name,age)
// // // const {names,age}=user;
// // // console.log(names,age)

// // const {address}=user;
// // console.log(address)
// // for(let add in address){
// //     console.log(add,address[add]);
// // }

// // const {hobbies}=user;
// // hobbies.forEach((ele)=>{
// //     console.log(ele)
// // })


// // for(let user in users){
// //     console.log(user,users[user]);
// //     users[user].forEach(element => {
// //         console.log(element)
// //     });
// // }

// // for(let user in users){
// //       console.log(user,users[user]);
// //        if(Array.isArray(users[user])){
// //           users[user].forEach(element => {
// //         console.log(element)
// //     });
// //     }
// //     else if(typeof users[user]==='object'){
// //         for(let u in users[user]){
// //             console.log(users[user][u]);
// //         }
// //     }
 
// // }
// // for (let key in users) {

// //   console.log(key, users[key]);   // print key + value

// //   const value = users[key];

// //   // If array → print elements
// //   if (Array.isArray(value)) {
// //     value.forEach(element => console.log(element));
// //   }

// //   // If object → print its values
// //   else if (typeof value === "object") {
// //     for (let innerKey in value) {
// //       console.log(value[innerKey]);
// //     }
// //   }

// //  
// // }

users={
  "company": "TechNova Solutions",
  "location": "Hyderabad",
  "departments": [
    {
      "name": "Engineering",
      "teams": [
        {
          "teamName": "Frontend",
          "lead": {
            "name": "Akhil",
            "role": "Lead Developer",
            "salary": 95000
          },
          "employees": [
            {
              "id": 1,
              "name": "Arjun",
              "role": "Developer",
              "salary": 55000,
              "skills": ["React", "JS", "CSS"],
              "active": true
            },
            {
              "id": 2,
              "name": "Riya",
              "role": "UI/UX Designer",
              "salary": 48000,
              "active": true
            }
          ]
        },
        {
          "teamName": "Backend",
          "lead": {
            "name": "Kavya",
            "role": "Senior Developer",
            "salary": 105000
          },
          "employees": [
            {
              "id": 3,
              "name": "Manish",
              "role": "Developer",
              "salary": 70000,
              "active": true,
              "projects": [
                { "name": "Billing API", "status": "Active" },
                { "name": "AI Engine", "status": "Completed" }
              ]
            },
            {
              "id": 4,
              "name": "Sandeep",
              "role": "Tester",
              "salary": 45000,
              "active": false
            }
          ]
        }
      ]
    },
    {
      "name": "Operations",
      "teams": [
        {
          "teamName": "Support",
          "employees": [
            {
              "id": 5,
              "name": "Pooja",
              "role": "Support Engineer",
              "salary": 40000,
              "shift": "Night"
            }
          ]
        },
        {
          "teamName": "DevOps",
          "employees": [
            {
              "id": 6,
              "name": "Rahul",
              "role": "Developer",
              "salary": 82000,
              "tools": ["Docker", "Kubernetes"]
            }
          ]
        }
      ],
      "metadata": {
        "totalTeams": 2,
        "lastUpdated": "2025-01-13T10:30:00Z"
      }
    }
  ],
  "tags": ["tech", "employees", "internal-data"]
}

// users.departments.forEach((department) => {
//   console.log(department)
//   department.teams.forEach((team) => {
//     console.log(team)
//     team.employees.forEach((employee) => {
//       if (employee.role === "Developer") {
//         employee.salary += employee.salary * 0.1;
//         console.log(`Updated salary for ${employee.name}: ${employee.salary}`);
//       }
//     });
//   });
// });

const developers = [];

users.departments.forEach((department)=>{
  department.teams.forEach((team)=>{
    team.employees?.forEach((employee)=>{
      if(employee.role==="Developer"){
        developers.push(employee.name);
      }
    })
  })
})

const newusers={
  ...users,developers
}

// console.log(newusers)
// // users.map((user)=>{
// //   console.log(user);
// // })
// const nums = [1, 2, 3];
// // const squared = nums.map(n => n * n);
// // console.log(squared);

// nums.forEach(n=>n*n);
// console.log(nums)
// // console.log(users);
// //rest operator
// function add(a,b,c,...rest){
//   let sum=0;
//   rest.forEach((res)=>{
//    sum=sum+res;
//   })
//   return a+b+c+sum;
// }

// console.log(add(7,2,3,4,6))

// //spread operator

// var names=["Ajay","Anuj","vivek"]
// // function getNames(name1,name2,name3){
// //   console.log(name1,name2,name3);
// // }

// // getNames(...names);

// function getNames(...rest){
//   rest.forEach((res)=>{
//     console.log(res);
//   })
// }
// getNames(...names)




const data = {
  engineering: {
    lead: { name: "Kiran", role: "Lead" },
    employees: [
      { name: "Arjun", role: "Developer" },
      { name: "Riya", role: "Designer" }
    ]
  },
  operations: {
    lead: { name: "Suresh", role: "Manager" },
    employees: [
      { name: "Rahul", role: "Developer" }
    ]
  }
};
// const d=[]
// for(let user in data){
//   console.log(user)
//  for(let emp in user[emp]){
//   console.log(emp)
//   emp.employees?.forEach((e)=>{
//     console.log(e);
//     if(e.role==='Developer')
//     {
//       d.push(e.name);
//     }
//   })
//  }
// }

// const newdata={
//   ...data,d
// }
// console.log(newdata)



const d = [];

for (let user in data) {
  console.log(user);

  const dept = data[user];      

  for (let emp in dept?.employees) {   
    const employee = dept.employees[emp];   

    if (employee?.role === "Developer") {
      d.push(employee.name);
    }
  }
}

const newdata = {
  ...data,
  d
};

console.log(newdata);
