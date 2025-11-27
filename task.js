const users={
  "company": "CodeMatrix Pvt Ltd",
  "employees": [
    {
      "empId": 101,
      "name": "Akhil",
      "role": "Senior Developer",
      "skills": ["Java", "Spring Boot", "Postgres"],
      "joinedDate": "2021-03-01",
      "projects": [
        {
          "projectId": "PRJ1001",
          "projectName": "Inventory Management System",
          "client": "Walmart",
          "startDate": "2023-01-10",
          "endDate": "2023-11-30",
          "billingType": "Monthly",
          "tasks": [
            {
              "taskId": "T101",
              "taskName": "API Development",
              "status": "Completed",
              "startDate": "2023-01-12",
              "endDate": "2023-04-25",
              "workLogs": [
                { "date": "2023-01-12", "hours": 6 },
                { "date": "2023-01-13", "hours": 8 },
                { "date": "2023-02-01", "hours": 7 }
              ]
            },
            {
              "taskId": "T102",
              "taskName": "Database Optimization",
              "status": "Active",
              "startDate": "2023-05-01",
              "endDate": null,
              "workLogs": [
                { "date": "2023-05-01", "hours": 5 },
                { "date": "2023-05-02", "hours": 8 },
                { "date": "2023-07-10", "hours": 6 }
              ]
            }
          ]
        },
        {
          "projectId": "PRJ1004",
          "projectName": "Payment Gateway Integration",
          "client": "PayPal",
          "startDate": "2024-06-15",
          "endDate": null,
          "billingType": "Hourly",
          "tasks": [
            {
              "taskId": "T201",
              "taskName": "Webhook Implementation",
              "status": "Active",
              "startDate": "2024-06-18",
              "endDate": null,
              "workLogs": [
                { "date": "2024-06-18", "hours": 8 },
                { "date": "2024-06-19", "hours": 7 }
              ]
            }
          ]
        }
      ]
    },
    {
      "empId": 102,
      "name": "Riya",
      "role": "Frontend Developer",
      "skills": ["React", "JavaScript", "Redux"],
      "joinedDate": "2022-07-20",
      "projects": [
        {
          "projectId": "PRJ1002",
          "projectName": "E-Commerce Platform",
          "client": "Amazon",
          "startDate": "2023-02-01",
          "endDate": "2024-01-15",
          "billingType": "Monthly",
          "tasks": [
            {
              "taskId": "T301",
              "taskName": "UI Design Implementation",
              "status": "Completed",
              "startDate": "2023-02-05",
              "endDate": "2023-06-10",
              "workLogs": [
                { "date": "2023-02-05", "hours": 7 },
                { "date": "2023-02-06", "hours": 6 }
              ]
            },
            {
              "taskId": "T302",
              "taskName": "Responsive Layout Fixes",
              "status": "Completed",
              "startDate": "2023-07-01",
              "endDate": "2023-09-20",
              "workLogs": [
                { "date": "2023-07-01", "hours": 5 },
                { "date": "2023-07-03", "hours": 8 }
              ]
            }
          ]
        }
      ]
    },
    {
      "empId": 103,
      "name": "Manish",
      "role": "QA Engineer",
      "skills": ["Selenium", "Playwright", "API Testing"],
      "joinedDate": "2020-09-10",
      "projects": [
        {
          "projectId": "PRJ1003",
          "projectName": "Insurance Mobile App",
          "client": "Aetna",
          "startDate": "2022-10-05",
          "endDate": null,
          "billingType": "Fixed",
          "tasks": [
            {
              "taskId": "T401",
              "taskName": "Automation Framework Setup",
              "status": "Completed",
              "startDate": "2022-10-06",
              "endDate": "2023-02-20",
              "workLogs": [
                { "date": "2022-10-06", "hours": 8 }
              ]
            },
            {
              "taskId": "T402",
              "taskName": "Regression Suite Execution",
              "status": "Not Started",
              "startDate": "2023-03-05",
              "endDate": null,
              "workLogs": [
                { "date": "2023-03-05", "hours": 6 },
                { "date": "2023-03-06", "hours": 8 }
              ]
            }
          ]
        }
      ]
    }
  ],
  "meta": {
    "generatedAt": "2025-01-21T12:00:00Z",
    "records": 3
  }
} 
// const completed = [];
// const active = [];

// users.employees?.forEach((emp) => {
//   emp.projects?.forEach((pro) => {
//     pro.tasks?.forEach((task) => {
//       const data = {
//         name: emp.name,
//         projectId: pro.projectId,
//         projectName: pro.projectName,
//         taskId: task.taskId,
//         taskName: task.taskName,
//         status: task.status,
//       };

//       if (task.status === "Completed") {
//         completed.push(data);
//       } else if (task.status === "Active") {
//         active.push(data);
//       }
//     });
//   });
// });

// console.log("Completed tasks:", completed);
// console.log("Active tasks:", active);


function generateObject(){
const tasks = {}; 
tas=[];
users.employees?.forEach((emp) => {
  emp.projects?.map((pro) => {
    pro.tasks?.forEach((task) => {
    
      const data = {
        name: emp.name,
        projectId: pro.projectId,
        projectName: pro.projectName,
        status: task.status,
        taskId:task.taskId,
      };

      if (!tasks[task.status]) {
        tasks[task.status] = [];
      }
      tasks[task.status].push(data);
    });
  });
});

console.log(tasks);
}

generateObject();


