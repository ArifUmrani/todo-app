const THEME_KEY = 'site:theme';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) {
    // ignore localStorage access errors
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  // Keep the browser color-scheme in sync for form controls and scrollbars
  document.documentElement.style.colorScheme = theme;
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    const isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    // show the action icon
    btn.textContent = isDark ? '☀️' : '🌙';
  }
}

const initialTheme = getInitialTheme();

// DOM ready: wire theme toggle and todo logic
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(initialTheme);

  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        // ignore
      }
      applyTheme(next);
      toggle.focus();
    });

    // Make sure aria-pressed is accurate on load
    toggle.setAttribute('aria-pressed', String(document.documentElement.getAttribute('data-theme') === 'dark'));
  }

  // Todo app wiring
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  let todoId = 0;

  function createTodoElement(text) {
    const item = document.createElement('li');
    item.className = 'todo-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `todo-${todoId++}`;
    checkbox.className = 'todo-checkbox';

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = text;
    label.className = 'todo-text';

    checkbox.addEventListener('change', () => {
      item.classList.toggle('completed', checkbox.checked);
    });

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
      // play removal animation, then remove from DOM
      item.classList.add('removing');
      // match duration in CSS animation (240ms)
      setTimeout(() => item.remove(), 240);
    });

    item.append(checkbox, label, deleteButton);
    return item;
  }

  todoForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const text = todoInput.value.trim();
    if (!text) {
      return;
    }

    const todoItem = createTodoElement(text);
    todoList.appendChild(todoItem);
    todoInput.value = '';
    todoInput.focus();
  });
});
