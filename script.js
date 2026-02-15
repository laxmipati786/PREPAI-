// Data Store
const questionBank = {
    dsa: [
        { q: "What is the time complexity of Binary Search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], correct: 1 },
        { q: "Which data structure is LIFO?", options: ["Queue", "Stack", "Array", "Tree"], correct: 1 },
        { q: "Best Case complexity of Quick Sort?", options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], correct: 1 },
        { q: "Which is not a linear data structure?", options: ["Array", "Linked List", "Tree", "Stack"], correct: 2 },
        { q: "What is the worst case time complexity of Merge Sort?", options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], correct: 1 },
        { q: "Which data structure is used for BFS in a graph?", options: ["Stack", "Queue", "Heap", "Tree"], correct: 1 },
        { q: "In a min-heap, the root node is always?", options: ["Maximum", "Minimum", "Median", "Random"], correct: 1 },
        { q: "Which sorting algorithm is not stable?", options: ["Merge Sort", "Insertion Sort", "Quick Sort", "Bubble Sort"], correct: 2 },
        { q: "Height of a balanced binary tree with N nodes is?", options: ["O(N)", "O(log N)", "O(N^2)", "O(1)"], correct: 1 },
        { q: "Which data structure allows O(1) access time?", options: ["Linked List", "Stack", "Hash Table", "Queue"], correct: 2 }
    ],
    web: [
        { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "None"], correct: 0 },
        { q: "Which property is used to change text color in CSS?", options: ["text-color", "color", "font-color", "bg-color"], correct: 1 },
        { q: "What is the correct syntax for referring to an external script?", options: ["<script href='app.js'>", "<script src='app.js'>", "<script name='app.js'>", "<script file='app.js'>"], correct: 1 },
        { q: "Which HTML tag is used to define an internal style sheet?", options: ["<css>", "<script>", "<style>", "<link>"], correct: 2 },
        { q: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], correct: 3 },
        { q: "Which event occurs when the user clicks on an HTML element?", options: ["onmouseover", "onchange", "onclick", "onmouseclick"], correct: 2 },
        { q: "How do you declare a JavaScript variable?", options: ["v carName;", "var carName;", "variable carName;", "val carName;"], correct: 1 },
        { q: "Which operator is used to assign a value to a variable?", options: ["*", "x", "=", "-"], correct: 2 },
        { q: "What is the output of '2' + 2 in JavaScript?", options: ["4", "22", "Error", "NaN"], correct: 1 },
        { q: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], correct: 2 }
    ],
    dbms: [
        { q: "What is the full form of SQL?", options: ["Structured Query Language", "Strong Question Language", "Structured Question List", "Simple Query Language"], correct: 0 },
        { q: "Which key uniquely identifies a record?", options: ["Primary Key", "Foreign Key", "Unique Key", "Super Key"], correct: 0 },
        { q: "What is a relation in a relational database?", options: ["Key", "Table", "Row", "DataType"], correct: 1 },
        { q: "Which command is used to remove a table?", options: ["DELETE", "REMOVE", "DROP", "TRUNCATE"], correct: 2 },
        { q: "Which normal form deals with partial dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], correct: 1 },
        { q: "ACID properties stand for?", options: ["Atomicity, Consistency, Isolation, Durability", "Atomicity, Concurrency, Isolation, Durability", "Auto, Consistency, Isolation, Database", "None"], correct: 0 },
        { q: "Which SQL clause is used to filter records?", options: ["GROUP BY", "ORDER BY", "WHERE", "HAVING"], correct: 2 },
        { q: "What is a Foreign Key?", options: ["Primary key of another table", "Unique key", "Super key", "Candidate Key"], correct: 0 },
        { q: "Which join returns all records when there is a match in either table?", options: ["Inner Join", "Left Join", "Right Join", "Full Outer Join"], correct: 3 },
        { q: "Rows of a relation are called?", options: ["Attributes", "Tuples", "Fields", "Degree"], correct: 1 }
    ],
    oops: [
        { q: "Which is not an OOPS concept?", options: ["Polymorphism", "Encapsulation", "Compilation", "Inheritance"], correct: 2 },
        { q: "Function overloading is an example of?", options: ["Runtime Polymorphism", "Compile time Polymorphism", "Inheritance", "Encapsulation"], correct: 1 },
        { q: "Which feature of OOPS described the wrapping of code and data?", options: ["Abstraction", "Encapsulation", "Polymorphism", "Inheritance"], correct: 1 },
        { q: "Which access specifier is used for hidden data?", options: ["Public", "Protected", "Private", "Internal"], correct: 2 },
        { q: "A class that cannot be instantiated is called?", options: ["Abstract Class", "Static Class", "Final Class", "Anonymous Class"], correct: 0 },
        { q: "Which keyword is used to inherit a class in Java?", options: ["implements", "extends", "inherits", "super"], correct: 1 },
        { q: "What is the blueprint of an object?", options: ["Method", "Class", "Package", "Interface"], correct: 1 },
        { q: "Polymorphism can be achieved by?", options: ["Overloading", "Overriding", "Both", "None"], correct: 2 },
        { q: "Which concept allows using a method in different ways?", options: ["Polymorphism", "Encapsulation", "Abstraction", "Inheritance"], correct: 0 },
        { q: "Destructor is used to?", options: ["Initialize Object", "Delete Object", "Copy Object", "Create Object"], correct: 1 }
    ],
    os: [
        { q: "What is the core of an Operating System?", options: ["Shell", "Kernel", "Command Line", "GUI"], correct: 1 },
        { q: "Which scheduling algorithm is non-preemptive?", options: ["Round Robin", "FCFS", "SRTF", "Multilevel Queue"], correct: 1 },
        { q: "What is 'Thrashing' in OS?", options: ["High CPU usage", "Excessive Paging", "Deadlock", "Memory Leak"], correct: 1 },
        { q: "Which command lists files in Linux?", options: ["cd", "ls", "mv", "mkdir"], correct: 1 },
        { q: "What is a Deadlock?", options: ["Process waiting indefinitely", "Process terminating", "Process running", "None"], correct: 0 },
        { q: "Which memory management technique uses fixed-size partitions?", options: ["Segmentation", "Paging", "Fragmentation", "Swapping"], correct: 1 },
        { q: "Semaphore is used for?", options: ["Synchronization", "Deadlock Avoidance", "Memory Management", "Scheduling"], correct: 0 },
        { q: "Banker's Algorithm is used for?", options: ["Deadlock Prevention", "Deadlock Avoidance", "Deadlock Detection", "Recovery"], correct: 1 },
        { q: "What is Virtual Memory?", options: ["RAM", "Illusion of large memory", "Cache", "Hard Disk"], correct: 1 },
        { q: "A thread is also known as?", options: ["Heavyweight Process", "Lightweight Process", "Kernel", "Task"], correct: 1 }
    ],
    sys: [
        { q: "Which load balancing algorithm sends requests sequentially?", options: ["Least Connections", "Round Robin", "IP Hash", "Weighted Round Robin"], correct: 1 },
        { q: "CAP theorem stands for?", options: ["Consistency, Availability, Partition Tolerance", "Consistency, Accuracy, Partition", "Concurrency, Availability, Performance", "None"], correct: 0 },
        { q: "Which database is best for unstructured data?", options: ["SQL", "NoSQL", "Graph", "Relational"], correct: 1 },
        { q: "What is Horizontal Scaling?", options: ["Adding more power to a machine", "Adding more machines", "Deleting machines", "Optimizing code"], correct: 1 },
        { q: "Which protocol is stateless?", options: ["HTTP", "TCP", "FTP", "SMTP"], correct: 0 },
        { q: "What is a CDN used for?", options: ["Database Backup", "Content Delivery", "Computation", "Security"], correct: 1 },
        { q: "Which caching strategy writes to cache and DB simultaneously?", options: ["Write-Through", "Write-Back", "Write-Around", "Cache-Aside"], correct: 0 },
        { q: "Examples of a Message Queue?", options: ["Redis", "RabbitMQ", "Kafka", "All of the above"], correct: 3 },
        { q: "Sharding is a technique used in?", options: ["Caching", "Database Partitioning", "Load Balancing", "Networking"], correct: 1 },
        { q: "Microservices communicate via?", options: ["APIs", "Shared Memory", "Direct Database Access", "Global Variables"], correct: 0 }
    ]
};

