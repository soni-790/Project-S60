// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initTheme();
    initMobileMenu();
    initSmoothScroll();
    initLoginModal();
    initChatAssistant();
    initTasks();
    initQuickActions();
    initVoiceCommands();
    initContactForm();
    initDemoFeatures();
});

// Theme Toggle
function initTheme() {
    const themeBtn = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check saved theme
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeBtn.addEventListener('click', function() {
        body.classList.toggle('dark');
        
        if (body.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            showToast('Dark mode enabled');
        } else {
            localStorage.setItem('theme', 'light');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            showToast('Light mode enabled');
        }
    });
}

// Mobile Menu
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when link clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Active link on scroll
    window.addEventListener('scroll', function() {
        let sections = document.querySelectorAll('.section');
        let navLinks = document.querySelectorAll('.nav-menu a');
        
        sections.forEach(section => {
            let top = section.offsetTop - 100;
            let bottom = top + section.offsetHeight;
            let scroll = window.scrollY;
            
            if (scroll >= top && scroll < bottom) {
                let id = section.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Login Modal
function initLoginModal() {
    const loginBtn = document.getElementById('loginBtn');
    const modal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close');
    const loginForm = document.getElementById('loginForm');
    
    loginBtn.addEventListener('click', function() {
        modal.classList.add('show');
    });
    
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (email && password) {
            showToast('Login successful! Welcome back.');
            modal.classList.remove('show');
            loginBtn.textContent = 'Logout';
        } else {
            showToast('Please fill all fields');
        }
    });
}

// Chat Assistant - 24/7 Virtual Assistant
function initChatAssistant() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');
    const clearChat = document.getElementById('clearChat');
    const quickActions = document.querySelectorAll('.quick-chat-action');
    
    // Send message function
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message === '') return;
        
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate AI thinking
        setTimeout(() => {
            const response = getAIResponse(message);
            addMessage(response, 'assistant');
        }, 1000);
    }
    
    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <i class="fas fa-${sender === 'assistant' ? 'robot' : 'user'}"></i>
                <div class="message-text">${text}</div>
            </div>
            <span class="message-time">${time}</span>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // AI Response logic - 24/7 query resolution
    function getAIResponse(message) {
        message = message.toLowerCase();
        
        // Time and Date queries
        if (message.includes('time')) {
            const now = new Date();
            return `Current time is ${now.toLocaleTimeString()}`;
        }
        if (message.includes('date')) {
            const now = new Date();
            return `Today is ${now.toLocaleDateString()}`;
        }
        
        // Task creation via chat
        if (message.includes('create task') || message.includes('add task')) {
            const task = message.replace('create task', '').replace('add task', '').trim();
            if (task) {
                addTask(task);
                return `✅ Task "${task}" has been created!`;
            }
            return "What task would you like to create?";
        }
        
        // Greetings
        if (message.includes('hello') || message.includes('hi')) {
            return "Hello! How can I assist you today? I'm available 24/7!";
        }
        
        // Help
        if (message.includes('help')) {
            return "I can help you with:\n• Time & Date\n• Create tasks\n• Answer questions\n• Quick actions\n• Voice commands";
        }
        
        // Jokes
        if (message.includes('joke')) {
            const jokes = [
                "Why did the AI go to school? To become a smart assistant! 🤖",
                "I'm always available, even at 3 AM! Coffee not required ☕",
                "I can do 1000 tasks while you blink! Try me! ⚡"
            ];
            return jokes[Math.floor(Math.random() * jokes.length)];
        }
        
        // Context-aware responses
        if (message.includes('reminder')) {
            return "I'll help you set a reminder. What would you like to be reminded about?";
        }
        if (message.includes('weather')) {
            return "I can check weather for you! Which city are you in?";
        }
        if (message.includes('email')) {
            return "To send an email, I'll need: recipient, subject, and message. Ready to provide these?";
        }
        
        // Default response
        return "I understand you need help with: \"" + message + "\". I'm processing your request and will assist you shortly!";
    }
    
    // Event listeners
    sendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    clearChat.addEventListener('click', function() {
        chatMessages.innerHTML = `
            <div class="message assistant">
                <div class="message-content">
                    <i class="fas fa-robot"></i>
                    <div class="message-text">
                        Hello! I'm your 24/7 virtual assistant. How can I help you today?
                    </div>
                </div>
                <span class="message-time">Just now</span>
            </div>
        `;
    });
    
    // Quick actions
    quickActions.forEach(action => {
        action.addEventListener('click', function() {
            const actionType = this.dataset.quick;
            
            switch(actionType) {
                case 'time':
                    addMessage("What's the time?", 'user');
                    setTimeout(() => {
                        const now = new Date();
                        addMessage(`Current time is ${now.toLocaleTimeString()}`, 'assistant');
                    }, 500);
                    break;
                case 'date':
                    addMessage("What's today's date?", 'user');
                    setTimeout(() => {
                        const now = new Date();
                        addMessage(`Today is ${now.toLocaleDateString()}`, 'assistant');
                    }, 500);
                    break;
                case 'task':
                    addMessage("I want to create a task", 'user');
                    setTimeout(() => {
                        addMessage("Sure! What task would you like to create? Just type it.", 'assistant');
                    }, 500);
                    break;
                case 'joke':
                    addMessage("Tell me a joke", 'user');
                    setTimeout(() => {
                        const jokes = [
                            "Why did the AI go to school? To become a smart assistant! 🤖",
                            "I'm always available, even at 3 AM! No sleep needed!",
                            "I can do 1000 tasks while you blink! ⚡"
                        ];
                        addMessage(jokes[Math.floor(Math.random() * jokes.length)], 'assistant');
                    }, 500);
                    break;
            }
        });
    });
}

