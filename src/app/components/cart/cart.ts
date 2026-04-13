import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService, CartItem } from '../../services/order/order.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  cartItems: CartItem[] = [];
  totalAmount: number = 0;
  itemCount: number = 0;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartItems = this.orderService.getCart();
    this.totalAmount = this.orderService.getCartTotal();
    this.itemCount = this.orderService.getCartItemCount();
  }

  updateQuantity(item: CartItem, newQuantity: number): void {
    this.orderService.updateQuantity(item.id, newQuantity);
    this.loadCart();
  }

  removeFromCart(itemId: number): void {
    this.orderService.removeFromCart(itemId);
    this.loadCart();
  }

  clearCart(): void {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      this.orderService.clearCart();
      this.loadCart();
    }
  }

  orderCart(): void {
    this.orderService.orderCart();
  }
}
