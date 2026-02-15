import { Component, computed, effect, Pipe, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo';
import { CommonModule, JsonPipe } from '@angular/common';
import { title } from 'process';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FormsModule,JsonPipe,CommonModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
  taskTitle = ''
  searchText = signal('');
  editText = signal('')
  editTextId = signal<number|null>(null)

  tasks=signal<Todo[]>([])
filter = signal<'all' | 'completed' | 'pending'>('all');

  constructor(){
    const saveTask = localStorage.getItem('tasks')
    if(saveTask){
      this.tasks.set(JSON.parse(saveTask))
    }
    effect(()=>{
      localStorage.setItem('tasks',JSON.stringify(this.tasks()))
    })
  }

  filteredTasks = computed(() => {
  const currentFilter = this.filter();
  const allTasks = this.tasks();
  const search = this.searchText().toLowerCase()

  let filterd = allTasks

  if (currentFilter === 'completed') {
    filterd =  filterd.filter(task => task.completed);
  }

  else if (currentFilter === 'pending') {
    filterd =  filterd.filter(task => !task.completed);
  }

  if(search){
    filterd = filterd.filter(task=>task.title.toLowerCase().includes(search))
    // console.log("gar",this.filterd())
    console.log(this.tasks());
  }

  return filterd;
});


  addTask(){
    if(this.taskTitle.trim()===''){
      return
    }
    this.tasks.update(task=>[
      ...task,
      {
        id:Date.now(),
        title:this.taskTitle,
        completed:false
      }


    ]);
    this.taskTitle = ''

  }

  startEdit(task:Todo){
    console.log(task)
    this.editText.set(task.title)
    this.editTextId.set(task.id)


  }

  saveEdit(id:number){
    const updateText = this.editText().trim()
    if(!updateText) return

    this.tasks.update(list=>list.map(task=>task.id===id?{...task,title:updateText}:task));
    this.cancelEdit()

  }

  cancelEdit(){
this.editText.set('')
this.editTextId.set(null)
  }

  deleteTask(id:number){
this.tasks.update(list=>list.filter(task=>task.id!==id))
  }

  toggleCompleted(id:number){
    this.tasks.update(list=>list.map(task=>task.id===id?{...task,completed:!task.completed}:task))
  }


}
