//Declare an empty array using JS literal notation.//
var studentnames = [];

//Declare an empty array using JS object notation.//
var studentnamesobject = new Array ();

//Declare and initialize a strings array.//
var colors = ["red", "yellow", "pink", "black"];

//Declare and initialize a numers array.//
var numbers = [10, 20, 30, 40,];

//Declare and initialize a boolean array.//
var flags = [true, false, true];

//Declare and intialize a mixed array.//
var mixarray = ["zoya", 10, true];

//Education Qualification.//
var studentNames = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;

for (var i = 0; i < studentNames.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write( "Score of " + studentNames[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>"
    );
}

//Initialize an array with color name.//
var colors = ["Red", "Green", "Blue"];
document.write("Initial Colors: " + colors + "<br><br>");

// a) Add to beginning
var addStart = prompt("Which color do you want to add at the beginning?");
colors.unshift(addStart);
document.write("After adding at beginning: " + colors + "<br><br>");

// b) Add to end
var addEnd = prompt("Which color do you want to add at the end?");
colors.push(addEnd);
document.write("After adding at end: " + colors + "<br><br>");

// c) Add two more at beginning
colors.unshift("Pink", "Yellow");
document.write("After adding two more at beginning: " + colors + "<br><br>");

// d) Delete first color
colors.shift();
document.write("After deleting first color: " + colors + "<br><br>");

// e) Delete last color
colors.pop();
document.write("After deleting last color: " + colors + "<br><br>");

// f) Add color at desired index
var indexAdd = +prompt("At which index do you want to add color?");
var colorName = prompt("Enter color name:");
colors.splice(indexAdd, 0, colorName);
document.write("After adding at index: " + colors + "<br><br>");

// g) Delete colors from desired index
var indexDelete = +prompt("At which index do you want to delete color(s)?");
var deleteCount = +prompt("How many colors do you want to delete?");
colors.splice(indexDelete, deleteCount);
document.write("After deleting colors: " + colors);

//Program to store students score.//
var scores = [320, 230, 480, 120];

document.write("Scores of Students: " + scores + "<br>");

scores.sort(function(a, b) {
    return a - b;
});

document.write("Ordered Scores of Students: " + scores);

//Program to initialize an array with city name.//
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("Cities list: " + cities + "<br><br>");

var selectedCities = cities.slice(2, 4);

document.write("Selected cities list: " + selectedCities);

//Program to create a single string.// USE ARRAY JOIN METHOD
var arr = ["This","is","my","cat"];
document.write("<br> Array: <br>" + arr + "<br><br>");

var result = arr.join(" ");
document.write("srting: <br>" + result);

//Create an array in which they were stored FIFO.//
var devices = ["Keyboard","Mouse","Printer","Monitor"];
document.write("<br> Devices: <br>"+ devices + "<br><br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift());


//Program to store phone manufactures.//

