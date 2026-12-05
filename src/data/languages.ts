export type Lesson = {
  title: string
  intro: string
  code?: string
  points?: string[]
  example?: string
}

export type Topic = {
  id: string
  title: string
  lessons: Lesson[]
}

export type Language = {
  id: string
  name: string
  emoji: string
  color: string
  tagline: string
  topics: Topic[]
}

export const languages: Language[] = [
  {
    id: 'python',
    name: 'Python',
    emoji: '🐍',
    color: 'from-yellow-400 to-green-500',
    tagline: 'The friendliest language to start with',
    topics: [
      {
        id: 'basics',
        title: 'Basics',
        lessons: [
          {
            title: 'What is Python?',
            intro: 'Python is a programming language. Think of it as a way to talk to your computer using simple English-like words. It is used for websites, data, AI, and almost everything.',
            points: ['Easy to read, like plain English', 'Free and open source', 'Huge community and lots of free libraries'],
          },
          {
            title: 'Your first program',
            intro: 'The classic first program prints "Hello, World!" to the screen.',
            code: `print("Hello, World!")`,
            points: ['print() shows text on the screen', 'Text goes inside quotes', 'No semicolon needed'],
          },
          {
            title: 'Variables',
            intro: 'A variable is a box with a name where you store a value.',
            code: `name = "Yogesh"
age = 22
height = 5.9
print(name, age, height)`,
            points: ['No need to declare type', 'Use = to assign', 'Names should be meaningful'],
          },
          {
            title: 'Data types',
            intro: 'Python has a few basic types of data.',
            code: `x = 5        # int
y = 3.14     # float
z = "hi"     # str
b = True     # bool
print(type(x), type(y), type(z), type(b))`,
            points: ['int: whole numbers', 'float: decimals', 'str: text', 'bool: True/False'],
          },
        ],
      },
      {
        id: 'control',
        title: 'Control Flow',
        lessons: [
          {
            title: 'If / Else',
            intro: 'Make decisions in your code.',
            code: `age = 18
if age >= 18:
    print("Adult")
else:
    print("Minor")`,
            points: ['Indentation matters in Python', 'Condition must be True/False', 'elif for multiple checks'],
          },
          {
            title: 'For loop',
            intro: 'Repeat something a number of times.',
            code: `for i in range(5):
    print("Hello", i)`,
            points: ['range(5) gives 0..4', 'Loop body is indented', 'Can loop over lists too'],
          },
          {
            title: 'While loop',
            intro: 'Repeat while a condition is true.',
            code: `count = 0
while count < 3:
    print(count)
    count += 1`,
            points: ['Be careful of infinite loops', 'Update the variable inside', 'break exits early'],
          },
        ],
      },
      {
        id: 'functions',
        title: 'Functions',
        lessons: [
          {
            title: 'Defining a function',
            intro: 'A function is a reusable block of code.',
            code: `def greet(name):
    return "Hello " + name

print(greet("Yogesh"))`,
            points: ['def keyword', 'Parameters in parentheses', 'return sends a value back'],
          },
          {
            title: 'Default arguments',
            intro: 'Give parameters default values.',
            code: `def greet(name="friend"):
    print("Hi", name)

greet()
greet("Ana")`,
          },
        ],
      },
      {
        id: 'lists',
        title: 'Lists & Dicts',
        lessons: [
          {
            title: 'Lists',
            intro: 'A list holds many values in order.',
            code: `fruits = ["apple", "banana", "mango"]
fruits.append("grape")
print(fruits[0], len(fruits))`,
            points: ['Index starts at 0', 'append adds to end', 'len gives count'],
          },
          {
            title: 'Dictionaries',
            intro: 'Store key-value pairs.',
            code: `person = {"name": "Yogesh", "age": 22}
print(person["name"])
person["city"] = "Pune"`,
            points: ['Keys are usually strings', 'Access with [key]', 'Mutable'],
          },
        ],
      },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    emoji: '🟨',
    color: 'from-yellow-300 to-amber-500',
    tagline: 'The language of the web browser',
    topics: [
      {
        id: 'basics',
        title: 'Basics',
        lessons: [
          { title: 'What is JavaScript?', intro: 'JavaScript makes web pages interactive. It runs in the browser and on servers (Node.js).', points: ['Dynamic typing', 'Runs everywhere', 'Huge ecosystem'] },
          { title: 'Your first program', intro: 'Print to the console.', code: `console.log("Hello, World!");`, points: ['console.log prints output', 'Semicolons optional', 'Strings in quotes'] },
          { title: 'Variables', intro: 'Use let and const.', code: `let name = "Yogesh";
const age = 22;
console.log(name, age);`, points: ['let: can change', 'const: cannot reassign', 'Avoid var in modern code'] },
          { title: 'Data types', intro: 'JS has primitives and objects.', code: `const x = 5;        // number
const y = 3.14;     // number
const z = "hi";     // string
const b = true;     // boolean
console.log(typeof x, typeof z);` },
        ],
      },
      {
        id: 'control',
        title: 'Control Flow',
        lessons: [
          { title: 'If / Else', intro: 'Branching.', code: `const age = 18;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}` },
          { title: 'For loop', intro: 'Classic for loop.', code: `for (let i = 0; i < 5; i++) {
  console.log("Hello", i);
}` },
          { title: 'While loop', intro: 'Loop while condition holds.', code: `let count = 0;
while (count < 3) {
  console.log(count);
  count++;
}` },
        ],
      },
      {
        id: 'functions',
        title: 'Functions',
        lessons: [
          { title: 'Function declaration', intro: 'Reusable code.', code: `function greet(name) {
  return "Hello " + name;
}
console.log(greet("Yogesh"));` },
          { title: 'Arrow functions', intro: 'Shorter syntax.', code: `const greet = (name) => "Hello " + name;
console.log(greet("Ana"));` },
        ],
      },
      {
        id: 'arrays',
        title: 'Arrays & Objects',
        lessons: [
          { title: 'Arrays', intro: 'Ordered lists.', code: `const fruits = ["apple", "banana", "mango"];
fruits.push("grape");
console.log(fruits[0], fruits.length);` },
          { title: 'Objects', intro: 'Key-value pairs.', code: `const person = { name: "Yogesh", age: 22 };
console.log(person.name);
person.city = "Pune";` },
        ],
      },
    ],
  },
  {
    id: 'java',
    name: 'Java',
    emoji: '☕',
    color: 'from-red-400 to-orange-500',
    tagline: 'Strong, typed, and everywhere',
    topics: [
      {
        id: 'basics',
        title: 'Basics',
        lessons: [
          { title: 'What is Java?', intro: 'Java is a statically typed, object-oriented language. "Write once, run anywhere."', points: ['Compiled to bytecode', 'Strong typing', 'Used in Android & enterprise'] },
          { title: 'Hello World', intro: 'Every Java program needs a main method.', code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}` },
          { title: 'Variables', intro: 'Declare type first.', code: `int age = 22;
double height = 5.9;
String name = "Yogesh";
boolean ok = true;
System.out.println(name);` },
        ],
      },
      {
        id: 'control',
        title: 'Control Flow',
        lessons: [
          { title: 'If / Else', intro: 'Branching.', code: `int age = 18;
if (age >= 18) {
  System.out.println("Adult");
} else {
  System.out.println("Minor");
}` },
          { title: 'For loop', intro: 'Counted loop.', code: `for (int i = 0; i < 5; i++) {
  System.out.println("Hello " + i);
}` },
          { title: 'While loop', intro: 'Loop while true.', code: `int count = 0;
while (count < 3) {
  System.out.println(count);
  count++;
}` },
        ],
      },
      {
        id: 'oop',
        title: 'OOP Basics',
        lessons: [
          { title: 'Classes & Objects', intro: 'A class is a blueprint; an object is an instance.', code: `class Person {
  String name;
  Person(String n) { name = n; }
  void greet() { System.out.println("Hi " + name); }
}
Person p = new Person("Yogesh");
p.greet();` },
        ],
      },
    ],
  },
  {
    id: 'cpp',
    name: 'C++',
    emoji: '⚙️',
    color: 'from-blue-400 to-indigo-500',
    tagline: 'Fast and close to the metal',
    topics: [
      {
        id: 'basics',
        title: 'Basics',
        lessons: [
          { title: 'What is C++?', intro: 'C++ is a fast, compiled language. Used in games, systems, and competitive programming.', points: ['Manual memory', 'Very fast', 'Foundation for many languages'] },
          { title: 'Hello World', intro: 'Include iostream and use cout.', code: `#include <iostream>
using namespace std;
int main() {
  cout << "Hello, World!" << endl;
  return 0;
}` },
          { title: 'Variables', intro: 'Typed variables.', code: `int age = 22;
double height = 5.9;
string name = "Yogesh";
bool ok = true;
cout << name;` },
        ],
      },
      {
        id: 'control',
        title: 'Control Flow',
        lessons: [
          { title: 'If / Else', intro: 'Branching.', code: `int age = 18;
if (age >= 18) cout << "Adult";
else cout << "Minor";` },
          { title: 'For loop', intro: 'Counted loop.', code: `for (int i = 0; i < 5; i++) {
  cout << "Hello " << i << endl;
}` },
        ],
      },
      {
        id: 'pointers',
        title: 'Pointers',
        lessons: [
          { title: 'What is a pointer?', intro: 'A pointer stores a memory address. & gets address, * dereferences.', code: `int x = 10;
int* p = &x;
cout << *p; // 10
*p = 20;
cout << x; // 20` },
        ],
      },
    ],
  },
  {
    id: 'c',
    name: 'C',
    emoji: '🔧',
    color: 'from-gray-400 to-gray-600',
    tagline: 'The mother of modern languages',
    topics: [
      {
        id: 'basics',
        title: 'Basics',
        lessons: [
          { title: 'What is C?', intro: 'C is a procedural language. Small, fast, and foundational.', points: ['No classes', 'Manual memory', 'OS-level work'] },
          { title: 'Hello World', intro: 'Use printf from stdio.', code: `#include <stdio.h>
int main() {
  printf("Hello, World!\\n");
  return 0;
}` },
          { title: 'Variables', intro: 'Typed variables.', code: `int age = 22;
float height = 5.9;
char name[] = "Yogesh";
printf("%s %d", name, age);` },
        ],
      },
      {
        id: 'control',
        title: 'Control Flow',
        lessons: [
          { title: 'If / Else', intro: 'Branching.', code: `int age = 18;
if (age >= 18) printf("Adult");
else printf("Minor");` },
          { title: 'For loop', intro: 'Counted loop.', code: `for (int i = 0; i < 5; i++) {
  printf("Hello %d\\n", i);
}` },
        ],
      },
    ],
  },
  {
    id: 'go',
    name: 'Go',
    emoji: '🐹',
    color: 'from-cyan-400 to-teal-500',
    tagline: 'Simple, fast, built for servers',
    topics: [
      {
        id: 'basics',
        title: 'Basics',
        lessons: [
          { title: 'What is Go?', intro: 'Go (Golang) is simple and fast. Great for backends and cloud tools.', points: ['Easy concurrency', 'Fast compile', 'Static typing'] },
          { title: 'Hello World', intro: 'Package main with main function.', code: `package main
import "fmt"
func main() {
  fmt.Println("Hello, World!")
}` },
          { title: 'Variables', intro: 'Use := for short declaration.', code: `name := "Yogesh"
age := 22
var height float64 = 5.9
fmt.Println(name, age, height)` },
        ],
      },
      {
        id: 'control',
        title: 'Control Flow',
        lessons: [
          { title: 'If / Else', intro: 'No parentheses needed.', code: `age := 18
if age >= 18 {
  fmt.Println("Adult")
} else {
  fmt.Println("Minor")
}` },
          { title: 'For loop', intro: 'Go only has for.', code: `for i := 0; i < 5; i++ {
  fmt.Println("Hello", i)
}` },
        ],
      },
      {
        id: 'functions',
        title: 'Functions',
        lessons: [
          { title: 'Functions', intro: 'Define with func.', code: `func greet(name string) string {
  return "Hello " + name
}
fmt.Println(greet("Yogesh"))` },
        ],
      },
    ],
  },
]