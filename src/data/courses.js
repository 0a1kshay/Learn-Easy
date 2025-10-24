/**
 * Courses Data - Contains all available courses with lessons, achievements, and progression
 */

export const courses = [
  {
    id: 'python-basics',
    title: 'Python Fundamentals',
    description: 'Master the basics of Python programming',
    icon: '🐍',
    color: 'from-blue-500 to-cyan-500',
    difficulty: 'Beginner',
    estimatedTime: '8 hours',
    totalLessons: 10,
    completedLessons: 0,
    progress: 0,
    xpReward: 100,
    badgeId: 'python-novice',
    lessons: [
      {
        id: 'python-basics-1',
        title: 'Hello Python',
        description: 'Your first Python program',
        type: 'interactive',
        xp: 50,
        content: `# Welcome to Python!
# Let's write your first program

print("Hello, World!")
print("Welcome to coding!")`,
        instructions: 'Run this code to see your first Python output!',
        hints: [
          'print() is used to display text',
          'Strings go inside quotes',
          'Each print creates a new line'
        ],
        objectives: [
          'Understand print() function',
          'Write your first Python program',
          'See output in console'
        ]
      },
      {
        id: 'python-basics-2',
        title: 'Variables & Data Types',
        description: 'Store and use data',
        type: 'interactive',
        xp: 75,
        content: `# Variables store information
name = "Alex"
age = 15
height = 1.65
is_student = True

print("Name:", name)
print("Age:", age)
print("Height:", height)
print("Is Student:", is_student)`,
        instructions: 'Modify the variables and see how the output changes!',
        hints: [
          'Variables don\'t need type declarations',
          'Use descriptive variable names',
          'Strings use quotes, numbers don\'t'
        ],
        objectives: [
          'Create variables',
          'Use different data types',
          'Print variable values'
        ]
      },
      {
        id: 'python-basics-3',
        title: 'Basic Math Operations',
        description: 'Perform calculations',
        type: 'interactive',
        xp: 75,
        content: `# Math in Python
a = 10
b = 3

print("Addition:", a + b)
print("Subtraction:", a - b)
print("Multiplication:", a * b)
print("Division:", a / b)
print("Integer Division:", a // b)
print("Remainder:", a % b)
print("Power:", a ** b)`,
        instructions: 'Try different numbers and operators!',
        hints: [
          '+ adds numbers',
          '- subtracts',
          '* multiplies',
          '/ divides',
          '** is power'
        ],
        objectives: [
          'Use arithmetic operators',
          'Understand order of operations',
          'Calculate results'
        ]
      },
      {
        id: 'python-basics-4',
        title: 'User Input',
        description: 'Get input from users',
        type: 'interactive',
        xp: 100,
        content: `# Getting user input
name = input("What's your name? ")
age = input("How old are you? ")

print(f"Hello {name}!")
print(f"You are {age} years old.")`,
        instructions: 'Run this and type in the input fields!',
        hints: [
          'input() gets user input',
          'f-strings format text',
          'Use {} to insert variables'
        ],
        objectives: [
          'Use input() function',
          'Format strings with f-strings',
          'Create interactive programs'
        ]
      },
      {
        id: 'python-basics-5',
        title: 'If Statements',
        description: 'Make decisions in code',
        type: 'interactive',
        xp: 100,
        content: `# Decision making
age = 16

if age >= 18:
    print("You can vote!")
elif age >= 16:
    print("You can drive!")
elif age >= 13:
    print("You're a teenager!")
else:
    print("You're a child!")`,
        instructions: 'Change the age and see different outputs!',
        hints: [
          'if checks conditions',
          'elif is "else if"',
          'else handles remaining cases',
          'Indentation matters!'
        ],
        objectives: [
          'Use if statements',
          'Handle multiple conditions',
          'Understand indentation'
        ]
      },
      {
        id: 'python-basics-6',
        title: 'For Loops',
        description: 'Repeat code efficiently',
        type: 'interactive',
        xp: 125,
        content: `# Looping with for
# Count from 1 to 5
for i in range(1, 6):
    print(f"Count: {i}")

# Loop through a list
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(f"I like {fruit}")`,
        instructions: 'Watch how loops repeat code!',
        hints: [
          'for loops iterate over sequences',
          'range() generates numbers',
          'range(1, 6) goes from 1 to 5'
        ],
        objectives: [
          'Use for loops',
          'Understand range()',
          'Loop through lists'
        ]
      },
      {
        id: 'python-basics-7',
        title: 'While Loops',
        description: 'Loop with conditions',
        type: 'interactive',
        xp: 125,
        content: `# While loop
count = 1
while count <= 5:
    print(f"Iteration {count}")
    count = count + 1

print("Loop finished!")`,
        instructions: 'Modify the condition and see what happens!',
        hints: [
          'while loops run while condition is True',
          'Don\'t forget to update the counter',
          'Infinite loops happen if condition never changes'
        ],
        objectives: [
          'Use while loops',
          'Understand loop conditions',
          'Avoid infinite loops'
        ]
      },
      {
        id: 'python-basics-8',
        title: 'Lists',
        description: 'Store multiple items',
        type: 'interactive',
        xp: 150,
        content: `# Working with lists
numbers = [1, 2, 3, 4, 5]
print("Original list:", numbers)

# Add item
numbers.append(6)
print("After append:", numbers)

# Access items
print("First item:", numbers[0])
print("Last item:", numbers[-1])

# Length
print("Length:", len(numbers))`,
        instructions: 'Try different list operations!',
        hints: [
          'Lists hold multiple items',
          'Use [] to create lists',
          'Index starts at 0',
          'append() adds items'
        ],
        objectives: [
          'Create lists',
          'Access list items',
          'Modify lists',
          'Use list methods'
        ]
      },
      {
        id: 'python-basics-9',
        title: 'Functions',
        description: 'Organize code into reusable blocks',
        type: 'interactive',
        xp: 200,
        content: `# Creating functions
def greet(name):
    print(f"Hello, {name}!")
    return f"Welcome!"

def add(a, b):
    return a + b

# Using functions
message = greet("Alex")
result = add(5, 3)
print(result)`,
        instructions: 'Create your own functions!',
        hints: [
          'def defines functions',
          'Functions can take parameters',
          'return sends values back',
          'Call functions with ()'
        ],
        objectives: [
          'Define functions',
          'Use parameters',
          'Return values',
          'Call functions'
        ]
      },
      {
        id: 'python-basics-10',
        title: 'Final Challenge',
        description: 'Build a complete program',
        type: 'challenge',
        xp: 250,
        content: `# Build a number guessing game
import random

def guess_game():
    number = random.randint(1, 10)
    attempts = 0
    
    print("Guess a number between 1 and 10!")
    
    while attempts < 3:
        guess = int(input("Your guess: "))
        attempts += 1
        
        if guess == number:
            print(f"Correct! You won in {attempts} tries!")
            return True
        elif guess < number:
            print("Too low!")
        else:
            print("Too high!")
    
    print(f"Game over! The number was {number}")
    return False

guess_game()`,
        instructions: 'Complete this guessing game challenge!',
        hints: [
          'Use all concepts learned',
          'Think step by step',
          'Test your code'
        ],
        objectives: [
          'Combine all learned concepts',
          'Build a complete program',
          'Think algorithmically'
        ]
      }
    ]
  },
  {
    id: 'javascript-basics',
    title: 'JavaScript Essentials',
    description: 'Learn web programming with JavaScript',
    icon: '⚡',
    color: 'from-yellow-500 to-orange-500',
    difficulty: 'Beginner',
    estimatedTime: '10 hours',
    totalLessons: 10,
    completedLessons: 0,
    progress: 0,
    xpReward: 120,
    badgeId: 'js-rookie',
    lessons: [
      {
        id: 'js-basics-1',
        title: 'Hello JavaScript',
        description: 'Your first JavaScript program',
        type: 'interactive',
        xp: 50,
        content: `// Welcome to JavaScript!
console.log("Hello, World!");
console.log("Let's learn JavaScript!");`,
        instructions: 'Run this code to see JavaScript output!',
        hints: ['console.log() displays output', 'Strings use quotes', 'Semicolons end statements'],
        objectives: ['Understand console.log()', 'Write first JS program', 'See browser console']
      },
      {
        id: 'js-basics-2',
        title: 'Variables & Let/Const',
        description: 'Store data in JavaScript',
        type: 'interactive',
        xp: 75,
        content: `// Variables in JavaScript
let name = "Jordan";
let age = 16;
const PI = 3.14159;

console.log("Name:", name);
console.log("Age:", age);
console.log("PI:", PI);

// Change let variables
age = 17;
console.log("New age:", age);`,
        instructions: 'Try changing variables and see what happens!',
        hints: ['let creates changeable variables', 'const creates constants', 'Use camelCase for names'],
        objectives: ['Use let and const', 'Understand mutability', 'Name variables properly']
      },
      {
        id: 'js-basics-3',
        title: 'Functions & Arrow Functions',
        description: 'Create reusable code blocks',
        type: 'interactive',
        xp: 100,
        content: `// Traditional function
function greet(name) {
  return "Hello, " + name + "!";
}

// Arrow function
const add = (a, b) => a + b;
const square = x => x * x;

console.log(greet("Alex"));
console.log("5 + 3 =", add(5, 3));
console.log("4 squared =", square(4));`,
        instructions: 'Try both function styles!',
        hints: ['function keyword defines functions', '=> creates arrow functions', 'Arrow functions are shorter'],
        objectives: ['Define functions', 'Use arrow functions', 'Return values']
      },
      {
        id: 'js-basics-4',
        title: 'Arrays & Methods',
        description: 'Work with lists of data',
        type: 'interactive',
        xp: 125,
        content: `// Arrays in JavaScript
let colors = ["red", "green", "blue"];
console.log("Colors:", colors);

// Array methods
colors.push("yellow");
console.log("After push:", colors);

let firstColor = colors[0];
console.log("First:", firstColor);

// Map and filter
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(x => x * 2);
let evens = numbers.filter(x => x % 2 === 0);
console.log("Doubled:", doubled);
console.log("Evens:", evens);`,
        instructions: 'Explore powerful array methods!',
        hints: ['Arrays use []', 'map transforms each item', 'filter selects items', 'push adds items'],
        objectives: ['Create arrays', 'Use map and filter', 'Access array elements']
      },
      {
        id: 'js-basics-5',
        title: 'Objects',
        description: 'Group related data',
        type: 'interactive',
        xp: 125,
        content: `// Objects store key-value pairs
let person = {
  name: "Sam",
  age: 18,
  hobbies: ["coding", "gaming"],
  greet: function() {
    console.log("Hi, I'm " + this.name);
  }
};

console.log("Name:", person.name);
console.log("Age:", person.age);
person.greet();

// Modify objects
person.age = 19;
person.city = "NYC";
console.log("Updated:", person);`,
        instructions: 'Create and modify objects!',
        hints: ['Objects use {}', 'Access with dot notation', 'Objects can have methods'],
        objectives: ['Create objects', 'Access properties', 'Add methods']
      },
      {
        id: 'js-basics-6',
        title: 'Conditionals',
        description: 'Make decisions in code',
        type: 'interactive',
        xp: 100,
        content: `// If statements
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}

// Ternary operator
let status = score >= 60 ? "Pass" : "Fail";
console.log("Status:", status);`,
        instructions: 'Test different scores!',
        hints: ['Use === for equality', '? : is ternary operator', 'Conditions use ()'],
        objectives: ['Use if/else', 'Understand ternary', 'Compare values']
      },
      {
        id: 'js-basics-7',
        title: 'Loops',
        description: 'Repeat code efficiently',
        type: 'interactive',
        xp: 125,
        content: `// For loop
for (let i = 1; i <= 5; i++) {
  console.log("Count:", i);
}

// For...of loop
let fruits = ["apple", "banana", "orange"];
for (let fruit of fruits) {
  console.log("Fruit:", fruit);
}

// While loop
let count = 3;
while (count > 0) {
  console.log("Countdown:", count);
  count--;
}`,
        instructions: 'Try different loop types!',
        hints: ['for is most common', 'for...of loops arrays', 'while checks conditions'],
        objectives: ['Use for loops', 'Use for...of', 'Use while loops']
      },
      {
        id: 'js-basics-8',
        title: 'Template Literals',
        description: 'Format strings beautifully',
        type: 'interactive',
        xp: 100,
        content: `// Template literals use backticks
let name = "Alex";
let age = 16;
let hobby = "coding";

// Old way
console.log("My name is " + name + " and I'm " + age);

// New way (template literals)
console.log(\`My name is \${name} and I'm \${age}\`);
console.log(\`I love \${hobby}!\`);

// Multi-line strings
let message = \`
  Hello!
  This is a multi-line
  string using template literals.
\`;
console.log(message);`,
        instructions: 'Use modern string formatting!',
        hints: ['Use backticks ` `', '${} embeds expressions', 'Supports multi-line'],
        objectives: ['Use template literals', 'Embed variables', 'Create multi-line strings']
      },
      {
        id: 'js-basics-9',
        title: 'DOM Manipulation',
        description: 'Interact with web pages',
        type: 'interactive',
        xp: 150,
        content: `// Simulated DOM manipulation
let element = {
  innerHTML: "",
  style: {},
  classList: { add: () => {} }
};

// Change content
element.innerHTML = "<h1>Hello DOM!</h1>";
console.log("Content:", element.innerHTML);

// Change style
element.style.color = "blue";
element.style.fontSize = "20px";
console.log("Style:", element.style);

// Add class
element.classList.add("highlight");
console.log("DOM updated!");`,
        instructions: 'Learn to control web pages!',
        hints: ['innerHTML changes content', 'style changes CSS', 'classList manages classes'],
        objectives: ['Understand DOM', 'Change content', 'Modify styles']
      },
      {
        id: 'js-basics-10',
        title: 'Final Challenge',
        description: 'Build a todo app',
        type: 'challenge',
        xp: 250,
        content: `// Build a simple todo manager
let todos = [];

function addTodo(task) {
  todos.push({ task, done: false });
  console.log("Added:", task);
}

function completeTodo(index) {
  if (todos[index]) {
    todos[index].done = true;
    console.log("Completed:", todos[index].task);
  }
}

function showTodos() {
  console.log("\\n--- My Todos ---");
  todos.forEach((todo, i) => {
    let status = todo.done ? "✓" : "○";
    console.log(\`\${i + 1}. \${status} \${todo.task}\`);
  });
}

// Test the todo app
addTodo("Learn JavaScript");
addTodo("Build a project");
addTodo("Celebrate!");
showTodos();
completeTodo(0);
showTodos();`,
        instructions: 'Complete this todo app challenge!',
        hints: ['Use arrays to store todos', 'Functions organize logic', 'forEach loops arrays'],
        objectives: ['Combine all concepts', 'Build real app', 'Think like a developer']
      }
    ]
  },
  {
    id: 'cpp-basics',
    title: 'C++ Programming',
    description: 'Master systems programming with C++',
    icon: '⚙️',
    color: 'from-blue-600 to-purple-600',
    difficulty: 'Intermediate',
    estimatedTime: '12 hours',
    totalLessons: 10,
    completedLessons: 0,
    progress: 0,
    xpReward: 150,
    badgeId: 'cpp-warrior',
    lessons: [
      {
        id: 'cpp-basics-1',
        title: 'Hello C++',
        description: 'Your first C++ program',
        type: 'interactive',
        xp: 50,
        content: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    cout << "Welcome to C++!" << endl;
    return 0;
}`,
        instructions: 'Run this classic C++ program!',
        hints: ['#include adds libraries', 'cout displays output', 'endl creates new line'],
        objectives: ['Understand main()', 'Use cout', 'Compile and run']
      },
      {
        id: 'cpp-basics-2',
        title: 'Variables & Types',
        description: 'Declare typed variables',
        type: 'interactive',
        xp: 75,
        content: `#include <iostream>
using namespace std;

int main() {
    int age = 16;
    double height = 1.65;
    char grade = 'A';
    string name = "Alex";
    bool isStudent = true;
    
    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    cout << "Height: " << height << endl;
    cout << "Grade: " << grade << endl;
    cout << "Student: " << isStudent << endl;
    
    return 0;
}`,
        instructions: 'C++ needs type declarations!',
        hints: ['Declare type before name', 'int for integers', 'double for decimals', 'string for text'],
        objectives: ['Declare variables', 'Use different types', 'Understand typing']
      },
      {
        id: 'cpp-basics-3',
        title: 'User Input',
        description: 'Get input from users',
        type: 'interactive',
        xp: 100,
        content: `#include <iostream>
using namespace std;

int main() {
    string name;
    int age;
    
    cout << "Enter your name: ";
    cin >> name;
    
    cout << "Enter your age: ";
    cin >> age;
    
    cout << "Hello " << name << "!" << endl;
    cout << "You are " << age << " years old." << endl;
    
    return 0;
}`,
        instructions: 'Use cin to get input!',
        hints: ['cin reads input', 'Use >> operator', 'Store in variables'],
        objectives: ['Use cin', 'Handle user input', 'Create interactive programs']
      },
      {
        id: 'cpp-basics-4',
        title: 'Conditionals',
        description: 'Make decisions in code',
        type: 'interactive',
        xp: 100,
        content: `#include <iostream>
using namespace std;

int main() {
    int score = 85;
    
    if (score >= 90) {
        cout << "Grade: A" << endl;
    } else if (score >= 80) {
        cout << "Grade: B" << endl;
    } else if (score >= 70) {
        cout << "Grade: C" << endl;
    } else {
        cout << "Grade: F" << endl;
    }
    
    return 0;
}`,
        instructions: 'Test different scores!',
        hints: ['Use if/else if/else', 'Conditions in ()', 'Code blocks in {}'],
        objectives: ['Use conditionals', 'Compare values', 'Control flow']
      },
      {
        id: 'cpp-basics-5',
        title: 'For Loops',
        description: 'Repeat code efficiently',
        type: 'interactive',
        xp: 125,
        content: `#include <iostream>
using namespace std;

int main() {
    // Count from 1 to 5
    for (int i = 1; i <= 5; i++) {
        cout << "Count: " << i << endl;
    }
    
    // Multiplication table
    int num = 5;
    cout << "\\n" << num << " times table:" << endl;
    for (int i = 1; i <= 10; i++) {
        cout << num << " x " << i << " = " << (num * i) << endl;
    }
    
    return 0;
}`,
        instructions: 'Master the for loop!',
        hints: ['for (init; condition; update)', 'i++ increments i', 'Semicolons separate parts'],
        objectives: ['Use for loops', 'Understand loop syntax', 'Create iterations']
      },
      {
        id: 'cpp-basics-6',
        title: 'While Loops',
        description: 'Loop with conditions',
        type: 'interactive',
        xp: 125,
        content: `#include <iostream>
using namespace std;

int main() {
    int count = 5;
    
    cout << "Countdown:" << endl;
    while (count > 0) {
        cout << count << "..." << endl;
        count--;
    }
    cout << "Blast off!" << endl;
    
    return 0;
}`,
        instructions: 'Use while loops!',
        hints: ['while (condition)', 'Update counter inside loop', 'Avoid infinite loops'],
        objectives: ['Use while loops', 'Understand conditions', 'Control iterations']
      },
      {
        id: 'cpp-basics-7',
        title: 'Arrays',
        description: 'Store multiple values',
        type: 'interactive',
        xp: 150,
        content: `#include <iostream>
using namespace std;

int main() {
    // Fixed-size array
    int numbers[5] = {10, 20, 30, 40, 50};
    
    cout << "Array elements:" << endl;
    for (int i = 0; i < 5; i++) {
        cout << "numbers[" << i << "] = " << numbers[i] << endl;
    }
    
    // Calculate sum
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum += numbers[i];
    }
    cout << "Sum: " << sum << endl;
    
    return 0;
}`,
        instructions: 'Work with arrays!',
        hints: ['Declare size in []', 'Index starts at 0', 'Use loops to process'],
        objectives: ['Create arrays', 'Access elements', 'Loop through arrays']
      },
      {
        id: 'cpp-basics-8',
        title: 'Functions',
        description: 'Organize code into functions',
        type: 'interactive',
        xp: 150,
        content: `#include <iostream>
using namespace std;

// Function declaration
int add(int a, int b) {
    return a + b;
}

void greet(string name) {
    cout << "Hello, " << name << "!" << endl;
}

int main() {
    greet("Alex");
    
    int result = add(10, 5);
    cout << "10 + 5 = " << result << endl;
    
    cout << "20 + 15 = " << add(20, 15) << endl;
    
    return 0;
}`,
        instructions: 'Create reusable functions!',
        hints: ['Declare return type', 'void for no return', 'Call with ()'],
        objectives: ['Define functions', 'Use parameters', 'Return values']
      },
      {
        id: 'cpp-basics-9',
        title: 'Pointers Intro',
        description: 'Understand memory addresses',
        type: 'interactive',
        xp: 200,
        content: `#include <iostream>
using namespace std;

int main() {
    int age = 20;
    int* ptr = &age;  // Pointer to age
    
    cout << "Value: " << age << endl;
    cout << "Address: " << &age << endl;
    cout << "Pointer: " << ptr << endl;
    cout << "Value via pointer: " << *ptr << endl;
    
    // Change value via pointer
    *ptr = 21;
    cout << "New value: " << age << endl;
    
    return 0;
}`,
        instructions: 'Explore pointers!',
        hints: ['* declares pointer', '& gets address', '* dereferences pointer'],
        objectives: ['Understand pointers', 'Use addresses', 'Dereference pointers']
      },
      {
        id: 'cpp-basics-10',
        title: 'Final Challenge',
        description: 'Build a calculator',
        type: 'challenge',
        xp: 250,
        content: `#include <iostream>
using namespace std;

double calculate(double a, double b, char op) {
    switch(op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return (b != 0) ? a / b : 0;
        default: return 0;
    }
}

int main() {
    double num1, num2;
    char operation;
    
    cout << "Simple Calculator" << endl;
    cout << "Enter first number: ";
    cin >> num1;
    
    cout << "Enter operation (+, -, *, /): ";
    cin >> operation;
    
    cout << "Enter second number: ";
    cin >> num2;
    
    double result = calculate(num1, num2, operation);
    cout << "Result: " << result << endl;
    
    return 0;
}`,
        instructions: 'Complete this calculator!',
        hints: ['Use switch for operations', 'Handle division by zero', 'Test all operations'],
        objectives: ['Combine all concepts', 'Build calculator', 'Handle edge cases']
      }
    ]
  },
  {
    id: 'java-basics',
    title: 'Java Programming',
    description: 'Learn enterprise-grade Java',
    icon: '☕',
    color: 'from-red-500 to-orange-600',
    difficulty: 'Intermediate',
    estimatedTime: '12 hours',
    totalLessons: 10,
    completedLessons: 0,
    progress: 0,
    xpReward: 150,
    badgeId: 'java-master',
    lessons: [
      {
        id: 'java-basics-1',
        title: 'Hello Java',
        description: 'Your first Java program',
        type: 'interactive',
        xp: 50,
        content: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("Welcome to Java!");
    }
}`,
        instructions: 'Run this classic Java program!',
        hints: ['public class Main is required', 'main() is entry point', 'println displays output'],
        objectives: ['Understand class structure', 'Use main method', 'Print output']
      },
      {
        id: 'java-basics-2',
        title: 'Variables & Types',
        description: 'Work with typed variables',
        type: 'interactive',
        xp: 75,
        content: `public class Main {
    public static void main(String[] args) {
        int age = 16;
        double height = 1.65;
        char grade = 'A';
        String name = "Alex";
        boolean isStudent = true;
        
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Height: " + height);
        System.out.println("Grade: " + grade);
        System.out.println("Student: " + isStudent);
    }
}`,
        instructions: 'Java uses strong typing!',
        hints: ['Declare type before name', 'String is capitalized', 'Use + to concatenate'],
        objectives: ['Declare variables', 'Use primitive types', 'Concatenate strings']
      },
      {
        id: 'java-basics-3',
        title: 'User Input',
        description: 'Get input from users',
        type: 'interactive',
        xp: 100,
        content: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        System.out.print("Enter your name: ");
        String name = scanner.nextLine();
        
        System.out.print("Enter your age: ");
        int age = scanner.nextInt();
        
        System.out.println("Hello " + name + "!");
        System.out.println("You are " + age + " years old.");
        
        scanner.close();
    }
}`,
        instructions: 'Use Scanner for input!',
        hints: ['Import Scanner class', 'Create Scanner object', 'Use nextLine() and nextInt()'],
        objectives: ['Use Scanner', 'Handle user input', 'Read different types']
      },
      {
        id: 'java-basics-4',
        title: 'Conditionals',
        description: 'Make decisions in code',
        type: 'interactive',
        xp: 100,
        content: `public class Main {
    public static void main(String[] args) {
        int score = 85;
        
        if (score >= 90) {
            System.out.println("Grade: A");
        } else if (score >= 80) {
            System.out.println("Grade: B");
        } else if (score >= 70) {
            System.out.println("Grade: C");
        } else {
            System.out.println("Grade: F");
        }
        
        String status = (score >= 60) ? "Pass" : "Fail";
        System.out.println("Status: " + status);
    }
}`,
        instructions: 'Use if/else and ternary!',
        hints: ['Conditions in ()', 'Use {} for blocks', '? : is ternary operator'],
        objectives: ['Use conditionals', 'Understand ternary', 'Compare values']
      },
      {
        id: 'java-basics-5',
        title: 'For Loops',
        description: 'Repeat code efficiently',
        type: 'interactive',
        xp: 125,
        content: `public class Main {
    public static void main(String[] args) {
        // Count from 1 to 5
        for (int i = 1; i <= 5; i++) {
            System.out.println("Count: " + i);
        }
        
        // Multiplication table
        int num = 5;
        System.out.println("\\n" + num + " times table:");
        for (int i = 1; i <= 10; i++) {
            System.out.println(num + " x " + i + " = " + (num * i));
        }
    }
}`,
        instructions: 'Master for loops!',
        hints: ['for (init; condition; update)', 'i++ increments', 'Use \\n for new line'],
        objectives: ['Use for loops', 'Understand syntax', 'Create iterations']
      },
      {
        id: 'java-basics-6',
        title: 'While Loops',
        description: 'Loop with conditions',
        type: 'interactive',
        xp: 125,
        content: `public class Main {
    public static void main(String[] args) {
        int count = 5;
        
        System.out.println("Countdown:");
        while (count > 0) {
            System.out.println(count + "...");
            count--;
        }
        System.out.println("Blast off!");
    }
}`,
        instructions: 'Use while loops!',
        hints: ['while (condition)', 'Update inside loop', 'Avoid infinite loops'],
        objectives: ['Use while loops', 'Control iterations', 'Update counters']
      },
      {
        id: 'java-basics-7',
        title: 'Arrays',
        description: 'Store multiple values',
        type: 'interactive',
        xp: 150,
        content: `public class Main {
    public static void main(String[] args) {
        // Fixed-size array
        int[] numbers = {10, 20, 30, 40, 50};
        
        System.out.println("Array elements:");
        for (int i = 0; i < numbers.length; i++) {
            System.out.println("numbers[" + i + "] = " + numbers[i]);
        }
        
        // Calculate sum
        int sum = 0;
        for (int num : numbers) {
            sum += num;
        }
        System.out.println("Sum: " + sum);
    }
}`,
        instructions: 'Work with arrays!',
        hints: ['Use [] to declare', '.length for size', 'Enhanced for loop with :'],
        objectives: ['Create arrays', 'Access elements', 'Use enhanced for']
      },
      {
        id: 'java-basics-8',
        title: 'Methods',
        description: 'Organize code into methods',
        type: 'interactive',
        xp: 150,
        content: `public class Main {
    // Method with return value
    public static int add(int a, int b) {
        return a + b;
    }
    
    // Method without return (void)
    public static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }
    
    public static void main(String[] args) {
        greet("Alex");
        
        int result = add(10, 5);
        System.out.println("10 + 5 = " + result);
        
        System.out.println("20 + 15 = " + add(20, 15));
    }
}`,
        instructions: 'Create reusable methods!',
        hints: ['public static for now', 'Declare return type', 'void for no return'],
        objectives: ['Define methods', 'Use parameters', 'Return values']
      },
      {
        id: 'java-basics-9',
        title: 'Classes & Objects',
        description: 'Object-oriented programming',
        type: 'interactive',
        xp: 200,
        content: `class Student {
    String name;
    int age;
    
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    public void introduce() {
        System.out.println("Hi, I'm " + name + " and I'm " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student student1 = new Student("Alex", 16);
        Student student2 = new Student("Sam", 17);
        
        student1.introduce();
        student2.introduce();
    }
}`,
        instructions: 'Create classes and objects!',
        hints: ['class defines blueprint', 'Constructor initializes', 'new creates objects'],
        objectives: ['Define classes', 'Create objects', 'Use constructors']
      },
      {
        id: 'java-basics-10',
        title: 'Final Challenge',
        description: 'Build a bank account',
        type: 'challenge',
        xp: 250,
        content: `class BankAccount {
    private String owner;
    private double balance;
    
    public BankAccount(String owner, double initialBalance) {
        this.owner = owner;
        this.balance = initialBalance;
    }
    
    public void deposit(double amount) {
        balance += amount;
        System.out.println("Deposited: $" + amount);
    }
    
    public void withdraw(double amount) {
        if (amount <= balance) {
            balance -= amount;
            System.out.println("Withdrew: $" + amount);
        } else {
            System.out.println("Insufficient funds!");
        }
    }
    
    public void showBalance() {
        System.out.println(owner + "'s balance: $" + balance);
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount("Alex", 1000);
        account.showBalance();
        account.deposit(500);
        account.withdraw(200);
        account.showBalance();
    }
}`,
        instructions: 'Complete this bank account!',
        hints: ['Use private fields', 'Validate withdrawals', 'Test all methods'],
        objectives: ['Build complete class', 'Use encapsulation', 'Handle edge cases']
      }
    ]
  },
  {
    id: 'c-basics',
    title: 'C Programming',
    description: 'Master the fundamentals of C programming',
    icon: '©️',
    color: 'from-gray-600 to-blue-700',
    difficulty: 'Beginner',
    estimatedTime: '12 hours',
    totalLessons: 10,
    completedLessons: 0,
    progress: 0,
    xpReward: 150,
    badgeId: 'c-master',
    lessons: [
      {
        id: 'c-basics-1',
        title: 'Hello World in C',
        description: 'Your first C program',
        type: 'interactive',
        xp: 50,
        content: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    printf("Welcome to C Programming!\\n");
    return 0;
}`,
        instructions: 'Run this code to see your first C output!',
        hints: ['#include adds libraries', 'main() is the entry point', 'printf() prints to console', 'return 0 means success'],
        objectives: ['Understand C program structure', 'Use printf function', 'Compile and run C code']
      },
      {
        id: 'c-basics-2',
        title: 'Variables and Data Types',
        description: 'Store and manipulate data',
        type: 'interactive',
        xp: 75,
        content: `#include <stdio.h>

int main() {
    // Different data types
    int age = 25;
    float height = 5.9;
    char grade = 'A';
    
    printf("Age: %d\\n", age);
    printf("Height: %.1f feet\\n", height);
    printf("Grade: %c\\n", grade);
    
    return 0;
}`,
        instructions: 'Learn about C data types and variables!',
        hints: ['int for integers', 'float for decimals', 'char for single characters', '%d, %f, %c are format specifiers'],
        objectives: ['Declare variables', 'Use different data types', 'Print formatted output']
      },
      {
        id: 'c-basics-3',
        title: 'Operators and Expressions',
        description: 'Perform calculations',
        type: 'interactive',
        xp: 100,
        content: `#include <stdio.h>

int main() {
    int a = 15, b = 4;
    
    printf("Addition: %d + %d = %d\\n", a, b, a + b);
    printf("Subtraction: %d - %d = %d\\n", a, b, a - b);
    printf("Multiplication: %d * %d = %d\\n", a, b, a * b);
    printf("Division: %d / %d = %d\\n", a, b, a / b);
    printf("Modulus: %d %% %d = %d\\n", a, b, a % b);
    
    return 0;
}`,
        instructions: 'Practice arithmetic operations in C!',
        hints: ['+ for addition', '- for subtraction', '* for multiplication', '/ for division', '% for remainder'],
        objectives: ['Use arithmetic operators', 'Perform calculations', 'Understand integer division']
      },
      {
        id: 'c-basics-4',
        title: 'Input and Output',
        description: 'Read user input',
        type: 'interactive',
        xp: 100,
        content: `#include <stdio.h>

int main() {
    int num;
    float price;
    char initial;
    
    printf("Enter a number: ");
    scanf("%d", &num);
    
    printf("Enter a price: ");
    scanf("%f", &price);
    
    printf("Enter your initial: ");
    scanf(" %c", &initial);
    
    printf("\\nYou entered: %d, $%.2f, %c\\n", num, price, initial);
    
    return 0;
}`,
        instructions: 'Learn to read user input with scanf!',
        hints: ['scanf reads input', 'Use & for addresses', 'Format specifiers match data types', 'Space before %c skips whitespace'],
        objectives: ['Use scanf function', 'Read different data types', 'Format output with printf']
      },
      {
        id: 'c-basics-5',
        title: 'Conditional Statements',
        description: 'Make decisions in code',
        type: 'interactive',
        xp: 125,
        content: `#include <stdio.h>

int main() {
    int score;
    
    printf("Enter your score (0-100): ");
    scanf("%d", &score);
    
    if (score >= 90) {
        printf("Grade: A - Excellent!\\n");
    } else if (score >= 80) {
        printf("Grade: B - Good job!\\n");
    } else if (score >= 70) {
        printf("Grade: C - Fair\\n");
    } else if (score >= 60) {
        printf("Grade: D - Needs improvement\\n");
    } else {
        printf("Grade: F - Failed\\n");
    }
    
    return 0;
}`,
        instructions: 'Use if-else statements to make decisions!',
        hints: ['if checks conditions', 'else if for multiple conditions', 'else for default case', 'Use comparison operators: ==, !=, <, >, <=, >='],
        objectives: ['Write if statements', 'Use else if', 'Compare values']
      },
      {
        id: 'c-basics-6',
        title: 'Loops - For Loop',
        description: 'Repeat actions',
        type: 'interactive',
        xp: 125,
        content: `#include <stdio.h>

int main() {
    // Print numbers 1 to 10
    printf("Numbers 1 to 10:\\n");
    for (int i = 1; i <= 10; i++) {
        printf("%d ", i);
    }
    printf("\\n\\n");
    
    // Multiplication table
    int num = 5;
    printf("Multiplication table of %d:\\n", num);
    for (int i = 1; i <= 10; i++) {
        printf("%d x %d = %d\\n", num, i, num * i);
    }
    
    return 0;
}`,
        instructions: 'Master for loops!',
        hints: ['for has 3 parts: init, condition, increment', 'i++ increments by 1', 'Loop continues while condition is true'],
        objectives: ['Write for loops', 'Use loop counter', 'Create patterns']
      },
      {
        id: 'c-basics-7',
        title: 'While Loop',
        description: 'Condition-based loops',
        type: 'interactive',
        xp: 150,
        content: `#include <stdio.h>

int main() {
    int number = 1;
    int sum = 0;
    
    // Sum numbers 1 to 10
    while (number <= 10) {
        sum += number;
        number++;
    }
    printf("Sum of 1 to 10: %d\\n\\n", sum);
    
    // Countdown
    int count = 5;
    printf("Countdown:\\n");
    while (count > 0) {
        printf("%d...\\n", count);
        count--;
    }
    printf("Blast off!\\n");
    
    return 0;
}`,
        instructions: 'Learn while loops!',
        hints: ['while checks condition first', 'Loop continues while true', 'Be careful of infinite loops', '+= adds to variable'],
        objectives: ['Use while loops', 'Update loop variables', 'Avoid infinite loops']
      },
      {
        id: 'c-basics-8',
        title: 'Arrays',
        description: 'Store multiple values',
        type: 'interactive',
        xp: 150,
        content: `#include <stdio.h>

int main() {
    int numbers[5] = {10, 20, 30, 40, 50};
    
    printf("Array elements:\\n");
    for (int i = 0; i < 5; i++) {
        printf("numbers[%d] = %d\\n", i, numbers[i]);
    }
    
    // Calculate sum and average
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum += numbers[i];
    }
    float average = sum / 5.0;
    
    printf("\\nSum: %d\\n", sum);
    printf("Average: %.2f\\n", average);
    
    return 0;
}`,
        instructions: 'Work with arrays!',
        hints: ['Arrays store multiple values', 'Index starts at 0', 'Use loops to process arrays', 'Declare with size in brackets'],
        objectives: ['Create arrays', 'Access elements', 'Loop through arrays']
      },
      {
        id: 'c-basics-9',
        title: 'Functions',
        description: 'Reusable code blocks',
        type: 'interactive',
        xp: 200,
        content: `#include <stdio.h>

// Function to add two numbers
int add(int a, int b) {
    return a + b;
}

// Function to check if even
int isEven(int num) {
    return num % 2 == 0;
}

// Function to print pattern
void printStars(int n) {
    for (int i = 0; i < n; i++) {
        printf("* ");
    }
    printf("\\n");
}

int main() {
    int result = add(10, 20);
    printf("10 + 20 = %d\\n", result);
    
    if (isEven(8)) {
        printf("8 is even\\n");
    }
    
    printStars(5);
    
    return 0;
}`,
        instructions: 'Create and use functions!',
        hints: ['Functions have return type', 'void means no return', 'Pass parameters in parentheses', 'return sends value back'],
        objectives: ['Define functions', 'Call functions', 'Return values']
      },
      {
        id: 'c-basics-10',
        title: 'Pointers',
        description: 'Work with memory addresses',
        type: 'challenge',
        xp: 250,
        content: `#include <stdio.h>

int main() {
    int num = 42;
    int *ptr = &num;  // Pointer to num
    
    printf("Value of num: %d\\n", num);
    printf("Address of num: %p\\n", (void*)&num);
    printf("Value of ptr: %p\\n", (void*)ptr);
    printf("Value at ptr: %d\\n", *ptr);
    
    // Modify through pointer
    *ptr = 100;
    printf("\\nAfter *ptr = 100:\\n");
    printf("Value of num: %d\\n", num);
    
    // Array and pointer
    int arr[3] = {10, 20, 30};
    int *arrPtr = arr;
    
    printf("\\nArray elements:\\n");
    for (int i = 0; i < 3; i++) {
        printf("%d ", *(arrPtr + i));
    }
    printf("\\n");
    
    return 0;
}`,
        instructions: 'Master pointers - the power of C!',
        hints: ['* declares pointer', '& gets address', '*ptr accesses value at address', 'Pointers enable dynamic memory'],
        objectives: ['Declare pointers', 'Use address operator', 'Dereference pointers', 'Understand pointer arithmetic']
      }
    ]
  },
  {
    id: 'data-structures',
    title: 'Data Structures',
    description: 'Master essential data structures',
    icon: '🏗️',
    color: 'from-purple-500 to-pink-500',
    difficulty: 'Intermediate',
    estimatedTime: '15 hours',
    totalLessons: 15,
    completedLessons: 0,
    progress: 0,
    xpReward: 200,
    badgeId: 'data-master',
    lessons: [
      {
        id: 'ds-1',
        title: 'Introduction to Data Structures',
        description: 'Understanding data organization',
        type: 'interactive',
        xp: 100,
        content: `# Data Structures Overview
# Learn how to organize and store data efficiently

# Simple array example
numbers = [1, 2, 3, 4, 5]
print("Array:", numbers)

# Accessing elements
print("First element:", numbers[0])
print("Last element:", numbers[-1])

# Time complexity matters!
# Array access: O(1) - constant time
# Array search: O(n) - linear time`,
        instructions: 'Learn about different data structures and their uses!',
        hints: ['Data structures organize data', 'Different structures for different needs', 'Time complexity affects performance'],
        objectives: ['Understand data structures', 'Learn about complexity', 'Choose right structure']
      },
      {
        id: 'ds-2',
        title: 'Arrays and Dynamic Arrays',
        description: 'Sequential data storage',
        type: 'interactive',
        xp: 125,
        content: `# Array operations in Python (lists are dynamic)
arr = []

# Adding elements - O(1) amortized
arr.append(10)
arr.append(20)
arr.append(30)
print("Array:", arr)

# Inserting at specific position - O(n)
arr.insert(1, 15)
print("After insert:", arr)

# Removing element - O(n)
arr.remove(15)
print("After remove:", arr)

# Accessing by index - O(1)
print("Element at index 1:", arr[1])`,
        instructions: 'Practice array operations!',
        hints: ['append is fast', 'insert/remove can be slow', 'Access by index is instant'],
        objectives: ['Perform array operations', 'Understand time complexity', 'Use arrays efficiently']
      },
      {
        id: 'ds-3',
        title: 'Linked Lists',
        description: 'Node-based data structure',
        type: 'interactive',
        xp: 150,
        content: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
    
    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_node
    
    def display(self):
        current = self.head
        while current:
            print(current.data, end=" -> ")
            current = current.next
        print("None")

ll = LinkedList()
ll.append(10)
ll.append(20)
ll.append(30)
ll.display()`,
        instructions: 'Implement a linked list!',
        hints: ['Each node points to next', 'Head is first node', 'Traverse with while loop'],
        objectives: ['Create linked list', 'Add nodes', 'Traverse list']
      },
      {
        id: 'ds-4',
        title: 'Stacks',
        description: 'Last In First Out (LIFO)',
        type: 'interactive',
        xp: 150,
        content: `class Stack:
    def __init__(self):
        self.items = []
    
    def push(self, item):
        self.items.append(item)
    
    def pop(self):
        if not self.is_empty():
            return self.items.pop()
        return None
    
    def peek(self):
        if not self.is_empty():
            return self.items[-1]
        return None
    
    def is_empty(self):
        return len(self.items) == 0
    
    def size(self):
        return len(self.items)

stack = Stack()
stack.push(1)
stack.push(2)
stack.push(3)
print("Top:", stack.peek())
print("Pop:", stack.pop())
print("Size:", stack.size())`,
        instructions: 'Implement a stack!',
        hints: ['LIFO - Last In First Out', 'push adds to top', 'pop removes from top'],
        objectives: ['Create stack', 'Push and pop', 'Use in algorithms']
      },
      {
        id: 'ds-5',
        title: 'Queues',
        description: 'First In First Out (FIFO)',
        type: 'interactive',
        xp: 150,
        content: `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()
    
    def enqueue(self, item):
        self.items.append(item)
    
    def dequeue(self):
        if not self.is_empty():
            return self.items.popleft()
        return None
    
    def front(self):
        if not self.is_empty():
            return self.items[0]
        return None
    
    def is_empty(self):
        return len(self.items) == 0

queue = Queue()
queue.enqueue("First")
queue.enqueue("Second")
queue.enqueue("Third")
print("Front:", queue.front())
print("Dequeue:", queue.dequeue())
print("Front now:", queue.front())`,
        instructions: 'Implement a queue!',
        hints: ['FIFO - First In First Out', 'enqueue adds to back', 'dequeue removes from front'],
        objectives: ['Create queue', 'Enqueue and dequeue', 'Understand FIFO']
      },
      {
        id: 'ds-6',
        title: 'Hash Tables',
        description: 'Key-value storage',
        type: 'interactive',
        xp: 175,
        content: `# Python dictionaries are hash tables
hash_table = {}

# Adding key-value pairs - O(1) average
hash_table["name"] = "Alice"
hash_table["age"] = 25
hash_table["city"] = "New York"

print("Hash table:", hash_table)

# Accessing values - O(1) average
print("Name:", hash_table["name"])

# Checking if key exists
if "age" in hash_table:
    print("Age exists:", hash_table["age"])

# Removing key-value pair
del hash_table["city"]
print("After delete:", hash_table)

# Iterating
for key, value in hash_table.items():
    print(f"{key}: {value}")`,
        instructions: 'Work with hash tables!',
        hints: ['Fast lookups O(1)', 'Stores key-value pairs', 'Use for quick access'],
        objectives: ['Use hash tables', 'Add and remove entries', 'Understand hashing']
      },
      {
        id: 'ds-7',
        title: 'Binary Trees',
        description: 'Hierarchical data structure',
        type: 'interactive',
        xp: 200,
        content: `class TreeNode:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

class BinaryTree:
    def __init__(self, root_data):
        self.root = TreeNode(root_data)
    
    def inorder(self, node):
        if node:
            self.inorder(node.left)
            print(node.data, end=" ")
            self.inorder(node.right)

# Create tree
tree = BinaryTree(1)
tree.root.left = TreeNode(2)
tree.root.right = TreeNode(3)
tree.root.left.left = TreeNode(4)
tree.root.left.right = TreeNode(5)

print("Inorder traversal:")
tree.inorder(tree.root)`,
        instructions: 'Implement a binary tree!',
        hints: ['Each node has at most 2 children', 'Root is top node', 'Traversal visits all nodes'],
        objectives: ['Create binary tree', 'Add nodes', 'Traverse tree']
      },
      {
        id: 'ds-8',
        title: 'Binary Search Trees',
        description: 'Ordered binary tree',
        type: 'interactive',
        xp: 200,
        content: `class BSTNode:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None
    
    def insert(self, data):
        if not self.root:
            self.root = BSTNode(data)
        else:
            self._insert_recursive(self.root, data)
    
    def _insert_recursive(self, node, data):
        if data < node.data:
            if node.left is None:
                node.left = BSTNode(data)
            else:
                self._insert_recursive(node.left, data)
        else:
            if node.right is None:
                node.right = BSTNode(data)
            else:
                self._insert_recursive(node.right, data)
    
    def search(self, data):
        return self._search_recursive(self.root, data)
    
    def _search_recursive(self, node, data):
        if not node or node.data == data:
            return node
        if data < node.data:
            return self._search_recursive(node.left, data)
        return self._search_recursive(node.right, data)

bst = BST()
bst.insert(50)
bst.insert(30)
bst.insert(70)
bst.insert(20)
bst.insert(40)

found = bst.search(40)
print("Found 40:", found is not None)`,
        instructions: 'Implement BST operations!',
        hints: ['Left < Parent < Right', 'Search is O(log n) average', 'Maintains sorted order'],
        objectives: ['Insert into BST', 'Search efficiently', 'Understand BST properties']
      },
      {
        id: 'ds-9',
        title: 'Heaps',
        description: 'Priority queue structure',
        type: 'interactive',
        xp: 200,
        content: `import heapq

# Min heap (default in Python)
min_heap = []
heapq.heappush(min_heap, 5)
heapq.heappush(min_heap, 2)
heapq.heappush(min_heap, 8)
heapq.heappush(min_heap, 1)

print("Min heap:", min_heap)
print("Pop min:", heapq.heappop(min_heap))
print("After pop:", min_heap)

# Max heap (negate values)
max_heap = []
for num in [5, 2, 8, 1]:
    heapq.heappush(max_heap, -num)

print("\\nMax (negated):", [-x for x in max_heap])
max_val = -heapq.heappop(max_heap)
print("Pop max:", max_val)`,
        instructions: 'Work with heaps!',
        hints: ['Min heap: smallest at top', 'Max heap: largest at top', 'Insert/delete O(log n)'],
        objectives: ['Use heaps', 'Priority queue operations', 'Understand heap properties']
      },
      {
        id: 'ds-10',
        title: 'Graphs - Representation',
        description: 'Connected data structures',
        type: 'interactive',
        xp: 225,
        content: `# Adjacency List representation
class Graph:
    def __init__(self):
        self.graph = {}
    
    def add_vertex(self, vertex):
        if vertex not in self.graph:
            self.graph[vertex] = []
    
    def add_edge(self, v1, v2):
        self.add_vertex(v1)
        self.add_vertex(v2)
        self.graph[v1].append(v2)
        self.graph[v2].append(v1)
    
    def display(self):
        for vertex, neighbors in self.graph.items():
            print(f"{vertex}: {neighbors}")

g = Graph()
g.add_edge('A', 'B')
g.add_edge('A', 'C')
g.add_edge('B', 'D')
g.add_edge('C', 'D')

print("Graph (Adjacency List):")
g.display()`,
        instructions: 'Represent graphs!',
        hints: ['Vertices and edges', 'Adjacency list efficient', 'Represents connections'],
        objectives: ['Create graph', 'Add vertices and edges', 'Understand representations']
      },
      {
        id: 'ds-11',
        title: 'Graph Traversal - BFS',
        description: 'Breadth-First Search',
        type: 'interactive',
        xp: 225,
        content: `from collections import deque

def bfs(graph, start):
    visited = set()
    queue = deque([start])
    visited.add(start)
    result = []
    
    while queue:
        vertex = queue.popleft()
        result.append(vertex)
        
        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    
    return result

graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
}

print("BFS from A:", bfs(graph, 'A'))`,
        instructions: 'Implement BFS!',
        hints: ['Uses queue', 'Level by level', 'Finds shortest path'],
        objectives: ['Implement BFS', 'Use queue for traversal', 'Visit all nodes']
      },
      {
        id: 'ds-12',
        title: 'Graph Traversal - DFS',
        description: 'Depth-First Search',
        type: 'interactive',
        xp: 225,
        content: `def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()
    
    visited.add(start)
    result = [start]
    
    for neighbor in graph[start]:
        if neighbor not in visited:
            result.extend(dfs(graph, neighbor, visited))
    
    return result

graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
}

print("DFS from A:", dfs(graph, 'A'))

# Iterative DFS with stack
def dfs_iterative(graph, start):
    visited = set()
    stack = [start]
    result = []
    
    while stack:
        vertex = stack.pop()
        if vertex not in visited:
            visited.add(vertex)
            result.append(vertex)
            stack.extend(reversed(graph[vertex]))
    
    return result

print("DFS iterative:", dfs_iterative(graph, 'A'))`,
        instructions: 'Implement DFS!',
        hints: ['Uses stack/recursion', 'Goes deep first', 'Explores paths fully'],
        objectives: ['Implement DFS', 'Use recursion', 'Compare with BFS']
      },
      {
        id: 'ds-13',
        title: 'Sorting Algorithms',
        description: 'Arrange data in order',
        type: 'interactive',
        xp: 250,
        content: `# Bubble Sort - O(n²)
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

# Quick Sort - O(n log n) average
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

arr = [64, 34, 25, 12, 22, 11, 90]
print("Original:", arr)
print("Bubble sorted:", bubble_sort(arr.copy()))
print("Quick sorted:", quick_sort(arr))`,
        instructions: 'Compare sorting algorithms!',
        hints: ['Different algorithms, different speeds', 'Quick sort is faster', 'Understand time complexity'],
        objectives: ['Implement sorting', 'Compare algorithms', 'Understand Big O']
      },
      {
        id: 'ds-14',
        title: 'Searching Algorithms',
        description: 'Find elements efficiently',
        type: 'interactive',
        xp: 250,
        content: `# Linear Search - O(n)
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

# Binary Search - O(log n) - requires sorted array
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1

arr = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 78]
target = 23

