// src/modules/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from 'src/services/auth.service';
import { AuthController } from 'src/controllers/auth.controller';
import { jwtConstants } from 'src/auth/constants';
import { UsersModule } from './user.module';

@Module({
  imports: [
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '1h' },
    }),
    UsersModule, // Add UsersModule here
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
