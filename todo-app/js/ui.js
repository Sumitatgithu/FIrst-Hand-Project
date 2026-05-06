/**
 * UI Management
 * Handles all UI updates and rendering
 */

const UI = {
    /**
     * Render all tasks
     * @param {Array} tasks - Tasks to render
     */
    renderTasks(tasks) {
        const taskList = document.getElementById('taskList');
        
        if (tasks.length === 0) {
            taskList.innerHTML = '<div class="empty-state"><p>✨ No tasks yet. Add one to get started!</p></div>';
            return;
        }
        
        taskList.innerHTML = tasks.map(task => this.createTaskElement(task)).join('');
        this.attachTaskListeners();
    },

    /**
     * Create HTML for a task
     * @param {Object} task - Task object
     * @returns {string} HTML string
     */
    createTaskElement(task) {
        const isCompleted = task.completed ? 'completed' : '';
        const priorityClass = `badge-priority-${task.priority}`;
        const dueDate = task.dueDate ? formatDate(task.dueDate) : '';
        const isOverdueTask = !task.completed && isOverdue(task.dueDate);
        const overdueBadge = isOverdueTask ? '<span class="task-badge" style="background: rgba(239, 68, 68, 0.1); color: #ef4444;">Overdue</span>' : '';
        
        return `
            <div class="task-item ${isCompleted}" data-task-id="${task.id}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <div class="task-content">
                    <div class="task-title">${sanitizeHTML(task.title)}</div>
                    ${task.description ? `<div class="task-description">${sanitizeHTML(task.description)}</div>` : ''}
                    <div class="task-meta">
                        <span class="task-badge ${priorityClass}">${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
                        <span class="task-badge">${task.category}</span>
                        ${overdueBadge}
                        ${dueDate ? `<span class="task-date">📅 ${dueDate}</span>` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-btn edit" title="Edit task">✏️</button>
                    <button class="task-btn delete" title="Delete task">🗑️</button>
                </div>
            </div>
        `;
    },

    /**
     * Update task count statistics
     * @param {Array} tasks - All tasks
     */
    updateStats(tasks) {
        const stats = getStatistics(tasks);
        document.getElementById('totalTasks').textContent = stats.total;
        document.getElementById('completedTasks').textContent = stats.completed;
        document.getElementById('remainingTasks').textContent = stats.pending;
    },

    /**
     * Attach event listeners to task elements
     */
    attachTaskListeners() {
        document.querySelectorAll('.task-item').forEach(taskEl => {
            const taskId = taskEl.dataset.taskId;
            const checkbox = taskEl.querySelector('.task-checkbox');
            const editBtn = taskEl.querySelector('.task-btn.edit');
            const deleteBtn = taskEl.querySelector('.task-btn.delete');
            
            checkbox.addEventListener('change', () => App.toggleTask(taskId));
            editBtn.addEventListener('click', () => App.editTask(taskId));
            deleteBtn.addEventListener('click', () => App.deleteTask(taskId));
        });
    },

    /**
     * Toggle theme
     */
    toggleTheme() {
        const isDark = document.body.classList.toggle('dark-mode');
        const theme = isDark ? 'dark' : 'light';
        Storage.setTheme(theme);
    },

    /**
     * Apply saved theme
     */
    applySavedTheme() {
        const theme = Storage.getTheme();
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
        }
    },

    /**
     * Show confirmation modal
     * @param {string} message - Confirmation message
     * @param {Function} onConfirm - Callback on confirm
     */
    showConfirmModal(message, onConfirm) {
        const modal = document.getElementById('confirmModal');
        const confirmMessage = document.getElementById('confirmMessage');
        const confirmOkBtn = document.getElementById('confirmOk');
        const confirmCancelBtn = document.getElementById('confirmCancel');
        
        confirmMessage.textContent = message;
        modal.classList.remove('hidden');
        
        const handleConfirm = () => {
            onConfirm();
            modal.classList.add('hidden');
            cleanup();
        };
        
        const handleCancel = () => {
            modal.classList.add('hidden');
            cleanup();
        };
        
        const cleanup = () => {
            confirmOkBtn.removeEventListener('click', handleConfirm);
            confirmCancelBtn.removeEventListener('click', handleCancel);
        };
        
        confirmOkBtn.addEventListener('click', handleConfirm);
        confirmCancelBtn.addEventListener('click', handleCancel);
    },

    /**
     * Show edit modal
     * @param {Object} task - Task to edit
     * @param {Function} onSave - Callback on save
     */
    showEditModal(task, onSave) {
        const modal = document.getElementById('editModal');
        const taskInput = document.getElementById('editTaskInput');
        const descInput = document.getElementById('editDescInput');
        const prioritySelect = document.getElementById('editPriority');
        const categorySelect = document.getElementById('editCategory');
        const dueDateInput = document.getElementById('editDueDate');
        const saveBtn = document.getElementById('editSave');
        const cancelBtn = document.getElementById('editCancel');
        
        taskInput.value = task.title;
        descInput.value = task.description || '';
        prioritySelect.value = task.priority;
        categorySelect.value = task.category;
        dueDateInput.value = task.dueDate || '';
        
        modal.classList.remove('hidden');
        taskInput.focus();
        
        const handleSave = () => {
            if (taskInput.value.trim()) {
                onSave({
                    title: taskInput.value.trim(),
                    description: descInput.value.trim(),
                    priority: prioritySelect.value,
                    category: categorySelect.value,
                    dueDate: dueDateInput.value
                });
                modal.classList.add('hidden');
                cleanup();
            }
        };
        
        const handleCancel = () => {
            modal.classList.add('hidden');
            cleanup();
        };
        
        const handleKeyPress = (e) => {
            if (e.key === 'Enter') handleSave();
            if (e.key === 'Escape') handleCancel();
        };
        
        const cleanup = () => {
            saveBtn.removeEventListener('click', handleSave);
            cancelBtn.removeEventListener('click', handleCancel);
            taskInput.removeEventListener('keypress', handleKeyPress);
        };
        
        saveBtn.addEventListener('click', handleSave);
        cancelBtn.addEventListener('click', handleCancel);
        taskInput.addEventListener('keypress', handleKeyPress);
    },

    /**
     * Clear input field
     */
    clearInput() {
        document.getElementById('taskInput').value = '';
        document.getElementById('dueDateInput').value = '';
        document.getElementById('prioritySelect').value = 'medium';
        document.getElementById('categorySelect').value = 'general';
    },

    /**
     * Set active filter button
     * @param {string} filterId - Filter button ID
     */
    setActiveFilter(filterId) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(filterId).classList.add('active');
    }
};
