// src/tasks/entities/task.entity.ts
import { UserEntity } from 'src/users/entities/user.entity';
// Adicione JoinColumn à lista de imports do typeorm
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';

// Define an enum for the task status [cite: 197]
export enum TaskStatus {
  PENDING = 'PENDING',
  DONE = 'DONE',
}

@Entity('tasks')
export class TaskEntity {
  @PrimaryGeneratedColumn('increment') // [cite: 194]
  id: number;

  @Column({ type: 'varchar', length: 50, nullable: false }) // [cite: 195]
  title: string;

  @Column({ type: 'text', nullable: false }) // [cite: 196]
  description: string;

  @Column({
    type: 'enum',
    enum: TaskStatus,
    default: TaskStatus.PENDING,
  }) // [cite: 197]
  status: TaskStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // --- CORREÇÃO FINAL AQUI ---
  @ManyToOne(() => UserEntity, (user) => user.tasks, { eager: false }) // É uma boa prática deixar eager como false para melhor performance
  @JoinColumn({ name: 'user_id' }) // <-- ADICIONE ESTA LINHA
  user: UserEntity;
}