import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: 'core-api',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('auth/session')
  getSession() {
    return {
      authenticated: true,
      user: {
        id: 'demo-user-1',
        name: 'Abookabar Y.',
        role: 'Applicant',
      },
    };
  }
}
