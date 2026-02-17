import { Assignment } from "./assignment";

type STATUS = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export class Task {
  private id: number;
  private title: string;
  private description: string;
  private dueDate: Date | undefined;
  private status: STATUS;

  constructor(
    id: number,
    title: string,
    description: string,
    dueDate?: Date,
    status: STATUS = "PENDING",
    private assignments: Assignment[] = []
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.status = status;
    this.assignments = assignments;

    if (!id) {
      throw new Error("ID é obrigatório");
    }

    if (title.length < 5) {
      throw new Error("Título deve ter no mínimo 5 caracteres");
    }

    if (dueDate && dueDate.getTime() < new Date().getTime()) {
      throw new Error("data limite não pode ser inferior a data atual");
    }
  }

  getDueDate(): Date | undefined {
    return this.dueDate;
  }

  getStatus(): STATUS {
    return this.status;
  }

  getDescription(): string {
    return this.description;
  }

  getTitle(): string {
    return this.title;
  }

  getId(): number {
    return this.id;
  }

  getAssignments(): Assignment[] {
    return this.assignments;
  }

   addAssignment(assignment: Assignment) {
         const userId = assignment.getUser().getId();

        const alreadyAssigned = this.assignments.some(a =>
            a.getUser().getId() === userId
        );

        if (alreadyAssigned) {
            throw new Error("Essa tarefa já foi atribuída a esse usuário");
        }

        this.assignments.push(assignment);
    }
}
