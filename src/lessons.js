const lessons = [
    {
        id: "data-types",
        title: "Data Types",
        what: "A data type is the category of a value. JavaScript uses types so it knows which operations are valid. For example, you can add numbers, but adding objects does not mean the same thing.",
        analogy: "Think of a kitchen. Salt, water, and flour are all ingredients, but each behaves differently. Data types are like ingredient categories.",
        symbols: ["typeof", "'text'", '"text"', "`template`", "true", "false", "null", "undefined", "[]", "{}"],
        why: "You use data types to avoid bugs and to choose the right operations. If you know a value is a number, math is safe. If it is a string, text operations are safe.",
        when: "Use strings for text, numbers for math, booleans for yes or no logic, arrays for ordered lists, and objects for named properties.",
        exceptions: "Important exception: typeof null returns 'object'. This is a historical JavaScript quirk, not the real conceptual type.",
        mistakes: [
            "Confusing string numbers with real numbers: '5' + 2 gives '52'.",
            "Assuming undefined and null are identical. They are related but different.",
            "Forgetting that arrays are technically objects in JavaScript."
        ],
        code: `const userName = "Alice";      // string\nconst age = 21;                // number\nconst isStudent = true;        // boolean\nconst emptyValue = null;       // intentional empty value\nlet notAssigned;               // undefined\nconst skills = ["JS", "HTML"]; // array\nconst profile = { city: "Lima" }; // object\n\nconsole.log(typeof userName);  // "string"\nconsole.log(typeof age);       // "number"\nconsole.log(typeof profile);   // "object"`,
        extra: "Use typeof as a first debugging tool whenever you are unsure what a variable contains."
    },
    {
        id: "variables",
        title: "Variables",
        what: "A variable is a named reference to a value. It is a label that points to data in memory.",
        analogy: "A variable is a sticky note on a box. The note is the variable name, and the box content is the value.",
        symbols: ["let", "const", "var", "=", ";"],
        why: "Without variables, you would repeat literal values everywhere. Variables make code reusable, readable, and maintainable.",
        when: "Use const by default. Use let when reassignment is required. Avoid var in modern code because its function scope can create confusion.",
        exceptions: "const prevents rebinding the variable name, but object contents can still change. const user = {name:'A'}; user.name = 'B' is valid.",
        mistakes: [
            "Using let everywhere even when the value never changes.",
            "Trying to reassign a const variable.",
            "Using unclear names like x or data for everything."
        ],
        code: `const taxRate = 0.18;\nlet total = 100;\ntotal = total + 50;\n\nconst user = { name: "Sam" };\nuser.name = "Samantha"; // valid\n\n// taxRate = 0.2; // error: Assignment to constant variable`,
        extra: "Name variables by purpose: totalPrice, userAge, isLoggedIn. Good names reduce bugs."
    },
    {
        id: "operators",
        title: "Operators",
        what: "Operators are symbols or keywords that combine, compare, or transform values.",
        analogy: "In a calculator, buttons like +, -, and = are operators. In JavaScript, operators do the same but with more data types.",
        symbols: ["+", "-", "*", "/", "%", "===", "!==", ">", "<", "&&", "||", "!", "??"],
        why: "Operators are the grammar of expressions. They let you compute values and make decisions.",
        when: "Use arithmetic operators for math, comparison operators in conditions, logical operators to combine conditions.",
        exceptions: "Use === instead of == in almost all cases. == allows type coercion and can produce surprising results.",
        mistakes: [
            "Using == and getting unexpected true values due to coercion.",
            "Dividing by zero and expecting a thrown error; JavaScript returns Infinity.",
            "Using + with strings and numbers without understanding concatenation."
        ],
        code: `console.log(10 + 5);      // 15\nconsole.log(10 % 3);      // 1\nconsole.log(5 === "5");  // false\nconsole.log(5 == "5");   // true (coercion)\n\nconst isAdult = true;\nconst hasTicket = false;\nconsole.log(isAdult && hasTicket); // false`,
        extra: "Precedence matters. Use parentheses to make intent explicit and readable."
    },
    {
        id: "control-flow",
        title: "Control Flow",
        what: "Control flow determines which code runs and in what order.",
        analogy: "A traffic intersection uses lights and signs to control movement. Your code uses conditions and loops.",
        symbols: ["if", "else if", "else", "switch", "case", "default", "for", "while", "break", "continue"],
        why: "Real applications must branch on conditions and repeat tasks. Control flow is essential for dynamic behavior.",
        when: "Use if for condition checks. Use switch when comparing one value against many fixed options. Use loops for repetition.",
        exceptions: "Be careful with infinite loops. Every while or for loop must have a clear stop condition.",
        mistakes: [
            "Forgetting break inside switch cases.",
            "Writing loops that never update their counter.",
            "Making deeply nested if blocks that are hard to read."
        ],
        code: `const score = 82;\nif (score >= 90) {\n  console.log("Excellent");\n} else if (score >= 70) {\n  console.log("Pass");\n} else {\n  console.log("Needs more practice");\n}\n\nfor (let i = 1; i <= 3; i++) {\n  console.log("Lap", i);\n}`,
        extra: "Prefer clarity over cleverness. Readable branching logic is easier to debug and teach."
    },
    {
        id: "functions",
        title: "Functions",
        what: "A function is a reusable block of code that can accept input and return output.",
        analogy: "A coffee machine is a function: it receives inputs (water, beans), performs steps, and returns a drink.",
        symbols: ["function", "()", "{}", "return", "=>", "parameters", "arguments"],
        why: "Functions reduce duplication, isolate logic, and improve testing and readability.",
        when: "Create a function when logic repeats, when one block has a clear purpose, or when code is getting too long.",
        exceptions: "A function without return returns undefined. Arrow functions do not have their own this in the same way regular methods do.",
        mistakes: [
            "Forgetting return when a computed value is needed.",
            "Using too many responsibilities in one function.",
            "Confusing parameters (definition) with arguments (call site)."
        ],
        code: `function add(a, b) {\n  return a + b;\n}\n\nconst multiply = (a, b) => a * b;\n\nconsole.log(add(2, 3));      // 5\nconsole.log(multiply(4, 5)); // 20`,
        extra: "Small focused functions are easier to explain to students and easier to reuse."
    },
    {
        id: "arrays",
        title: "Arrays",
        what: "An array is an ordered collection of values, accessed by index starting at 0.",
        analogy: "Imagine seats in a bus: each seat has a position number. Arrays store values by position.",
        symbols: ["[]", "index", "length", "push", "pop", "map", "filter", "forEach"],
        why: "Use arrays when order matters or when you need to process many similar items.",
        when: "Store lists such as products, scores, messages, or tasks in arrays.",
        exceptions: "Sparse arrays and out-of-range indexes can produce undefined. Also, map returns a new array; it does not modify the original by default.",
        mistakes: [
            "Forgetting index starts at 0.",
            "Using forEach when you need a returned transformed array (map is correct).",
            "Mutating arrays unintentionally when immutability is desired."
        ],
        code: `const fruits = ["apple", "banana", "orange"];\nconsole.log(fruits[0]); // apple\n\nfruits.push("grape");\nconst upper = fruits.map(f => f.toUpperCase());\nconst longNames = fruits.filter(f => f.length > 5);\n\nconsole.log(upper);\nconsole.log(longNames);`,
        extra: "Teach students map/filter first. They build a strong foundation for data processing."
    },
    {
        id: "objects",
        title: "Objects",
        what: "An object stores key-value pairs. It groups related information under named properties.",
        analogy: "A student profile form: name, age, email, grade. Each field is a property.",
        symbols: ["{}", ".", "[]", "key", "value", "this", "Object.keys"],
        why: "Objects model real entities and structured data clearly.",
        when: "Use objects for entities like user, order, car, product, or settings.",
        exceptions: "Property access with dot requires a valid identifier. If key has spaces, use bracket notation: obj['first name'].",
        mistakes: [
            "Using arrays where named properties are needed.",
            "Confusing object equality: two objects with same content are not strictly equal unless same reference.",
            "Forgetting optional properties may be undefined."
        ],
        code: `const student = {\n  name: "Mia",\n  age: 19,\n  active: true\n};\n\nconsole.log(student.name);\nstudent.city = "Quito";\nconsole.log(Object.keys(student));`,
        extra: "Objects are the backbone of JSON data returned by APIs."
    },
    {
        id: "dom",
        title: "DOM",
        what: "The DOM (Document Object Model) is the browser's object representation of your HTML page.",
        analogy: "HTML is the blueprint, the DOM is the live building you can modify while people are inside.",
        symbols: ["document", "querySelector", "getElementById", "textContent", "innerHTML", "createElement", "append"],
        why: "Without DOM manipulation, JavaScript cannot update the UI in response to data or user actions.",
        when: "Use DOM APIs to update text, styles, lists, form feedback, or component visibility.",
        exceptions: "innerHTML parses HTML and can be unsafe with untrusted input. Prefer textContent for plain text.",
        mistakes: [
            "Trying to use DOM nodes before they exist in the page.",
            "Overusing innerHTML with user input.",
            "Querying the same element many times instead of caching references."
        ],
        code: `const title = document.getElementById("title");\ntitle.textContent = "Updated from JavaScript";\n\nconst item = document.createElement("li");\nitem.textContent = "New task";\ndocument.querySelector("#tasks").append(item);`,
        extra: "A mental model: JavaScript changes the DOM, the browser repaints the screen."
    },
    {
        id: "events",
        title: "Events",
        what: "An event is a signal that something happened: click, input, submit, keypress, load, and more.",
        analogy: "A doorbell event means someone is at the door. Your event handler is what you do next.",
        symbols: ["addEventListener", "click", "input", "submit", "event", "preventDefault"],
        why: "Events are how applications react to users and browser activity.",
        when: "Use events for buttons, forms, keyboard interactions, drag-and-drop, and dynamic UI updates.",
        exceptions: "Form submit reloads the page by default. Use event.preventDefault() when handling submission in JavaScript.",
        mistakes: [
            "Attaching duplicate listeners unintentionally.",
            "Ignoring event object details like target and currentTarget.",
            "Using inline onclick handlers instead of addEventListener in larger projects."
        ],
        code: `const button = document.getElementById("saveBtn");\nbutton.addEventListener("click", (event) => {\n  console.log("Button clicked", event.type);\n});\n\nconst form = document.getElementById("profileForm");\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  console.log("Form handled without reload");\n});`,
        extra: "One of the fastest ways to learn events is to log event.type and event.target while testing."
    },
    {
        id: "fetch-api",
        title: "Fetch API",
        what: "Fetch is the browser API to request resources over the network, usually JSON data from a backend.",
        analogy: "You send a request card to a kitchen. The kitchen sends back food (response). Sometimes food arrives late or fails.",
        symbols: ["fetch", "Promise", "await", "async", "response.ok", "response.json", "headers", "method"],
        why: "Modern apps depend on APIs for data. Fetch is the standard way to communicate with them.",
        when: "Use fetch to load remote data, create records, update records, or delete records via HTTP.",
        exceptions: "fetch only rejects on network-level failures. HTTP 404/500 do not throw automatically. You must check response.ok.",
        mistakes: [
            "Forgetting await response.json().",
            "Not handling loading and error states in the UI.",
            "Assuming non-2xx responses throw automatically."
        ],
        code: `async function loadUser() {\n  try {\n    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");\n    if (!response.ok) throw new Error("HTTP " + response.status);\n\n    const user = await response.json();\n    console.log(user.name);\n  } catch (error) {\n    console.error("Request failed:", error.message);\n  }\n}`,
        extra: "Always design fetch flows with three states: loading, success, and error."
    },
    {
        id: "errors",
        title: "Errors and Exception Handling",
        what: "Error handling is the practice of detecting, reporting, and recovering from unexpected situations.",
        analogy: "A seatbelt does not prevent all accidents, but it reduces damage. try/catch is your seatbelt in code.",
        symbols: ["try", "catch", "finally", "throw", "Error", "message", "stack"],
        why: "Without error handling, applications crash silently or behave unpredictably.",
        when: "Use try/catch around operations that may fail: parsing JSON, network requests, external APIs, and user input transformations.",
        exceptions: "Synchronous try/catch does not catch asynchronous errors unless awaited within an async function.",
        mistakes: [
            "Catching errors and ignoring them completely.",
            "Using generic error messages that hide context.",
            "Throwing strings instead of Error objects."
        ],
        code: `function divide(a, b) {\n  if (b === 0) {\n    throw new Error("Division by zero is not allowed.");\n  }\n  return a / b;\n}\n\ntry {\n  console.log(divide(10, 0));\n} catch (error) {\n  console.error("Handled error:", error.message);\n} finally {\n  console.log("Cleanup/logging step runs always.");\n}`,
        extra: "Good error messages should tell what failed, why, and what to do next."
    }
];

