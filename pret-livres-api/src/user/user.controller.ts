import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserService } from './user.service';
import { UserCreateDto, UserUpdateDto } from './dto';
import { Public } from '../security/decorators/public.metadata';

@ApiTags('user')
@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Public()
  @Post('create')
  create(@Body() dto: UserCreateDto) { return this.service.create(dto); }

  @Public()
  @Get('list')
  list() { return this.service.list(); }

  @Public()
  @Get('detail/:id')
  detail(@Param('id') id: string) { return this.service.detail(id); }

  @Public()
  @Put('update/:id')
  update(@Param('id') id: string, @Body() dto: UserUpdateDto) { return this.service.update(id, dto); }

  @Public()
  @Delete('delete/:id')
  delete(@Param('id') id: string) { return this.service.delete(id); }
}
