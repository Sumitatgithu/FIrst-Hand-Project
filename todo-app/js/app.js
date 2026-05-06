/**
 * Main Application Logic
 * Coordinates between storage and UI
 */

const App = {
    currentFilter: 'all',
    currentSearchQuery: '',
    
    /**
     * Initialize the application
     */
    init() {
        if (!Storage.isAvailable()) {
            alert('Local Storage is not available. Please enable it in your browser settings.');
            return;
        }
        
        this.setupEventListeners();
        UI.applySavedTheme();
        this.loadTasks();
    },
    
    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Add task
        document.getElementById('addTaskBtn').addEventListener('click', () => this.addTask());
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => UI.toggleTheme());
        
        // Search
        document.getElementById('searchInput').addEventListener('input', debounce((e) => {
            this.currentSearchQuery = e.target.value;
            this.loadTasks();
        }, 300));
        
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentFilter = btn.dataset.filter;
                UI.setActiveFilter(btn.id);
                this.loadTasks();
            });
        });
        
        // Clear buttons
        document.getElementById('clearCompletedBtn').addEventListener('click', () => this.clearCompleted());
        document.getElementById('clearAllBtn').addEventListener('click', () => this.clearAll());
    },
    
    /**
     * Add a new task
     */
    addTask() {
        const title = document.getElementById('taskInput').value.trim();
        const priority = document.getElementById('prioritySelect').value;
        const category = document.getElementById('categorySelect').value;
        const dueDate = document.getElementById('dueDateInput').value;
        
        if (!title) {
            showNotification('Please enter a task title', 'error');
            return;
        }
        
        const task = Storage.addTask({
            title,
            priority,
            category,
            dueDate
        });
        
        UI.clearInput();
        this.loadTasks();
        showNotification('Task added successfully!', 'success');
    },
    
    /**
     * Toggle task completion
     * @param {string} taskId - Task ID
     */
    toggleTask(taskId) {
        const task = Storage.getTask(taskId);
        if (task) {
            Storage.updateTask(taskId, { completed: !task.completed });
            this.loadTasks();
            const message = !task.completed ? 'Task completed!' : 'Task marked as pending';
            showNotification(message, 'success');
        }
    },
    
    /**
     * Edit a task
     * @param {string} taskId - Task ID
     */
    editTask(taskId) {
        const task = Storage.getTask(taskId);
        if (!task) return;
        
        UI.showEditModal(task, (updates) => {
            Storage.updateTask(taskId, updates);
            this.loadTasks();
            showNotification('Task updated successfully!', 'success');
        });
    },
    
    /**
     * Delete a task
     * @param {string} taskId - Task ID
     */
    deleteTask(taskId) {
        UI.showConfirmModal('Are you sure you want to delete this task?', () => {
            if (Storage.deleteTask(taskId)) {
                this.loadTasks();
                showNotification('Task deleted successfully!', 'success');
            }
        });
    },
    
    /**
     * Clear completed tasks
     */
    clearCompleted() {
        const tasks = Storage.getTasks();
        const completedCount = tasks.filter(t => t.completed).length;
        
        if (completedCount === 0) {
            showNotification('No completed tasks to clear', 'info');
            return;
        }
        
        UI.showConfirmModal(`Clear ${completedCount} completed task(s)?`, () => {
            Storage.clearCompletedTasks();
            this.loadTasks();
            showNotification('Completed tasks cleared!', 'success');
        });
    },
    
    /**
     * Clear all tasks
     */
    clearAll() {
        const tasks = Storage.getTasks();
        if (tasks.length === 0) {
            showNotification('No tasks to clear', 'info');
            return;
        }
        
        UI.showConfirmModal(`Clear all ${tasks.length} task(s)? This cannot be undone.`, () => {
            Storage.clearAllTasks();
            this.loadTasks();
            showNotification('All tasks cleared!', 'success');
        });
    },
    
    /**
     * Load and display tasks
     */
    loadTasks() {
        let tasks = Storage.getTasks();
        
        // Apply search filter
        if (this.currentSearchQuery) {
            tasks = searchTasks(tasks, this.currentSearchQuery);
        }
        
        // Apply status filter
        if (this.currentFilter === 'active') {
            tasks = filterByStatus(tasks, 'active');
        } else if (this.currentFilter === 'completed') {
            tasks = filterByStatus(tasks, 'completed');
        } else if (this.currentFilter === 'high') {
            tasks = filterByPriority(tasks, 'high');
        }
        
        // Sort by priority
        tasks = sortByPriority(tasks);
        
        // Render tasks
        UI.renderTasks(tasks);
        UI.updateStats(Storage.getTasks());
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}
