import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
export interface Task {
    id: number;
    descricao: string | undefined;
    inicio: number | undefined;
    fim: number | undefined;
    status: string;
    resultado: number[] | null;
}
export declare class TasksService {
    private readonly filePath;
    private writeQueue;
    private readTasks;
    private saveTasks;
    findAll(): Promise<Task[]>;
    findOne(id: number): Promise<Task>;
    create(dto: CreateTaskDto): Promise<Task>;
    update(id: number, dto: UpdateTaskDto): Promise<Task>;
    patch(id: number, dto: Partial<UpdateTaskDto>): Promise<Task>;
    remove(id: number): Promise<void>;
}
