import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { LivreService } from './livre.service';
import { LivreCreateDto, LivreUpdateDto } from './dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles, Role } from '../security/decorators/roles.decorator';
import { Public } from '../security/decorators/public.metadata';

@ApiTags('Livre')
@ApiBearerAuth('access-token')
@Controller('livre')
export class LivreController {
  constructor(private readonly service: LivreService) {}

  @Roles(Role.ADMIN)
  @Post('create')
  create(@Body() dto: LivreCreateDto) {
    return this.service.create(dto);
  }

  @Public()
  @Get('list')
  list() {
    return this.service.list();
  }

  @Public()
  @Get('detail/:id')
  detail(@Param('id') id: string) {
    return this.service.detail(id);
  }

  @Roles(Role.ADMIN)
  @Patch('update/:id')
  update(@Param('id') id: string, @Body() dto: LivreUpdateDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.ADMIN)
  @Delete('delete/:id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}

