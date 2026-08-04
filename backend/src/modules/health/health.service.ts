import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getStatus() {
    return {
      status: 'ok',
      service: 'currency-converter-backend',
      timestamp: new Date().toISOString(),
    };
  }
}
