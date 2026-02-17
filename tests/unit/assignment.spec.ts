import { test } from "@japa/runner";
import { Assignment } from "App/src/domain/assignment";
import { Task } from "App/src/domain/task";
import { User } from "App/src/domain/user";

test.group('Assignment Entity', () => {
    test('deve criar um instância de atribuição (assignment) corretamente', ({ assert }) => {
        const task = new Task(1, "Cortar o cabelo", "Cortar o cabelo com lâmina");
        const user = new User(1, "Rigoberto Caionda", "rigo@gmail.com")
        const assignment = new Assignment(1, task, user)

        assert.equal(assignment.getId(), 1)
        assert.equal(assignment.getTask().getId(), 1)
        assert.equal(assignment.getUser().getId(), 1)
        assert.instanceOf(assignment.getAssignedAt(), Date)
    })
})