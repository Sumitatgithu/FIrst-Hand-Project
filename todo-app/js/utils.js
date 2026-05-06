/**
 * Utility Functions
 * Helper functions used throughout the application
 */

// Generate unique ID
function generateId() {
    return Date.now() + Math.random().toString(36).substr(2, 9);
}

// Format date to readable string
function formatDate(dateString) {
    if (!dateString) return '';
    
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
}

// Format date to input format (YYYY-MM-DD)
function formatDateForInput(date) {
    if (!date) return '';
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
}

// Get today's date in YYYY-MM-DD format
function getTodayDate() {
    const today = new Date();
    return formatDateForInput(today);
}

// Check if date is today
function isToday(dateString) {
    if (!dateString) return false;
    return dateString === getTodayDate();
}

// Check if date is overdue
function isOverdue(dateString) {
    if (!dateString) return false;
    return dateString < getTodayDate();
}

// Check if date is upcoming (within next 7 days)
function isUpcoming(dateString) {
    if (!dateString) return false;
    const date = new Date(dateString);
    const today = new Date(getTodayDate());
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 && diffDays <= 7;
}

// Sanitize HTML to prevent XSS
function sanitizeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if object is empty
function isEmpty(obj) {
    return Object.keys(obj).length === 0;
}

// Deep clone object
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

// Sort tasks by priority
function sortByPriority(tasks) {
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    return [...tasks].sort((a, b) => {
        return (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3);
    });
}

// Sort tasks by date
function sortByDate(tasks) {
    return [...tasks].sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
    });
}

// Filter tasks by status
function filterByStatus(tasks, status) {
    switch(status) {
        case 'completed':
            return tasks.filter(task => task.completed);
        case 'active':
            return tasks.filter(task => !task.completed);
        default:
            return tasks;
    }
}

// Filter tasks by priority
function filterByPriority(tasks, priority) {
    return tasks.filter(task => task.priority === priority);
}

// Filter tasks by category
function filterByCategory(tasks, category) {
    return tasks.filter(task => task.category === category);
}

// Search tasks
function searchTasks(tasks, query) {
    const lowerQuery = query.toLowerCase();
    return tasks.filter(task => 
        task.title.toLowerCase().includes(lowerQuery) ||
        (task.description && task.description.toLowerCase().includes(lowerQuery))
    );
}

// Get completion percentage
function getCompletionPercentage(tasks) {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(task => task.completed).length;
    return Math.round((completed / tasks.length) * 100);
}

// Get statistics
function getStatistics(tasks) {
    return {
        total: tasks.length,
        completed: tasks.filter(task => task.completed).length,
        pending: tasks.filter(task => !task.completed).length,
        highPriority: tasks.filter(task => task.priority === 'high').length,
        overdue: tasks.filter(task => !task.completed && isOverdue(task.dueDate)).length
    };
}

// Convert tasks to CSV
function tasksToCSV(tasks) {
    const headers = ['Title', 'Description', 'Status', 'Priority', 'Category', 'Due Date', 'Created'];
    const rows = tasks.map(task => [
        task.title,
        task.description || '',
        task.completed ? 'Completed' : 'Pending',
        task.priority,
        task.category,
        task.dueDate ? formatDate(task.dueDate) : '',
        formatDate(task.createdAt)
    ]);
    
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    return csvContent;
}

// Download CSV file
function downloadCSV(content, filename = 'tasks.csv') {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// Show notification
function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, duration);
}
