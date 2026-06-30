import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(Users)
        private readonly userRepository: Repository<Users>,
    ) {}

    async register(dto: CreateUserDto): Promise<{ message: string }> {
        try {
            const existing = await this.userRepository.findOne({ where: { email: dto.email } });
            if (existing) throw new ConflictException('Email already registered');

            const hashed = await bcrypt.hash(dto.password, 10);
            const user = this.userRepository.create({ ...dto, password: hashed });
            await this.userRepository.save(user);

            return { message: 'Registration successful' };
        } catch (error) {
            if (error instanceof ConflictException) throw error;
            throw new InternalServerErrorException('Registration failed. Please try again.');
        }
    }

    async findAll(): Promise<Users[]> {
        try {
            return await this.userRepository.find({
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    organization: true,
                    phoneNumber: true,
                    position: true,
                    createdAt: true,
                },
            });
        } catch (error) {
            throw new InternalServerErrorException('Failed to fetch users.');
        }
    }
}
