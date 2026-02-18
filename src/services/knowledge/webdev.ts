export const WEB_KNOWLEDGE: Record<string, { keywords: string[]; response: string }> = {
    html_basics: {
        keywords: ['html', 'hypertext', 'markup', 'webpage', 'web page'],
        response: `🌐 HTML — The Skeleton of Web Pages

HTML (HyperText Markup Language) structures content on the web. Every website starts with HTML!

Basic HTML Page:
\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Website</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>This is my first webpage.</p>
    <a href="https://google.com">Click me</a>
    <img src="photo.jpg" alt="A photo">
</body>
</html>
\`\`\`

Common HTML Tags:
- h1 to h6 — Headings (h1 biggest, h6 smallest)
- p — Paragraph
- a — Link (anchor)
- img — Image
- div — Container/section
- ul/ol — Unordered/Ordered list
- li — List item
- form — User input form
- input — Text field, checkbox, radio, etc.
- button — Clickable button
- table — Data table
- span — Inline container

Forms Example:
\`\`\`html
<form action="/submit" method="POST">
    <label for="name">Name:</label>
    <input type="text" id="name" required>
    
    <label for="email">Email:</label>
    <input type="email" id="email" required>
    
    <button type="submit">Send</button>
</form>
\`\`\`

Semantic HTML (modern best practice):
\`\`\`html
<header>Site header</header>
<nav>Navigation links</nav>
<main>
    <article>Blog post content</article>
    <aside>Sidebar</aside>
</main>
<footer>Copyright info</footer>
\`\`\`

Tips:
- Always use semantic tags for better SEO and accessibility
- Every img should have an alt attribute
- Use id for unique elements, class for groups`
    },

    css_basics: {
        keywords: ['css', 'stylesheet', 'styling', 'flexbox', 'grid layout', 'responsive design', 'media query'],
        response: `🎨 CSS — Make Websites Beautiful

CSS (Cascading Style Sheets) controls how HTML elements look — colors, fonts, spacing, layout, animations!

Basic CSS:
\`\`\`css
/* Select by tag */
h1 {
    color: #3b82f6;
    font-size: 32px;
    text-align: center;
}

/* Select by class */
.card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

/* Select by ID */
#header {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
}
\`\`\`

Flexbox — Easy Layouts:
\`\`\`css
.container {
    display: flex;
    justify-content: center;    /* horizontal */
    align-items: center;        /* vertical */
    gap: 20px;                  /* space between */
    flex-wrap: wrap;            /* wrap to next line */
}
\`\`\`

CSS Grid — Complex Layouts:
\`\`\`css
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
}
\`\`\`

Responsive Design:
\`\`\`css
@media (max-width: 768px) {
    .grid {
        grid-template-columns: 1fr;
    }
    .sidebar { display: none; }
}
\`\`\`

Hover Animation:
\`\`\`css
.button {
    transition: all 0.3s ease;
}
.button:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}
\`\`\`

Key Concepts:
- Box Model: margin > border > padding > content
- Use rem/em over px for scalable designs
- Flexbox for 1D layouts, Grid for 2D layouts
- Mobile-first approach is best practice`
    },

    javascript_basics: {
        keywords: ['javascript', 'js ', 'dom', 'event listener', 'async await', 'promise', 'fetch api', 'react', 'node'],
        response: `⚡ JavaScript — Make Websites Interactive

JavaScript adds behavior to web pages — click handlers, animations, data fetching, and more!

Variables:
\`\`\`javascript
let name = "Alice";       // can change
const age = 25;           // cannot change
var old = "avoid this";   // old way, use let/const
\`\`\`

Functions:
\`\`\`javascript
// Regular function
function greet(name) {
    return "Hello " + name + "!";
}

// Arrow function (modern)
const greet = (name) => "Hello " + name + "!";
\`\`\`

DOM Manipulation:
\`\`\`javascript
document.getElementById("btn").addEventListener("click", () => {
    document.querySelector(".output").textContent = "Clicked!";
    document.querySelector(".box").style.background = "blue";
});
\`\`\`

Arrays:
\`\`\`javascript
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);      // [2,4,6,8,10]
const evens = nums.filter(n => n % 2 === 0); // [2,4]
const sum = nums.reduce((a, b) => a + b, 0); // 15
\`\`\`

Async/Await (API calls):
\`\`\`javascript
async function getUser() {
    try {
        const response = await fetch("https://api.example.com/user");
        const data = await response.json();
        console.log(data.name);
    } catch (error) {
        console.error("Failed:", error);
    }
}
\`\`\`

Key Concepts:
- Use const by default, let when value changes
- Arrow functions for short callbacks
- async/await for API calls
- map/filter/reduce for array processing
- Template literals: \`Hello {name}\``
    },
};
