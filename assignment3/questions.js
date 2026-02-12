/* Q1) Create an array of states in india.
Remove all the names starting with vowels from the list. Use array.filter. */

const statesInIndia = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", 
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
    "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", 
    "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep", 
    "Delhi", "Puducherry"
];

const stateWithoutVowels = statesInIndia.filter(state => {
    const firstLetter = state.charAt(0).toLowerCase();
    return !['a', 'e', 'i', 'o', 'u'].includes(firstLetter);
})

console.log("Answer 1");
console.log(stateWithoutVowels,"\n");

/* Q2) let str = 'I love my India'
output expected = 'India my love I'
Write code for this. */

let str = 'I love my India';
let reversedStr = str.split(' ').reverse().join(' ');

console.log("Answer 2");
console.log(reversedStr,"\n");

/* Q3) let string = 'INDIA'
output = 'IND O N E S IA'
Use array.splice 
*/

let string = 'INDIA';
let stringArray = string.split('');
stringArray.splice(3, 0, 'O', 'N', 'E', 'S');
let modifiedString = stringArray.join('');

console.log("Answer 3");
console.log(modifiedString,"\n");

/* Q4) Take any string with minimum 20 characters. Count number of consonant and vowel in the string. */

function countVowelsAndConsonants(str) {
    if(str.length < 20) {
        console.log("Please provide a string with at least 20 characters.");
        return;
    }

    let vowelsCount = 0;
    let consonantsCount = 0;

    str = str.toLowerCase();

    for(let char of str) {
        if('aeiou'.includes(char)) {
            vowelsCount++;
        } else if(char >= 'a' && char <= 'z') {
            consonantsCount++;
        }
    }

    console.log(`Vowels: ${vowelsCount}, Consonants: ${consonantsCount}`,"\n");
}
console.log("Answer 4");
countVowelsAndConsonants("This is a sample string to count vowels and consonants.");

/* Q5) Write a function to replace wrong word with correct word in any sentance.
Like this - correctfn(string, wrong, correct)
Use string.replace in function. */

function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}

let sentence = "This is a wrng example.";
let correctedSentence = correctfn(sentence, "wrng", "wrong");

console.log("Answer 5");
console.log(correctedSentence,"\n");

/* Q6) inputArr = [1,2,3,9,10,7,5,4,3]
answer = [9, 10, 7]
User array.filter and return numbers greater than 5. */

const inputArr = [1,2,3,9,10,7,5,4,3];
const filteredArr = inputArr.filter(num => num > 5);

console.log("Answer 6");
console.log(filteredArr,"\n");

/* Q7)
const students = [
{ name: "Ram", scores: [80, 70, 60] },
{ name: "Mohan", scores: [80, 70, 90] },
{ name: "Sai", scores: [60, 70, 80] },
{ name: "Hemang", scores: [90, 90, 80, 80] },
];
Output = [
{ name: "Ram", average: 70 },
{ name: "Mohan", average: 80 },
{ name: "Sai", average: 70 },
{ name: "Hemang", average: 85 },
];

Use array.map and array.reduce.
*/

const students = [
{ name: "Ram", scores: [80, 70, 60] },
{ name: "Mohan", scores: [80, 70, 90] },
{ name: "Sai", scores: [60, 70, 80] },
{ name: "Hemang", scores: [90, 90, 80, 80] },
];

const avgScore = students.map(student => {
    const avgScore = student.scores.reduce((acc, score) => acc + score, 0) / student.scores.length;

    return { name: student.name, average: avgScore };
})

console.log("Answer 7");
console.log(avgScore,"\n");


/* Q8) Write a function to find repeated sum of digits until there is only a single digit in the number.
Example - 456 - 4+5+6 = 15 - 1+5 = 6. */

function repeatedSumOfDigits(num) {
    while(num >= 10) {
        let sum = 0;

        while(num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }
        num = sum;
    }
    return num;
}

console.log("Answer 8");
console.log(repeatedSumOfDigits(456),"\n");

/* Q9) Write a function to count the number of words in a paragraph. */

function countWords(paragraph) {
    const words = paragraph.trim().split(/\s+/);
    return words.length === 1 && words[0] === "" ? 0 : words.length;
}

console.log("Answer 9");
console.log(countWords("This is a sample paragraph to count the number of words."),"\n");

/* Q10) Write a function to reverse a string.
Input - Hello
Outpur - olleH */

function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log("Answer 10");
console.log(reverseString("Hello"),"\n");

/* Q11)
Input

[
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }
]
    
Output: -
[
    student1: {
        average: 44
    },
    student2: {
        average: 44
    },
    student3: {
        average: 44
    }
]

Write code to find average as mentioned above. Use array and object methods. */

const studentsData = {
  student1: {
    subject1: 44,
    subject2: 56,
    subject3: 87,
    subject4: 97,
    subject5: 37
  },
  student2: {
    subject1: 44,
    subject2: 56,
    subject3: 87,
    subject4: 97,
    subject5: 37
  },
  student3: {
    subject1: 44,
    subject2: 56,
    subject3: 87,
    subject4: 97,
    subject5: 37
  }
};

const result = Object.entries(studentsData).reduce((acc, [student, subjects]) => {
    const marks = Object.values(subjects);
    const average = Math.floor(
        marks.reduce((sum, mark) => sum + mark, 0) / marks.length
    );

    acc[student] = { average };
    return acc;
}, {});

console.log("Answer 11");
console.log(result);