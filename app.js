const OPENAI_API_KEY = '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';

const API_CONFIG = {
    baseUrl: '/api/apps/69ba4a7f32d4cb42c3122544/entities/Conversation',
    apiKey: 'dba42eaf589c4b1096d8e49a054dcb80'
};

let conversations = [];
let currentConversationId = null;
let messages = [];

const elements = {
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

function toggleSidebar() {
    elements.sidebar?.classList.toggle('open');
    elements.sidebarOverlay?.classList.toggle('open');
}

function closeSidebar() {
    elements.sidebar?.classList.remove('open');
    elements.sidebarOverlay?.classList.remove('open');
}

async function fetchConversations() {
    try {
        const response = await fetch(API_CONFIG.baseUrl, {
            headers: {
                'api_key': API_CONFIG.apiKey,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) throw new Error('Failed to fetch conversations');
        
        const data = await response.json();
        conversations = data.data || [];
        renderConversationList();
    } catch (error) {
        console.error('Error fetching conversations:', error);
    }
}

function renderConversationList() {
    if (!elements.conversationList) return;
    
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

async function loadConversation(id) {
    currentConversationId = id;
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;
    
    elements.chatTitle.textContent = conv.title || 'New Conversation';
    messages = conv.messages || [];
    renderMessages();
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
                <i class="fas fa-${msg.role === 'user' ? 'user' : '-robot'}"></i>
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
                    ...messages.map(m => ({ role: m.role, content: m.content })),
                    { role: 'user', content }
                ]
            })
        });
        
        const data = await response.json();
        removeTypingIndicator();
        
        if (data.choices && data.choices[0]) {
            addMessage(data.choices[0].message.content, 'bot');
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

document.addEventListener('DOMContentLoaded', () => {
    fetchConversations();
    
    elements.sendBtn?.addEventListener('click', sendMessage);
    elements.messageInput?.addEventListener('keypress', handleKeyPress);
    elements.messageInput?.addEventListener('input', adjustTextareaHeight);
    
    elements.menuToggle?.addEventListener('click', toggleSidebar);
    elements.sidebarOverlay?.addEventListener('click', closeSidebar);
    elements.headerMenuBtn?.addEventListener('click', toggleSidebar);
    
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            elements.messageInput.value = chip.textContent;
            elements.messageInput.focus();
        });
    });
});