import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MinLength } from "class-validator";


export class CreateUserDto {
    
    @ApiProperty({ example: 'david@alqimi.com'})
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ example: 'Password@123' })
    @IsNotEmpty()
    @MinLength(8)
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
        message: 'Password must contain uppercase, lowercase and a number',
    })
    password: string;

    @ApiProperty({ example: 'David' })
    @IsNotEmpty()
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'Warner' })
    @IsNotEmpty()
    @IsString()
    lastName: string;

    @ApiProperty({ example: 'Alqimi' })
    @IsNotEmpty()
    @IsString()
    organization: string;

    @ApiProperty({ example: '+911234567890' })
    @IsNotEmpty()
    @Matches(/^\+[1-9]\d{6,14}$/, { message: 'Phone number must include country code (e.g. +911234567890)' })
    phoneNumber: string;

    @ApiPropertyOptional({ example: 'Jr. Fullstack Engineer' })
    @IsOptional()
    @IsString()
    position: string;
}