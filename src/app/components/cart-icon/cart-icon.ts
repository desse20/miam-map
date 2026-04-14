import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order/order.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart-icon',
  imports: [RouterLink],
  templateUrl: './cart-icon.html',
  styleUrl: './cart-icon.css'
})
export class CartIcon implements OnInit, OnDestroy {
  itemCount: number = 0;
  private cartSubscription: Subscription | null = null;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.updateItemCount();
    // S'abonner aux changements du panier
    this.cartSubscription = this.orderService.cart$.subscribe(() => {
      this.updateItemCount();
    });
  }

  ngOnDestroy(): void {
    // Se désabonner pour éviter les fuites de mémoire
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  updateItemCount(): void {
    this.itemCount = this.orderService.getCartItemCount();
  }
}
