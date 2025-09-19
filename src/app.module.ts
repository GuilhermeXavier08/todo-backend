// src/app.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { TasksModule } from './tasks/tasks.module';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '1234',
      database: 'todo-list',
      
      // A linha abaixo pode ser frágil.
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      
      // ADICIONE ESTA LINHA PARA UMA SOLUÇÃO MAIS ROBUSTA
      autoLoadEntities: true,

      synchronize: false,
    }),
    TasksModule,
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}