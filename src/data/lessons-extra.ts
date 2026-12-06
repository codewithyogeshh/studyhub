import type { Topic } from './languages'

// Extra topics for each language. They are appended after the starter topics in
// languages.ts, so beginners still see the basics first.
export const extraLanguageTopics: Record<string, Topic[]> = {
  python: [
    {
      id: 'strings',
      title: 'Strings',
      lessons: [
        {
          title: 'Working with text',
          intro: 'A string is text inside quotes. You can use single or double quotes, and add strings together with +.',
          code: `first = "Study"
second = "Hub"
print(first + second)      # StudyHub
print("Hi " * 3)           # Hi Hi Hi `,
          points: ['Strings are immutable — methods return a new string', 'len(text) gives the number of characters', 'Use \\n for a new line and \\t for a tab'],
        },
        {
          title: 'f-strings (best way to format)',
          intro: 'Put an f before the quotes and place variables inside curly braces. This is the cleanest way to build a message.',
          code: `name = "Yogesh"
marks = 87
print(f"{name} scored {marks} marks")
print(f"Average: {marks / 3:.2f}")   # 2 decimal places`,
          points: ['Readable and fast', 'Works with any expression inside {}', 'Use :.2f to round decimals'],
        },
        {
          title: 'Useful string methods',
          intro: 'Python strings come with ready-made methods for the tasks you do every day.',
          code: `s = "  Learn Python  "
print(s.strip())          # "Learn Python"
print(s.upper())          # "  LEARN PYTHON  "
print(s.replace("Python", "Go"))
print("python".startswith("py"))   # True
print("a,b,c".split(","))          # ['a', 'b', 'c']
print("-".join(["a", "b"]))        # a-b`,
          points: ['strip() removes spaces at both ends', 'split() turns text into a list', 'join() turns a list into text'],
        },
        {
          title: 'Slicing',
          intro: 'Slicing takes a piece of a string with start:stop (stop is not included).',
          code: `word = "Programming"
print(word[0])       # P
print(word[0:7])     # Program
print(word[-4:])     # ming
print(word[::-1])    # gnimmargorP (reversed)`,
          points: ['Index starts at 0', '-1 means the last character', 'Slicing never throws an index error'],
        },
        {
          title: 'Checking and searching',
          intro: 'Ask questions about text with in, find and isdigit.',
          code: `text = "python3"
print("py" in text)        # True
print(text.find("t"))      # 2
print("123".isdigit())     # True
print("abc".isalpha())     # True`,
          points: ['in is the simplest check', 'find() returns -1 when not found', 'isdigit/isalpha help validate input'],
        },
      ],
    },
    {
      id: 'oop',
      title: 'Classes & Objects',
      lessons: [
        {
          title: 'Your first class',
          intro: 'A class is a blueprint. An object is one real thing made from that blueprint.',
          code: `class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

s = Student("Asha", 91)
print(s.name, s.marks)`,
          points: ['__init__ runs when you create an object', 'self refers to the current object', 'Attributes are stored on self'],
        },
        {
          title: 'Methods',
          intro: 'A method is a function inside a class. It can read and change the object.',
          code: `class Student:
    def __init__(self, name):
        self.name = name
        self.marks = []

    def add(self, mark):
        self.marks.append(mark)

    def average(self):
        return sum(self.marks) / len(self.marks) if self.marks else 0

s = Student("Asha")
s.add(80); s.add(90)
print(s.average())   # 85.0`,
          points: ['Pass self as the first parameter', 'Methods can keep the object consistent', 'Return values instead of printing inside methods'],
        },
        {
          title: 'Inheritance',
          intro: 'A child class reuses a parent class and can add or override behaviour.',
          code: `class Person:
    def __init__(self, name):
        self.name = name

    def greet(self):
        return f"Hi, I am {self.name}"

class Teacher(Person):
    def greet(self):
        return super().greet() + " and I teach"

print(Teacher("Ravi").greet())`,
          points: ['Put the parent class in brackets', 'super() calls the parent method', 'Override only what changes'],
        },
        {
          title: 'Readable objects with __str__',
          intro: '__str__ decides what print() shows for your object.',
          code: `class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __str__(self):
        return f"({self.x}, {self.y})"

print(Point(2, 5))   # (2, 5)`,
          points: ['Without __str__ you see a memory address', 'Keep it short and useful for debugging'],
        },
        {
          title: 'Dataclasses (less boilerplate)',
          intro: 'Python has a shortcut for classes that mainly store data.',
          code: `from dataclasses import dataclass

@dataclass
class Book:
    title: str
    pages: int

b = Book("Python Basics", 220)
print(b)   # Book(title='Python Basics', pages=220)`,
          points: ['Generates __init__ and __repr__ for you', 'Great for small data holders', 'Built into Python 3.7+'],
        },
      ],
    },
  ],

  javascript: [
    {
      id: 'dom',
      title: 'The DOM (web pages)',
      lessons: [
        {
          title: 'Selecting elements',
          intro: 'The DOM is the page as objects. Use querySelector to grab an element the way CSS does.',
          code: `const title = document.querySelector("h1");
const buttons = document.querySelectorAll("button");
console.log(title.textContent, buttons.length);`,
          points: ['querySelector returns the first match', 'querySelectorAll returns a list', 'Use #id or .class selectors'],
        },
        {
          title: 'Changing content and style',
          intro: 'You can change text, HTML and CSS classes from JavaScript.',
          code: `const box = document.querySelector("#box");
box.textContent = "Hello";
box.classList.add("active");
box.style.color = "red";`,
          points: ['textContent is safe for plain text', 'classList is better than editing style directly', 'Changes happen immediately on screen'],
        },
        {
          title: 'Handling events',
          intro: 'An event listener runs your function when the user does something.',
          code: `document.querySelector("#btn").addEventListener("click", () => {
  alert("Clicked!");
});

document.querySelector("input").addEventListener("input", (e) => {
  console.log(e.target.value);
});`,
          points: ['Common events: click, input, submit, keydown', 'e.target is the element that fired the event', 'Use addEventListener, not onclick'],
        },
        {
          title: 'Reading a form',
          intro: 'Stop the default submit, then read the values yourself.',
          code: `document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = e.target.elements.name.value;
  console.log("Hello", name);
});`,
          points: ['preventDefault stops a page reload', 'elements.<name> reads an input', 'Always trim user input'],
        },
        {
          title: 'Saving data in the browser',
          intro: 'localStorage keeps small text values even after the tab closes.',
          code: `localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");   // "dark"
localStorage.removeItem("theme");`,
          points: ['Only strings are stored — use JSON.stringify', 'Around 5 MB per site', 'Data stays on that device only'],
        },
      ],
    },
    {
      id: 'async',
      title: 'Async JavaScript',
      lessons: [
        {
          title: 'Why async?',
          intro: 'Network calls take time. JavaScript keeps working instead of freezing, and tells you when the data arrives.',
          code: `console.log("1 start");
setTimeout(() => console.log("3 later"), 1000);
console.log("2 end");`,
          points: ['Output order is 1, 2, 3', 'Callbacks were the first solution', 'Too many callbacks create "callback hell"'],
        },
        {
          title: 'Promises',
          intro: 'A Promise is a value that will exist later. Chain work with .then and handle failures with .catch.',
          code: `fetch("https://api.github.com/repos/codewithyogeshh/studyhub")
  .then((res) => res.json())
  .then((data) => console.log(data.stargazers_count))
  .catch((err) => console.error(err));`,
          points: ['then() runs on success', 'catch() runs on any failure', 'A promise has three states: pending, fulfilled, rejected'],
        },
        {
          title: 'async / await',
          intro: 'async/await makes promise code read like normal top-to-bottom code.',
          code: `async function getRepo() {
  try {
    const res = await fetch("https://api.github.com/repos/codewithyogeshh/studyhub");
    const data = await res.json();
    return data.name;
  } catch (e) {
    console.error("Failed:", e);
  }
}`,
          points: ['await pauses only inside the async function', 'Always wrap in try/catch', 'An async function always returns a promise'],
        },
        {
          title: 'Parallel requests',
          intro: 'Awaiting one by one is slow. Promise.all runs them together.',
          code: `const [user, posts] = await Promise.all([
  fetch("/api/user").then((r) => r.json()),
  fetch("/api/posts").then((r) => r.json()),
]);`,
          points: ['Total time is the slowest request, not the sum', 'Promise.all rejects if any request fails', 'Use Promise.allSettled to keep partial results'],
        },
        {
          title: 'Live search with a debounce',
          intro: 'Do not call the server on every keystroke. Wait until typing pauses.',
          code: `let timer;
input.addEventListener("input", (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => search(e.target.value), 300);
});`,
          points: ['Debounce saves requests and battery', '300 ms feels instant to users', 'Clear the old timer each time'],
        },
      ],
    },
  ],

  java: [
    {
      id: 'collections',
      title: 'Collections',
      lessons: [
        {
          title: 'ArrayList',
          intro: 'A resizable list. The most used collection in Java.',
          code: `import java.util.ArrayList;

ArrayList<String> names = new ArrayList<>();
names.add("Asha");
names.add("Ravi");
System.out.println(names.get(0));   // Asha
System.out.println(names.size());   // 2
names.remove("Ravi");`,
          points: ['Generics <String> keep the type safe', 'get(index) reads, add() appends', 'Enhanced for: for (String n : names)'],
        },
        {
          title: 'HashMap',
          intro: 'Key-value storage with very fast lookup.',
          code: `import java.util.HashMap;

HashMap<String, Integer> marks = new HashMap<>();
marks.put("Asha", 91);
marks.put("Ravi", 76);
System.out.println(marks.get("Asha"));       // 91
System.out.println(marks.getOrDefault("X", 0));`,
          points: ['Duplicate keys overwrite', 'get() returns null when missing', 'containsKey() checks before get()'],
        },
        {
          title: 'HashSet',
          intro: 'A set stores unique values and ignores duplicates.',
          code: `import java.util.HashSet;

HashSet<Integer> seen = new HashSet<>();
seen.add(5);
seen.add(5);
System.out.println(seen.size());   // 1`,
          points: ['Perfect for duplicate checks', 'No index — order is not guaranteed', 'Contains is O(1) on average'],
        },
        {
          title: 'Sorting and iterating',
          intro: 'Sort lists with Collections.sort or a lambda comparator.',
          code: `ArrayList<Integer> nums = new ArrayList<>(List.of(5, 2, 9));
Collections.sort(nums);                       // 2, 5, 9
nums.sort((a, b) -> b - a);                   // 9, 5, 2`,
          points: ['Natural order for numbers and strings', 'Comparator lambdas give custom order', 'Use List.of for quick fixed data'],
        },
      ],
    },
    {
      id: 'exceptions',
      title: 'Exceptions',
      lessons: [
        {
          title: 'try / catch',
          intro: 'Exceptions are errors at runtime. Catch them so your program can continue.',
          code: `try {
    int x = Integer.parseInt("abc");
} catch (NumberFormatException e) {
    System.out.println("Not a number: " + e.getMessage());
}`,
          points: ['Catch the most specific exception first', 'e.getMessage() explains the problem', 'Never leave catch blocks empty'],
        },
        {
          title: 'finally',
          intro: 'Code in finally always runs — perfect for closing files or connections.',
          code: `Scanner sc = null;
try {
    sc = new Scanner(new File("data.txt"));
    System.out.println(sc.nextLine());
} catch (FileNotFoundException e) {
    System.out.println("File missing");
} finally {
    if (sc != null) sc.close();
}`,
          points: ['Runs whether or not an exception happens', 'try-with-resources can replace it', 'Keep finally short'],
        },
        {
          title: 'Throwing your own',
          intro: 'Use throw when the input breaks your rules, and document it with throws.',
          code: `static int divide(int a, int b) {
    if (b == 0) throw new IllegalArgumentException("b cannot be 0");
    return a / b;
}`,
          points: ['Fail fast with a clear message', 'IllegalArgumentException for bad input', 'Declare checked exceptions in the method signature'],
        },
      ],
    },
  ],

  cpp: [
    {
      id: 'oop',
      title: 'Classes & Objects',
      lessons: [
        {
          title: 'Defining a class',
          intro: 'In C++ the class holds data and the functions that work on it.',
          code: `#include <iostream>
using namespace std;

class Student {
public:
    string name;
    int marks;

    void show() {
        cout << name << " scored " << marks << endl;
    }
};

int main() {
    Student s;
    s.name = "Asha";
    s.marks = 91;
    s.show();
}`,
          points: ['public members are accessible outside', 'Do not forget the semicolon after class', 'Methods can use members directly'],
        },
        {
          title: 'Constructors',
          intro: 'A constructor sets up the object when it is created.',
          code: `class Point {
public:
    int x, y;
    Point(int x, int y) : x(x), y(y) {}
};

Point p(2, 5);`,
          points: ['Same name as the class, no return type', 'Initializer list is the clean way', 'Default constructor: Point() = default;'],
        },
        {
          title: 'Inheritance and virtual functions',
          intro: 'A base class pointer can call the derived version when the function is virtual.',
          code: `class Shape {
public:
    virtual void draw() { cout << "Shape\\n"; }
    virtual ~Shape() {}
};

class Circle : public Shape {
public:
    void draw() override { cout << "Circle\\n"; }
};

Shape* s = new Circle();
s->draw();   // Circle`,
          points: ['virtual enables runtime polymorphism', 'Always add a virtual destructor', 'override catches signature mistakes'],
        },
      ],
    },
    {
      id: 'stl',
      title: 'STL (ready-made tools)',
      lessons: [
        {
          title: 'vector',
          intro: 'A vector is a growable array — the default container in C++.',
          code: `#include <vector>
using namespace std;

vector<int> v = {3, 1, 4};
v.push_back(2);
for (int x : v) cout << x << " ";   // 3 1 4 2
cout << v.size();`,
          points: ['push_back adds at the end', 'v[i] is fast, no bounds check', 'v.size() returns the count'],
        },
        {
          title: 'map',
          intro: 'A map stores sorted key-value pairs.',
          code: `#include <map>
map<string, int> marks;
marks["Asha"] = 91;
marks["Ravi"] = 76;
for (auto& [name, m] : marks) cout << name << ": " << m << "\\n";`,
          points: ['Keys stay sorted', 'marks[key] creates a default if missing', 'Use find() to check existence'],
        },
        {
          title: 'sort and algorithms',
          intro: 'The algorithm header has sorting, searching and more.',
          code: `#include <algorithm>
vector<int> v = {5, 2, 9};
sort(v.begin(), v.end());                  // 2 5 9
sort(v.begin(), v.end(), greater<int>());  // 9 5 2
bool has5 = binary_search(v.begin(), v.end(), 5);`,
          points: ['Works on any container with iterators', 'Custom comparator as the third argument', 'binary_search needs a sorted range'],
        },
      ],
    },
  ],

  c: [
    {
      id: 'arrays',
      title: 'Arrays & Strings',
      lessons: [
        {
          title: 'Arrays',
          intro: 'An array holds many values of the same type in one block of memory.',
          code: `#include <stdio.h>

int main() {
    int marks[3] = {80, 90, 75};
    for (int i = 0; i < 3; i++)
        printf("%d\\n", marks[i]);
    return 0;
}`,
          points: ['Index starts at 0', 'Size is fixed at creation', 'C does not check the index for you'],
        },
        {
          title: 'Strings in C',
          intro: 'A string is just an array of characters ending with \\0.',
          code: `#include <stdio.h>
#include <string.h>

char name[] = "Yogesh";
printf("%s has %zu characters\\n", name, strlen(name));
strcpy(name, "Ravi");`,
          points: ['<string.h> gives strlen, strcpy, strcmp', 'The \\0 terminator is required', 'The array must be big enough'],
        },
        {
          title: 'Structs',
          intro: 'A struct groups different types together — C’s version of an object without methods.',
          code: `struct Student {
    char name[20];
    int marks;
};

struct Student s = {"Asha", 91};
printf("%s %d\\n", s.name, s.marks);`,
          points: ['Access members with .', 'Access through a pointer with ->', 'Structs can be copied by value'],
        },
      ],
    },
    {
      id: 'memory',
      title: 'Pointers & Memory',
      lessons: [
        {
          title: 'Pointer basics',
          intro: 'A pointer stores the address of another variable.',
          code: `int x = 10;
int *p = &x;
printf("%d\\n", *p);   // 10
*p = 20;
printf("%d\\n", x);    // 20`,
          points: ['& gives the address', '* reads the value at an address', 'Pointers let functions change caller data'],
        },
        {
          title: 'malloc and free',
          intro: 'Use malloc to get memory at runtime and free it when done.',
          code: `#include <stdlib.h>

int *arr = malloc(5 * sizeof(int));
if (arr == NULL) return 1;
for (int i = 0; i < 5; i++) arr[i] = i * i;
free(arr);
arr = NULL;`,
          points: ['Always check for NULL', 'Every malloc needs one free', 'Leaking memory slows the whole system'],
        },
        {
          title: 'Common memory bugs',
          intro: 'Most C crashes come from a few repeated mistakes.',
          code: `// 1. Use after free
free(p); printf("%d", *p);      // WRONG

// 2. Buffer overflow
char s[5]; strcpy(s, "hello");  // WRONG (needs 6 bytes)

// 3. Uninitialised pointer
int *q; *q = 5;                 // WRONG`,
          points: ['Set pointers to NULL after free', 'Leave room for the \\0 in strings', 'Compile with -fsanitize=address while learning'],
        },
      ],
    },
  ],

  go: [
    {
      id: 'collections',
      title: 'Slices, Maps & Structs',
      lessons: [
        {
          title: 'Slices',
          intro: 'A slice is Go’s flexible list. append returns the (possibly new) slice.',
          code: `nums := []int{3, 1, 4}
nums = append(nums, 2)
fmt.Println(nums, len(nums))
for i, v := range nums {
    fmt.Println(i, v)
}`,
          points: ['append may reallocate, so assign the result', 'range gives index and value', 'len() is the count, cap() is the capacity'],
        },
        {
          title: 'Maps',
          intro: 'Maps store key-value pairs. Use the two-value read to check existence.',
          code: `marks := map[string]int{"Asha": 91}
marks["Ravi"] = 76
if m, ok := marks["Ravi"]; ok {
    fmt.Println("found", m)
}
delete(marks, "Ravi")`,
          points: ['ok is false when the key is missing', 'delete removes a key', 'Maps are not safe for concurrent writes'],
        },
        {
          title: 'Structs and methods',
          intro: 'Structs group data; methods attach behaviour.',
          code: `type Student struct {
    Name  string
    Marks int
}

func (s Student) Average() float64 { return float64(s.Marks) }

s := Student{Name: "Asha", Marks: 91}
fmt.Println(s.Name, s.Average())`,
          points: ['Use a pointer receiver to modify: func (s *Student)', 'Exported fields start with a capital letter', 'Structs are values, copied on assignment'],
        },
      ],
    },
    {
      id: 'concurrency',
      title: 'Goroutines & Channels',
      lessons: [
        {
          title: 'Goroutines',
          intro: 'Add go before a function call to run it concurrently.',
          code: `func work(id int) {
    fmt.Println("worker", id)
}

for i := 0; i < 3; i++ {
    go work(i)
}
time.Sleep(time.Millisecond * 100)`,
          points: ['Very cheap compared to threads', 'main exits without waiting for them', 'Never share memory without synchronisation'],
        },
        {
          title: 'Channels',
          intro: 'Channels pass values between goroutines safely.',
          code: `ch := make(chan int)
go func() {
    ch <- 42
}()
value := <-ch
fmt.Println(value)`,
          points: ['<- sends and receives', 'Buffered: make(chan int, 5)', 'close(ch) signals no more values'],
        },
        {
          title: 'WaitGroup and errors',
          intro: 'Wait for all workers, and return errors instead of panicking.',
          code: `var wg sync.WaitGroup
for i := 0; i < 3; i++ {
    wg.Add(1)
    go func(id int) {
        defer wg.Done()
        fmt.Println("done", id)
    }(i)
}
wg.Wait()`,
          points: ['wg.Add before starting the goroutine', 'defer wg.Done() always runs', 'Go style: return errors, do not throw'],
        },
      ],
    },
  ],
}
