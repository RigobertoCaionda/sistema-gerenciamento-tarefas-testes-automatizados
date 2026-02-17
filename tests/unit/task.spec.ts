import { test } from "@japa/runner";
import { Assignment } from "App/src/domain/assignment";
import { Task } from "App/src/domain/task";
import { User } from "App/src/domain/user";

test.group("Task Entity", () => {
  test("deve criar uma instância de tarefa corretamente", ({ assert }) => {
    const task = new Task(
      1,
      "Limpar a casa",
      "Limpar com produtos próprios",
      new Date(),
    );

    // assert.deepEqual(task, {
    //   id: 1,
    //   title: "Limpar a casa",
    //   description: "Limpar com produtos próprios",
    //   dueDate: new Date(),
    //   status: "PENDING",
    //   assignments: []
    // });

    assert.equal(task.getId(), 1);
    assert.equal(task.getTitle(), "Limpar a casa");
    assert.equal(task.getDescription(), "Limpar com produtos próprios");
    assert.equal(task.getStatus(), "PENDING");
    assert.deepEqual(task.getAssignments(), []);
  });

  test("deve criar uma instância de tarefa corretamente sem dueDate", ({
    assert,
  }) => {
    const task = new Task(1, "Limpar a casa", "Limpar com produtos próprios");

    // assert.deepEqual(task, {
    //   id: 1,
    //   title: "Limpar a casa",
    //   description: "Limpar com produtos próprios",
    //   dueDate: undefined,
    //   status: "PENDING",
    //   assignments: [],
    // });

    assert.equal(task.getId(), 1);
    assert.equal(task.getTitle(), "Limpar a casa");
    assert.equal(task.getDescription(), "Limpar com produtos próprios");
    assert.equal(task.getStatus(), "PENDING");
    assert.deepEqual(task.getAssignments(), []);
    assert.equal(task.getDueDate(), undefined)
  });

  test("deve retornar um erro ao criar uma task com title com menos de 5 caracteres", ({
    assert,
  }) => {
    assert.throws(() => {
      new Task(1, "Limp", "Limpar com produtos próprios");
    }, "Título deve ter no mínimo 5 caracteres");
  });

  test("deve retornar um erro ao criar uma task com dueDate inferior à data atual", ({
    assert,
  }) => {
    assert.throws(() => {
      new Task(
        1,
        "Limpar a casa toda",
        "Limpar com produtos próprios",
        new Date(Date.now() - 86400000),
      );
    }, "data limite não pode ser inferior a data atual");
  });

  test("deve atribuir um usuário a uma task", ({ assert }) => {
    const user = new User(1, "Rigoberto", "rigo@gmail.com");
    const task = new Task(
      1,
      "Tarefa de Teste",
      "Descrição de Teste",
      new Date(),
      "PENDING",
      [],
    );
    const assignment = new Assignment(1, task, user);
    task.addAssignment(assignment);

    assert.deepEqual(task.getAssignments(), [assignment]);
  });

  test("deve retornar um erro ao atribuir um usuário duas vezes na mesma task", ({
    assert,
  }) => {
    const user = new User(1, "Rigoberto", "rigo@gmail.com");
    const task = new Task(
      1,
      "Tarefa de Teste",
      "Descrição de Teste",
      new Date(),
      "PENDING",
      [],
    );
    const a1 = new Assignment(1, task, user);
    const a2 = new Assignment(2, task, user)
    task.addAssignment(a1);

    assert.throws(() => {
      task.addAssignment(a2);
    }, "Essa tarefa já foi atribuída a esse usuário");
  });
});