// State
let currentState = JSON.parse(localStorage.getItem('prepAIState')) || {
    theme: 'light',
    stats: {
        dsa: 0,
        web: 0,
        dbms: 0,
        oops: 0,
        os: 0,
        sys: 0,
        totalTests: 0
    },
    recentActivity: []
};

let currentTest = {
    questions: [],
    currentIndex: 0,
    answers: [],
    timerInterval: null,
    timeLeft: 900 // 15 mins
};

// DOM Elements
const app = {
    init: () => {
        app.checkAuth(); // Guard
        app.loadTheme();
        app.setupNavigation();
        app.setupEventListeners();
        app.updateDate();
        app.updateUserProfile(); // New
        app.renderStats();
        app.renderActivity();
        app.renderPracticeCategories();
    },

    checkAuth: () => {
        const user = localStorage.getItem('prepAIUser');
        if (!user) {
            window.location.href = 'login.html';
        }
    },

    updateUserProfile: () => {
        const user = JSON.parse(localStorage.getItem('prepAIUser'));
        if (user) {
            document.querySelector('.user-name').textContent = user.name || 'Candidate';
            document.querySelector('.user-role').textContent = user.role || 'Free';
            // Optional: Generate avatar based on name
            document.querySelector('.avatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`;
        }
    },

    saveState: () => {
        localStorage.setItem('prepAIState', JSON.stringify(currentState));
    },

    loadTheme: () => {
        document.documentElement.setAttribute('data-theme', currentState.theme);
        const icon = document.querySelector('#theme-toggle i');
        const text = document.querySelector('#theme-toggle span');
        if (currentState.theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
            text.textContent = 'Light Mode';
        } else {
            icon.className = 'fa-solid fa-moon';
            text.textContent = 'Dark Mode';
        }
    },

    toggleTheme: () => {
        currentState.theme = currentState.theme === 'light' ? 'dark' : 'light';
        app.saveState();
        app.loadTheme();
    },

    setupNavigation: () => {
        const buttons = document.querySelectorAll('.nav-item');
        const sections = document.querySelectorAll('.view-section');
        const title = document.getElementById('page-title');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.getAttribute('data-target');

                // Update Buttons
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update Sections
                sections.forEach(s => s.classList.remove('active'));
                document.getElementById(targetId).classList.add('active');

                // Update Title
                title.textContent = btn.querySelector('span').textContent;
            });
        });
    },

    setupEventListeners: () => {
        document.getElementById('logout-btn').addEventListener('click', () => {
            if (confirm('Are you sure you want to log out?')) {
                localStorage.removeItem('prepAIUser');
                window.location.href = 'login.html';
            }
        });

        document.getElementById('theme-toggle').addEventListener('click', app.toggleTheme);
        document.getElementById('start-test-btn').addEventListener('click', testEngine.startTest);
        document.getElementById('next-question-btn').addEventListener('click', testEngine.nextQuestion);
        document.getElementById('retry-test-btn').addEventListener('click', () => {
            // Reset UI
            document.getElementById('test-result').classList.add('hidden');
            document.getElementById('test-intro').classList.remove('hidden');
        });
    },

    updateDate: () => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', options);
    },

    renderStats: () => {
        document.getElementById('stats-dsa').textContent = currentState.stats.dsa || 0;
        document.getElementById('stats-web').textContent = currentState.stats.web || 0;
        document.getElementById('stats-dbms').textContent = currentState.stats.dbms || 0;
        document.getElementById('stats-oops').textContent = currentState.stats.oops || 0;
        document.getElementById('stats-os').textContent = currentState.stats.os || 0;
        document.getElementById('stats-sys').textContent = currentState.stats.sys || 0;
    },

    renderActivity: () => {
        const list = document.getElementById('activity-list');
        if (currentState.recentActivity.length === 0) {
            list.innerHTML = '<div class="empty-state">No recent activity. Start practicing!</div>';
            return;
        }
        list.innerHTML = currentState.recentActivity.map(act => `
            <div class="activity-item">
                <span>${act.desc}</span>
                <small>${act.date}</small>
            </div>
        `).join('');
    },


    renderPracticeCategories: () => {
        const grid = document.querySelector('.categories-grid');
        const categories = [
            { id: 'dsa', name: 'Data Structures', icon: 'fa-code', desc: 'Arrays, Strings, Trees, and Graphs.' },
            { id: 'web', name: 'Web Development', icon: 'fa-js', desc: 'HTML, CSS, JS, and React mechanics.' },
            { id: 'dbms', name: 'Database (DBMS)', icon: 'fa-database', desc: 'SQL, Normalization, and ACID properties.' },
            { id: 'oops', name: 'OOP Concepts', icon: 'fa-cubes', desc: 'Classes, Objects, Inheritance & more.' },
            { id: 'os', name: 'Operating System', icon: 'fa-microchip', desc: 'Kernel, Scheduling, and Memory Mgmt.' },
            { id: 'sys', name: 'System Design', icon: 'fa-sitemap', desc: 'Scalability, Load Balancing, and CAP Theorem.' }
        ];

        grid.innerHTML = categories.map(cat => `
            <div class="category-card" onclick="testEngine.startPractice('${cat.id}')">
                <i class="card-decoration fa-solid ${cat.icon}"></i>
                <h3><i class="fa-solid ${cat.icon}"></i> ${cat.name}</h3>
                <p>${cat.desc}</p>
                <button class="cta-btn secondary">Start Practice</button>
            </div>
        `).join('');
    }
};

