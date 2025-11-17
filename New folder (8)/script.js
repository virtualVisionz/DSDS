// Email data storage
let emails = {
    inbox: [
        {
            id: 1,
            from: 'john.doe@example.com',
            subject: 'Meeting Tomorrow',
            message: 'Hi there,\n\nJust wanted to confirm our meeting tomorrow at 2 PM. We\'ll be discussing the new project timeline and deliverables.\n\nPlease let me know if you need to reschedule.\n\nBest regards,\nJohn',
            date: '2024-01-15',
            read: false
        },
        {
            id: 2,
            from: 'sarah.smith@company.com',
            subject: 'Project Update',
            message: 'Hello,\n\nI wanted to give you a quick update on the project progress. We\'ve completed the first phase and are moving into testing.\n\nKey accomplishments:\n- UI design completed\n- Backend API developed\n- Database schema finalized\n\nNext steps:\n- User acceptance testing\n- Performance optimization\n- Deployment preparation\n\nThanks,\nSarah',
            date: '2024-01-14',
            read: false
        },
        {
            id: 3,
            from: 'newsletter@techblog.com',
            subject: 'Weekly Tech Newsletter',
            message: 'This week in tech:\n\n🚀 New AI breakthrough announced\n📱 Latest smartphone releases\n💻 Programming language updates\n🔒 Cybersecurity best practices\n\nRead more on our website for detailed articles and tutorials.\n\nStay informed,\nTech Blog Team',
            date: '2024-01-13',
            read: true
        }
    ],
    sent: [
        {
            id: 4,
            to: 'client@business.com',
            subject: 'Proposal Submission',
            message: 'Dear Client,\n\nPlease find attached our proposal for the upcoming project. We\'ve included detailed timelines, budget estimates, and technical specifications.\n\nLooking forward to your feedback.\n\nBest regards',
            date: '2024-01-12',
            read: true
        }
    ],
    drafts: [
        {
            id: 5,
            to: 'team@company.com',
            subject: 'Team Meeting Notes',
            message: 'Team,\n\nHere are the key points from today\'s meeting:\n\n- Project timeline updated\n- New team member joining next week\n- Budget approval received\n\n[To be continued...]',
            date: '2024-01-11',
            read: true
        }
    ],
    trash: []
};

let currentFolder = 'inbox';
let currentEmail = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Wait for auth to be ready
    setTimeout(() => {
        if (auth.currentUser) {
            setupUserProfile();
            renderEmailList();
            setupEventListeners();
        }
    }, 100);
});

// Setup user profile in header
function setupUserProfile() {
    if (auth.currentUser) {
        document.getElementById('user-name').textContent = auth.currentUser.fullname;
        document.getElementById('user-email').textContent = auth.currentUser.email;
        
        // Set avatar initial
        const initial = auth.currentUser.fullname.charAt(0).toUpperCase();
        document.getElementById('user-avatar').textContent = initial;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Compose button
    document.getElementById('compose-btn').addEventListener('click', openComposeModal);
    
    // Close compose modal
    document.getElementById('close-compose').addEventListener('click', closeComposeModal);
    
    // Send email
    document.getElementById('send-email').addEventListener('click', sendEmail);
    
    // Save draft
    document.getElementById('save-draft').addEventListener('click', saveDraft);
    
    // User menu toggle
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userMenu = document.getElementById('user-menu');
    if (userMenuBtn && userMenu) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userMenu.classList.toggle('hidden');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function() {
            userMenu.classList.add('hidden');
        });
        
        userMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            auth.logout();
        });
    }
    
    // Folder navigation
    document.querySelectorAll('.folder-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            switchFolder(this.dataset.folder);
        });
    });
    
    // Search functionality
    document.getElementById('search-input').addEventListener('input', function(e) {
        searchEmails(e.target.value);
    });
    
    // Close modal when clicking outside
    document.getElementById('compose-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeComposeModal();
        }
    });
}

