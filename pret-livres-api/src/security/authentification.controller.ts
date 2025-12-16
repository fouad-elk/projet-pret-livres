import { Controller, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiProperty } from '@nestjs/swagger';
import { AuthentificationService } from './authentification.service';
import { Public } from './decorators/public.metadata';
import { SecurityService } from './security.service';
import { RefreshPayload } from './payload/refresh.payload';

// Définir une classe DTO pour documenter la structure des données d'entrée
class LoginDto {
  @ApiProperty({ description: 'Email de l\'utilisateur', example: 'utilisateur@example.com' })
  email: string;
  
  @ApiProperty({ description: 'Mot de passe de l\'utilisateur', example: 'motdepasse' })
  password: string;
}

@ApiTags('Authentification') // Ajoute un tag pour regrouper les routes dans Swagger
@Controller('auth')
export class AuthentificationController {
  constructor(
    private authService: AuthentificationService,
    private securityService: SecurityService
  ) {}

  @Public() // Marque cette route comme publique (pas besoin de JWT)
  @ApiOperation({ summary: 'Connexion utilisateur' }) // Description de l'opération
  @ApiResponse({ status: 200, description: 'Connexion réussie' }) // Description des réponses possibles
  @ApiResponse({ status: 401, description: 'Identifiants invalides' })
  @Post('login')
  async login(@Body() body: LoginDto) {
    const user = await this.authService.validerUtilisateur(body.email, body.password);
    return this.authService.genererToken(user);
  }

  @Public()
  @ApiOperation({ summary: 'Renouvellement du token' }) 
  @ApiResponse({ status: 200, description: 'Token renouvelé avec succès' }) 
  @ApiResponse({ status: 401, description: 'Refresh token invalide' })
  @Post('refresh')
  async refresh(@Body() payload: RefreshPayload) {
    return this.securityService.refresh(payload);
  }

  @Public() 
  @ApiOperation({ 
    summary: '🔧 [TEMP] Promouvoir un utilisateur en administrateur',
    description: '⚠️ ENDPOINT TEMPORAIRE - Promouvoir un compte existant en admin. À supprimer après le premier admin créé.'
  })
  @ApiResponse({ status: 200, description: 'Utilisateur promu admin avec succès' })
  @ApiResponse({ status: 404, description: 'Utilisateur non trouvé' })
  @Post('promote-admin/:email')
  async promoteToAdmin(@Param('email') email: string) {
    // Récupérer le UserService via injection
    const userService = this.authService['users'];
    
    const user = await userService['repo'].findOne({ 
      where: { email } 
    });
    
    if (!user) {
      return { 
        success: false,
        message: '❌ Utilisateur non trouvé avec cet email',
      };
    }

    if (user.isAdmin) {
      return { 
        success: true,
        message: '✅ Cet utilisateur est déjà administrateur',
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          isAdmin: user.isAdmin
        }
      };
    }

    // Promouvoir l'utilisateur
    user.isAdmin = true;
    await userService['repo'].save(user);

    return {
      success: true,
      message: '✅ Utilisateur promu administrateur avec succès !',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin
      }
    };
  }
}