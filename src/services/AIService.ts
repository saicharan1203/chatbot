/**
 * AI SERVICE - Universal Programming Tutor + General Assistant
 * Covers 15+ languages, AI/ML, data tools, and general conversation
 */

export interface Message {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
}

export interface ChatOptions {
    simpleMode?: boolean;
    language?: 'both' | 'python' | 'java';
}

// Lazy-load knowledge bases to avoid bundler issues
let _allKnowledge: any = null;
function getAllKnowledge() {
    if (!_allKnowledge) {
        try {
            const web = require('./knowledge/webdev').WEB_KNOWLEDGE;
            const sys = require('./knowledge/systems').SYSTEMS_KNOWLEDGE;
            const data = require('./knowledge/data').DATA_KNOWLEDGE;
            const aiml = require('./knowledge/aiml').AI_ML_KNOWLEDGE;
            const gen = require('./knowledge/general').GENERAL_KNOWLEDGE;
            _allKnowledge = { ...web, ...sys, ...data, ...aiml, ...gen };
        } catch (e) {
            console.log('Knowledge load error:', e);
            _allKnowledge = {};
        }
    }
    return _allKnowledge;
}



// Python fundamentals kept inline for quick access
const PYTHON_BASICS: Record<string, string> = {
    'for loop': `🔄 For Loop — Repeat Code a Set Number of Times

A for loop runs code a specific number of times. Like a playlist playing songs one by one!

Looping through numbers:
\`\`\`python
for i in range(5):
    print(f"Step {i}")
# Output: Step 0, Step 1, Step 2, Step 3, Step 4
\`\`\`

Looping through a list:
\`\`\`python
colors = ["red", "green", "blue"]
for color in colors:
    print(f"I like {color}")
\`\`\`

Nested loops (multiplication table):
\`\`\`python
for i in range(1, 6):
    for j in range(1, 6):
        print(f"{i} x {j} = {i*j}")
\`\`\`

Key Points:
- range(5) gives 0,1,2,3,4 (NOT 5)
- Use for when you know how many times
- Use for-each when looping through collections`,

    'while loop': `🔁 While Loop — Repeat Until a Condition Changes

A while loop keeps running AS LONG AS its condition is true.

\`\`\`python
count = 5
while count > 0:
    print(f"Countdown: {count}")
    count -= 1
print("Blast off!")
\`\`\`

User input loop:
\`\`\`python
password = ""
while password != "secret123":
    password = input("Enter password: ")
print("Access granted!")
\`\`\`

For vs While:
- FOR = known number of iterations
- WHILE = unknown, based on condition
- Always make sure while can stop (avoid infinite loops!)`,

    'variable': `📝 Variables — Named Containers for Data

\`\`\`python
name = "Alice"        # String
age = 25              # Integer
height = 5.6          # Float
is_student = True     # Boolean
scores = [90, 85]     # List
\`\`\`

Rules:
- Start with letter or underscore
- No spaces (use user_name not user name)
- Case sensitive (Name != name)
- Use descriptive names (total_price not x)`,

    'function': `📦 Functions — Reusable Code Blocks

\`\`\`python
def greet(name):
    return f"Hello, {name}!"

print(greet("Alice"))  # Hello, Alice!

def calculate_area(length, width):
    return length * width

room = calculate_area(10, 8)  # 80
\`\`\`

Default parameters:
\`\`\`python
def power(base, exp=2):
    return base ** exp

print(power(5))     # 25
print(power(2, 10)) # 1024
\`\`\`

Why functions?
- Reusable, readable, debuggable, testable`,

    'class': `🏗️ Classes — Blueprints for Objects

\`\`\`python
class Dog:
    def __init__(self, name, breed):
        self.name = name
        self.breed = breed
    
    def bark(self):
        return f"{self.name} says Woof!"

buddy = Dog("Buddy", "Golden Retriever")
print(buddy.bark())  # Buddy says Woof!
\`\`\`

Inheritance:
\`\`\`python
class Puppy(Dog):
    def play(self):
        return f"{self.name} is playing!"

pup = Puppy("Max", "Lab")
print(pup.bark())  # Inherited from Dog!
print(pup.play())  # Max is playing!
\`\`\``,

    'recursion': `🔄 Recursion — A Function That Calls Itself

\`\`\`python
def factorial(n):
    if n <= 1:        # Base case - STOP!
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120 (5*4*3*2*1)
\`\`\`

Fibonacci:
\`\`\`python
def fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)

for i in range(8):
    print(fib(i), end=" ")  # 0 1 1 2 3 5 8 13
\`\`\`

Two essential parts:
1. Base case — when to STOP
2. Recursive case — call itself with simpler input`,

    'list': `📚 Lists — Store Multiple Values

\`\`\`python
fruits = ["apple", "banana", "cherry"]
print(fruits[0])      # apple
print(fruits[-1])     # cherry (last)

fruits.append("grape")
fruits.remove("banana")
fruits.sort()
print(len(fruits))    # length
\`\`\`

List comprehension:
\`\`\`python
squares = [x**2 for x in range(5)]
# [0, 1, 4, 9, 16]

evens = [x for x in range(20) if x % 2 == 0]
# [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]
\`\`\``,

    'dictionary': `📖 Dictionaries — Key-Value Pairs

\`\`\`python
student = {
    "name": "Alice",
    "age": 20,
    "grade": "A"
}

print(student["name"])              # Alice
print(student.get("phone", "N/A")) # N/A (safe)

student["email"] = "alice@mail.com" # Add
student["age"] = 21                 # Update
\`\`\`

Looping:
\`\`\`python
prices = {"apple": 1.50, "banana": 0.75}
for fruit, price in prices.items():
    print(f"{fruit}: {price} dollars")
\`\`\``,

    'string': `🔤 Strings — Working with Text

\`\`\`python
name = "Alice Johnson"
print(name.upper())        # ALICE JOHNSON
print(name.lower())        # alice johnson
print(name[0:5])           # Alice
print(name.replace("Alice", "Bob"))
print(name.split(" "))     # ["Alice", "Johnson"]
print(len(name))           # 13
print("Alice" in name)     # True
\`\`\`

f-strings:
\`\`\`python
name = "Alice"
age = 25
print(f"I'm {name}, age {age}")
\`\`\``,

    'try': `🛡️ Try/Except — Handle Errors Gracefully

\`\`\`python
try:
    number = int(input("Enter number: "))
    result = 100 / number
    print(f"Result: {result}")
except ValueError:
    print("Not a valid number!")
except ZeroDivisionError:
    print("Can't divide by zero!")
finally:
    print("Program continues!")
\`\`\``,

    'if statement': `🔀 If Statements — Make Decisions

\`\`\`python
temperature = 30
if temperature > 35:
    print("Too hot!")
elif temperature > 25:
    print("Nice weather!")
elif temperature > 15:
    print("A bit cool")
else:
    print("Cold! Wear a coat!")
\`\`\`

Multiple conditions:
\`\`\`python
age = 20
has_ticket = True
if age >= 18 and has_ticket:
    print("Welcome to the concert!")
\`\`\`

Operators: == != > < >= <= and or not`,

    'import': `📦 Imports — Use External Code

\`\`\`python
import math
print(math.sqrt(16))     # 4.0
print(math.pi)           # 3.14159...

from random import randint
print(randint(1, 100))   # Random number 1-100

from datetime import datetime
print(datetime.now())    # Current date/time
\`\`\`

Install packages:
pip install requests numpy pandas`,

    'lambda': `⚡ Lambda — One-Line Functions

\`\`\`python
double = lambda x: x * 2
print(double(5))  # 10

# With sort
students = [("Alice", 90), ("Bob", 85)]
students.sort(key=lambda s: s[1])

# With map/filter
nums = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, nums))
evens = list(filter(lambda x: x%2==0, nums))
\`\`\``,
};

