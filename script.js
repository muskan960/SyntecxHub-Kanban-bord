let boardData = JSON.parse(localStorage.getItem('kanban')) || { todo: [], doing: [], done: [] };

function save(){
  localStorage.setItem('kanban', JSON.stringify(boardData));
}

function createTask(text, column){
  const task = document.createElement('div');
  task.className = 'task';
  task.draggable = true;
  task.innerHTML = `<span>${text}</span><button>✕</button>`;

  task.addEventListener('dragstart',()=>task.classList.add('dragging'));
  task.addEventListener('dragend',()=>task.classList.remove('dragging'));

  task.querySelector('button').onclick = ()=>{
    boardData[column] = boardData[column].filter(t=>t!==text);
    save();
    task.remove();
  };

  return task;
}

function render(){
  document.querySelectorAll('.column').forEach(col=>{
    const key = col.dataset.column;
    const list = col.querySelector('.task-list');
    list.innerHTML = '';
    boardData[key].forEach(text=>{
      list.appendChild(createTask(text, key));
    });
  });
}

render();

// add task per column (NOT global todo list)
document.querySelectorAll('.column').forEach(col=>{
  const key = col.dataset.column;
  const input = col.querySelector('input');
  const btn = col.querySelector('button');

  btn.onclick = ()=>{
    if(!input.value.trim()) return;
    boardData[key].push(input.value.trim());
    save();
    render();
    input.value = '';
  };
});

// drag & drop between columns
document.querySelectorAll('.task-list').forEach(list=>{
  list.addEventListener('dragover',e=>{
    e.preventDefault();
    const dragging = document.querySelector('.dragging');
    if(dragging) list.appendChild(dragging);
  });

  list.addEventListener('drop',()=>{
    const column = list.closest('.column').dataset.column;
    const tasks = [...list.querySelectorAll('.task span')].map(s=>s.textContent);
    boardData[column] = tasks;
    save();
  });
});