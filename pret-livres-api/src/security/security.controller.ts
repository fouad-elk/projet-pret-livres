import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SecurityService } from './security.service';
import { RefreshPayload } from './payload/refresh.payload';
import { SignInPayload } from './payload/sign-in.payload';
import { SignUpPayload } from './payload/sign-up.payload';
import { Public } from './decorators/public.metadata'; 
import { User } from './decorators/user.metadata';
import { Authentification } from './authentification.entity';

@ApiBearerAuth('access-token')
@ApiTags('security')
@Controller('security')
export class SecurityController {
  constructor(private readonly service: SecurityService) {}

  @Public()
  @Post('signin')
  public signIn(@Body() payload: SignInPayload) {
    return this.service.signIn(payload, false);
  }

  @Public()
  @Post('admin-signin')
  public adminSignIn(@Body() payload: SignInPayload) {
    return this.service.signIn(payload, true);
  }

  @Public()
  @Post('signup')
  public signUp(@Body() payload: SignUpPayload) {
    return this.service.signUp(payload);
  }

  @Public()
  @Post('refresh')
  public refresh(@Body() payload: RefreshPayload) {
    return this.service.refresh(payload);
  }

  @Get('me')
  public me(@User() user: Authentification) {
    return user;
  }

  @Delete('delete/:id')
  public delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
