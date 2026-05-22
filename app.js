// Problem 1
let firstname = prompt("Enter your First Name");
let lastname = prompt("Enter your Last Name");
let fullname = firstname + lastname;
alert(` Welcome ${fullname}`);

// Problem 2
let fvrtmobile = prompt("Enter your favourite mobile phone model");
document.writeln(`My Favourite Mobile Model is: ${fvrtmobile} <br>`);
document.writeln(`Length of string: ${fvrtmobile.length} <br>`);

// Problem 3
let instring = "Pakistani";
document.writeln(` string:${instring} <br> Index of : ${instring.indexOf('n')}`);

// Problem 4
let world = "hellow World";
document.writeln(`String: ${world} <br> Last Index of 'l' ${world.lastIndexOf('l')} <br>`);

// Problem 5
let word = "Pakistani";
document.writeln(`String:${word} <br> Character at index [3] ${word[3]}`);

// Problem 6
let FirstName = prompt("Enter your first name.");
let LastName = prompt("Enter your last name.");
let Fullname = FirstName.concat(" ", LastName);
alert(`Hello, ${Fullname}`);

// Problem 7
let city = "Hyder";
let newword = (`${city.replace("Isamabad")}`);
document.writeln(` City ${city} <br> After Replacemnet  ${city.replace('Hyder', 'Islam')} <br>`);

// Problem 8
let stud = "Ali and Sami are best friends. They play cricket and football together.";
document.writeln(`${stud.replaceAll('and', '&')} <br>`);

// Problem 9
let num = 472;
document.writeln(`Value: ${num} <br>`);
document.writeln(`Type: ${typeof num} <br>`);
let str = num.toString();
document.writeln(`Value: ${str}<br>`);
document.writeln(`Type:${typeof str}<br>`);

// Problem 10
let peanut = prompt("Enter some text (e.g peanuts)");
document.writeln(` ${peanut.toUpperCase()} <br>`);

// Problem 11
let peanut2 = prompt("Enter some text (e.g javascript)");
let peanut3 = peanut2.toUpperCase();

document.writeln(`User input: ${peanut2} <br>
                   Title input:  ${peanut3} <br>`);

// Problem 12
let num2 = 35.56;
let num3 = num2.toString().replace(".",);
document.writeln(`Number: ${num2}<br>`);
document.writeln(`Type:${num3}<br>`);

// Problem 13
let username = prompt('Enter your username');
let isValid = "true";

for (i = 0; i < username.length; i++) {
    let charCode = username.charCodeAt(i);

    if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        isValid = "false";
        break;
    }
}
if (!isValid) {
    alert('Please enter a valid username');
} else {
    alert("Username saved: " + username);
}

// Problem 14
let Bakery = ['cake', 'apple pie', 'cookie', 'chips', 'patties'];
let userinput = prompt('WElcome to ABC Bakery. What do you want to order sir/mam');
let search = userinput.toLowerCase();
let foundindex = -1;

for (let i = 0; i < Bakery.length; i++) {
    if (Bakery[i] === search) {
        foundindex = i;
        break;
    }
}
if (foundindex !== -1) {
    document.writeln(`${search} is available at index ${foundindex} in our bakery `);
} else {
    document.writeln(`We are sorry. ${search} is not available in our bakery `);

}

// Problem 15
let password = prompt("Enter your password:");
let hasAlpha = false;
let hasNum = false;
let firstchar = password.charCodeAt(0);

// condition chck krny k liye logic
if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
} else if (firstchar >= 48 && firstchar <= 57) {
    alert("Password cannot begin with a number. Please enter a valid password.");
} else {
    for (let i = 0; i < password.length; i++) {
        let code = password.charCodeAt(i);
        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) hasAlpha = true;
        if (code >= 48 && code <= 57) hasNum = true;
    }
    if (hasAlpha && hasNum) {
        alert("Valid Password!");
    } else {
        alert("Password must contain both alphabets and numbers.");
    }
}

//Problem 16
let uni = 'University of Karachi';
let arr = uni.split("");
for (i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}

//Problem 17
let userinp = prompt("Enter some text:");
let last = userinp.charAt(userinp.length - 1);
document.write("User input: " + userinp + "<br>");
document.write("Last character of input: " + last);

// Problem 18
let text = "The quick brown fox jumps over the lazy dog.";
document.writeln(`Text: ${text}<br>`);
document.writeln(`There are ${text.toLowerCase().split('the').length - 1} occurrence(s) of word 'the'`);
