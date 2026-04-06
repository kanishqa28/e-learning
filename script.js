/* --- USER PERSISTENCE & PERSONALIZATION --- */
document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    initializeProgress();
});

function checkLogin() {
    const user = localStorage.getItem('userName');
    if (user) {
        document.getElementById('userNameDisplay').innerText = user;
        document.querySelector('.btn-login').innerText = "Logout";
        updateGreeting(user);
    } else {
        updateGreeting("Student");
    }
}

function updateGreeting(name) {
    const hour = new Date().getHours();
    let greeting = "Welcome";
    if (hour < 12) greeting = "Good Morning";
    else if (hour < 18) greeting = "Good Afternoon";
    else greeting = "Good Evening";

    const display = document.getElementById('userNameDisplay');
    // Update the greeting text in sidebar
    const greetingElement = document.querySelector('.user-greeting p');
    if (greetingElement) {
        greetingElement.innerHTML = `${greeting}, <span id="userNameDisplay">${name}</span>!`;
    }
}

function initializeProgress() {
    setTimeout(() => {
        const cards = document.querySelectorAll('.card .progress-container');
        cards.forEach(container => {
            const bar = container.querySelector('.progress-bar');
            const text = container.nextElementSibling;
            // Random progress for demo
            const randomProgress = Math.floor(Math.random() * 80) + 10;
            bar.style.width = randomProgress + "%";
            if (text) text.innerText = randomProgress + "% Completed";
        });
    }, 500);
}

function handleAuthAction() {
    const btnText = document.querySelector('.btn-login').innerText;
    if (btnText === "Logout") {
        localStorage.removeItem('userName');
        location.reload();
    } else {
        openModal();
    }
}


/* --- 1. NAVIGATION LOGIC --- */
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });

    const navLinks = document.querySelectorAll('.sidebar li');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.style.display = 'block';
    }

    if (event && event.currentTarget) event.currentTarget.classList.add('active');

    if (window.innerWidth <= 768) {
        document.querySelector('.sidebar').classList.remove('active');
    }
}

