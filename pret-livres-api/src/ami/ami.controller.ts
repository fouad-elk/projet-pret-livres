import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AmiService } from './ami.service';
import { AmiCreateDto, AmiUpdateDto } from './dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles, Role } from '../security/decorators/roles.decorator';
import { Public } from '../security/decorators/public.metadata';

@ApiTags('Ami')
@ApiBearerAuth('access-token')
@Controller('ami')
export class AmiController {
  constructor(private readonly service: AmiService) {}

  @Roles(Role.ADMIN)
  @Post('create') 
  create(@Body() dto: AmiCreateDto) { 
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
  update(@Param('id') id: string, @Body() dto: AmiUpdateDto) { 
return this.service.update(id, dto); 
  }
  
  @Roles(Role.ADMIN)
  @Delete('delete/:id') 
  delete(@Param('id') id: string) { 
    return this.service.delete(id); 
  }
}
