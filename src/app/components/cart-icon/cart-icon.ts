import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order/order.service';

@Component({
  selector: 'app-cart-icon',
  imports: [RouterLink],
  templateUrl: './cart-icon.html',
  styleUrl: './cart-icon.css'
})
export class CartIcon implements OnInit {
  itemCount: number = 0;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.updateItemCount();
  }

  updateItemCount(): void {
    this.itemCount = this.orderService.getCartItemCount();
  }
}
