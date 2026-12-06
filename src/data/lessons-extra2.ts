import type { Topic } from './languages'

// A second batch of lessons: real jobs, real problems, real examples.
export const extraLanguageTopics2: Record<string, Topic[]> = {
  python: [
    {
      id: 'files-json',
      title: 'Files & Data',
      lessons: [
        {
          title: 'Reading and writing files',
          intro: 'Most real programs save something. A shop app saves bills, a school app saves marks. Use open() with a mode: "r" reads, "w" writes, "a" adds to the end.',
          code: `# Write a shopping list\nwith open("list.txt", "w") as f:\n    f.write("milk\\nbread\\n")\n\n# Read it back\nwith open("list.txt") as f:\n    for line in f:\n        print(line.strip())`,
          points: ['"with" closes the file for you, even if an error happens', '"w" erases the old file, "a" keeps it and adds', 'strip() removes the \\n at the end of each line'],
          example: 'A medical shop saves every bill in a text file so it can print the day total at closing time.',
        },
        {
          title: 'JSON — the language apps speak',
          intro: 'APIs and apps send data as JSON. Python turns JSON into dicts and lists so you can use it normally.',
          code: `import json\n\norder = {"id": 1042, "items": ["tea", "biscuit"], "total": 65}\ntext = json.dumps(order)        # dict -> text\nprint(text)\n\nback = json.loads(text)         # text -> dict\nprint(back["items"][0])         # tea`,
          points: ['dumps() saves to text, loads() reads text back', 'json.dump()/json.load() work directly with files', 'Numbers and True/False convert automatically'],
          example: 'A delivery app gets the order as JSON, reads the items list, and shows it on the driver screen.',
        },
        {
          title: 'Handling errors without crashing',
          intro: 'Files go missing, users type letters where numbers belong. try/except keeps the app alive and gives a clear message.',
          code: `try:\n    age = int(input("Age: "))\n    print(10 / age)\nexcept ValueError:\n    print("Please type a number")\nexcept ZeroDivisionError:\n    print("Age cannot be 0")\nfinally:\n    print("Done")`,
          points: ['Catch specific errors, not just "except:"', 'finally always runs — good for closing things', 'raise ValueError("msg") creates your own error'],
          example: 'When a student types "abc" in the marks box, the app says "Please type a number" instead of closing.',
        },
        {
          title: 'Modules you will use at work',
          intro: 'You rarely write everything from scratch. Standard modules solve common jobs in one line.',
          code: `import random, datetime, os\n\nprint(random.choice(["heads", "tails"]))\nprint(datetime.date.today())\nprint(os.path.exists("list.txt"))\n\n# Your own module: save this as maths.py\n# def double(n): return n * 2\n# then: from maths import double`,
          points: ['random for games and tests', 'datetime for dates, ages and reminders', 'os for file paths and folders'],
          example: 'A coaching class uses datetime to show "admission closes in 6 days" on its website.',
        },
        {
          title: 'List comprehensions (a real shortcut)',
          intro: 'A one-line way to build a new list from an old one. It replaces a three-line for loop.',
          code: `marks = [45, 82, 67, 30, 91]\n\npassed = [m for m in marks if m >= 40]\ndoubled = [m * 2 for m in marks]\nnames = ["  ravi ", " ASHA "]\nclean = [n.strip().title() for n in names]\nprint(passed, doubled, clean)`,
          points: ['Read it as: "give me m for each m in marks, if..."', 'Works with any expression, not only maths', 'Keep it short — for complex logic use a normal loop'],
          example: 'A teacher filters one class list into "passed" and "failed" in a single line instead of looping twice.',
        },
      ],
    },
    {
      id: 'oop-python',
      title: 'Objects & Real Programs',
      lessons: [
        {
          title: 'Classes: blueprints for data',
          intro: 'A class groups data with the actions that use it. In a bank app, an Account holds the balance and knows how to deposit.',
          code: `class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\na = Account("Ravi", 500)\nprint(a.deposit(250))    # 750`,
          points: ['__init__ runs when you create the object', 'self is the object itself', 'Methods change the object\'s own data'],
          example: 'Every customer in a banking app is one Account object, so balances can never get mixed up.',
        },
        {
          title: 'Functions that return several values',
          intro: 'Python can return a tuple, which is a neat way to send back a result and its details together.',
          code: `def bill(price, qty, gst=0.18):\n    total = price * qty\n    tax = total * gst\n    return total, tax, total + tax\n\nsub, tax, final = bill(100, 3)\nprint(f"Bill {sub}, tax {tax:.2f}, pay {final:.2f}")`,
          points: ['Tuples unpack left to right', 'Default gst=0.18 keeps calls short', 'Round only when printing, not while calculating'],
          example: 'A restaurant bill prints the item total, GST and final amount on separate lines from one function.',
        },
      ],
    },
  ],
  javascript: [
    {
      id: 'web-real',
      title: 'Real Web Tasks',
      lessons: [
        {
          title: 'Finding things on the page',
          intro: 'querySelector works like CSS: give it a selector, get the element. This is how you change what a user sees.',
          code: `const box = document.querySelector("#total");\nconst buttons = document.querySelectorAll(".buy");\n\nbox.textContent = "₹250";\nbuttons.forEach(b => b.addEventListener("click", () => {\n  console.log("added to cart");\n}));`,
          points: ['querySelector returns the first match, querySelectorAll all of them', 'textContent changes text, innerHTML changes HTML', 'Add listeners in JS, not onclick in HTML'],
          example: 'A shopping site updates the cart total in the header without reloading the page.',
        },
        {
          title: 'Saving data in the browser',
          intro: 'localStorage keeps small data after the tab closes. It only stores text, so JSON.stringify is your friend.',
          code: `const user = { name: "Ravi", theme: "dark" };\nlocalStorage.setItem("user", JSON.stringify(user));\n\nconst saved = JSON.parse(localStorage.getItem("user") || "{}");\nconsole.log(saved.name);       // Ravi`,
          points: ['Only text is stored — convert objects with JSON', 'About 5 MB per site, so do not store photos', 'removeItem clears one key, clear() clears all'],
          example: 'This study app remembers your name, theme and lesson progress in localStorage so nothing is lost on refresh.',
        },
        {
          title: 'Calling an API with fetch',
          intro: 'Websites get live data (weather, prices, results) from APIs using fetch. Always check res.ok before using the data.',
          code: `async function getWeather(city) {\n  const res = await fetch("https://api.example.com/weather?city=" + city);\n  if (!res.ok) throw new Error("Weather not available");\n  const data = await res.json();\n  return data.temp;\n}\n\ngetWeather("Pune").then(t => console.log(t)).catch(e => console.log(e.message));`,
          points: ['async/await reads top to bottom like normal code', 'res.json() is also async — await it', 'Always handle .catch so a failure shows a message'],
          example: 'A train app calls the railway API and shows the live platform number on your ticket screen.',
        },
        {
          title: 'Arrays: map, filter, reduce',
          intro: 'These three cover most list work: map changes each item, filter keeps some, reduce turns the list into one value.',
          code: `const prices = [120, 80, 250, 60];\n\nconst withGst = prices.map(p => p * 1.18);\nconst cheap = prices.filter(p => p < 100);\nconst total = prices.reduce((sum, p) => sum + p, 0);\n\nconsole.log(withGst, cheap, total);`,
          points: ['map and filter return new arrays, they do not change the original', 'reduce takes a start value (0 here)', 'Chain them: prices.filter(...).map(...)'],
          example: 'An online store shows "3 items under ₹100" and the cart total using filter and reduce.',
        },
        {
          title: 'Dates and timers in real apps',
          intro: 'Countdown timers, "posted 5 minutes ago", and reminders all use Date and setInterval.',
          code: `const start = new Date("2026-12-20");\nconst days = Math.ceil((start - new Date()) / (1000 * 60 * 60 * 24));\nconsole.log(days + " days left");\n\nsetInterval(() => console.log(new Date().toLocaleTimeString()), 1000);`,
          points: ['Date maths is in milliseconds', 'toLocaleDateString gives a readable date', 'clearInterval stops a timer'],
          example: 'An exam-prep app shows "12 days left" until the exam date, updating automatically each day.',
        },
      ],
    },
  ],
  java: [
    {
      id: 'collections2',
      title: 'Collections in Real Code',
      lessons: [
        {
          title: 'ArrayList vs array',
          intro: 'A normal array has a fixed size. ArrayList grows as you add, which is what real apps need.',
          code: `import java.util.ArrayList;\n\nArrayList<String> names = new ArrayList<>();\nnames.add("Ravi");\nnames.add("Asha");\nnames.remove("Ravi");\nSystem.out.println(names.size() + " " + names.get(0));`,
          points: ['add / get / remove / size are the four you use most', 'Generics <String> stop wrong types at compile time', 'Loop with for (String n : names)'],
          example: 'An attendance app adds each student who scans a QR code; the list grows through the day.',
        },
        {
          title: 'HashMap: look up by name',
          intro: 'A HashMap stores key → value pairs and finds a value instantly, even with thousands of entries.',
          code: `import java.util.HashMap;\n\nHashMap<String, Integer> marks = new HashMap<>();\nmarks.put("Ravi", 82);\nmarks.put("Asha", 91);\nmarks.put("Ravi", 85);               // replaces old value\n\nSystem.out.println(marks.get("Asha"));\nSystem.out.println(marks.getOrDefault("Sam", 0));`,
          points: ['Keys are unique; put() on the same key overwrites', 'getOrDefault avoids null crashes', 'containsKey() checks before you use a key'],
          example: 'A result portal finds a student\'s marks by roll number in a HashMap instead of scanning the whole list.',
        },
        {
          title: 'Exceptions you can act on',
          intro: 'Real apps fail in expected ways: a file is missing, a number is bad, a connection drops. Exceptions let you decide what to do.',
          code: `try {\n  int age = Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n  System.out.println("Please enter digits only");\n} finally {\n  System.out.println("Input checked");\n}`,
          points: ['Catch the most specific exception first', 'finally runs whether or not there was an error', 'Do not catch Exception and ignore it — that hides bugs'],
          example: 'When a user types letters in an age field, the app shows a friendly message instead of crashing.',
        },
        {
          title: 'Reading a text file',
          intro: 'Logs, CSV exports and config files are still text. Reading them line by line is a daily task.',
          code: `import java.nio.file.*;\n\nvar lines = Files.readAllLines(Path.of("students.txt"));\nfor (String line : lines) {\n  String[] parts = line.split(",");\n  System.out.println(parts[0] + " -> " + parts[1]);\n}`,
          points: ['Files.readAllLines is fine for small files', 'split(",") turns a CSV line into fields', 'Wrap in try/catch for IOException'],
          example: 'A school imports the attendance CSV exported from Excel and marks absent students automatically.',
        },
        {
          title: 'Streams: work on a list in one line',
          intro: 'Streams replace long loops with a short chain: filter, map, collect.',
          code: `import java.util.*;\nimport java.util.stream.*;\n\nList<Integer> marks = List.of(45, 82, 67, 30);\nList<Integer> passed = marks.stream()\n    .filter(m -> m >= 40)\n    .sorted()\n    .collect(Collectors.toList());\n\nSystem.out.println(passed);`,
          points: ['stream() does not change the original list', 'filter keeps, map transforms, collect builds the result', 'For simple loops, a normal for loop is still fine'],
          example: 'A dashboard shows only passed students, sorted by marks, without writing a manual loop.',
        },
      ],
    },
  ],
  cpp: [
    {
      id: 'stl-real',
      title: 'STL in Practice',
      lessons: [
        {
          title: 'vector: the array that grows',
          intro: 'std::vector is the C++ default container. It resizes itself and knows its own size.',
          code: `#include <vector>\n#include <iostream>\nusing namespace std;\n\nint main() {\n  vector<int> marks = {45, 82, 67};\n  marks.push_back(91);\n  for (int m : marks) cout << m << " ";\n  cout << "\\nsize " << marks.size();\n}`,
          points: ['push_back adds at the end', 'size() gives the count, not the capacity', 'Range-for is the safest way to loop'],
          example: 'A scoreboard keeps adding players as they join, so a fixed array would not be enough.',
        },
        {
          title: 'map and set',
          intro: 'map stores key → value, set stores unique values only. Both keep keys sorted automatically.',
          code: `#include <map>\n#include <iostream>\nusing namespace std;\n\nint main() {\n  map<string, int> stock = {{"tea", 10}, {"sugar", 4}};\n  stock["tea"] += 5;\n  stock["milk"] = 7;\n  for (auto &[item, qty] : stock)\n    cout << item << ": " << qty << "\\n";\n}`,
          points: ['Accessing a missing key in map creates it with 0', 'set ignores duplicates — handy for "unique visitors"', 'Iterating gives pairs in sorted key order'],
          example: 'A shop\'s stock register uses a map so each item name has exactly one quantity.',
        },
        {
          title: 'Files with ifstream',
          intro: 'C++ reads files with ifstream and writes with ofstream.',
          code: `#include <fstream>\n#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n  ofstream out("note.txt");\n  out << "Study 30 minutes\\n";\n  out.close();\n\n  ifstream in("note.txt");\n  string line;\n  while (getline(in, line)) cout << line << "\\n";\n}`,
          points: ['Always close a writing stream before reading the file', 'getline reads one whole line, cin >> only one word', 'Check if (!in) to know the file failed to open'],
          example: 'A college project saves student records to a file so the data survives after the program closes.',
        },
        {
          title: 'References save copying',
          intro: 'Passing a big object by value copies it. Passing by reference (&) is fast and lets the function change it.',
          code: `#include <iostream>\nusing namespace std;\n\nvoid addBonus(int &marks) { marks += 5; }\nvoid show(const string &name) { cout << name; }\n\nint main() {\n  int m = 80;\n  addBonus(m);\n  cout << m;            // 85\n}`,
          points: ['& lets the function change the original', 'const & means read-only but still no copy', 'Never return a reference to a local variable'],
          example: 'A game updates the player\'s score directly instead of copying the whole player object each frame.',
        },
        {
          title: 'Sorting with a custom rule',
          intro: 'sort() is built in. Give it a rule when you need "highest marks first" or sorting by name.',
          code: `#include <algorithm>\n#include <vector>\n#include <iostream>\nusing namespace std;\n\nint main() {\n  vector<int> marks = {45, 82, 67};\n  sort(marks.begin(), marks.end());                       // small -> big\n  sort(marks.begin(), marks.end(), greater<int>());       // big -> small\n  for (int m : marks) cout << m << " ";\n}`,
          points: ['Default sort is ascending', 'greater<int>() flips the order', 'For structs, pass a lambda that compares two items'],
          example: 'A leaderboard sorts players by score from highest to lowest before showing the top 10.',
        },
      ],
    },
  ],
  c: [
    {
      id: 'memory-real',
      title: 'Memory & Data',
      lessons: [
        {
          title: 'Arrays and loops together',
          intro: 'In C you usually pass the array and its length to a function. The function cannot find the length by itself.',
          code: `#include <stdio.h>\n\nvoid printAll(int arr[], int n) {\n  for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n}\n\nint main() {\n  int marks[4] = {45, 82, 67, 30};\n  printAll(marks, 4);\n  return 0;\n}`,
          points: ['Arrays do not know their own size in C', 'Index runs 0 to n-1', 'Going past n-1 reads random memory'],
          example: 'A sensor program stores the last 100 readings in an array and averages them at the end of the day.',
        },
        {
          title: 'Strings are character arrays',
          intro: 'A C string is characters ending with a zero byte. That is why you use strcpy, strlen and strcmp instead of = and ==.',
          code: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n  char name[20] = "Ravi";\n  strcat(name, " Patil");\n  printf("%s has %lu letters\\n", name, strlen(name));\n  if (strcmp(name, "Ravi Patil") == 0) printf("same\\n");\n  return 0;\n}`,
          points: ['Leave space for the ending zero byte', 'strcmp returns 0 when strings are equal', 'strncpy limits how many characters are copied'],
          example: 'A login screen compares the typed password with the saved one using strcmp.',
        },
        {
          title: 'malloc and free',
          intro: 'When the size is only known at run time, ask the system for memory with malloc and give it back with free.',
          code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n = 5;\n  int *marks = malloc(n * sizeof(int));\n  if (marks == NULL) return 1;\n\n  for (int i = 0; i < n; i++) marks[i] = (i + 1) * 10;\n  printf("%d\\n", marks[4]);\n\n  free(marks);\n  marks = NULL;\n  return 0;\n}`,
          points: ['Always check malloc for NULL', 'Every malloc needs exactly one free', 'Set the pointer to NULL after freeing to avoid reuse'],
          example: 'A photo app allocates memory for the exact image size the user opened, then frees it when the photo closes.',
        },
        {
          title: 'structs: your own data type',
          intro: 'A struct groups related fields. It is how C models a student, a product or a reading.',
          code: `#include <stdio.h>\n\nstruct Student { char name[20]; int marks; };\n\nint main() {\n  struct Student s = {"Ravi", 82};\n  struct Student *p = &s;\n  p->marks += 5;\n  printf("%s %d\\n", p->name, p->marks);\n  return 0;\n}`,
          points: ['Use . for a struct value and -> for a pointer', 'Structs can be passed to functions and returned', 'Keep fields small and named clearly'],
          example: 'A billing app keeps each product as a struct with name, price and quantity.',
        },
      ],
    },
  ],
  go: [
    {
      id: 'errors-real',
      title: 'Errors & Data',
      lessons: [
        {
          title: 'Errors are values',
          intro: 'Go does not use exceptions. Functions return an error as a normal value, and you check it every time.',
          code: `package main\n\nimport (\n  "errors"\n  "fmt"\n)\n\nfunc withdraw(balance, amount int) (int, error) {\n  if amount > balance {\n    return balance, errors.New("not enough balance")\n  }\n  return balance - amount, nil\n}\n\nfunc main() {\n  left, err := withdraw(100, 150)\n  if err != nil {\n    fmt.Println("Sorry:", err)\n    return\n  }\n  fmt.Println("Left:", left)\n}`,
          points: ['nil means "no error"', 'Return the error last, as the final value', 'fmt.Errorf("id not found") adds details'],
          example: 'An ATM app shows "not enough balance" exactly when the withdrawal is larger than the balance.',
        },
        {
          title: 'Maps and slices',
          intro: 'Slices grow like arrays, maps store key → value. Together they cover most real data.',
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n  marks := map[string]int{"Ravi": 82, "Asha": 91}\n  marks["Sam"] = 75\n  delete(marks, "Ravi")\n\n  names := []string{"tea", "sugar"}\n  names = append(names, "milk")\n\n  value, ok := marks["Asha"]\n  fmt.Println(value, ok, len(names))\n}`,
          points: ['Reading a missing key gives zero value — use the ok check', 'append returns a new slice, so assign it back', 'Maps have no order; sort the keys if you need order'],
          example: 'A stock app counts how many of each item are left in a map keyed by item name.',
        },
        {
          title: 'JSON in and out',
          intro: 'Most Go services receive JSON and reply with JSON. encoding/json turns structs into text and text back into structs.',
          code: `package main\n\nimport (\n  "encoding/json"\n  "fmt"\n)\n\ntype Order struct {\n  Id    int\n  Items []string\n}\n\nfunc main() {\n  order := Order{Id: 7, Items: []string{"tea", "biscuit"}}\n\n  packed, err := json.Marshal(order)\n  if err != nil {\n    fmt.Println("cannot encode:", err)\n    return\n  }\n  fmt.Println(string(packed))\n\n  var back Order\n  json.Unmarshal(packed, &back)   // names match case-insensitively\n  fmt.Println(back.Items[0])\n}`,
          points: ['Marshal turns a struct into JSON text, Unmarshal reads it back', 'Unmarshal needs a pointer (&back)', 'Only fields with a capital letter are exported to JSON'],
          example: 'A food-delivery backend receives the order as JSON and turns it into a Go struct.',
        },
        {
          title: 'Goroutines in one line',
          intro: 'Put go before a function call and it runs at the same time as the rest. Perfect for slow jobs like downloads.',
          code: `package main\n\nimport (\n  "fmt"\n  "sync"\n)\n\nfunc main() {\n  var wg sync.WaitGroup\n  for i := 1; i <= 3; i++ {\n    wg.Add(1)\n    go func(n int) {\n      defer wg.Done()\n      fmt.Println("task", n)\n    }(i)\n  }\n  wg.Wait()\n  fmt.Println("all done")\n}`,
          points: ['wg.Wait() waits for all goroutines to finish', 'Pass loop variables into the goroutine', 'Use channels when goroutines must share results'],
          example: 'A report page fetches student marks, fees and attendance at the same time instead of one after another.',
        },
      ],
    },
  ],
}
