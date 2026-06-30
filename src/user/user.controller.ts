import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';

@Controller('auth')
export class UserController {
    constructor(private readonly userService: UserService){}

    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    async register(@Body() dto: CreateUserDto){
        try {
            return await this.userService.register(dto);
        } catch (error) {
            throw error;
        }
    }

    @Get('users')
    async findAll() {
        try {
            return await this.userService.findAll();
        } catch (error) {
            throw error;
        }
    }
}
