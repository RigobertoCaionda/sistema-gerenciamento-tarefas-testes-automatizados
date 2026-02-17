import { Task } from "./task";
import { User } from "./user";

export class Assignment {
    private id: number;
    private task: Task;
    private user: User;
    private assignedAt: Date;

    constructor(id: number, task: Task, user: User, assignedAt: Date = new Date()) {
        this.id = id;
        this.task = task;
        this.user = user;
        this.assignedAt = assignedAt;
    }

    getTask(): Task {
        return this.task;
    }

    getId(): number {
        return this.id;
    }
    
    getUser(): User {
        return this.user;
    }

    getAssignedAt(): Date {
        return this.assignedAt;
    }
}