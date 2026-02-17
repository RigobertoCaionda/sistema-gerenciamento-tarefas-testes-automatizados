export class User {
    private id: number;
    private name: string;
    private email: string;

    constructor(id: number, name: string, email: string) {
        this.id = id;
        this.email = email;
        this.name = name;

        if (!id) {
            throw new Error("ID não pode ser vazio")
        }

        if (name.length < 3) {
            throw new Error('Nome deve ter no mínimo 3 caracteres')
        }
    }

    getName(): string {
        return this.name;
    }

    getId(): number {
        return this.id;
    }
    
    getEmail(): string {
        return this.email;
    }
}