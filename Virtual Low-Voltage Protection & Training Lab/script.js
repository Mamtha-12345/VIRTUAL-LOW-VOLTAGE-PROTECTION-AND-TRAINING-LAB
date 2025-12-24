// Global variables
let canvas, ctx;
let components = [];
let currentQuestion = 0;
let score = 0;

// Quiz questions
const quizQuestions = [
    {
        question: "What is the purpose of a fuse in an electrical circuit?",
        options: ["To increase voltage", "To protect against overcurrent", "To store electricity", "To convert AC to DC"],
        correct: 1
    },
    {
        question: "What does GFCI stand for?",
        options: ["General Fault Current Interrupter", "Ground Fault Circuit Interrupter", "Global Frequency Control Interface", "General Flow Current Indicator"],
        correct: 1
    },
    {
        question: "In a series circuit, if one component fails, what happens to the circuit?",
        options: ["Only that component stops working", "The entire circuit stops working", "Voltage increases", "Current decreases"],
        correct: 1
    },
    {
        question: "What is the main difference between a fuse and a circuit breaker?",
        options: ["Fuses are reusable, breakers are not", "Breakers are reusable, fuses are not", "Fuses work on AC only", "Breakers work on DC only"],
        correct: 1
    },
    {
        question: "What voltage range is typically considered 'low voltage'?",
        options: ["0-50V AC/DC", "50-1000V AC", "1000-5000V AC", "Above 5000V AC"],
        correct: 0
    }
];

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeCanvas();
    setupSmoothScrolling();
});

// Initialize canvas for circuit simulation
function initializeCanvas() {
    canvas = document.getElementById('circuit-canvas');
    ctx = canvas.getContext('2d');

    // Set canvas background
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    drawGrid();
}

// Draw grid on canvas
function drawGrid() {
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;

    for (let x = 0; x <= canvas.width; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    for (let y = 0; y <= canvas.height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

// Add component to circuit
function addComponent(type) {
    const component = {
        type: type,
        x: Math.random() * (canvas.width - 60) + 30,
        y: Math.random() * (canvas.height - 60) + 30,
        id: Date.now()
    };

    components.push(component);
    drawCircuit();
}

// Draw circuit on canvas
function drawCircuit() {
    // Clear canvas
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawGrid();

    // Draw components
    components.forEach(component => {
        drawComponent(component);
    });
}

// Draw individual component
function drawComponent(component) {
    ctx.fillStyle = '#3498db';
    ctx.strokeStyle = '#2980b9';
    ctx.lineWidth = 2;

    switch(component.type) {
        case 'resistor':
            // Draw resistor symbol
            ctx.beginPath();
            ctx.rect(component.x - 15, component.y - 5, 30, 10);
            ctx.stroke();
            ctx.fillText('R', component.x, component.y + 20);
            break;
        case 'capacitor':
            // Draw capacitor symbol
            ctx.beginPath();
            ctx.moveTo(component.x - 10, component.y - 15);
            ctx.lineTo(component.x - 10, component.y + 15);
            ctx.moveTo(component.x + 10, component.y - 15);
            ctx.lineTo(component.x + 10, component.y + 15);
            ctx.moveTo(component.x - 15, component.y);
            ctx.lineTo(component.x - 10, component.y);
            ctx.moveTo(component.x + 10, component.y);
            ctx.lineTo(component.x + 15, component.y);
            ctx.stroke();
            ctx.fillText('C', component.x, component.y + 25);
            break;
        case 'inductor':
            // Draw inductor symbol
            ctx.beginPath();
            for (let i = 0; i < 3; i++) {
                ctx.arc(component.x - 10 + i * 10, component.y, 5, 0, Math.PI);
            }
            ctx.stroke();
            ctx.fillText('L', component.x, component.y + 25);
            break;
    }
}

// Clear circuit
function clearCircuit() {
    components = [];
    drawCircuit();
    document.getElementById('simulation-output').innerHTML = '';
}

// Run simulation
function runSimulation() {
    let output = '<h4>Simulation Results:</h4>';
    output += `<p>Components in circuit: ${components.length}</p>`;

    if (components.length > 0) {
        output += '<p>Circuit analysis:</p><ul>';
        components.forEach(comp => {
            output += `<li>${comp.type.charAt(0).toUpperCase() + comp.type.slice(1)} added at position (${Math.round(comp.x)}, ${Math.round(comp.y)})</li>`;
        });
        output += '</ul>';
        output += '<p style="color: #28a745;">Circuit simulation completed successfully!</p>';
    } else {
        output += '<p style="color: #dc3545;">No components in circuit. Add some components first!</p>';
    }

    document.getElementById('simulation-output').innerHTML = output;
}

// Protection device simulations
function simulateFuse() {
    const scenarios = [
        "Normal operation - Fuse intact",
        "Overcurrent detected - Fuse blown!",
        "Short circuit - Fuse blown immediately!"
    ];
    const result = scenarios[Math.floor(Math.random() * scenarios.length)];
    document.getElementById('fuse-result').innerHTML = `<p><strong>Fuse Simulation:</strong> ${result}</p>`;
}

function simulateBreaker() {
    const scenarios = [
        "Normal load - Breaker closed",
        "Overload detected - Breaker tripped!",
        "Ground fault - Breaker tripped instantly!"
    ];
    const result = scenarios[Math.floor(Math.random() * scenarios.length)];
    document.getElementById('breaker-result').innerHTML = `<p><strong>Breaker Simulation:</strong> ${result}</p>`;
}

function simulateGFCI() {
    const scenarios = [
        "No ground fault - GFCI operational",
        "Ground fault detected - GFCI tripped!",
        "Imbalance detected - GFCI tripped for safety!"
    ];
    const result = scenarios[Math.floor(Math.random() * scenarios.length)];
    document.getElementById('gfci-result').innerHTML = `<p><strong>GFCI Simulation:</strong> ${result}</p>`;
}

// Quiz functions
function checkAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.option-btn');

    options.forEach((option, index) => {
        if (index === question.correct) {
            option.classList.add('correct');
        } else if (index === selectedIndex) {
            option.classList.add('incorrect');
        }
        option.disabled = true;
    });

    if (selectedIndex === question.correct) {
        score++;
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 2000);
}

function loadQuestion() {
    const question = quizQuestions[currentQuestion];
    document.getElementById('question').textContent = question.question;

    const options = document.querySelectorAll('.option-btn');
    options.forEach((option, index) => {
        option.textContent = question.options[index];
        option.classList.remove('correct', 'incorrect');
        option.disabled = false;
    });
}

function showResults() {
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'block';
    document.getElementById('score').textContent = `Your score: ${score}/${quizQuestions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById('question-container').style.display = 'block';
    document.getElementById('result-container').style.display = 'none';
    loadQuestion();
}

// Smooth scrolling for navigation
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Start tour function
function startTour() {
    document.querySelector('#circuits').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Load first quiz question
loadQuestion();
