import { Component } from '@angular/core';

interface Todo {
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {
  newTask: string = '';
  todos: Todo[] = [];

  addTodo() {
    if(this.newTask.trim()) {
      this.todos.push({ title: this.newTask, done: false });
      this.newTask = '';
    }
  }

  toggleDone(todo: Todo) {
    todo.done = !todo.done;
  }

  removeTodo(index: number) {
    this.todos.splice(index, 1);
  }
}
