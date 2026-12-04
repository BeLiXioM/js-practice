export {};

type TaskStatus = "todo" | "inProgress" | "done";
const currentStatus: TaskStatus = "todo";
// const wrongStatus: TaskStatus = "finished";

type Task = {
  id: number;
  title: string;
  status: TaskStatus;
};

const task: Task = {
    id: 1,
    title: "Повторить TypeScript",
    status: "todo"
}

const tasks: Task[] = [
  task,
  { id: 2, title: "Написать функцию", status: "inProgress" },
  { id: 3, title: "Повторить Git", status: "done" },
];

function getTasksByStatus(tasks: Task[], status: TaskStatus): Task[]{
    return tasks.filter( task => task.status === status);
}
console.log(getTasksByStatus(tasks, "done"));

function countTasksByStatus(tasks: Task[], status: TaskStatus): number {
    return getTasksByStatus(tasks, status).length;
}
console.log(countTasksByStatus(tasks, "done"));
console.log(countTasksByStatus([], "todo"));  