import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly svc: CartService) {}

  @Get()
  getCart() {
    return this.svc.getCartItems();
  }

  @Post()
  add(@Body() body: { productId: number; quantity?: number }) {
    return this.svc.addToCart(body.productId, body.quantity ?? 1);
  }

  @Delete(':productId')
  remove(@Param('productId') productId: string) {
    return this.svc.removeFromCart(Number(productId));
  }

  @Delete()
  clear() {
    return this.svc.clearCart();
  }
}
