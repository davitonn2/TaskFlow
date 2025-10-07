package com.example.todo_list.Controller;

import com.example.todo_list.Model.Todo;
import com.example.todo_list.Service.TodoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:4200", allowCredentials = "true")
public class TodoController {

    private final TodoService service;

    public TodoController(TodoService service) {
        this.service = service;
    }

    // Criar uma nova tarefa
    @PostMapping
    public ResponseEntity<Todo> criar(@RequestBody Todo todo) {
        Todo salvo = service.salvar(todo);
        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    // Listar todas as tarefas
    @GetMapping
    public ResponseEntity<List<Todo>> listar() {
        List<Todo> todos = service.listarTodos();
        return ResponseEntity.ok(todos);
    }

    // Marcar como concluído
    @PutMapping("/{id}")
    public ResponseEntity<Todo> editar(@PathVariable Long id, @RequestBody Todo todoAtualizado) {
        Todo atualizado = service.atualizarTodo(id, todoAtualizado);
        return ResponseEntity.ok(atualizado);
    }

    // Deletar tarefa
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }

    // Este método agora recebe o status (true/false) pelo corpo da requisição
    @PatchMapping("{id}")
    public Todo updateStatus(@PathVariable Long id, @RequestBody Todo todoUpdate) {
        return service.atualizarStatus(id, todoUpdate.isDone());
    }
}