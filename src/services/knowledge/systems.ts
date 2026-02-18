export const SYSTEMS_KNOWLEDGE: Record<string, { keywords: string[]; response: string }> = {
    c_language: {
        keywords: ['c language', 'c programming', 'c code', 'pointer', 'malloc', 'stdio'],
        response: `⚙️ C Programming — The Foundation of Computing

C is a powerful low-level language. Operating systems, databases, and game engines are built in C!

Hello World:
\`\`\`c
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}
\`\`\`

Variables and Data Types:
\`\`\`c
int age = 25;
float pi = 3.14;
char grade = 'A';
char name[] = "Alice";
int numbers[5] = {1, 2, 3, 4, 5};
\`\`\`

Pointers (C's superpower):
\`\`\`c
int x = 10;
int *ptr = &x;     // ptr stores address of x
printf("%d", *ptr); // 10 (dereference)
*ptr = 20;          // x is now 20!
\`\`\`

Dynamic Memory:
\`\`\`c
int *arr = (int *)malloc(5 * sizeof(int));
arr[0] = 10;
arr[1] = 20;
free(arr);  // Always free allocated memory!
\`\`\`

Structs:
\`\`\`c
struct Student {
    char name[50];
    int age;
    float gpa;
};

struct Student s1 = {"Alice", 20, 3.8};
printf("%s is %d years old", s1.name, s1.age);
\`\`\`

Key Points:
- C is compiled, fast, and close to hardware
- Manual memory management (malloc/free)
- Pointers give direct memory access
- No built-in string type (use char arrays)
- Foundation for C++, Java, and many languages`
    },

    cpp_language: {
        keywords: ['c++', 'cpp', 'cplusplus', 'stl', 'vector', 'iostream', 'object oriented'],
        response: `🔧 C++ — Power of C with Object-Oriented Features

C++ adds classes, STL, and modern features to C. Used in games, browsers, and systems programming!

Hello World:
\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}
\`\`\`

Classes:
\`\`\`cpp
class Dog {
private:
    string name;
    int age;
public:
    Dog(string n, int a) : name(n), age(a) {}
    void bark() {
        cout << name << " says Woof!" << endl;
    }
};

Dog buddy("Buddy", 3);
buddy.bark();  // Buddy says Woof!
\`\`\`

STL Vectors (dynamic arrays):
\`\`\`cpp
#include <vector>
vector<int> nums = {3, 1, 4, 1, 5};
nums.push_back(9);
sort(nums.begin(), nums.end());

for (int n : nums) {
    cout << n << " ";  // 1 1 3 4 5 9
}
\`\`\`

Smart Pointers (modern C++):
\`\`\`cpp
#include <memory>
auto ptr = make_unique<int>(42);
auto shared = make_shared<string>("Hello");
// No need to manually delete!
\`\`\`

Key Points:
- Superset of C with OOP features
- STL provides vectors, maps, sets, algorithms
- Use smart pointers instead of raw pointers
- Templates enable generic programming
- Used in game engines (Unreal), browsers (Chrome)`
    },

    rust_language: {
        keywords: ['rust', 'cargo', 'ownership', 'borrow checker'],
        response: `🦀 Rust — Safe and Fast Systems Programming

Rust prevents memory bugs at compile time. No null pointers, no data races, no memory leaks!

Hello World:
\`\`\`rust
fn main() {
    println!("Hello, World!");
}
\`\`\`

Variables (immutable by default):
\`\`\`rust
let name = "Alice";        // immutable
let mut age = 25;          // mutable
age = 26;                  // OK, it's mut

let x: i32 = 42;          // explicit type
let pi: f64 = 3.14;
let active: bool = true;
\`\`\`

Ownership (Rust's key concept):
\`\`\`rust
let s1 = String::from("hello");
let s2 = s1;        // s1 is MOVED to s2
// println!("{}", s1); // ERROR! s1 no longer valid

let s3 = s2.clone(); // Deep copy, both valid
\`\`\`

Structs and Implementations:
\`\`\`rust
struct Rectangle {
    width: f64,
    height: f64,
}

impl Rectangle {
    fn area(&self) -> f64 {
        self.width * self.height
    }
}

let rect = Rectangle { width: 10.0, height: 5.0 };
println!("Area: {}", rect.area()); // 50.0
\`\`\`

Error Handling (no exceptions!):
\`\`\`rust
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err("Cannot divide by zero".to_string())
    } else {
        Ok(a / b)
    }
}
\`\`\`

Key Points:
- Memory safety without garbage collector
- Ownership + Borrowing = no memory leaks
- Pattern matching with match
- Cargo is the package manager (cargo build, cargo run)
- Growing fast: used in Firefox, Linux kernel, Discord`
    },

    java_language: {
        keywords: ['java', 'jvm', 'spring', 'public static void', 'inheritance', 'interface'],
        response: `☕ Java — Write Once, Run Anywhere

Java is strongly typed, object-oriented, and runs on the JVM. Used in Android, enterprise apps, and backend!

Hello World:
\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

Classes and Objects:
\`\`\`java
public class Car {
    private String brand;
    private int speed;
    
    public Car(String brand) {
        this.brand = brand;
        this.speed = 0;
    }
    
    public void accelerate() {
        speed += 10;
        System.out.println(brand + " speed: " + speed);
    }
}

Car tesla = new Car("Tesla");
tesla.accelerate();  // Tesla speed: 10
\`\`\`

Interfaces:
\`\`\`java
interface Drawable {
    void draw();
}

class Circle implements Drawable {
    public void draw() {
        System.out.println("Drawing circle");
    }
}
\`\`\`

Collections:
\`\`\`java
ArrayList<String> names = new ArrayList<>();
names.add("Alice");
names.add("Bob");

HashMap<String, Integer> ages = new HashMap<>();
ages.put("Alice", 25);
System.out.println(ages.get("Alice"));  // 25
\`\`\`

Key Concepts:
- Everything is inside a class
- Strong typing (declare types)
- Garbage collection (automatic memory management)
- Huge ecosystem (Spring Boot, Android, Hadoop)
- Platform independent via JVM`
    },
};
