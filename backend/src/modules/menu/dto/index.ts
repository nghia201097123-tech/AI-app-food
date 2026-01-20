import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsUUID, IsBoolean } from 'class-validator';

export class CreateMenuMappingDto {
  @ApiProperty({ description: 'Menu item ID' })
  @IsUUID()
  menuItemId: string;

  @ApiProperty({ description: 'Food app account ID' })
  @IsUUID()
  foodAppAccountId: string;

  @ApiProperty({ description: 'External item ID on food app' })
  @IsString()
  externalItemId: string;

  @ApiProperty({ description: 'External item name on food app' })
  @IsString()
  externalItemName: string;

  @ApiPropertyOptional({ description: 'Conversion ratio', default: 1 })
  @IsNumber()
  @IsOptional()
  ratio?: number;
}

export class UpdateMenuMappingDto {
  @ApiPropertyOptional({ description: 'External item ID on food app' })
  @IsString()
  @IsOptional()
  externalItemId?: string;

  @ApiPropertyOptional({ description: 'External item name on food app' })
  @IsString()
  @IsOptional()
  externalItemName?: string;

  @ApiPropertyOptional({ description: 'Conversion ratio' })
  @IsNumber()
  @IsOptional()
  ratio?: number;

  @ApiPropertyOptional({ description: 'Is mapping active' })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
