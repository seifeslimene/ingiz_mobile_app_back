import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

import type { IOtpGenerationRequest } from '@shared/services/mdp/mdp.interface';

export class ValidateOtpDto implements IOtpGenerationRequest {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  otp?: string;

  @ApiProperty()
  @IsString()
  otpId: string;
}
