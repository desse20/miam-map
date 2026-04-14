import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService, CartItem } from '../../services/order/order.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  totalAmount: number = 0;
  itemCount: number = 0;
  private cartSubscription: Subscription | null = null;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadCart();
    // S'abonner aux changements du panier
    this.cartSubscription = this.orderService.cart$.subscribe(() => {
      this.loadCart();
    });
  }

  ngOnDestroy(): void {
    // Se désabonner pour éviter les fuites de mémoire
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  loadCart(): void {
    this.cartItems = this.orderService.getCart();
    this.totalAmount = this.orderService.getCartTotal();
    this.itemCount = this.orderService.getCartItemCount();
  }

  updateQuantity(item: CartItem, newQuantity: number): void {
    this.orderService.updateQuantity(item.id, newQuantity);
    // Plus besoin d'appeler loadCart() manuellement, l'abonnement s'en charge
  }

  removeFromCart(itemId: number): void {
    this.orderService.removeFromCart(itemId);
    // Plus besoin d'appeler loadCart() manuellement, l'abonnement s'en charge
  }

  clearCart(): void {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      this.orderService.clearCart();
      // Plus besoin d'appeler loadCart() manuellement, l'abonnement s'en charge
    }
  }

  orderCart(): void {
    this.orderService.orderCart();
  }
}
