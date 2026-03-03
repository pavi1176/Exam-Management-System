// Initial Data
const initialExams = [
    {
        id: '1',
        course: 'Mathematics 101',
        date: '2024-02-15',
        time: '09:00',
        venue: 'Room A-101',
        maxMarks: 100,
    },
    {
        id: '2',
        course: 'Physics 201',
        date: '2024-02-20',
        time: '14:00',
        venue: 'Room B-205',
        maxMarks: 80,
    },
    {
        id: '3',
        course: 'Chemistry 101',
        date: '2024-01-10',
        time: '10:00',
        venue: 'Room C-301',
        maxMarks: 100,
    },
];

const initialResults = [
    {
        id: '1',
        studentEmail: 'student@college.edu',
        course: 'Chemistry 101',
        score: 85,
        grade: 'A',
        date: '2024-01-10',
    },
    {
        id: '2',
        studentEmail: 'student@college.edu',
        course: 'Mathematics 101',
        score: 78,
        grade: 'B+',
        date: '2023-12-05',
    },
    {
        id: '3',
        studentEmail: 'student2@college.edu',
        course: 'Physics 201',
        score: 92,
        grade: 'A+',
        date: '2024-01-15',
    },
];

// State Management
let currentUser = null;
let exams = [];
let results = [];
let showExamForm = false;
let editingExam = null;

// Icons (SVG strings)
const icons = {
    book: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>`,
    user: `<svg class="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>`,
    logout: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>`,
    calendar: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`,
    clock: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
    mapPin: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>`,
    plus: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>`,
    edit: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>`,
    trash: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>`,
    download: `<svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>`,
};

// Initialize App
function init() {
    // Load data from localStorage
    const storedUser = localStorage.getItem('examHubUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
    }

    const storedExams = localStorage.getItem('examHubExams');
    exams = storedExams ? JSON.parse(storedExams) : initialExams;

    const storedResults = localStorage.getItem('examHubResults');
    results = storedResults ? JSON.parse(storedResults) : initialResults;

    render();
}

// Save data to localStorage
function saveExams() {
    localStorage.setItem('examHubExams', JSON.stringify(exams));
}

// Render the app
function render() {
    const app = document.getElementById('app');
    
    if (!currentUser) {
        app.innerHTML = renderAuthForm();
        attachAuthListeners();
    } else {
        app.innerHTML = `
            ${renderHeader()}
            <main>
                ${currentUser.role === 'student' ? renderStudentDashboard() : renderAdminDashboard()}
            </main>
        `;
        attachDashboardListeners();
    }
}

// Render Auth Form
function renderAuthForm() {
    return `
        <div class="auth-container">
            <div class="card auth-card">
                <div class="card-header">
                    <div class="auth-icon">${icons.book}</div>
                    <div class="auth-header">
                        <h2>Welcome to ExamHub</h2>
                        <p>Sign in to access your dashboard</p>
                    </div>
                </div>
                <div class="card-content">
                    <form id="authForm">
                        <div class="form-group">
                            <label class="form-label" for="email">Email Address</label>
                            <input 
                                type="email" 
                                id="email" 
                                class="form-input" 
                                placeholder="your.email@college.edu" 
                                required
                            >
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="role">Select Role</label>
                            <select id="role" class="form-select">
                                <option value="student">Student</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%;">
                            Sign In
                        </button>
                    </form>
                    <p class="demo-note"> Use any email to login as student or admin</p>
                </div>
            </div>
        </div>
    `;
}

// Attach Auth Form Listeners
function attachAuthListeners() {
    const form = document.getElementById('authForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const role = document.getElementById('role').value;
            
            currentUser = { email, role };
            localStorage.setItem('examHubUser', JSON.stringify(currentUser));
            render();
        });
    }
}

// Render Header
function renderHeader() {
    return `
        <header class="header">
            <div class="header-content">
                <div class="header-left">
                    <div class="logo-icon">${icons.user}</div>
                    <div class="header-title">
                        <h1>ExamHub</h1>
                        <p>${currentUser.role} Portal</p>
                    </div>
                </div>
                <div class="header-right">
                    <span class="user-email">${currentUser.email}</span>
                    <button id="logoutBtn" class="btn btn-outline">
                        ${icons.logout} Logout
                    </button>
                </div>
            </div>
        </header>
    `;
}

