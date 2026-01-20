import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FoodAppAccount, SyncLog } from '../../database/entities';
import { FoodAppAccountController } from './food-app-account.controller';
import { FoodAppAccountService } from './food-app-account.service';

@Module({
  imports: [TypeOrmModule.forFeature([FoodAppAccount, SyncLog])],
  controllers: [FoodAppAccountController],
  providers: [FoodAppAccountService],
  exports: [FoodAppAccountService],
})
export class FoodAppAccountModule {}
