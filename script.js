// Quiz Questions Database
const quizData = {
    html: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Tech Modern Language",
                "Home Tool Markup Language",
                "Hyperlinks and Text Markup Language"
            ],
            correct: 0
        },
        {
            question: "Which HTML tag is used for the largest heading?",
            options: ["<head>", "<h6>", "<h1>", "<heading>"],
            correct: 2
        },
        {
            question: "Which tag is used to create a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<hyperlink>"],
            correct: 1
        },
        {
            question: "What is the correct HTML for adding a background color?",
            options: [
                "<body bg='yellow'>",
                "<background>yellow</background>",
                "<body style='background-color:yellow;'>",
                "<body color='yellow'>"
            ],
            correct: 2
        },
        {
            question: "Which HTML attribute specifies an alternate text for an image?",
            options: ["title", "alt", "src", "longdesc"],
            correct: 1
        },
        {
            question: "Which tag is used to define an unordered list?",
            options: ["<ol>", "<list>", "<ul>", "<li>"],
            correct: 2
        },
        {
            question: "What is the correct HTML for making a text input field?",
            options: [
                "<input type='text'>",
                "<textfield>",
                "<input type='textfield'>",
                "<text>"
            ],
            correct: 0
        },
        {
            question: "Which HTML element defines the title of a document?",
            options: ["<meta>", "<head>", "<title>", "<header>"],
            correct: 2
        },
        {
            question: "Which tag is used for line break?",
            options: ["<lb>", "<break>", "<br>", "<newline>"],
            correct: 2
        },
        {
            question: "What is the correct HTML for creating a checkbox?",
            options: [
                "<input type='check'>",
                "<checkbox>",
                "<input type='checkbox'>",
                "<check>"
            ],
            correct: 2
        },
        {
            question: "Which HTML element is used to specify a footer?",
            options: ["<bottom>", "<footer>", "<section>", "<foot>"],
            correct: 1
        },
        {
            question: "What does the <canvas> element do?",
            options: [
                "Creates a container for graphics",
                "Creates a table",
                "Creates a form",
                "Creates a video player"
            ],
            correct: 0
        },
        {
            question: "Which input type is new in HTML5?",
            options: ["text", "email", "password", "submit"],
            correct: 1
        },
        {
            question: "What is the correct HTML for making a drop-down list?",
            options: ["<list>", "<select>", "<dropdown>", "<input type='list'>"],
            correct: 1
        },
        {
            question: "Which HTML element defines navigation links?",
            options: ["<navigation>", "<nav>", "<navigate>", "<links>"],
            correct: 1
        }
    ],
    css: [
        {
            question: "What does CSS stand for?",
            options: [
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Computer Style Sheets",
                "Colorful Style Sheets"
            ],
            correct: 1
        },
        {
            question: "Which property is used to change the background color?",
            options: ["color", "bg-color", "background-color", "bgcolor"],
            correct: 2
        },
        {
            question: "How do you add a background color for all <h1> elements?",
            options: [
                "h1 {background-color:#FFFFFF;}",
                "h1.all {background-color:#FFFFFF;}",
                "all.h1 {background-color:#FFFFFF;}",
                "h1.background-color=#FFFFFF;"
            ],
            correct: 0
        },
        {
            question: "Which CSS property controls the text size?",
            options: ["font-size", "text-size", "font-style", "text-style"],
            correct: 0
        },
        {
            question: "How do you make text bold in CSS?",
            options: [
                "font-weight: bold;",
                "text: bold;",
                "font: bold;",
                "style: bold;"
            ],
            correct: 0
        },
        {
            question: "Which property is used to change the font of an element?",
            options: ["font-family", "font-type", "font-style", "typeface"],
            correct: 0
        },
        {
            question: "How do you display borders on all sides of a box?",
            options: [
                "border-style: all;",
                "border: 1px solid;",
                "border-all: 1px;",
                "border-sides: all;"
            ],
            correct: 1
        },
        {
            question: "Which property is used to change the left margin?",
            options: ["margin-left", "padding-left", "indent", "left-margin"],
            correct: 0
        },
        {
            question: "How do you make a list not display bullet points?",
            options: [
                "list-style: none;",
                "list: none;",
                "bullets: none;",
                "list-type: none;"
            ],
            correct: 0
        },
        {
            question: "What is the default position value?",
            options: ["relative", "fixed", "absolute", "static"],
            correct: 3
        },
        {
            question: "Which property is used for flexbox layout?",
            options: ["display: flex;", "layout: flex;", "flex: box;", "display: flexbox;"],
            correct: 0
        },
        {
            question: "How do you center a block element horizontally?",
            options: [
                "margin: auto;",
                "text-align: center;",
                "align: center;",
                "center: block;"
            ],
            correct: 0
        },
        {
            question: "Which property controls the stacking order of elements?",
            options: ["z-index", "stack-order", "position", "layer"],
            correct: 0
        },
        {
            question: "What is the syntax for a CSS comment?",
            options: [
                "// comment //",
                "/* comment */",
                "<!-- comment -->",
                "' comment"
            ],
            correct: 1
        },
        {
            question: "Which property is used to create space between element border and content?",
            options: ["margin", "padding", "spacing", "border-spacing"],
            correct: 1
        }
    ],
    javascript: [
        {
            question: "Which company developed JavaScript?",
            options: ["Microsoft", "Netscape", "Google", "Mozilla"],
            correct: 1
        },
        {
            question: "Which symbol is used for single line comments?",
            options: ["//", "/*", "#", "<!--"],
            correct: 0
        },
        {
            question: "How do you declare a variable in JavaScript?",
            options: ["var x;", "variable x;", "v x;", "declare x;"],
            correct: 0
        },
        {
            question: "Which method converts JSON data to a JavaScript object?",
            options: [
                "JSON.parse()",
                "JSON.toObject()",
                "JSON.stringify()",
                "JSON.convert()"
            ],
            correct: 0
        },
        {
            question: "What is the correct way to write an array?",
            options: [
                "var colors = 'red', 'green', 'blue'",
                "var colors = ['red', 'green', 'blue']",
                "var colors = (1:'red', 2:'green', 3:'blue')",
                "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
            ],
            correct: 1
        },
        {
            question: "How do you create a function in JavaScript?",
            options: [
                "function myFunction()",
                "function:myFunction()",
                "function = myFunction()",
                "create myFunction()"
            ],
            correct: 0
        },
        {
            question: "How do you call a function named 'myFunction'?",
            options: [
                "call myFunction()",
                "myFunction()",
                "call function myFunction()",
                "execute myFunction()"
            ],
            correct: 1
        },
        {
            question: "What is the correct syntax for a 'for' loop?",
            options: [
                "for (i = 0; i <= 5; i++)",
                "for i = 1 to 5",
                "for (i <= 5; i++)",
                "for (i = 0; i <= 5)"
            ],
            correct: 0
        },
        {
            question: "Which operator is used to assign a value to a variable?",
            options: ["*", "=", "-", "x"],
            correct: 1
        },
        {
            question: "What will typeof null return?",
            options: ["null", "undefined", "object", "number"],
            correct: 2
        },
        {
            question: "Which method adds an element at the end of an array?",
            options: ["push()", "add()", "append()", "insert()"],
            correct: 0
        },
        {
            question: "What is the correct way to write a JavaScript arrow function?",
            options: [
                "const func = () => {}",
                "const func = -> {}",
                "const func => {}",
                "const func = function=>{}"
            ],
            correct: 0
        },
        {
            question: "Which method is used to remove the last element from an array?",
            options: ["pop()", "remove()", "delete()", "shift()"],
            correct: 0
        },
        {
            question: "What does 'NaN' stand for?",
            options: [
                "Not a Number",
                "Null and Null",
                "Not a Null",
                "New and Number"
            ],
            correct: 0
        },
        {
            question: "Which keyword is used to check whether a given property exists or not?",
            options: ["exists", "in", "has", "contains"],
            correct: 1
        },
        {
            question: "What is a closure in JavaScript?",
            options: [
                "A function inside another function",
                "A function with access to parent scope",
                "A way to close browser window",
                "A method to end program"
            ],
            correct: 1
        },
        {
            question: "Which method converts a string to lowercase?",
            options: ["toLowerCase()", "toLower()", "lower()", "convertLower()"],
            correct: 0
        },
        {
            question: "What does the 'this' keyword refer to?",
            options: [
                "Current function",
                "Current object",
                "Previous object",
                "Global scope"
            ],
            correct: 1
        },
        {
            question: "Which symbol is used for strict equality?",
            options: ["==", "===", "=", "!=="],
            correct: 1
        },
        {
            question: "What is the purpose of the setTimeout() function?",
            options: [
                "To set time zone",
                "To delay execution",
                "To get current time",
                "To create timer"
            ],
            correct: 1
        }
    ],
    react: [
        {
            question: "What is React?",
            options: [
                "A JavaScript library for building UI",
                "A database",
                "A CSS framework",
                "A server-side language"
            ],
            correct: 0
        },
        {
            question: "Who developed React?",
            options: ["Google", "Facebook", "Microsoft", "Twitter"],
            correct: 1
        },
        {
            question: "What is JSX?",
            options: [
                "JavaScript XML",
                "JavaScript Extension",
                "Java XML",
                "JSON Extension"
            ],
            correct: 0
        },
        {
            question: "Which method is used to create components in React?",
            options: [
                "createComponent()",
                "React.createComponent()",
                "function or class",
                "newComponent()"
            ],
            correct: 2
        },
        {
            question: "What is the purpose of useState()?",
            options: [
                "To manage state in functional components",
                "To create new components",
                "To fetch data",
                "To route pages"
            ],
            correct: 0
        },
        {
            question: "What is a prop in React?",
            options: [
                "Property passed to component",
                "A state variable",
                "A lifecycle method",
                "A CSS property"
            ],
            correct: 0
        },
        {
            question: "Which hook is used for side effects?",
            options: ["useState", "useEffect", "useContext", "useReducer"],
            correct: 1
        },
        {
            question: "What does Virtual DOM do?",
            options: [
                "Creates virtual reality",
                "Improves performance by minimizing direct DOM manipulation",
                "Creates backup of DOM",
                "Nothing special"
            ],
            correct: 1
        },
        {
            question: "How do you pass data from parent to child?",
            options: ["state", "props", "context", "redux"],
            correct: 1
        },
        {
            question: "What is the correct syntax to import React?",
            options: [
                "import React from 'react'",
                "import react from 'React'",
                "require('react')",
                "include React"
            ],
            correct: 0
        },
        {
            question: "Which company created React Native?",
            options: ["Google", "Facebook", "Apple", "Microsoft"],
            correct: 1
        },
        {
            question: "What is the purpose of key prop in lists?",
            options: [
                "To style elements",
                "To help React identify which items changed",
                "To add security",
                "To create animations"
            ],
            correct: 1
        },
        {
            question: "What does npm stand for?",
            options: [
                "Node Package Manager",
                "New Package Manager",
                "Next Program Manager",
                "Node Program Manager"
            ],
            correct: 0
        },
        {
            question: "How do you create a React app?",
            options: [
                "react-create-app",
                "create-react-app",
                "new-react-app",
                "npx create-react-app"
            ],
            correct: 3
        },
        {
            question: "What is Redux used for?",
            options: [
                "Routing",
                "State management",
                "Styling",
                "Testing"
            ],
            correct: 1
        },
        {
            question: "Which method is called when component is removed from DOM?",
            options: [
                "componentWillUnmount",
                "componentDidMount",
                "componentWillMount",
                "componentRemove"
            ],
            correct: 0
        },
        {
            question: "What is the correct way to update state?",
            options: [
                "this.state = newValue",
                "this.setState(newValue)",
                "state = newValue",
                "updateState(newValue)"
            ],
            correct: 1
        },
        {
            question: "What is React Router used for?",
            options: [
                "Managing state",
                "Creating navigation and routing",
                "Fetching data",
                "Styling components"
            ],
            correct: 1
        },
        {
            question: "What is the purpose of useContext?",
            options: [
                "To manage side effects",
                "To access context values",
                "To create components",
                "To handle events"
            ],
            correct: 1
        },
        {
            question: "What is a Higher-Order Component (HOC)?",
            options: [
                "A component that renders other components",
                "A function that takes a component and returns a new component",
                "A component with high priority",
                "A built-in React component"
            ],
            correct: 1
        }
    ],
    frontend_all: [
        {
            question: "What does DOM stand for?",
            options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "Digital Object Model"],
            correct: 0
        },
        {
            question: "Which HTTP status code means 'Not Found'?",
            options: ["200", "404", "500", "403"],
            correct: 1
        },
        {
            question: "What is the primary function of a browser engine?",
            options: ["To run JavaScript", "To render HTML and CSS", "To store cookies", "To manage network requests"],
            correct: 1
        },
        {
            question: "Which of these is NOT a version control system?",
            options: ["Git", "SVN", "Mercurial", "Docker"],
            correct: 3
        },
        {
            question: "What does API stand for?",
            options: ["Application Programming Interface", "Advanced Programming Integration", "Automated Program Interaction", "Application Protocol Interface"],
            correct: 0
        },
        {
            question: "Which of the following is a CSS preprocessor?",
            options: ["React", "Sass", "jQuery", "Laravel"],
            correct: 1
        },
        {
            question: "What is 'hoisting' in JavaScript?",
            options: ["Moving declarations to the top", "Lifting weights", "Increasing variable value", "Deleting variables"],
            correct: 0
        },
        {
            question: "Which tag is used to embed video in HTML5?",
            options: ["<media>", "<video>", "<movie>", "<mp4>"],
            correct: 1
        },
        {
            question: "What is the purpose of 'localStorage'?",
            options: ["To store data on the server", "To store data locally in the browser", "To cache images", "To speed up internet"],
            correct: 1
        },
        {
            question: "Which of these is a JavaScript framework?",
            options: ["Django", "Vue.js", "Flask", "Spring"],
            correct: 1
        },
        {
            question: "What does 'responsive design' mean?",
            options: ["Design that responds to user voice", "Design that adapts to different screen sizes", "Fast loading design", "Colorful design"],
            correct: 1
        },
        {
            question: "Which protocol is used for secure data transmission?",
            options: ["HTTP", "FTP", "HTTPS", "SMTP"],
            correct: 2
        },
        {
            question: "What is a 'cookie' in web development?",
            options: ["A sweet treat", "A small piece of data stored in the browser", "A type of virus", "A programming language"],
            correct: 1
        },
        {
            question: "What does 'SEO' stand for?",
            options: ["Search Engine Optimization", "Site Engine Organization", "Secure Engine Operation", "Social Engagement Online"],
            correct: 0
        },
        {
            question: "Which file extension is used for JavaScript files?",
            options: [".java", ".js", ".script", ".xml"],
            correct: 1
        }
    ],
    ui_ux: [
        {
            question: "What does UX stand for?",
            options: ["User Experience", "User Example", "United Xylophone", "Ultra X-ray"],
            correct: 0
        },
        {
            question: "What does UI stand for?",
            options: ["User Interface", "Under Interface", "Unique Interface", "Unified Information"],
            correct: 0
        },
        {
            question: "Which color indicates 'Error' or 'Danger' in UI design?",
            options: ["Green", "Blue", "Red", "Yellow"],
            correct: 2
        },
        {
            question: "What is 'Wireframing'?",
            options: ["Writing code", "Creating a skeletal framework of a website", "Testing website speed", "Designing logo"],
            correct: 1
        },
        {
            question: "What is 'Kerning' in typography?",
            options: ["Space between lines", "Space between characters", "Font size", "Font color"],
            correct: 1
        },
        {
            question: "Which principle is NOT part of UX design?",
            options: ["Usability", "Accessibility", "Complacency", "Desirability"],
            correct: 2
        },
        {
            question: "What implies 'Responsive Design'?",
            options: ["Fast loading", "Mobile-friendly layout", "Voice control", "High contrast"],
            correct: 1
        },
        {
            question: "What is a 'Persona' in UX?",
            options: ["A fictional character representing a user type", "The designer's personality", "A login screen", "A privacy setting"],
            correct: 0
        },
        {
            question: "What is 'White Space'?",
            options: ["Empty space around elements", "White colored text", "Background color", "A coding error"],
            correct: 0
        },
        {
            question: "Which tool is commonly used for UI/UX design?",
            options: ["Figma", "Excel", "Notepad", "Calculator"],
            correct: 0
        },
        {
            question: "What is 'Contrast' used for?",
            options: ["To make things look same", "To distinguish elements", "To hide text", "To slow down loading"],
            correct: 1
        },
        {
            question: "What is 'A/B Testing'?",
            options: ["Testing blood type", "Comparing two versions of a web page", "Testing alphabet knowledge", "Testing audio"],
            correct: 1
        },
        {
            question: "What does 'Accessibility' ensure?",
            options: ["Site is expensive", "Site is usable by people with disabilities", "Site is only for admins", "Site is colorful"],
            correct: 1
        },
        {
            question: "What is a 'Prototype'?",
            options: ["Finished product", "A preliminary model of the final product", "A bug report", "A type of font"],
            correct: 1
        },
        {
            question: "What rule suggests dividing an image into nine equal parts?",
            options: ["Rule of Thirds", "Rule of Thumb", "Rule of 72", "Golden Ratio"],
            correct: 0
        }
    ]
};

