// src/tasks/dto/update-task.dto.ts
import { IsString, IsOptional, MaxLength, IsIn } from 'class-validator';
import { TaskStatus } from '../entities/task.entity';

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  @MaxLength(50)
  title?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  description?: string;

  @IsOptional()
  @IsIn([TaskStatus.PENDING, TaskStatus.DONE]) // Use the enum [cite: 71]
  status?: TaskStatus;
}