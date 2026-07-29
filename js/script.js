// ==========================================
// 1. GREETING & CUSTOM NAME (Challenge 1)
// ==========================================
const userNameInput = document.getElementById('user-name-input');
let savedName = localStorage.getItem('userName') || '';
userNameInput.value = savedName;

userNameInput.addEventListener('input', (e) => {
    savedName = e.target.value;
    localStorage.setItem('userName', savedName);
    updateClockAndGreeting();
});

function updateClockAndGreeting() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('id-ID', options);

    const greetingElement = document.getElementById('greeting');
    let timeGreeting = '';

    if (hours >= 5 && hours < 12) timeGreeting = 'Selamat Pagi';
    else if (hours >= 12 && hours < 15) timeGreeting = 'Selamat Siang';
    else if (hours >= 15 && hours < 18) timeGreeting = 'Selamat Sore';
    else timeGreeting = 'Selamat Malam';

    const nameText = savedName ? `, ${savedName}!` : '!';
    greetingElement.textContent = `${timeGreeting}${nameText}`;
}

setInterval(updateClockAndGreeting, 1000);
updateClockAndGreeting();

// ==========================================
// 2. LIGHT / DARK MODE (Challenge 2)
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle-btn');
let isDarkMode = localStorage.getItem('theme') === 'dark';

function applyTheme() {
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        themeToggleBtn.textContent = '☀️ Light Mode';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggleBtn.textContent = '🌙 Dark Mode';
    }
}

themeToggleBtn.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    applyTheme();
});

applyTheme();

// ==========================================
// 3. FOCUS TIMER (25 Mins)
// ==========================================
let timerInterval = null;
let timeLeft = 25 * 60;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

function updateTimerDisplay() {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const seconds = String(timeLeft % 60).padStart(2, '0');
    timerDisplay.textContent = `${minutes}:${seconds}`;
}

startBtn.addEventListener('click', () => {
    if (timerInterval !== null) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert('Waktu fokus selesai!');
        }
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateTimerDisplay();
});

// ==========================================
// 4. TO-DO LIST & PREVENT DUPLICATES (Challenge 3)
// ==========================================
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');
const todoError = document.getElementById('todo-error');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveAndRenderTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        const span = document.createElement('span');
        span.textContent = todo.text;
        span.style.cursor = 'pointer';
        span.addEventListener('click', () => {
            todos[index].completed = !todos[index].completed;
            saveAndRenderTodos();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Hapus';
        deleteBtn.style.backgroundColor = '#d63031';
        deleteBtn.style.padding = '4px 8px';
        deleteBtn.style.fontSize = '0.8rem';
        deleteBtn.addEventListener('click', () => {
            todos.splice(index, 1);
            saveAndRenderTodos();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

addTodoBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    todoError.textContent = '';

    if (text === '') return;

    // Prevent Duplicates Check
    const isDuplicate = todos.some(todo => todo.text.toLowerCase() === text.toLowerCase());
    if (isDuplicate) {
        todoError.textContent = 'Tugas ini sudah ada dalam daftar!';
        return;
    }

    todos.push({ text: text, completed: false });
    todoInput.value = '';
    saveAndRenderTodos();
});

renderTodos();

// ==========================================
// 5. QUICK LINKS
// ==========================================
const linkTitleInput = document.getElementById('link-title');
const linkUrlInput = document.getElementById('link-url');
const addLinkBtn = document.getElementById('add-link-btn');
const quickLinksContainer = document.getElementById('quick-links-container');

let links = JSON.parse(localStorage.getItem('quickLinks')) || [
    { title: 'Google', url: 'https://google.com' }
];

function saveAndRenderLinks() {
    localStorage.setItem('quickLinks', JSON.stringify(links));
    renderLinks();
}

function renderLinks() {
    quickLinksContainer.innerHTML = '';
    links.forEach((link) => {
        const a = document.createElement('a');
        a.className = 'quick-link-btn';
        a.href = link.url;
        a.target = '_blank';
        a.textContent = link.title;
        quickLinksContainer.appendChild(a);
    });
}

addLinkBtn.addEventListener('click', () => {
    const title = linkTitleInput.value.trim();
    let url = linkUrlInput.value.trim();

    if (title !== '' && url !== '') {
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }
        links.push({ title, url });
        linkTitleInput.value = '';
        linkUrlInput.value = '';
        saveAndRenderLinks();
    }
});

renderLinks();