package com.example.todo_list.Service;

import com.example.todo_list.Model.Todo;
import com.example.todo_list.Repository.TodoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TodoService {

    private final TodoRepository repository;

    public TodoService(TodoRepository repository) {
        this.repository = repository;
    }

    public Todo salvar(Todo todo) {
        return repository.save(todo);
    }

    public List<Todo> listarTodos() {
        return repository.findAll();
    }

    public void deletar(Long id) {
        Todo todo = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tarefa não encontrada."));
        repository.delete(todo);
    }

    public Todo marcarComoConcluido(Long id) {
        return repository
                .findById(id)
                .map(todo -> {
                    todo.setDone(true);
                    return repository.save(todo);
                })
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tarefa não encontrada."));
    }

    public Todo atualizarStatus(Long id, boolean done) {
        return repository
                .findById(id)
                .map(todo -> {
                    todo.setDone(done);
                    return repository.save(todo);
                })
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tarefa não encontrada."));
    }

    public Todo atualizarTodo(Long id, Todo todoAtualizado) {
        return repository.findById(id)
                .map(todo -> {
                    todo.setDescription(todoAtualizado.getDescription());
                    todo.setDone(todoAtualizado.isDone());
                    return repository.save(todo);
                })
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tarefa não encontrada."));
    }
}