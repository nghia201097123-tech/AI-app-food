import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsBoolean,
  IsOptional,
  IsNumber,
  IsObject,
} from 'class-validator';

export class CreateBranchDto {
  @ApiProperty({ description: 'Branch name' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Branch address' })
  @IsString()
  address: string;

  @ApiProperty({ description: 'Branch phone number' })
  @IsString()
  phone: string;

  @ApiPropertyOptional({ description: 'Is branch active', default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class UpdateBranchDto {
  @ApiPropertyOptional({ description: 'Branch name' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Branch address' })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiPropertyOptional({ description: 'Branch phone number' })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiPropertyOptional({ description: 'Is branch active' })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

export class NotificationSettingsDto {
  @ApiPropertyOptional({ description: 'Enable sound notification' })
  @IsBoolean()
  @IsOptional()
  soundEnabled?: boolean;

  @ApiPropertyOptional({ description: 'Sound file name' })
  @IsString()
  @IsOptional()
  soundFile?: string;

  @ApiPropertyOptional({ description: 'Enable push notification' })
  @IsBoolean()
  @IsOptional()
  pushEnabled?: boolean;
}

export class UpdateOrderConfigDto {
  @ApiPropertyOptional({ description: 'Auto confirm orders' })
  @IsBoolean()
  @IsOptional()
  autoConfirm?: boolean;

  @ApiPropertyOptional({ description: 'Auto confirm delay in seconds' })
  @IsNumber()
  @IsOptional()
  autoConfirmDelay?: number;

  @ApiPropertyOptional({ description: 'Print bill automatically' })
  @IsBoolean()
  @IsOptional()
  printBill?: boolean;

  @ApiPropertyOptional({ description: 'Print items automatically' })
  @IsBoolean()
  @IsOptional()
  printItems?: boolean;

  @ApiPropertyOptional({ description: 'Print labels automatically' })
  @IsBoolean()
  @IsOptional()
  printLabels?: boolean;

  @ApiPropertyOptional({ description: 'Notification settings' })
  @IsObject()
  @IsOptional()
  notificationSettings?: NotificationSettingsDto;
}