print("Array:", arr)
print(f"Linear search for {target}:", linear_search(arr, target))
print(f"Binary search for {target}:", binary_search(arr, target))`,
        instructions: 'Compare search algorithms!',
        hints: ['Linear checks each element', 'Binary divides and conquers', 'Binary needs sorted array'],
        objectives: ['Implement searches', 'Understand efficiency', 'Choose right algorithm']
      },
      {
        id: 'ds-15',
        title: 'Final Challenge - LRU Cache',
        description: 'Build advanced data structure',
        type: 'challenge',
        xp: 300,
        content: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cache = OrderedDict()
        self.capacity = capacity
    
    def get(self, key):
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    
    def put(self, key, value):
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)
    
    def display(self):
        print("Cache:", list(self.cache.items()))

# Test LRU Cache
cache = LRUCache(3)
cache.put(1, "one")
cache.put(2, "two")
cache.put(3, "three")
cache.display()

cache.get(1)  # Access 1
cache.put(4, "four")  # Evicts 2
cache.display()

print("Get 2:", cache.get(2))  # Returns -1`,
        instructions: 'Implement LRU Cache combining multiple data structures!',
        hints: ['Combines hash table and linked list', 'Evicts least recently used', 'O(1) operations'],
        objectives: ['Build complex structure', 'Combine concepts', 'Optimize performance']
      }
    ]
  }
];

