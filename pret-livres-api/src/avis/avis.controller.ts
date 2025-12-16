import { Body, Controller, Delete, Get, Param, Post, Patch, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AvisService } from './avis.service';
import { AvisCreateDto, AvisUpdateDto } from './dto';
import { Public } from '../security/decorators/public.metadata';
import { Roles, Role } from '../security/decorators/roles.decorator';

@ApiTags('Avis')
@ApiBearerAuth('access-token')
@Controller('avis')
export class AvisController {
    constructor(private readonly service: AvisService) { }

    @Roles(Role.USER, Role.ADMIN)
    @Post('create')
    create(@Body() dto: AvisCreateDto) {
        return this.service.creer(dto);
    }

    @Public()
    @Get('list')
    list() {
        return this.service.liste();
    }

    @Public()
    @Get('detail/:id')
    detail(@Param('id') id: string) {
        return this.service.detail(id);
    }

    @Roles(Role.USER, Role.ADMIN)
    @Patch('update/:id')
    update(
        @Param('id') id: string,
        @Body() dto: AvisUpdateDto,
        @Request() req
    ) {
        const userName = req.user?.nom;
        const isAdmin = req.user?.roles?.includes(Role.ADMIN);
        return this.service.modifier(id, dto, userName, isAdmin);
    }

    @Roles(Role.USER, Role.ADMIN)
    @Delete('delete/:id')
    delete(
        @Param('id') id: string,
        @Request() req
    ) {
        const userName = req.user?.nom;
        const isAdmin = req.user?.roles?.includes(Role.ADMIN);
        return this.service.supprimer(id, userName, isAdmin);
    }
}