// Error explanations
const ERRORS: Record<string, string> = {
    'syntaxerror': `🔴 SyntaxError — Code has a typo or missing symbol!
Common fixes:
- Add missing colon after if/for/def
- Close all brackets and quotes
- Check indentation
\`\`\`python
# Wrong: if x == 5
# Right: if x == 5:
\`\`\``,
    'typeerror': `🔴 TypeError — Wrong data type!
\`\`\`python
# Wrong: "age" + 1
# Right: int("25") + 1
# Tip: Use type(var) to check types
\`\`\``,
    'nameerror': `🔴 NameError — Variable/function not defined!
Check: Is it spelled correctly? Is it defined before use? Is it in scope?`,
    'indexerror': `🔴 IndexError — List index out of range!
\`\`\`python
# List of 3 items = index 0, 1, 2
# fruits[3] on 3-item list = ERROR
# Use fruits[-1] for last item
\`\`\``,
    'keyerror': `🔴 KeyError — Dictionary key not found!
Use dict.get("key", "default") for safe access.`,
    'valueerror': `🔴 ValueError — Right type, wrong value!
\`\`\`python
# int("hello") = ERROR!
# Use try/except when converting user input
\`\`\``,
    'indentation': `🔴 IndentationError — Wrong spacing!
Always use 4 spaces. Never mix tabs and spaces.`,
    'attributeerror': `🔴 AttributeError — Object doesn't have that method!
Use dir(object) to see available methods.`,
    'nullpointer': `🔴 NullPointerException (Java)
Always initialize objects before using them. Check for null first!`,
    'importerror': `🔴 ImportError — Module not found!
Check spelling. Install with: pip install module_name`,
    'zerodivision': `🔴 ZeroDivisionError — Can't divide by zero!
Always check if divisor != 0 before dividing.`,
};

