# To-Do List Application with Local Storage

A feature-rich to-do list application built with HTML, CSS, and JavaScript. It allows users to create, manage, and organize tasks with persistent local storage functionality.

## Features

### Core Features
- ✅ **Add Tasks** - Create new to-do items with descriptions
- ✅ **Mark Complete** - Check off completed tasks
- ✅ **Delete Tasks** - Remove unwanted tasks
- ✅ **Edit Tasks** - Modify existing task descriptions
- ✅ **Local Storage** - All tasks are saved automatically to browser storage
- ✅ **Persistent Data** - Tasks remain even after browser refresh
- ✅ **Task Counter** - Display total and completed task counts
- ✅ **Clear All** - Remove all tasks at once

### Advanced Features
- 📅 **Due Dates** - Set deadline for tasks
- 🏷️ **Categories** - Organize tasks by categories
- ⭐ **Priority Levels** - Set task priority (Low, Medium, High)
- 🔍 **Search/Filter** - Find tasks quickly
- 📊 **Statistics** - View task completion statistics
- 🎨 **Dark Mode** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

## Project Structure

```
todo-app/
├── index.html          # Main HTML file
├── css/
│   ├── style.css       # Main stylesheet
│   └── responsive.css  # Mobile responsive styles
├── js/
│   ├── app.js          # Main application logic
│   ├── storage.js      # Local storage management
│   ├── ui.js           # UI update functions
│   └── utils.js        # Utility functions
├── data/
│   └── sample-data.json # Sample tasks for testing
└── README.md           # This file
```

## Installation

### Option 1: Direct File Usage
1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start adding tasks!

### Option 2: Using a Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server
```

Then visit `http://localhost:8000` in your browser.

## Usage

### Basic Operations

**Add a Task:**
1. Type your task in the input field
2. Click "Add Task" or press Enter
3. Task appears in the list

**Mark Task as Complete:**
- Click the checkbox next to the task
- Completed tasks get a strikethrough effect

**Edit a Task:**
1. Click the edit button (pencil icon)
2. Modify the task text
3. Click save or press Enter

**Delete a Task:**
- Click the delete button (trash icon)
- Task is removed immediately

**Delete All Tasks:**
- Click "Clear All" button
- Confirm the action

### Advanced Usage

**Set Priority:**
- Select priority (Low/Medium/High) when creating a task
- High priority tasks appear at the top

**Add Due Date:**
- Click the date field when creating a task
- Select a date from the calendar

**Filter by Category:**
- Select a category from the dropdown
- Only tasks in that category are displayed

**Search Tasks:**
- Type in the search box
- Results filter in real-time

**Toggle Dark Mode:**
- Click the theme toggle button (moon/sun icon)
- Theme preference is saved

## Local Storage Structure

Tasks are stored in browser's localStorage as JSON:

```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "priority": "high",
      "category": "shopping",
      "dueDate": "2025-05-15",
      "createdAt": "2025-05-06T10:30:00Z",
      "updatedAt": "2025-05-06T10:30:00Z"
    }
  ]
}
```

## Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Local Storage Limits

- **Storage Limit**: Usually 5-10MB per domain
- **Task Capacity**: Can store thousands of tasks
- **Persistence**: Data persists until manually cleared

## Data Management

### Export Tasks
```javascript
const tasks = JSON.parse(localStorage.getItem('tasks'));
console.log(tasks);
```

### Import Tasks
```javascript
const newTasks = [...]; // Your tasks array
localStorage.setItem('tasks', JSON.stringify(newTasks));
```

### Clear All Data
```javascript
localStorage.removeItem('tasks');
```

## API Reference

### Storage Functions

**getTasks()**
- Returns all tasks from storage
- Returns empty array if no tasks exist

**saveTasks(tasks)**
- Saves tasks to localStorage
- Overwrites existing data

**addTask(task)**
- Adds a single task
- Auto-generates ID and timestamps

**updateTask(id, updates)**
- Updates specific task fields
- Preserves other fields

**deleteTask(id)**
- Removes task by ID
- Returns true if successful

**clearAllTasks()**
- Removes all tasks
- Returns confirmation boolean

## Features in Detail

### Task Properties
- **ID**: Unique identifier (auto-generated)
- **Title**: Main task name (required)
- **Description**: Additional details (optional)
- **Completed**: Boolean status
- **Priority**: Low, Medium, High
- **Category**: User-defined category
- **Due Date**: Optional deadline
- **Created At**: Timestamp of creation
- **Updated At**: Last modification timestamp

### UI Components
- Input field for new tasks
- Task list with checkboxes
- Edit/Delete buttons per task
- Task counter display
- Priority indicator badges
- Due date display
- Search bar
- Category filter dropdown
- Theme toggle button
- Clear all confirmation modal

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Enter | Add task (from input field) |
| Enter | Save edited task |
| Escape | Cancel editing |
| Ctrl+K | Focus search box |
| Ctrl+D | Toggle dark mode |

## Performance Optimization

- Efficient DOM manipulation
- Debounced search filtering
- Minimal re-renders
- Event delegation for better performance
- Lazy loading of tasks

## Security Considerations

- Input sanitization to prevent XSS
- No sensitive data storage (use with care)
- Local storage is domain-specific
- Clear browser cache to delete all data

## Troubleshooting

### Tasks Not Saving
- Check if localStorage is enabled in browser
- Check browser storage quota
- Clear browser cache and try again

### Tasks Disappearing
- May occur if browser cache is cleared
- Check if storage was manually cleared
- Verify localStorage is enabled

### Performance Issues
- Delete completed tasks to reduce storage
- Export and archive old tasks
- Clear browser cache

## Future Enhancements

- 🔄 Cloud synchronization
- 📱 Progressive Web App (PWA)
- 🔔 Notifications for due dates
- 📤 Export to CSV/JSON
- 📥 Import from file
- 🤖 AI-powered task suggestions
- 📅 Calendar view
- ⏰ Time tracking
- 👥 Collaboration features
- 🔐 Password protection

## License

MIT License - Feel free to use and modify

## Support

For issues and feature requests, please create an issue on GitHub.

## Credits

Built with vanilla HTML, CSS, and JavaScript.
