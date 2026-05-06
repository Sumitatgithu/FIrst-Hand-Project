/**
 * Local Storage Management
 * Handles all localStorage operations for tasks
 */

const STORAGE_KEY = 'tasks';
const THEME_KEY = 'theme';
const SETTINGS_KEY = 'settings';

const Storage = {
    /**
     * Get all tasks from localStorage
     * @returns {Array} Array of tasks
     */
    getTasks() {
        try {
            const tasks = localStorage.getItem(STORAGE_KEY);
            return tasks ? JSON.parse(tasks) : [];
        } catch (error) {
            console.error('Error retrieving tasks:', error);
            return [];
        }
    },

    /**
     * Save all tasks to localStorage
     * @param {Array} tasks - Array of tasks to save
     */
    saveTasks(tasks) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
            return true;
        } catch (error) {
            console.error('Error saving tasks:', error);
            return false;
        }
    },

    /**
     * Add a new task
     * @param {Object} task - Task object
     * @returns {Object} Added task with ID
     */
    addTask(task) {
        const tasks = this.getTasks();
        const newTask = {
            id: generateId(),
            title: task.title || '',
            description: task.description || '',
            completed: false,
            priority: task.priority || 'medium',
            category: task.category || 'general',
            dueDate: task.dueDate || '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        tasks.push(newTask);
        this.saveTasks(tasks);
        return newTask;
    },

    /**
     * Update a task
     * @param {string} id - Task ID
     * @param {Object} updates - Fields to update
     * @returns {Object|null} Updated task or null if not found
     */
    updateTask(id, updates) {
        const tasks = this.getTasks();
        const taskIndex = tasks.findIndex(t => t.id === id);
        
        if (taskIndex === -1) return null;
        
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        
        this.saveTasks(tasks);
        return tasks[taskIndex];
    },

    /**
     * Delete a task
     * @param {string} id - Task ID
     * @returns {boolean} True if successful
     */
    deleteTask(id) {
        const tasks = this.getTasks();
        const filteredTasks = tasks.filter(t => t.id !== id);
        
        if (tasks.length === filteredTasks.length) return false;
        
        this.saveTasks(filteredTasks);
        return true;
    },

    /**
     * Get a single task by ID
     * @param {string} id - Task ID
     * @returns {Object|null} Task object or null
     */
    getTask(id) {
        const tasks = this.getTasks();
        return tasks.find(t => t.id === id) || null;
    },

    /**
     * Clear all tasks
     * @returns {boolean} True if successful
     */
    clearAllTasks() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            return true;
        } catch (error) {
            console.error('Error clearing tasks:', error);
            return false;
        }
    },

    /**
     * Clear completed tasks
     * @returns {number} Number of tasks removed
     */
    clearCompletedTasks() {
        const tasks = this.getTasks();
        const activeTasks = tasks.filter(t => !t.completed);
        const removed = tasks.length - activeTasks.length;
        this.saveTasks(activeTasks);
        return removed;
    },

    /**
     * Get theme preference
     * @returns {string} 'light' or 'dark'
     */
    getTheme() {
        return localStorage.getItem(THEME_KEY) || 'light';
    },

    /**
     * Set theme preference
     * @param {string} theme - 'light' or 'dark'
     */
    setTheme(theme) {
        localStorage.setItem(THEME_KEY, theme);
    },

    /**
     * Get all settings
     * @returns {Object} Settings object
     */
    getSettings() {
        try {
            const settings = localStorage.getItem(SETTINGS_KEY);
            return settings ? JSON.parse(settings) : {
                sortBy: 'priority',
                filterBy: 'all',
                notificationsEnabled: true
            };
        } catch (error) {
            console.error('Error retrieving settings:', error);
            return {};
        }
    },

    /**
     * Update settings
     * @param {Object} updates - Settings to update
     */
    updateSettings(updates) {
        const settings = this.getSettings();
        const newSettings = { ...settings, ...updates };
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
    },

    /**
     * Export tasks as JSON
     * @returns {string} JSON string of tasks
     */
    exportTasks() {
        const tasks = this.getTasks();
        const metadata = {
            exported: new Date().toISOString(),
            version: '1.0',
            count: tasks.length
        };
        return JSON.stringify({ metadata, tasks }, null, 2);
    },

    /**
     * Import tasks from JSON
     * @param {string} jsonString - JSON string to import
     * @returns {boolean} True if successful
     */
    importTasks(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            const tasks = data.tasks || data;
            
            if (!Array.isArray(tasks)) return false;
            
            // Validate task structure
            const validTasks = tasks.filter(task => 
                task.title && 
                typeof task.title === 'string'
            );
            
            this.saveTasks(validTasks);
            return true;
        } catch (error) {
            console.error('Error importing tasks:', error);
            return false;
        }
    },

    /**
     * Get storage size in bytes
     * @returns {number} Size of stored data
     */
    getStorageSize() {
        const tasks = this.getTasks();
        return JSON.stringify(tasks).length;
    },

    /**
     * Check if storage is available
     * @returns {boolean} True if localStorage is available
     */
    isAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (error) {
            return false;
        }
    }
};
