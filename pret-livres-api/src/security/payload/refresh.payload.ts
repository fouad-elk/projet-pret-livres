import { ApiProperty } from '@nestjs/swagger';

export class RefreshPayload {
  @ApiProperty()
  refreshToken: string;
}
