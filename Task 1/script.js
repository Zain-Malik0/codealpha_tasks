 const todoList = JSON.parse(localStorage.getItem('SavedTodoList')) || [];

 renderTodoList();

 function renderTodoList () {
  let todoListHTML = '';

  todoList.forEach((todoObject, index) => {
    /*
    const name = todoObject.name;
    const dueDate = todoObject.dueDate;
    */
    const {name,dueDate, completed} = todoObject;

    const html = `
    <div>${name}</div>
    <div>${dueDate}</div>
    <button class = "js-delete-todo-button 
    delete-todo-button">Delete</button>
    <button class = "js-complete-todo-button 
    complete-todo-button ${completed ? 'completed-button' : ''}">${completed ? 'Completed' : 'Complete'}</button>
    `;
    todoListHTML+=html;
  });

  document.querySelector('.js-todo-list').innerHTML = todoListHTML;

  document.querySelectorAll('.js-delete-todo-button').forEach((deleteButton, index) => {
    deleteButton.addEventListener('click', () => {
      todoList.splice(index,1);
      renderTodoList();
      localStorage.setItem('SavedTodoList', JSON.stringify(todoList));
    });
  });

  document.querySelectorAll('.js-complete-todo-button').forEach((completeButton, index) => {
  completeButton.addEventListener('click', () => {
    todoList[index].completed = true;
    localStorage.setItem('SavedTodoList', JSON.stringify(todoList));
    renderTodoList();
  });
});
};

document.querySelector('.js-add-todo-button').addEventListener('click', addTodo);

function addTodo () {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;

  const dateElement = document.querySelector('.js-due-date-input');
  const dueDate = dateElement.value; 

 todoList.push({name: name, dueDate: dueDate, completed: false}); 
/*  todoList.push({name, dueDate}); */


  inputElement.value = '';
  dateElement.value = '';

  renderTodoList();
  localStorage.setItem('SavedTodoList', JSON.stringify(todoList));
  
}