export class AIService {
    private isInitialized: boolean = false;

    async initialize(): Promise<void> {
        console.log('AI Service initializing...');
        await new Promise(resolve => setTimeout(resolve, 500));
        this.isInitialized = true;
        console.log('AI Service ready!');
    }

    async chat(message: string, options: ChatOptions = {}): Promise<string> {
        await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));
        const lower = message.toLowerCase();

        // 1. Check Python basics
        for (const [key, response] of Object.entries(PYTHON_BASICS)) {
            if (lower.includes(key)) return response;
        }

        // 2. Check all knowledge bases (web, systems, data, AI/ML, general)
        const kb = getAllKnowledge();
        for (const [, data] of Object.entries(kb) as [string, any][]) {
            for (const keyword of data.keywords) {
                if (lower.includes(keyword.trim())) {
                    return data.response;
                }
            }
        }

        // 3. Check errors
        for (const [key, response] of Object.entries(ERRORS)) {
            if (lower.includes(key)) return response;
        }

        // 4. General fallback topics
        if (lower.includes('debug') || lower.includes('fix') || lower.includes('bug')) {
            return `🔧 Debugging Tips:
1. Read the error message carefully
2. Check the line number
3. Add print() statements to see variable values
4. Google the exact error message
5. Take a break and come back with fresh eyes

What error are you seeing? I can help you fix it!`;
        }

        if (lower.includes('tip') || lower.includes('best practice') || lower.includes('advice')) {
            const gen = getAllKnowledge();
            if (gen.motivation) return gen.motivation.response;
            return 'Practice makes perfect! Code every day, even 15 minutes.';
        }

        if (lower.includes('start') || lower.includes('begin') || lower.includes('learn') || lower.includes('beginner')) {
            return `🚀 Getting Started with Programming!

Choose your path:

Web Development:
1. HTML + CSS (2 weeks)
2. JavaScript (3 weeks)
3. React or Vue (3 weeks)
4. Build projects!

Data Science:
1. Python basics (2 weeks)
2. NumPy + Pandas (2 weeks)
3. Matplotlib/Seaborn (1 week)
4. Scikit-learn ML (3 weeks)

Mobile Development:
1. React Native or Flutter
2. Build simple apps first

Pro tip: Code every day, even 15 minutes!
What interests you most?`;
        }

        // 5. Default — show all capabilities
        return `🤖 I'm your Universal AI Assistant! Ask me about:

💻 Programming:
Python, Java, C, C++, Rust, JavaScript

🌐 Web Development:
HTML, CSS, JavaScript, React

📊 Data & Analytics:
SQL, Excel, Power BI

🤖 AI & Machine Learning:
ML, Deep Learning, CNN, NLP, Gen AI, LLMs

💬 General Chat:
Jokes, motivation, travel tips, health, food

📝 Error Fixing:
SyntaxError, TypeError, NameError, and more!

Just ask anything! For example:
- "Explain HTML"
- "How does CNN work?"
- "Tell me a joke"
- "SQL join query"
- "What is machine learning?"
- "Power BI tips"
- "Rust programming"

What would you like to know? 🎓`;
    }
}