/* --- SEARCH FUNCTIONALITY --- */
document.querySelector('.search-bar input').addEventListener('input', function (e) {
    const searchText = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('#modules .card');

    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        if (title.includes(searchText)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    // Also filter quizzes if that section is visible? 
    // Usually search is context dependent or global. 
    // Let's make it global for Modules and Quizzes matching the text.
    const quizCards = document.querySelectorAll('#quiz-list .card');
    quizCards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        if (title.includes(searchText)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

/* --- NOTIFICATIONS SYSTEM --- */
const notifications = [
    { text: "New Notes added in Data Analytics", time: "2m ago", icon: "fa-file-lines" },
    { text: "Quiz: DSA Challenge Live!", time: "1h ago", icon: "fa-certificate" },
    { text: "Welcome to E-KAKSHA!", time: "1d ago", icon: "fa-hand-sparkles" }
];

function toggleNotifications() {
    const dropdown = document.getElementById('notificationDropdown');
    const badge = document.querySelector('.notification-container .badge');

    if (dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
    } else {
        dropdown.style.display = 'block';
        badge.style.display = 'none'; // Clear badge on open
        renderNotifications();
    }
}

function renderNotifications() {
    const container = document.getElementById('notificationDropdown');

    if (notifications.length === 0) {
        container.innerHTML = '<p style="padding:10px;">No new notifications</p>';
        return;
    }

    container.innerHTML = notifications.map(n => `
        <div class="notification-item">
            <i class="fa-solid ${n.icon}"></i>
            <div>
                <p style="margin:0; font-weight:500;">${n.text}</p>
                <small style="color:gray;">${n.time}</small>
            </div>
        </div>
    `).join('');
}

// Show badge if there are notifications
if (notifications.length > 0) {
    document.querySelector('.notification-container .badge').style.display = 'block';
    document.querySelector('.notification-container .badge').innerText = notifications.length;
}

// Close dropdown when clicking outside
window.addEventListener('click', function (e) {
    const container = document.querySelector('.notification-container');
    const dropdown = document.getElementById('notificationDropdown');
    if (!container.contains(e.target) && dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
    }
});

/* --- 2. DARK MODE THEME TOGGLE --- */
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark-mode');

    const themeText = document.querySelector('.theme-toggle span');
    const themeIcon = document.querySelector('.theme-toggle i');

    if (body.classList.contains('dark-mode')) {
        themeText.innerText = "Light Mode";
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeText.innerText = "Dark Mode";
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

/* --- 3. MOBILE SIDEBAR TOGGLE --- */
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('active');
}

/* --- 4. LOGIN / SIGNUP MODAL LOGIC --- */
const modal = document.getElementById('authModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

function handleAuthAction() {
    const btnText = document.querySelector('.btn-login').innerText;
    if (btnText === "Logout") {
        localStorage.removeItem('userName');
        location.reload();
    } else {
        openModal();
    }
}

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

window.onclick = function (event) {
    if (event.target == modal) {
        closeModal();
    }
}

function switchAuth(type) {
    if (type === 'signup') {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    } else {
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    }
}

/* --- 5. FORM VALIDATION & SIMULATION --- */
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;

    if (email === "" || pass === "") {
        alert("Please fill in all fields.");
        return;
    }

    alert("Login Successful! Welcome back.");
    closeModal();
    alert("Login Successful! Welcome back.");
    closeModal();
    const userName = "Kanishka"; // Simulated for now
    localStorage.setItem('userName', userName);
    checkLogin(); // Updates UI and greeting
    updateGreeting("Kanishka");
}

function handleSignup() {
    const name = document.getElementById('signName').value;
    const email = document.getElementById('signEmail').value;
    const pass = document.getElementById('signPass').value;

    if (name === "" || email === "" || pass === "") {
        alert("Please fill in all details.");
        return;
    }

    alert("Account Created Successfully! Please Log In.");
    switchAuth('login');
}

/* --- TEACHER DASHBOARD LOGIC --- */

function populateCourseSelect() {
    const select = document.getElementById('courseSelect');
    if (!select) return;

    select.innerHTML = '<option value="">-- Select a Course --</option>';
    Object.keys(notesData).forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = key;
        select.appendChild(option);
    });
}

function loadCourseDetails() {
    const section = document.getElementById('managementSection');
    const selected = document.getElementById('courseSelect').value;
    if (selected) {
        section.style.display = 'block';
    } else {
        section.style.display = 'none';
    }
}

async function saveData() {
    const payload = {
        modules: notesData,
        quizzes: quizData,
        pyqs: pyqData
    };

    try {
        const response = await fetch('http://localhost:3000/api/data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (result.success) {
            alert('Saved successfully!');
        } else {
            alert('Error saving data.');
        }
    } catch (error) {
        console.error('Error saving:', error);
        alert('Failed to save changes.');
    }
}

// --- Teacher Actions ---

function addYoutubeLink() {
    const subject = document.getElementById('courseSelect').value;
    const title = document.getElementById('ytTitle').value;
    const url = document.getElementById('ytUrl').value;

    if (!subject || !title || !url) return alert('Please fill all fields');

    if (!notesData[subject].youtubeLinks) {
        notesData[subject].youtubeLinks = [];
    }
    notesData[subject].youtubeLinks.push({ title, url });

    // Clear inputs
    document.getElementById('ytTitle').value = '';
    document.getElementById('ytUrl').value = '';

    saveData();
}

async function uploadMaterial() {
    const subject = document.getElementById('courseSelect').value;
    const name = document.getElementById('matName').value;
    const level = document.getElementById('matLevel').value;
    const fileInput = document.getElementById('pdfUpload');

    if (!subject || !name || fileInput.files.length === 0) return alert('Please fill all fields and select a file');

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append('pdfFile', file);

    try {
        const uploadRes = await fetch('http://localhost:3000/api/upload', {
            method: 'POST',
            body: formData
        });

        if (!uploadRes.ok) throw new Error('Upload failed');

        const result = await uploadRes.json();
        const filePath = result.filePath;

        // Add to course structure
        if (!notesData[subject][level]) {
            notesData[subject][level] = [];
        }
        notesData[subject][level].push({ name, url: filePath });

        // Clear inputs
        document.getElementById('matName').value = '';
        fileInput.value = '';

        saveData();

    } catch (error) {
        console.error('Upload Error:', error);
        alert('Failed to upload file.');
    }
}

function addQuizQuestion() {
    const subject = document.getElementById('courseSelect').value;
    const q = document.getElementById('quizQ').value;
    const optionsStr = document.getElementById('quizOptions').value;
    const ans = document.getElementById('quizAns').value;
    const topic = document.getElementById('quizTopic').value;

    if (!subject || !q || !optionsStr || !ans || !topic) return alert('Please fill all fields');

    const options = optionsStr.split(',').map(o => o.trim());

    if (!quizData[subject]) quizData[subject] = [];

    quizData[subject].push({
        q,
        options,
        a: parseInt(ans),
        topic
    });

    // Clear
    document.getElementById('quizQ').value = '';
    document.getElementById('quizOptions').value = '';
    document.getElementById('quizAns').value = '';
    document.getElementById('quizTopic').value = '';

    saveData();
}

function addPYQ() {
    const year = document.getElementById('pyqYear').value;
    const text = document.getElementById('pyqText').value;

    if (!text) return alert('Enter question text');

    if (!pyqData[year]) pyqData[year] = [];

    pyqData[year].push(text);

    document.getElementById('pyqText').value = '';
    saveData();
}

/* --- 6. DYNAMIC NOTES FEATURE (UPDATED) --- */

/* --- 6. DYNAMIC NOTES FEATURE (UPDATED) --- */
let notesData = {};
let quizData = {};
let pyqData = {};

// Fetch data from backend
async function fetchData() {
    try {
        const response = await fetch('http://localhost:3000/api/data');
        const data = await response.json();
        notesData = data.modules || {};
        quizData = data.quizzes || {};
        pyqData = data.pyqs || {};
        console.log("Data loaded:", data);
        populateCourseSelect(); // Populate teacher dropdown
    } catch (error) {
        console.error('Error fetching data:', error);
        alert('Failed to load course data. Ensure the server is running on port 3000.');
    }
}
document.addEventListener('DOMContentLoaded', fetchData);

function openNotes(subject) {
    showSection('notes');
    const notesContainer = document.getElementById('notes-content');
    const note = notesData[subject];

    if (note) {
        let youtubeSection = '';
        if (note.youtubeLinks && note.youtubeLinks.length > 0) {
            youtubeSection = `
                <div class="youtube-section">
                    <h4><i class="fa-brands fa-youtube" style="color:red;"></i> Video Lectures</h4>
                    <ul>
                        ${note.youtubeLinks.map(link => `<li><a href="${link.url}" target="_blank">${link.title}</a></li>`).join('')}
                    </ul>
                </div>
            `;
        }

        notesContainer.innerHTML = `
            <h3>${note.title}</h3>
            ${youtubeSection}
            
            <div class="folders-container">
                 <div class="folder" onclick="openLevel('${subject}', 'easy')">
                    <i class="fa-regular fa-folder"></i> Easy
                 </div>
                 <div class="folder" onclick="openLevel('${subject}', 'medium')">
                    <i class="fa-regular fa-folder"></i> Medium
                 </div>
                 <div class="folder" onclick="openLevel('${subject}', 'hard')">
                    <i class="fa-regular fa-folder"></i> Hard
                 </div>
            </div>

            <!-- Default content (if any) or instructions -->
            <div class="note-body" style="margin-top: 20px;">
                <p><strong>Overview:</strong></p>
                ${note.content}
            </div>
            ${note.pdfUrl ? `<a href="${note.pdfUrl}" target="_blank" class="btn-download"><i class="fa-solid fa-file-pdf"></i> Main PDF Notes</a>` : ''}
            
            <div id="level-content" style="margin-top: 20px; padding: 10px; border: 1px dashed #ccc; display:none;">
                <!-- Content for specific level will load here -->
            </div>
        `;
    } else {
        notesContainer.innerHTML = `<div class="empty-state"><p>No notes available for ${subject}.</p></div>`;
    }
}

function openLevel(subject, level) {
    const levelData = notesData[subject][level] || [];
    const container = document.getElementById('level-content');
    container.style.display = 'block';

    if (levelData.length === 0) {
        container.innerHTML = `<h4>${level.toUpperCase()} Level Material</h4><p>No content uploaded for this level yet.</p>`;
        return;
    }

    container.innerHTML = `
        <h4>${level.toUpperCase()} Level Material</h4>
        <ul class="level-list">
            ${levelData.map(item => `
                <li>
                    <strong>${item.name}</strong> 
                    <a href="${item.url}" target="_blank" style="margin-left:10px; color: var(--primary-color);">
                        <i class="fa-solid fa-file-pdf"></i> View
                    </a>
                </li>
            `).join('')}
        </ul>
    `;
}

/* --- 7. ADVANCED QUIZ ANALYTICS --- */
let currentQuizSubject = "";

function openQuiz(subject) {
    currentQuizSubject = subject;
    document.getElementById('quiz-list').style.display = 'none';
    const quizInterface = document.getElementById('quiz-interface');
    quizInterface.style.display = 'block';

    // Reset Result
    const existingResult = document.getElementById('quiz-result');
    if (existingResult) existingResult.remove();

    const questions = quizData[subject];
    const container = document.getElementById('quiz-questions');

    if (questions && questions.length > 0) {
        let html = `<h3>${subject} Quiz</h3><form id="quizForm">`;
        questions.forEach((q, index) => {
            html += `
                <div class="quiz-question" data-topic="${q.topic}">
                    <p><strong>Q${index + 1}: ${q.q}</strong> <span style="font-size:12px; color:#888;">(Topic: ${q.topic})</span></p>
                    ${q.options.map((opt, i) =>
                `<label><input type="radio" name="q${index}" value="${i}"> ${opt}</label><br>`
            ).join('')}
                </div>
            `;
        });
        html += `</form>`;
        html += `<button onclick="submitQuiz()" class="btn-save" style="margin-top: 20px;">Submit Quiz</button>`;
        html += `<button onclick="closeQuiz()" class="btn-save" style="background: #ccc; margin-left: 10px;">Back</button>`;
        container.innerHTML = html;
    } else {
        container.innerHTML = `<p>No quiz available for ${subject} yet.</p><button onclick="closeQuiz()">Back</button>`;
    }
}

function closeQuiz() {
    document.getElementById('quiz-interface').style.display = 'none';
    document.getElementById('quiz-list').style.display = 'grid'; // Restore grid
    const res = document.getElementById('quiz-result');
    if (res) res.remove();
}

function submitQuiz() {
    const questions = quizData[currentQuizSubject];
    let score = 0;
    let wrongTopics = new Set();
    let rightCount = 0;
    let wrongCount = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected) {
            if (parseInt(selected.value) === q.a) {
                score++;
                rightCount++;
            } else {
                wrongCount++;
                wrongTopics.add(q.topic);
            }
        } else {
            wrongCount++;
            wrongTopics.add(q.topic);
        }
    });

    const resultDiv = document.createElement('div');
    resultDiv.id = 'quiz-result';
    resultDiv.style = "background: #fff; color: #333; padding: 20px; border-radius: 8px; margin-top: 20px; border: 1px solid #ddd;";

    let recommendation = "";
    if (wrongTopics.size > 0) {
        recommendation = `<p style="color:red;"><strong>Needs Improvement in:</strong> ${Array.from(wrongTopics).join(", ")}</p>`;
    } else {
        recommendation = `<p style="color:green;"><strong>Excellent! You mastered all topics.</strong></p>`;
    }

    resultDiv.innerHTML = `
        <h3>Quiz Results: ${currentQuizSubject}</h3>
        <p><strong>Score:</strong> ${score} / ${questions.length}</p>
        <p>Correct: ${rightCount} | Incorrect: ${wrongCount}</p>
        ${recommendation}
        <button onclick="closeQuiz()" class="btn-save" style="margin-top:10px;">Close</button>
    `;

    document.getElementById('quiz-questions').innerHTML = "";
    document.getElementById('quiz-questions').appendChild(resultDiv);
}

/* --- 8. PYQ FEATURE --- */
function openPYQ(year) {
    // Check if data exists for this year (optional, but good for validation)
    if (pyqData[year] || year) {
        // Construct path to generated PDF
        // Ensure the filename matches what generate_pdfs.py created: "PYQ_{year}.pdf"
        const pdfPath = `notes/PYQ_${year}.pdf`;
        window.open(pdfPath, '_blank');
    } else {
        alert(`No questions available for year ${year}.`);
    }
}