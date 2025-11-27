// // const tit=document.getElementById("title")
// // tit.innerHTML=`<p>Practice</p>`
// const p=document.getElementById("p1")
// p.style.backgroundColor="red";
// // document.getElementById("msg").innerHTML = "<b>Changed HTML</b>";
// // document.getElementById("msg").textContent = "Only Text Changed";
// const box = document.getElementById("box");
// box.style.color = "white";
// box.style.backgroundColor = "blue";
// box.style.padding = "10px";

// document.getElementById("nameInput").setAttribute("placeholder", "Enter Name");
// document.getElementById("btn").removeAttribute("disabled");
// const p = document.createElement("p");
// p.textContent = "This is a new paragraph.";

// document.getElementById("container").appendChild(p);

// document.getElementById("container").innerHTML=`<p>Another Paragraph</p>`

const div=document.getElementById("container");
const p = document.createElement("p");

p.textContent="This is new para";
div.appendChild(p);

// document.getElementById("removeBox").remove();
document.getElementById("clickBtn").addEventListener("click", () => {
  document.getElementById("result").textContent = "Button Clicked!";
});
document.getElementById("clickBtn").addEventListener("mouseover",()=>{
    document.getElementById("test").style.backgroundColor='blue';
})
document.getElementById("clickBtn").addEventListener("mouseout",()=>{
    document.getElementById("test").style.backgroundColor='white';
})

const parent = document.getElementById("parent");

console.log(parent.children);           
console.log(parent.firstElementChild);    
console.log(parent.lastElementChild); 
console.log(parent.nextElementSibling);    