/**
 * Achievement Badges that can be earned
 */
export const badges = [
  {
    id: 'python-novice',
    name: 'Python Novice',
    description: 'Complete Python Fundamentals course',
    icon: '🐍',
    rarity: 'common',
    xpReward: 100,
    requirement: {
      type: 'course_complete',
      courseId: 'python-basics'
    }
  },
  {
    id: 'first-steps',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: '👣',
    rarity: 'common',
    xpReward: 50,
    requirement: {
      type: 'lessons_complete',
      count: 1
    }
  },
  {
    id: 'quick-learner',
    name: 'Quick Learner',
    description: 'Complete 5 lessons in one day',
    icon: '⚡',
    rarity: 'rare',
    xpReward: 150,
    requirement: {
      type: 'daily_lessons',
      count: 5
    }
  },
  {
    id: 'streak-master',
    name: 'Streak Master',
    description: 'Maintain a 7-day learning streak',
    icon: '🔥',
    rarity: 'epic',
    xpReward: 300,
    requirement: {
      type: 'streak',
      days: 7
    }
  },
  {
    id: 'loop-expert',
    name: 'Loop Expert',
    description: 'Master loops in Python',
    icon: '🔁',
    rarity: 'uncommon',
    xpReward: 100,
    requirement: {
      type: 'lesson_complete',
      lessonIds: ['python-basics-6', 'python-basics-7']
    }
  },
  {
    id: 'function-master',
    name: 'Function Master',
    description: 'Master functions',
    icon: '🎯',
    rarity: 'uncommon',
    xpReward: 150,
    requirement: {
      type: 'lesson_complete',
      lessonIds: ['python-basics-9']
    }
  },
  {
    id: 'js-rookie',
    name: 'JavaScript Rookie',
    description: 'Complete JavaScript Essentials',
    icon: '⚡',
    rarity: 'common',
    xpReward: 120,
    requirement: {
      type: 'course_complete',
      courseId: 'javascript-basics'
    }
  },
  {
    id: 'data-master',
    name: 'Data Structures Master',
    description: 'Complete Data Structures course',
    icon: '🏗️',
    rarity: 'rare',
    xpReward: 200,
    requirement: {
      type: 'course_complete',
      courseId: 'data-structures'
    }
  },
  {
    id: 'completionist',
    name: 'Completionist',
    description: 'Complete all available courses',
    icon: '👑',
    rarity: 'legendary',
    xpReward: 500,
    requirement: {
      type: 'all_courses_complete'
    }
  }
];

/**
 * Daily Quests
 */
export const dailyQuests = [
  {
    id: 'quest-1',
    title: 'Complete 3 Lessons',
    description: 'Finish any 3 lessons today',
    icon: '📚',
    target: 3,
    progress: 0,
    reward: 100,
    completed: false
  },
  {
    id: 'quest-2',
    title: 'Earn 200 XP',
    description: 'Collect 200 XP from activities',
    icon: '⭐',
    target: 200,
    progress: 0,
    reward: 50,
    completed: false
  },
  {
    id: 'quest-3',
    title: 'Practice Loops',
    description: 'Complete a loop-related lesson',
    icon: '🔁',
    target: 1,
    progress: 0,
    reward: 75,
    completed: false
  }
];