// Tasks Management
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function initTasks() {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const tasksList = document.getElementById('tasksList');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clearCompleted = document.getElementById('clearCompleted');
    
    // Add task
    addTaskBtn.addEventListener('click', function() {
        const taskText = taskInput.value.trim();
        if (taskText) {
            addTask(taskText);
            taskInput.value = '';
        }
    });
    
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTaskBtn.click();
        }
    });
    
    // Filter tasks
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderTasks(this.dataset.filter);
        });
    });
    
    // Clear completed
    clearCompleted.addEventListener('click', function() {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        renderTasks('all');
        showToast('Completed tasks cleared');
    });
    
    // Initial render
    renderTasks('all');
}

// Add task function (used by chat and form)
function addTask(taskText) {
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        created: new Date().toLocaleString()
    };
    
    tasks.push(newTask);
    saveTasks();
    renderTasks('all');
    showToast('Task added successfully!');
}

function renderTasks(filter = 'all') {
    const tasksList = document.getElementById('tasksList');
    const taskCount = document.getElementById('taskCount');
    
    let filteredTasks = tasks;
    
    if (filter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }
    
    tasksList.innerHTML = '';
    
    if (filteredTasks.length === 0) {
        tasksList.innerHTML = '<p class="no-tasks">No tasks found</p>';
    } else {
        filteredTasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            taskItem.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
                <i class="fas fa-trash delete-task"></i>
            `;
            
            // Checkbox toggle
            taskItem.querySelector('.task-checkbox').addEventListener('change', function() {
                task.completed = this.checked;
                saveTasks();
                renderTasks(document.querySelector('.filter-btn.active').dataset.filter);
            });
            
            // Delete task
            taskItem.querySelector('.delete-task').addEventListener('click', function() {
                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                renderTasks(document.querySelector('.filter-btn.active').dataset.filter);
                showToast('Task deleted');
            });
            
            tasksList.appendChild(taskItem);
        });
    }
    
    const remaining = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `${remaining} tasks remaining`;
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Quick Actions
function initQuickActions() {
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.dataset.action;
            
            switch(action) {
                case 'email':
                    showToast('📧 Opening email composer...');
                    addMessage("I need to send an email", 'user');
                    setTimeout(() => {
                        addMessage("I'll help you compose an email. Please provide recipient, subject, and message.", 'assistant');
                    }, 500);
                    break;
                    
                case 'calendar':
                    showToast('📅 Opening calendar...');
                    addMessage("Schedule a meeting", 'user');
                    setTimeout(() => {
                        addMessage("What date and time would you like to schedule?", 'assistant');
                    }, 500);
                    break;
                    
                case 'reminder':
                    showToast('⏰ Setting reminder...');
                    addMessage("Set a reminder", 'user');
                    setTimeout(() => {
                        addMessage("What would you like me to remind you about?", 'assistant');
                    }, 500);
                    break;
            }
        });
    });
}

// Voice Commands Simulation
function initVoiceCommands() {
    const voiceBtn = document.getElementById('voiceInputBtn');
    const voiceBar = document.getElementById('voiceInputBar');
    const cancelVoice = document.getElementById('cancelVoice');
    const voiceDemoBtn = document.getElementById('voiceDemoBtn');
    const voiceResult = document.getElementById('voiceResult');
    
    // Voice input button
    voiceBtn.addEventListener('click', function() {
        voiceBar.classList.add('active');
        
        // Simulate voice recognition
        setTimeout(() => {
            voiceBar.classList.remove('active');
            
            // Random voice commands
            const commands = [
                "create task buy groceries",
                "what's the time",
                "set reminder for meeting",
                "tell me a joke",
                "help me with email"
            ];
            
            const randomCommand = commands[Math.floor(Math.random() * commands.length)];
            
            // Add to chat
            addMessage("🎤 " + randomCommand, 'user');
            
            setTimeout(() => {
                const response = getAIResponse(randomCommand);
                addMessage(response, 'assistant');
            }, 500);
            
            showToast('Voice command detected');
            
        }, 3000);
    });
    
    // Cancel voice
    cancelVoice.addEventListener('click', function() {
        voiceBar.classList.remove('active');
        showToast('Voice input cancelled');
    });
    
    // Voice demo button
    if (voiceDemoBtn) {
        voiceDemoBtn.addEventListener('click', function() {
            voiceResult.innerHTML = '🎤 Listening... try saying something';
            
            setTimeout(() => {
                const demos = [
                    'create task',
                    'what\'s the time',
                    'tell me a joke',
                    'help me'
                ];
                const demo = demos[Math.floor(Math.random() * demos.length)];
                voiceResult.innerHTML = `✅ Detected: "${demo}" - Command executed!`;
                
                // Execute the command
                if (demo.includes('create task')) {
                    addTask('New voice task');
                }
            }, 2000);
        });
    }
}

// Demo Features
function initDemoFeatures() {
    // Demo query
    const demoQueryBtn = document.getElementById('demoQueryBtn');
    const demoQueryInput = document.getElementById('demoQueryInput');
    const demoResponse = document.getElementById('demoResponse');
    
    if (demoQueryBtn) {
        demoQueryBtn.addEventListener('click', function() {
            const query = demoQueryInput.value.trim();
            if (query) {
                demoResponse.innerHTML = '🤔 Thinking...';
                
                setTimeout(() => {
                    demoResponse.innerHTML = '✅ Answer: I understand you asked about "' + query + '". This is a demo response!';
                }, 1000);
            }
        });
    }
    
    // Demo task button
    const demoTaskBtn = document.getElementById('demoTaskBtn');
    const demoTasks = document.getElementById('demoTasks');
    
    if (demoTaskBtn) {
        demoTaskBtn.addEventListener('click', function() {
            const taskItem = document.createElement('div');
            taskItem.className = 'demo-task-item';
            taskItem.innerHTML = `
                <input type="checkbox">
                <span>Demo task ${new Date().getTime().toString().slice(-4)}</span>
            `;
            demoTasks.appendChild(taskItem);
        });
    }
    
    // Voice demo
    const voiceDemo = document.getElementById('voiceDemoBtn');
    if (voiceDemo) {
        voiceDemo.addEventListener('click', function() {
            const result = document.getElementById('voiceResult');
            result.innerHTML = '🎤 Simulating voice command...';
            
            setTimeout(() => {
                result.innerHTML = '✅ Voice command: "Create task" - Task created!';
            }, 1500);
        });
    }
}

// Contact Form with Validation
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Name validation
        if (!name) {
            document.getElementById('nameError').textContent = 'Name is required';
            isValid = false;
        } else {
            document.getElementById('nameError').textContent = '';
        }
        
        // Email validation
        if (!email) {
            document.getElementById('emailError').textContent = 'Email is required';
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'Invalid email format';
            isValid = false;
        } else {
            document.getElementById('emailError').textContent = '';
        }
        
        // Message validation
        if (!message) {
            document.getElementById('messageError').textContent = 'Message is required';
            isValid = false;
        } else {
            document.getElementById('messageError').textContent = '';
        }
        
        if (isValid) {
            showToast('Message sent successfully! We\'ll respond within 24 hours.');
            form.reset();
        }
    });
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Start chat button
document.getElementById('startChatBtn').addEventListener('click', function() {
    document.getElementById('assistant').scrollIntoView({ behavior: 'smooth' });
    showToast('Welcome! How can I help you?');
});