// Render email list
function renderEmailList() {
    const emailList = document.getElementById('email-list');
    const folderEmails = emails[currentFolder] || [];
    
    if (folderEmails.length === 0) {
        emailList.innerHTML = `
            <div class="p-8 text-center text-gray-500">
                <i class="fas fa-inbox text-4xl mb-2 text-gray-300"></i>
                <p>No emails in ${currentFolder}</p>
            </div>
        `;
        return;
    }
    
    emailList.innerHTML = folderEmails.map(email => `
        <div class="email-item ${email.read ? 'read' : 'unread'} p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50" data-id="${email.id}">
            <div class="flex items-start justify-between mb-1">
                <span class="text-sm font-medium text-gray-900">${email.from || email.to}</span>
                <span class="text-xs text-gray-500">${formatDate(email.date)}</span>
            </div>
            <div class="text-sm font-medium text-gray-800 mb-1">${email.subject}</div>
            <div class="text-sm text-gray-600 truncate">${email.message}</div>
        </div>
    `).join('');
    
    // Add click listeners to email items
    document.querySelectorAll('.email-item').forEach(item => {
        item.addEventListener('click', function() {
            const emailId = parseInt(this.dataset.id);
            openEmail(emailId);
        });
    });
}

// Open email
function openEmail(emailId) {
    const email = emails[currentFolder].find(e => e.id === emailId);
    if (!email) return;
    
    currentEmail = email;
    email.read = true;
    
    const emailContent = document.getElementById('email-content');
    emailContent.innerHTML = `
        <div class="h-full flex flex-col">
            <div class="p-6 border-b border-gray-200">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-2xl font-semibold text-gray-900">${email.subject}</h2>
                    <div class="flex gap-2">
                        <button onclick="replyEmail()" class="px-3 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded">
                            <i class="fas fa-reply"></i> Reply
                        </button>
                        <button onclick="forwardEmail()" class="px-3 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded">
                            <i class="fas fa-share"></i> Forward
                        </button>
                        <button onclick="deleteEmail(${email.id})" class="px-3 py-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
                <div class="flex items-center justify-between">
                    <div>
                        <div class="text-sm text-gray-600">
                            <span class="font-medium">From:</span> ${email.from || 'Me'}
                        </div>
                        ${email.to ? `<div class="text-sm text-gray-600"><span class="font-medium">To:</span> ${email.to}</div>` : ''}
                    </div>
                    <div class="text-sm text-gray-500">${formatDate(email.date)}</div>
                </div>
            </div>
            <div class="flex-1 p-6 overflow-y-auto">
                <div class="prose max-w-none">
                    <pre class="whitespace-pre-wrap font-sans text-gray-800">${email.message}</pre>
                </div>
            </div>
        </div>
    `;
    
    renderEmailList(); // Update to mark as read
}

// Switch folder
function switchFolder(folder) {
    currentFolder = folder;
    
    // Update active folder styling
    document.querySelectorAll('.folder-item').forEach(item => {
        item.classList.remove('bg-blue-50', 'text-blue-700');
        if (item.dataset.folder === folder) {
            item.classList.add('bg-blue-50', 'text-blue-700');
        }
    });
    
    // Clear email content
    document.getElementById('email-content').innerHTML = `
        <div class="h-full flex items-center justify-center text-gray-500">
            <div class="text-center">
                <i class="fas fa-envelope-open text-6xl mb-4 text-gray-300"></i>
                <p>Select an email to read</p>
            </div>
        </div>
    `;
    
    renderEmailList();
}

// Open compose modal
function openComposeModal() {
    document.getElementById('compose-modal').classList.add('active');
    document.getElementById('to-input').value = '';
    document.getElementById('subject-input').value = '';
    document.getElementById('message-input').value = '';
}

// Close compose modal
function closeComposeModal() {
    document.getElementById('compose-modal').classList.remove('active');
}