// const meta = {
//   generatedAt: "2025-01-21T12:00:00Z",
//   records: 3
// };
// const company = "CodeMatrix Pvt Ltd";


// const employeesObj = {
//   employees: [
//     {
//       empId: 101,
//       name: "Akhil",
//       role: "Senior Developer",
//       skills: ["Java", "Spring Boot", "Postgres"],
//       joinedDate: "2021-03-01"
//     },
//     {
//       empId: 102,
//       name: "Riya",
//       role: "Frontend Developer",
//       skills: ["React", "JavaScript", "Redux"],
//       joinedDate: "2022-07-20"
//     },
//     {
//       empId: 103,
//       name: "Manish",
//       role: "QA Engineer",
//       skills: ["Selenium", "Playwright", "API Testing"],
//       joinedDate: "2020-09-10"
//     }
//   ]
// };


// const projectsObj = {
//   projects: [
//     {
//       empId: 101,
//       empName: "Akhil",
//       projectId: "PRJ1001",
//       projectName: "Inventory Management System",
//       client: "Walmart",
//       billingType: "Monthly",
//       startDate: "2023-01-10",
//       endDate: "2023-11-30"
//     },
//     {
//       empId: 101,
//       empName: "Akhil",
//       projectId: "PRJ1004",
//       projectName: "Payment Gateway Integration",
//       client: "PayPal",
//       billingType: "Hourly",
//       startDate: "2024-06-15",
//       endDate: null
//     },
//     {
//       empId: 102,
//       empName: "Riya",
//       projectId: "PRJ1002",
//       projectName: "E-Commerce Platform",
//       client: "Amazon",
//       billingType: "Monthly",
//       startDate: "2023-02-01",
//       endDate: "2024-01-15"
//     },
//     {
//       empId: 103,
//       empName: "Manish",
//       projectId: "PRJ1003",
//       projectName: "Insurance Mobile App",
//       client: "Aetna",
//       billingType: "Fixed",
//       startDate: "2022-10-05",
//       endDate: null
//     }
//   ]
// };

// const tasksObj = {
//   tasks: [
//     {
//       empId: 101,
//       empName: "Akhil",
//       projectId: "PRJ1001",
//       projectName: "Inventory Management System",
//       taskId: "T101",
//       taskName: "API Development",
//       status: "Completed",
//       startDate: "2023-01-12",
//       endDate: "2023-04-25"
//     },
//     {
//       empId: 101,
//       empName: "Akhil",
//       projectId: "PRJ1001",
//       projectName: "Inventory Management System",
//       taskId: "T102",
//       taskName: "Database Optimization",
//       status: "Active",
//       startDate: "2023-05-01",
//       endDate: null
//     },

//     {
//       empId: 101,
//       empName: "Akhil",
//       projectId: "PRJ1004",
//       projectName: "Payment Gateway Integration",
//       taskId: "T201",
//       taskName: "Webhook Implementation",
//       status: "Active",
//       startDate: "2024-06-18",
//       endDate: null
//     },

 
//     {
//       empId: 102,
//       empName: "Riya",
//       projectId: "PRJ1002",
//       projectName: "E-Commerce Platform",
//       taskId: "T301",
//       taskName: "UI Design Implementation",
//       status: "Completed",
//       startDate: "2023-02-05",
//       endDate: "2023-06-10"
//     },
//     {
//       empId: 102,
//       empName: "Riya",
//       projectId: "PRJ1002",
//       projectName: "E-Commerce Platform",
//       taskId: "T302",
//       taskName: "Responsive Layout Fixes",
//       status: "Completed",
//       startDate: "2023-07-01",
//       endDate: "2023-09-20"
//     },


//     {
//       empId: 103,
//       empName: "Manish",
//       projectId: "PRJ1003",
//       projectName: "Insurance Mobile App",
//       taskId: "T401",
//       taskName: "Automation Framework Setup",
//       status: "Completed",
//       startDate: "2022-10-06",
//       endDate: "2023-02-20"
//     },
//     {
//       empId: 103,
//       empName: "Manish",
//       projectId: "PRJ1003",
//       projectName: "Insurance Mobile App",
//       taskId: "T402",
//       taskName: "Regression Suite Execution",
//       status: "Not Started",
//       startDate: "2023-03-05",
//       endDate: null
//     }
//   ]
// };


// function buildObject(company, meta, employeesObj, projectsObj, tasksObj) {
//   const finalEmployees = employeesObj.employees.map(emp => {
    
//     const empProjects = projectsObj.projects
//       .filter(p => p.empId === emp.empId)
//       .map(project => {
 
//         const projectTasks = tasksObj.tasks.filter(
//           t => t.projectId === project.projectId
//         ).map(task => ({
//           taskId: task.taskId,
//           taskName: task.taskName,
//           status: task.status,
//           startDate: task.startDate,
//           endDate: task.endDate
//         }));
        
//         return {
//           projectId: project.projectId,
//           projectName: project.projectName,
//           client: project.client,
//           billingType: project.billingType,
//           startDate: project.startDate,
//           endDate: project.endDate,
//           tasks: projectTasks
//         };
//       });

//     return {
//       ...emp,
//       projects: empProjects
//     };
//   });

//   return {
//     company,
//     employees: finalEmployees,
//     meta
//   };
// }


// const finalComplexObj = buildObject(
//   company,
//   meta,
//   employeesObj,
//   projectsObj,
//   tasksObj
// );

// console.log(finalComplexObj);
