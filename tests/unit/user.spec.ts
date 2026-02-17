import { test } from "@japa/runner";
import { User } from "App/src/domain/user";

test.group('User Entity', () => {
    test('deve criar um instância de usuário corretamente', ({ assert }) => {
        const user = new User(1, "Rigoberto Caionda", "rigo@gmail.com")
        assert.equal(user.getId(), 1)
        assert.equal(user.getName(), "Rigoberto Caionda")
        assert.equal(user.getEmail(), "rigo@gmail.com")
    })

    test('deve retornar um erro ao criar um usuário com ID inválido', ({ assert }) => {
        assert.throws(
            () => {
                new User(null as any, "Rigoberto Caionda", "rigo@gmail.com")
            },
            'ID não pode ser vazio'
        )
    })


    test('deve retornar um erro ao criar um usuário com nome com menos de 3 caracteres', ({ assert }) => {
        assert.throws(
            () => {
                new User(1, "Ri", "rigo@gmail.com");
            },
            "Nome deve ter no mínimo 3 caracteres"
        )
    })
})