// Send email
function sendEmail() {
    const to = document.getElementById('to-input').value;
    const subject = document.getElementById('subject-input').value;
    const message = document.getElementById('message-input').value;
    
    if (!to || !subject || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    const newEmail = {
        id: Date.now(),
        to: to,
        subject: subject,
        message: message,
        date: new Date().toISOString().split('T')[0],
        read: true
    };
    
    emails.sent.unshift(newEmail);
    closeComposeModal();
    
    // Show success message
    showNotification('Email sent successfully!');
}

// Save draft
function saveDraft() {
    const to = document.getElementById('to-input').value;
    const subject = document.getElementById('subject-input').value || 'No Subject';
    const message = document.getElementById('message-input').value;
    
    if (!to && !message) {
        alert('Please add recipient or message');
        return;
    }
    
    const draft = {
        id: Date.now(),
        to: to,
        subject: subject,
        message: message,
        date: new Date().toISOString().split('T')[0],
        read: true
    };
    
    emails.drafts.unshift(draft);
    closeComposeModal();
    showNotification('Draft saved!');
}

// Delete email
function deleteEmail(emailId) {
    const email = emails[currentFolder].find(e => e.id === emailId);
    if (email) {
        // Remove from current folder
        emails[currentFolder] = emails[currentFolder].filter(e => e.id !== emailId);
        
        // Add to trash (unless already in trash)
        if (currentFolder !== 'trash') {
            emails.trash.unshift(email);
        }
        
        // Clear content and refresh list
        document.getElementById('email-content').innerHTML = `
            <div class="h-full flex items-center justify-center text-gray-500">
                <div class="text-center">
                    <i class="fas fa-envelope-open text-6xl mb-4 text-gray-300"></i>
                    <p>Select an email to read</p>
                </div>
            </div>
        `;
        
        renderEmailList();
        showNotification('Email deleted');
    }
}

// Reply to email
function replyEmail() {
    if (!currentEmail) return;
    
    openComposeModal();
    document.getElementById('to-input').value = currentEmail.from || '';
    document.getElementById('subject-input').value = 'Re: ' + currentEmail.subject;
    document.getElementById('message-input').value = '\n\n---\nOn ' + formatDate(currentEmail.date) + ', ' + (currentEmail.from || 'Me') + ' wrote:\n' + currentEmail.message;
}

// Forward email
function forwardEmail() {
    if (!currentEmail) return;
    
    openComposeModal();
    document.getElementById('subject-input').value = 'Fwd: ' + currentEmail.subject;
    document.getElementById('message-input').value = '\n\n--- Forwarded message ---\nFrom: ' + (currentEmail.from || 'Me') + '\nDate: ' + formatDate(currentEmail.date) + '\nSubject: ' + currentEmail.subject + '\n\n' + currentEmail.message;
}

// Search emails
function searchEmails(query) {
    if (!query) {
        renderEmailList();
        return;
    }
    
    const emailList = document.getElementById('email-list');
    const folderEmails = emails[currentFolder] || [];
    const filteredEmails = folderEmails.filter(email => {
        const searchText = (email.subject + ' ' + email.message + ' ' + (email.from || '') + ' ' + (email.to || '')).toLowerCase();
        return searchText.includes(query.toLowerCase());
    });
    
    if (filteredEmails.length === 0) {
        emailList.innerHTML = `
            <div class="p-8 text-center text-gray-500">
                <i class="fas fa-search text-4xl mb-2 text-gray-300"></i>
                <p>No emails found matching "${query}"</p>
            </div>
        `;
        return;
    }
    
    emailList.innerHTML = filteredEmails.map(email => `
        <div class="email-item ${email.read ? 'read' : 'unread'} p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50" data-id="${email.id}">
            <div class="flex items-start justify-between mb-1">
                <span class="text-sm font-medium text-gray-900">${email.from || email.to}</span>
                <span class="text-xs text-gray-500">${formatDate(email.date)}</span>
            </div>
            <div class="text-sm font-medium text-gray-800 mb-1">${email.subject}</div>
            <div class="text-sm text-gray-600 truncate">${email.message}</div>
        </div>
    `).join('');
    
    // Add click listeners to email items
    document.querySelectorAll('.email-item').forEach(item => {
        item.addEventListener('click', function() {
            const emailId = parseInt(this.dataset.id);
            openEmail(emailId);
        });
    });
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
