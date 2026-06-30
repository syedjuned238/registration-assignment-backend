import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse();

    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const response = exception instanceof HttpException ? exception.getResponse() : null;
    const rawMessage = (response as any)?.message ?? (exception as any)?.message ?? 'Something went wrong';
    const message = Array.isArray(rawMessage) ? rawMessage[0] : rawMessage;

    res.status(status).json({ statusCode: status, message });
  }
}
