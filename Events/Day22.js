// function handleClick(){
//     const element = document.getElementById("first");
//     element.textContent = "Chai aur Code"
// }

const element = document.getElementById("first");
// element.onclick = function handleClick(){
//     element.textContent = "JavaScript"
// }

// element.addEventListener("click", ()=>{
//     element.textContent = "JavaScript";
//     element.style.backgroundColor = "yellow";
// })

element.addEventListener("dblclick", () => {
    element.textContent = "JavaScript!";
    element.style.backgroundColor = "yellow";
})

// const child1 = document.getElementById("child1");
// child1.addEventListener("click", ()=>{
//     child1.textContent = "Im Clicked"
// })

// const parent = document.getElementById("parent");
// for (let child of parent.children) {
//     child.addEventListener("click", () => {
//         child.textContent = "I'm clicked"
//     })
// }

const grandparent = document.getElementById("grandparent");
grandparent.addEventListener("click", ()=>{
    grandparent.textContent = "GrandParent is clicked"
    console.log("GrandParent is clicked");
    
})
const parent = document.getElementById("parent");
parent.addEventListener("click", ()=>{
    parent.textContent = "Parent is clicked"
    console.log("Parent is clicked");
})
const child = document.getElementById("child");
child.addEventListener("click", ()=>{
    child.textContent = "child is clicked"
    console.log("Child is clicked");
})

// console.log(child);
