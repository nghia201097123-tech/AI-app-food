import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { Platform } from '../../../database/entities';

export class CreateFoodAppAccountDto {
  @ApiProperty({ description: 'Branch ID' })
  @IsUUID()
  branchId: string;

  @ApiProperty({ enum: Platform, description: 'Platform type' })
  @IsEnum(Platform)
  platform: Platform;

  @ApiProperty({ description: 'Username for the food app account' })
  @IsString()
  username: string;

  @ApiProperty({ description: 'Password for the food app account' })
  @IsString()
  password: string;
}

export class UpdateFoodAppAccountDto {
  @ApiPropertyOptional({ description: 'Username' })
  @IsString()
  @IsOptional()
  username?: string;

  @ApiPropertyOptional({ description: 'Password' })
  @IsString()
  @IsOptional()
  password?: string;

  @ApiPropertyOptional({ description: 'Store ID on the platform' })
  @IsString()
  @IsOptional()
  storeId?: string;

  @ApiPropertyOptional({ description: 'Store name on the platform' })
  @IsString()
  @IsOptional()
  storeName?: string;
}