function renderLesson(lessonId) {
    const lesson = lessons.find((item) => item.id === lessonId) || lessons[0];

    const titleEl = document.getElementById("topicTitle");
    const contentEl = document.getElementById("topicContent");

    titleEl.textContent = lesson.title;

    const symbols = lesson.symbols.map((s) => `<span class="pill">${s}</span>`).join("");
    const mistakes = lesson.mistakes.map((m) => `<li>${m}</li>`).join("");

    contentEl.innerHTML = `
        <section class="section">
            <h3>What It Is</h3>
            <p>${lesson.what}</p>
            <div class="note info"><strong>Analogy:</strong> ${lesson.analogy}</div>
        </section>

        <section class="section">
            <h3>Symbols, Keywords, and Syntax Pieces</h3>
            <div>${symbols}</div>
            <p>Learn the meaning of each symbol before memorizing code patterns. This makes you independent when reading new code.</p>
        </section>

        <section class="section two-col">
            <div>
                <h3>Why It Exists</h3>
                <p>${lesson.why}</p>
            </div>
            <div>
                <h3>When To Use It</h3>
                <p>${lesson.when}</p>
            </div>
        </section>

        <section class="section">
            <h3>Exceptions and Edge Cases</h3>
            <div class="note warn">${lesson.exceptions}</div>
        </section>

        <section class="section">
            <h3>Common Beginner Mistakes</h3>
            <ul>${mistakes}</ul>
        </section>

        <section class="section">
            <h3>Code Example (Read line by line)</h3>
            <pre class="code">${lesson.code}</pre>
            <div class="note good">${lesson.extra}</div>
        </section>
    `;

    document.querySelectorAll(".topic-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.id === lesson.id);
    });
}

function renderTopicList() {
    const topicListEl = document.getElementById("topicList");
    topicListEl.innerHTML = lessons
        .map(
            (lesson, index) =>
                `<button class="topic-btn ${index === 0 ? "active" : ""}" data-id="${lesson.id}">${index + 1}. ${lesson.title}</button>`
        )
        .join("");

    topicListEl.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;

        const id = target.dataset.id;
        if (!id) return;

        renderLesson(id);
    });
}

function setupRunner() {
    const runBtn = document.getElementById("runBtn");
    const input = document.getElementById("runnerInput");
    const output = document.getElementById("runnerOutput");

    runBtn.addEventListener("click", () => {
        const expression = input.value.trim();

        if (!expression) {
            output.textContent = "Please type an expression first.";
            return;
        }

        try {
            const value = new Function(`return (${expression});`)();
            output.textContent = `Result: ${String(value)}\nType: ${typeof value}`;
        } catch (error) {
            output.textContent = `Error: ${error.message}`;
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderTopicList();
    renderLesson(lessons[0].id);
    setupRunner();
});