// Test Engine
const testEngine = {
    startTest: () => {
        // Mixed Mock Test (All categories, 15 questions)
        const allQuestions = [
            ...questionBank.dsa.map(q => ({ ...q, cat: 'DSA' })),
            ...questionBank.web.map(q => ({ ...q, cat: 'Web' })),
            ...questionBank.dbms.map(q => ({ ...q, cat: 'DBMS' })),
            ...questionBank.oops.map(q => ({ ...q, cat: 'OOPS' }))
        ];

        testEngine.initTest(allQuestions, 10, 15 * 60, "Timed Mock Test");
    },

    startPractice: (catId) => {
        // Specific Category Test (Unlimited time or fixed, let's say 10 mins for 5 questions or all)
        const questions = questionBank[catId].map(q => ({ ...q, cat: catId.toUpperCase() }));
        testEngine.initTest(questions, questions.length, 10 * 60, `${catId.toUpperCase()} Practice`);
    },

    initTest: (pool, count, duration, title) => {
        // Shuffle and pick
        const finalQuestions = pool.sort(() => 0.5 - Math.random()).slice(0, count);

        currentTest.questions = finalQuestions;
        currentTest.currentIndex = 0;
        currentTest.answers = new Array(finalQuestions.length).fill(null);
        currentTest.timeLeft = duration;

        // UI Updates
        document.getElementById('test-intro').classList.add('hidden');
        document.getElementById('test-active').classList.remove('hidden');

        // Switch view to Mock Test section if not already there
        if (!document.getElementById('mock-test').classList.contains('active')) {
            window.navigateTo('mock-test');
        }

        testEngine.renderQuestion();
        testEngine.startTimer();
    },

    renderQuestion: () => {
        const qData = currentTest.questions[currentTest.currentIndex];
        document.getElementById('q-category').textContent = qData.cat;
        document.getElementById('q-text').textContent = qData.q;
        document.getElementById('question-counter').textContent = `Question ${currentTest.currentIndex + 1} of ${currentTest.questions.length}`;

        // Progress bar
        const progress = ((currentTest.currentIndex) / currentTest.questions.length) * 100;
        document.getElementById('test-progress').style.width = `${progress}%`;

        // Options
        const optionsContainer = document.getElementById('q-options');
        optionsContainer.innerHTML = '';

        qData.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            if (currentTest.answers[currentTest.currentIndex] === idx) {
                btn.classList.add('selected');
            }
            btn.onclick = () => testEngine.selectOption(idx);
            optionsContainer.appendChild(btn);
        });

        // Button State
        const nextBtn = document.getElementById('next-question-btn');
        if (currentTest.currentIndex === currentTest.questions.length - 1) {
            nextBtn.textContent = 'Submit Test';
            nextBtn.onclick = testEngine.submitTest; // Change listener
        } else {
            nextBtn.textContent = 'Next';
            nextBtn.onclick = testEngine.nextQuestion; // Restore listener
        }
    },

    selectOption: (idx) => {
        currentTest.answers[currentTest.currentIndex] = idx;
        testEngine.renderQuestion(); // Re-render to show selection
    },

    nextQuestion: () => {
        if (currentTest.currentIndex < currentTest.questions.length - 1) {
            currentTest.currentIndex++;
            testEngine.renderQuestion();
        }
    },

    startTimer: () => {
        if (currentTest.timerInterval) clearInterval(currentTest.timerInterval);

        const display = document.getElementById('timer-display');

        currentTest.timerInterval = setInterval(() => {
            currentTest.timeLeft--;

            const minutes = Math.floor(currentTest.timeLeft / 60);
            const seconds = currentTest.timeLeft % 60;
            display.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

            if (currentTest.timeLeft <= 0) {
                testEngine.submitTest();
            }
        }, 1000);
    },

    submitTest: () => {
        clearInterval(currentTest.timerInterval);

        // Calculate Score
        let score = 0;
        let categoryBreakdown = {};

        currentTest.questions.forEach((q, idx) => {
            if (currentTest.answers[idx] === q.correct) {
                score++;
                // Update stats
                const catKey = q.cat.toLowerCase();
                // Mapping categories to keys if needed, but simplest is direct match if keys align
                // Our keys are dsa, web, dbms, oops
                // Question cat are DSA, Web, DBMS, OOPS
                if (catKey === 'dsa') currentState.stats.dsa++;
                if (catKey === 'web') currentState.stats.web++;
                if (catKey === 'dbms') currentState.stats.dbms++;
                if (catKey === 'oops') currentState.stats.oops++;
                if (catKey === 'os') currentState.stats.os = (currentState.stats.os || 0) + 1;
                if (catKey === 'sys') currentState.stats.sys = (currentState.stats.sys || 0) + 1;
            }
        });

        // Save Activity
        const total = currentTest.questions.length;
        currentState.totalTests++;
        currentState.recentActivity.unshift({
            desc: `Completed test with score ${score}/${total}`,
            date: new Date().toLocaleDateString()
        });
        if (currentState.recentActivity.length > 5) currentState.recentActivity.pop();

        app.saveState();
        app.renderStats(); // Refresh UI
        app.renderActivity();

        // Show Result
        document.getElementById('test-active').classList.add('hidden');
        document.getElementById('test-result').classList.remove('hidden');

        document.getElementById('final-score').textContent = score;
        document.getElementById('total-count').textContent = total;

        // Circular Progress Animation
        const circle = document.getElementById('score-circle-path');
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        const offset = circumference - (score / total) * circumference;

        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference; // reset

        setTimeout(() => {
            circle.style.strokeDashoffset = offset;
        }, 100);

        // Feedback
        const feedback = document.getElementById('feedback-text');
        const percentage = (score / total) * 100;

        if (percentage >= 80) feedback.textContent = "Outstanding Performance! 🏆";
        else if (percentage >= 50) feedback.textContent = "Good Job! Keep practicing. 🔥";
        else feedback.textContent = "Keep trying, you'll get there! 💪";
    }
};

// Helper for global navigation calls
window.navigateTo = (targetId) => {
    document.querySelector(`[data-target="${targetId}"]`).click();
};

// Init
document.addEventListener('DOMContentLoaded', app.init);
