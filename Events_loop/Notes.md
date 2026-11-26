// Js is a single threaded synchronous langauage 

// console.log("First") First execute this after execute second console.log("Second") and after third.
// console.log("Second")
// console.log("Third")

console.log("Hello");

setTimeout(() => {
  console.log("Executed after 5 seconds");
}, 5000);

console.log("End");
