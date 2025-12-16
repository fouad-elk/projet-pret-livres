import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PretService } from './pret.service';
import { PretCreateDto, PretRetourDto, PretUpdateDto } from './dto';
import { Public } from '../security/decorators/public.metadata';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles, Role } from '../security/decorators/roles.decorator';

@ApiTags('Pret')
@Controller('pret')
export class PretController {
  constructor(private readonly service: PretService) {}

  @ApiBearerAuth('access-token')
  @Roles(Role.USER, Role.ADMIN)
  @Post('create') 
create(@Body() dto: PretCreateDto) { 
    return this.service.create(dto); 
}

  @Public()  
  @Get('list') 
  listTous() { 
    return this.service.listTous(); 
  }

  @Public()  
  @Get('actifs') 
  listActifs() { 
    return this.service.listActifs(); 
  }

  @Public()  
  @Get('detail/:id') 
  detail(@Param('id') id: string) { 
    return this.service.detail(id); 
  }

  @ApiBearerAuth('access-token')
  @Roles(Role.ADMIN)
@Patch('update/:id') 
  update(@Param('id') id: string, @Body() dto: PretUpdateDto) {
    return this.service.update(id, dto);
  }

  @ApiBearerAuth('access-token')
  @Roles(Role.USER, Role.ADMIN)
  @Patch('retour/:id') 
  retour(@Param('id') id: string, @Body() dto: PretRetourDto) {
    return this.service.retour(id, dto);
  }

  @ApiBearerAuth('access-token')
  @Roles(Role.ADMIN)
  @Delete('delete/:id') 
  delete(@Param('id') id: string) { 
    return this.service.delete(id); 
  }
}