import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { CartModule } from './cart/cart.module';
import { PrismaService } from './prisma/prisma.service';
import { AppController } from './app.controller';

@Module({
  imports: [ProductsModule, CartModule],
  controllers: [AppController],
  providers: [PrismaService]
})
export class AppModule {}