// Quiz State
let currentTopic = '';
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;

// Start Quiz
function startQuiz(topic) {
    currentTopic = topic;
    currentQuestionIndex = 0;
    userAnswers = [];
    score = 0;

    document.getElementById('quizContainer').classList.add('active');
    document.getElementById('quizTopic').textContent = topic.toUpperCase() + ' Quiz';
    document.getElementById('totalQuestions').textContent = quizData[topic].length;

    loadQuestion();
}

// Load Question
function loadQuestion() {
    const question = quizData[currentTopic][currentQuestionIndex];
    const totalQuestions = quizData[currentTopic].length;

    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('question').textContent = question.question;

    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    document.getElementById('progressFill').style.width = progress + '%';

    // Load options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });

    // Update buttons
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    document.getElementById('nextBtn').disabled = true;

    // If answer was previously selected
    if (userAnswers[currentQuestionIndex] !== undefined) {
        selectOption(userAnswers[currentQuestionIndex], true);
    }
}

// Select Option
function selectOption(index, skipSave = false) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');

    if (!skipSave) {
        userAnswers[currentQuestionIndex] = index;
    }

    document.getElementById('nextBtn').disabled = false;
}

// Next Question
function nextQuestion() {
    if (currentQuestionIndex < quizData[currentTopic].length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

// Previous Question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Show Results
function showResults() {
    // Calculate score
    score = 0;
    quizData[currentTopic].forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });

    const totalQuestions = quizData[currentTopic].length;
    const percentage = Math.round((score / totalQuestions) * 100);

    // Close quiz container
    document.getElementById('quizContainer').classList.remove('active');

    // Show results modal
    document.getElementById('resultsModal').classList.add('active');
    document.getElementById('scorePercentage').textContent = percentage + '%';
    document.getElementById('correctAnswers').textContent = score;
    document.getElementById('wrongAnswers').textContent = totalQuestions - score;
    document.getElementById('totalScore').textContent = totalQuestions;

    // Animate score ring
    const circumference = 2 * Math.PI * 85;
    const offset = circumference - (percentage / 100) * circumference;
    document.getElementById('scoreRing').style.strokeDashoffset = offset;
}

// Close Quiz
function closeQuiz() {
    if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
        document.getElementById('quizContainer').classList.remove('active');
        currentTopic = '';
        currentQuestionIndex = 0;
        userAnswers = [];
    }
}

// Retake Quiz
function retakeQuiz() {
    document.getElementById('resultsModal').classList.remove('active');
    startQuiz(currentTopic);
}

// Close Results
function closeResults() {
    document.getElementById('resultsModal').classList.remove('active');
    currentTopic = '';
    currentQuestionIndex = 0;
    userAnswers = [];
}

// Smooth scroll for navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });

        // Update active link
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});