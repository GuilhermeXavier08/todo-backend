import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskEntity, TaskStatus } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly tasksRepository: Repository<TaskEntity>,
  ) {}

  async getAllTasks(): Promise<TaskEntity[]> {
    return this.tasksRepository.find();
  }

  async getTaskById(id: number): Promise<TaskEntity> {
    const task = await this.tasksRepository.findOneBy({ id });
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found.`);
    }
    return task;
  }

  async createTask(createTaskDto: CreateTaskDto): Promise<TaskEntity> {
    const { title, description } = createTaskDto;
    const newTask = this.tasksRepository.create({
      title,
      description,
      status: TaskStatus.PENDING,
    });

    await this.tasksRepository.save(newTask);
    return newTask;
  }

  async updateTask(id: number, updateTaskDto: UpdateTaskDto): Promise<TaskEntity> {
    const task = await this.getTaskById(id); 
    
    const updatedTask = this.tasksRepository.merge(task, updateTaskDto);
    
    await this.tasksRepository.save(updatedTask);
    return updatedTask;
  }

  async deleteTask(id: number): Promise<void> {
    const result = await this.tasksRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Task with ID ${id} not found.`);
    }
  }
}