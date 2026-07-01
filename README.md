# Registration App — Frontend
- Registration page

## Description
- Registration page backend assignment using Nestjs.

## Backend setup used in this project
- Nestjs
- TypeOrm
- Postgres

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Create .env file in root folder and add below variables
```
DB_HOST=<host>
DB_PORT=<port>
DB_USERNAME=<db_username>
DB_PASSWORD=<password>
DB_NAME=<local_db_name>

PORT=3000
CORS_ORIGIN=http://localhost:4200
```
- Note: I have mentioned my local credentials in .env.example file