// Render Student Dashboard
function renderStudentDashboard() {
    const today = new Date().toISOString().split('T')[0];
    const upcomingExams = exams.filter(exam => exam.date >= today);
    const pastResults = results;

    return `
        <div class="dashboard">
            <div class="dashboard-header">
                <h2>Student Dashboard</h2>
                <p>View your upcoming exams and past results</p>
            </div>
            <div class="grid-2">
                <div>
                    <h3 class="section-header" style="color: #2563eb;">
                        ${icons.calendar} Upcoming Exams
                    </h3>
                    ${upcomingExams.length === 0 ? `
                        <div class="card">
                            <div class="card-content empty-state">
                                No upcoming exams scheduled
                            </div>
                        </div>
                    ` : `
                        <div class="space-y-4">
                            ${upcomingExams.map(exam => `
                                <div class="card exam-card">
                                    <div class="card-header" style="padding-bottom: 0.75rem;">
                                        <h3 class="card-title" style="font-size: 1.125rem;">${exam.course}</h3>
                                    </div>
                                    <div class="card-content">
                                        <div class="exam-detail">
                                            ${icons.calendar}
                                            <span>${formatDate(exam.date)}</span>
                                        </div>
                                        <div class="exam-detail">
                                            ${icons.clock}
                                            <span>${exam.time}</span>
                                        </div>
                                        <div class="exam-detail">
                                            ${icons.mapPin}
                                            <span>${exam.venue}</span>
                                        </div>
                                        <div class="exam-detail">
                                            ${icons.book}
                                            <span>Max Marks: ${exam.maxMarks}</span>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
                <div>
                    <h3 class="section-header" style="color: #16a34a;">
                        ${icons.book} Past Results
                    </h3>
                    ${pastResults.length === 0 ? `
                        <div class="card">
                            <div class="card-content empty-state">
                                No results available yet
                            </div>
                        </div>
                    ` : `
                        <div class="card">
                            <div class="card-content card-content-no-padding">
                                <table class="table">
                                    <thead>
                                        <tr>
                                            <th>Course</th>
                                            <th>Score</th>
                                            <th>Grade</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${pastResults.map(result => `
                                            <tr>
                                                <td>
                                                    <div class="table-cell-title">${result.course}</div>
                                                    <div class="table-cell-subtitle">${formatDate(result.date)}</div>
                                                </td>
                                                <td>${result.score}</td>
                                                <td>${getGradeBadge(result.grade)}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;
}

// Render Admin Dashboard
function renderAdminDashboard() {
    const courses = ['Mathematics 101', 'Physics 201', 'Chemistry 101', 'Biology 301', 'Computer Science 101'];
    
    return `
        <div class="dashboard">
            <div class="dashboard-header">
                <h2>Admin Dashboard</h2>
                <p>Manage exams and view student results</p>
            </div>
            <div class="dashboard-actions" style="margin-bottom: 2rem;">
                <button id="exportBtn" class="btn btn-outline">
                    ${icons.download} Export
                </button>
                <button id="addExamBtn" class="btn btn-primary">
                    ${icons.plus} Add Exam
                </button>
            </div>
            
            ${showExamForm ? renderExamForm(courses) : ''}
            
            <div class="grid-2">
                <div>
                    <h3 class="section-header" style="color: #2563eb;">
                        ${icons.calendar} All Exams
                    </h3>
                    <div class="card">
                        <div class="card-content card-content-no-padding">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Course</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${exams.map(exam => `
                                        <tr>
                                            <td>
                                                <div class="table-cell-title">${exam.course}</div>
                                                <div class="table-cell-subtitle">${exam.venue} • ${exam.time}</div>
                                            </td>
                                            <td>${formatDate(exam.date)}</td>
                                            <td>
                                                <div style="display: flex; gap: 0.5rem;">
                                                    <button class="btn btn-ghost" onclick="editExam('${exam.id}')">
                                                        ${icons.edit}
                                                    </button>
                                                    <button class="btn btn-ghost btn-danger" onclick="deleteExam('${exam.id}')">
                                                        ${icons.trash}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 class="section-header" style="color: #16a34a;">
                        ${icons.book} Student Results
                    </h3>
                    <div class="card">
                        <div class="card-content card-content-no-padding">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Student</th>
                                        <th>Course</th>
                                        <th>Grade</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${results.map(result => `
                                        <tr>
                                            <td>
                                                <div class="table-cell-title">${result.studentEmail}</div>
                                            </td>
                                            <td>${result.course}</td>
                                            <td>${getGradeBadge(result.grade)}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Render Exam Form
function renderExamForm(courses) {
    const exam = editingExam || { course: '', date: '', time: '', venue: '', maxMarks: 100 };
    
    return `
        <div class="card border-blue" style="margin-bottom: 2rem;">
            <div class="card-header">
                <h3 class="card-title">${editingExam ? 'Edit Exam' : 'Create New Exam'}</h3>
                <p class="card-description">${editingExam ? 'Update exam details below' : 'Fill in the details to schedule a new exam'}</p>
            </div>
            <div class="card-content">
                <form id="examForm">
                    <div class="form-grid">
                        <div class="form-group form-grid-full">
                            <label class="form-label" for="course">Course</label>
                            <select id="course" class="form-select" required>
                                <option value="">Select a course</option>
                                ${courses.map(c => `<option value="${c}" ${exam.course === c ? 'selected' : ''}>${c}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="date">Date</label>
                            <input type="date" id="date" class="form-input" value="${exam.date}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="time">Time</label>
                            <input type="time" id="time" class="form-input" value="${exam.time}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="venue">Venue</label>
                            <input type="text" id="venue" class="form-input" placeholder="e.g., Room A-101" value="${exam.venue}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="maxMarks">Max Marks</label>
                            <input type="number" id="maxMarks" class="form-input" value="${exam.maxMarks}" required>
                        </div>
                        <div class="form-group form-grid-full form-actions">
                            <button type="submit" class="btn btn-primary">
                                ${editingExam ? 'Update Exam' : 'Create Exam'}
                            </button>
                            <button type="button" id="cancelBtn" class="btn btn-outline">
                                Cancel
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    `;
}

// Attach Dashboard Listeners
function attachDashboardListeners() {
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            currentUser = null;
            localStorage.removeItem('examHubUser');
            render();
        });
    }

    // Admin specific listeners
    if (currentUser.role === 'admin') {
        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                alert('Export feature (mock) — would generate CSV with all exam data');
            });
        }

        const addExamBtn = document.getElementById('addExamBtn');
        if (addExamBtn) {
            addExamBtn.addEventListener('click', () => {
                editingExam = null;
                showExamForm = !showExamForm;
                render();
            });
        }

        const examForm = document.getElementById('examForm');
        if (examForm) {
            examForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = {
                    course: document.getElementById('course').value,
                    date: document.getElementById('date').value,
                    time: document.getElementById('time').value,
                    venue: document.getElementById('venue').value,
                    maxMarks: parseInt(document.getElementById('maxMarks').value),
                };

                if (editingExam) {
                    exams = exams.map(exam => 
                        exam.id === editingExam.id ? { ...formData, id: exam.id } : exam
                    );
                } else {
                    exams.push({
                        id: Date.now().toString(),
                        ...formData
                    });
                }

                saveExams();
                showExamForm = false;
                editingExam = null;
                render();
            });
        }

        const cancelBtn = document.getElementById('cancelBtn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                showExamForm = false;
                editingExam = null;
                render();
            });
        }
    }
}

// Global functions for inline event handlers
window.editExam = function(id) {
    editingExam = exams.find(exam => exam.id === id);
    showExamForm = true;
    render();
    attachDashboardListeners();
};

window.deleteExam = function(id) {
    if (confirm('Are you sure you want to delete this exam?')) {
        exams = exams.filter(exam => exam.id !== id);
        saveExams();
        render();
        attachDashboardListeners();
    }
};

// Utility Functions
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function getGradeBadge(grade) {
    let colorClass = 'badge-red';
    if (grade.startsWith('A')) colorClass = 'badge-green';
    else if (grade.startsWith('B')) colorClass = 'badge-blue';
    else if (grade.startsWith('C')) colorClass = 'badge-yellow';
    
    return `<span class="badge ${colorClass}">${grade}</span>`;
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
 const homeSection = document.getElementById('home-section');
  