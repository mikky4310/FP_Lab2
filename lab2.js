let tasks = [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-group button');

function addTask(tasks, text) {
  if (text.trim() === '') return tasks;
  const newTask = {
    id: Date.now(),
    text: text.trim(),
    completed: false
  };
  return [...tasks, newTask];
}

function toggleTask(tasks, id) {
  return tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

function render() {
  let filtered = tasks;
  if (currentFilter === 'active') {
    filtered = tasks.filter(task => !task.completed);
  } else if (currentFilter === 'completed') {
    filtered = tasks.filter(task => task.completed);
  }

  taskList.innerHTML = '';

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';
    if (task.completed) li.classList.add('completed');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', function() {
      tasks = toggleTask(tasks, task.id);
      render();
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;
    span.addEventListener('click', function() {
      tasks = toggleTask(tasks, task.id);
      render();
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Удалить';
    delBtn.className = 'delete-btn';
    delBtn.addEventListener('click', function() {
      tasks = deleteTask(tasks, task.id);
      render();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function handleAdd() {
  const val = taskInput.value.trim();

  if (val.toLowerCase() === 'шалость удалась') {
    document.querySelector('.container').style.display = 'none';
    
    const msg = document.createElement('h2');
    msg.textContent = 'Карта пуста... до следующего раза!';
    msg.className = 'secret-message'; 
    
    document.body.appendChild(msg);
    return;
  }

  if (val !== '') {
    tasks = addTask(tasks, val);
    taskInput.value = '';
    render();
  }
}

addBtn.addEventListener('click', handleAdd);

taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    handleAdd();
  }
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

let posX = 100;
let posY = 100;
let targetX = Math.random() * (window.innerWidth / 2);
let targetY = Math.random() * window.innerHeight;
let isLeftFoot = true;

function createStep() {
  const dx = targetX - posX;
  const dy = targetY - posY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < 30) {
    targetX = Math.random() * (window.innerWidth / 2 - 50);
    targetY = Math.random() * window.innerHeight;
    return;
  }

  const stepDist = 30;
  const vx = (dx / distance) * stepDist;
  const vy = (dy / distance) * stepDist;
  const angle = Math.atan2(vy, vx) * (180 / Math.PI) + 90;

  posX += vx;
  posY += vy;

  const step = document.createElement('div');
  step.className = 'footstep';
  
  const offset = 10;
  const sideX = isLeftFoot ? -offset * (vy/stepDist) : offset * (vy/stepDist);
  const sideY = isLeftFoot ? offset * (vx/stepDist) : -offset * (vx/stepDist);

  step.style.left = (posX + sideX) + 'px';
  step.style.top = (posY + sideY) + 'px';
  step.style.animation = 'walk 3s forwards';

  document.body.appendChild(step);
  setTimeout(function() {
    step.remove();
  }, 3000);

  isLeftFoot = !isLeftFoot;
}

setInterval(createStep, 600);
render();