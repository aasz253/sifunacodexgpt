const OPENAI_API_KEY = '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';

const API_CONFIG = {
    baseUrl: '/api/apps/69ba4a7f32d4cb42c3122544/entities/Conversation',
    apiKey: 'dba42eaf589c4b1096d8e49a054dcb80'
};

let conversations = [];
let currentConversationId = null;
let messages = [];
let currentUser = null;
let isLoginMode = true;

const elements = {
    authContainer: document.getElementById('authContainer'),
    appContainer: document.getElementById('appContainer'),
    authForm: document.getElementById('authForm'),
    authBtn: document.getElementById('authBtn'),
    authSubtitle: document.getElementById('authSubtitle'),
    authSwitchText: document.getElementById('authSwitchText'),
    authSwitchLink: document.getElementById('authSwitchLink'),
    googleBtn: document.getElementById('googleBtn'),
    emailInput: document.getElementById('email'),
    passwordInput: document.getElementById('password'),
    userInfo: document.getElementById('userInfo'),
    userAvatar: document.getElementById('userAvatar'),
    userName: document.getElementById('userName'),
    userEmail: document.getElementById('userEmail'),
    logoutBtn: document.getElementById('logoutBtn'),
    conversationList: document.getElementById('conversationList'),
    chatMessages: document.getElementById('chatMessages'),
    chatTitle: document.getElementById('chatTitle'),
    messageInput: document.getElementById('messageInput'),
    sendBtn: document.getElementById('sendBtn'),
    welcomeScreen: document.getElementById('welcomeScreen'),
    menuToggle: document.getElementById('menuToggle'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    headerMenuBtn: document.getElementById('headerMenuBtn')
};

function getStorageKey() {
    return currentUser ? `sifuna_codex_${currentUser.email}` : 'sifuna_codex_guest';
}

function saveConversations() {
    const key = getStorageKey();
    localStorage.setItem(key, JSON.stringify(conversations));
}

function loadConversations() {
    const key = getStorageKey();
    const stored = localStorage.getItem(key);
    conversations = stored ? JSON.parse(stored) : [];
}

function saveCurrentUser(user) {
    localStorage.setItem('sifuna_codex_current_user', JSON.stringify(user));
}

function getCurrentUser() {
    const stored = localStorage.getItem('sifuna_codex_current_user');
    return stored ? JSON.parse(stored) : null;
}

function removeCurrentUser() {
    localStorage.removeItem('sifuna_codex_current_user');
}

function getUsers() {
    const users = localStorage.getItem('sifuna_codex_users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('sifuna_codex_users', JSON.stringify(users));
}

function findUser(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

function addUser(user) {
    const users = getUsers();
    users.push(user);
    saveUsers(users);
}

function authenticate(email, password) {
    const user = findUser(email);
    if (user && user.password === password) {
        return user;
    }
    return null;
}

function showApp() {
    elements.authContainer.style.display = 'none';
    elements.appContainer.style.display = 'flex';
    loadConversations();
    renderConversationList();
    
    if (currentUser) {
        elements.userInfo.style.display = 'flex';
        elements.logoutBtn.style.display = 'flex';
        elements.userName.textContent = currentUser.name || currentUser.email.split('@')[0];
        elements.userEmail.textContent = currentUser.email;
        
        if (currentUser.avatar) {
            elements.userAvatar.innerHTML = `<img src="${currentUser.avatar}" style="width:100%;height:100%;border-radius:10px;object-fit:cover;">`;
        }
    }
}

function showAuth() {
    elements.appContainer.style.display = 'none';
    elements.authContainer.style.display = 'flex';
}

function logout() {
    currentUser = null;
    conversations = [];
    currentConversationId = null;
    messages = [];
    removeCurrentUser();
    showAuth();
    renderConversationList();
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    elements.authSubtitle.textContent = isLoginMode ? 'Sign in to continue' : 'Create an account';
    elements.authBtn.textContent = isLoginMode ? 'Sign In' : 'Sign Up';
    elements.authSwitchText.textContent = isLoginMode ? "Don't have an account?" : 'Already have an account?';
    elements.authSwitchLink.textContent = isLoginMode ? 'Sign up' : 'Sign in';
}

function handleAuth(e) {
    e.preventDefault();
    const email = elements.emailInput.value.trim();
    const password = elements.passwordInput.value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    if (isLoginMode) {
        const user = authenticate(email, password);
        if (user) {
            currentUser = user;
            saveCurrentUser(user);
            showApp();
        } else {
            alert('Invalid email or password');
        }
    } else {
        if (findUser(email)) {
            alert('Account already exists');
            return;
        }
        const newUser = {
            email,
            password,
            name: email.split('@')[0],
            createdAt: new Date().toISOString()
        };
        addUser(newUser);
        currentUser = newUser;
        saveCurrentUser(newUser);
        showApp();
    }
    
    elements.emailInput.value = '';
    elements.passwordInput.value = '';
}

function handleGoogleAuth() {
    const email = prompt('Enter your Google email:');
    if (!email) return;
    
    const existingUser = findUser(email);
    if (existingUser) {
        currentUser = existingUser;
    } else {
        const newUser = {
            email,
            password: 'google_' + Date.now(),
            name: email.split('@')[0],
            avatar: 'https://www.gravatar.com/avatar/' + btoa(email) + '?d=identicon',
            isGoogle: true,
            createdAt: new Date().toISOString()
        };
        addUser(newUser);
        currentUser = newUser;
    }
    saveCurrentUser(currentUser);
    showApp();
}

function toggleSidebar() {
    elements.sidebar?.classList.toggle('open');
    elements.sidebarOverlay?.classList.toggle('open');
}

function closeSidebar() {
    elements.sidebar?.classList.remove('open');
    elements.sidebarOverlay?.classList.remove('open');
}

function renderConversationList() {
    if (!elements.conversationList) return;
    
    if (conversations.length === 0) {
        elements.conversationList.innerHTML = '<div class="no-conversations">No conversations yet</div>';
        return;
    }
    
    elements.conversationList.innerHTML = conversations.map(conv => `
        <div class="conversation-item ${conv.id === currentConversationId ? 'active' : ''}" 
             data-id="${conv.id}">
            <i class="fas fa-comment-alt"></i>
            <span>${escapeHtml(conv.title || 'New Chat')}</span>
        </div>
    `).join('');
    
    elements.conversationList.querySelectorAll('.conversation-item').forEach(item => {
        item.addEventListener('click', () => loadConversation(item.dataset.id));
    });
}

function loadConversation(id) {
    currentConversationId = id;
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;
    
    elements.chatTitle.textContent = conv.title || 'New Conversation';
    messages = conv.messages || [];
    renderMessages();
    closeSidebar();
}

function createNewChat() {
    currentConversationId = Date.now().toString();
    const newConv = {
        id: currentConversationId,
        title: 'New Chat',
        messages: [],
        createdAt: new Date().toISOString()
    };
    conversations.unshift(newConv);
    messages = [];
    elements.chatTitle.textContent = 'New Conversation';
    renderMessages();
    renderConversationList();
    saveConversations();
}

function renderMessages() {
    if (messages.length === 0) {
        elements.welcomeScreen.style.display = 'flex';
        elements.chatMessages.innerHTML = '';
        elements.chatMessages.appendChild(elements.welcomeScreen);
        return;
    }
    
    elements.welcomeScreen.style.display = 'none';
    elements.chatMessages.innerHTML = messages.map(msg => `
        <div class="message ${msg.role}">
            <div class="message-avatar">
                <i class="fas fa-${msg.role === 'user' ? 'user' : 'robot'}"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">${formatMessage(msg.content)}</div>
                <div class="message-time">${formatTime(msg.timestamp)}</div>
            </div>
        </div>
    `).join('');
    
    scrollToBottom();
}

function formatMessage(text) {
    const codeBlockRegex = /```([\s\S]*?)```/g;
    const inlineCodeRegex = /`([^`]+)`/g;
    
    text = text.replace(codeBlockRegex, '<pre><code>$1</code></pre>');
    text = text.replace(inlineCodeRegex, '<code>$1</code>');
    
    return text;
}

function formatTime(timestamp) {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function addMessage(content, role = 'user') {
    const message = {
        role,
        content,
        timestamp: new Date().toISOString()
    };
    
    messages.push(message);
    
    const currentConv = conversations.find(c => c.id === currentConversationId);
    if (currentConv) {
        currentConv.messages = messages;
        
        if (role === 'user' && messages.length === 1) {
            const title = content.substring(0, 40) + (content.length > 40 ? '...' : '');
            currentConv.title = title;
            elements.chatTitle.textContent = title;
        }
    }
    
    const messageHtml = `
        <div class="message ${role}">
            <div class="message-avatar">
                <i class="fas fa-${role === 'user' ? 'user' : 'robot'}"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">${formatMessage(content)}</div>
                <div class="message-time">${formatTime(message.timestamp)}</div>
            </div>
        </div>
    `;
    
    if (elements.welcomeScreen) {
        elements.welcomeScreen.style.display = 'none';
    }
    
    elements.chatMessages.innerHTML += messageHtml;
    scrollToBottom();
    saveConversations();
}

function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'message bot';
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    elements.chatMessages.appendChild(indicator);
    scrollToBottom();
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

function scrollToBottom() {
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

async function sendMessage() {
    const content = elements.messageInput.value.trim();
    if (!content) return;
    
    if (!currentConversationId) {
        createNewChat();
    }
    
    addMessage(content, 'user');
    elements.messageInput.value = '';
    elements.messageInput.style.height = 'auto';
    
    showTypingIndicator();
    
    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${OPENAI_API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.href,
                'X-Title': 'SifunaCodexGPT'
            },
            body: JSON.stringify({
                model: 'openai/gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: 'You are a helpful coding assistant named SifunaCodexGPT.' },
                    ...messages.slice(0, -1).map(m => ({ role: m.role, content: m.content })),
                    { role: 'user', content }
                ]
            })
        });
        
        const data = await response.json();
        removeTypingIndicator();
        
        if (data.choices && data.choices[0]) {
            addMessage(data.choices[0].message.content, 'bot');
        } else if (data.error) {
            addMessage('Error: ' + data.error.message, 'bot');
        } else {
            addMessage('Sorry, I encountered an error. Please try again.', 'bot');
        }
    } catch (error) {
        removeTypingIndicator();
        addMessage('Error: ' + error.message, 'bot');
    }
}

function handleKeyPress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

function adjustTextareaHeight() {
    elements.messageInput.style.height = 'auto';
    elements.messageInput.style.height = Math.min(elements.messageInput.scrollHeight, 150) + 'px';
}

function clearChat() {
    messages = [];
    const currentConv = conversations.find(c => c.id === currentConversationId);
    if (currentConv) {
        currentConv.messages = [];
    }
    renderMessages();
    saveConversations();
}

document.addEventListener('DOMContentLoaded', () => {
    currentUser = getCurrentUser();
    
    if (currentUser) {
        showApp();
    } else {
        showAuth();
    }
    
    elements.authForm?.addEventListener('submit', handleAuth);
    elements.authSwitchLink?.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode();
    });
    elements.googleBtn?.addEventListener('click', handleGoogleAuth);
    elements.logoutBtn?.addEventListener('click', logout);
    
    document.querySelector('.new-chat-btn')?.addEventListener('click', createNewChat);
    
    elements.sendBtn?.addEventListener('click', sendMessage);
    elements.messageInput?.addEventListener('keypress', handleKeyPress);
    elements.messageInput?.addEventListener('input', adjustTextareaHeight);
    
    elements.menuToggle?.addEventListener('click', toggleSidebar);
    elements.sidebarOverlay?.addEventListener('click', closeSidebar);
    elements.headerMenuBtn?.addEventListener('click', toggleSidebar);
    
    document.querySelector('.icon-btn')?.addEventListener('click', clearChat);
    
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            elements.messageInput.value = chip.textContent;
            elements.messageInput.focus();
        });
    });
});