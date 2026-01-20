// 1. 获取 DOM 元素
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// 2. 添加任务函数
function addTask() {
  // 获取用户输入的值，并移除两端的空白
  const taskText = taskInput.value.trim(); 

  // 检查输入是否为空
  if (taskText === "") {
    alert("请输入一个任务！");
    return; // 阻止函数继续执行
  }

  // 3. 创建新的列表项 (<li>) 元素
  const listItem = document.createElement('li');
  listItem.textContent = taskText; // 设置列表项的文本内容

  // 4. 创建删除按钮
  const deleteBtn = document.createElement('span');
  deleteBtn.textContent = 'X';
  deleteBtn.className = 'delete-btn';

  // 5. 为删除按钮添加事件监听器
  deleteBtn.addEventListener('click', function(e) {
    // 阻止事件冒泡到父级 listItem，防止触发完成/未完成切换
    e.stopPropagation(); 
    // 移除整个列表项
    taskList.removeChild(listItem);
  });

  // 6. 为列表项添加点击事件（用于标记完成/未完成）
  listItem.addEventListener('click', function() {
    // 切换 'completed' CSS 类
    listItem.classList.toggle('completed'); 
  });

  // 7. 将删除按钮添加到列表项
  listItem.appendChild(deleteBtn);

  // 8. 将新的列表项添加到待办列表 (<ul>) 中
  taskList.appendChild(listItem);

  // 9. 清空输入框，以便输入下一个任务
  taskInput.value = '';
}

// 10. 绑定事件：点击按钮时添加任务
addTaskBtn.addEventListener('click', addTask);
console.log('211213123')
// 11. 绑定事件：按回车键时也添加任务
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTask();
  }
});