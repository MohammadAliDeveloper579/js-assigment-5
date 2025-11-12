// FIFO: First In First Out/////
let queue = [true];

// Adding values one by one/////
queue.push("First");
queue.push("Second");
queue.push("Third");

// Accessing in the same order/////
console.log(queue.shift()); // First
console.log(queue.shift()); // Second
console.log(queue.shift()); // Third

// Given array
//var arr = ["This", "is", "my", "dog"];

// Join array elements into a string/////
//var sentence = arr.join(" ");
//console.log(sentence); // Output: This is my dog

// Arrays for names and scores//////
var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;

// Display names, scores, and percentages///////
for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    console.log("Score of " + students[i] + " is " + scores[i] + ". Percentage: " + percentage + "%");
}

