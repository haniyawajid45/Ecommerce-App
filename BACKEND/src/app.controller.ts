import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return {
      message: 'E-Commerce Backend API',
      version: '1.0.0',
      status: 'running',
      endpoints: {
        products: '/products',
        cart: '/cart'
      }
    };
  }
}
