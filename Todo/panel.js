const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Hàm hiển thị danh sách
function renderTasks() {
  chrome.storage.local.get(['tasks'], (result) => {
    const tasks = result.tasks || [];
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${task}</span>
        <span class="delete-btn" data-index="${index}">Delete</span>
      `;
      taskList.appendChild(li);
    });
  });
}

// Thêm task
addBtn.onclick = () => {
  const newTask = taskInput.value;
  if (!newTask) return;

  chrome.storage.local.get(['tasks'], (result) => {
    const tasks = result.tasks || [];
    tasks.push(newTask);
    chrome.storage.local.set({ tasks }, () => {
      taskInput.value = '';
      renderTasks();
    });
  });
};

// Xóa task
taskList.onclick = (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const index = e.target.dataset.index;
    chrome.storage.local.get(['tasks'], (result) => {
      const tasks = result.tasks;
      tasks.splice(index, 1);
      chrome.storage.local.set({ tasks }, renderTasks);
    });
  }
};

// Khởi tạo ban đầu
renderTasks();