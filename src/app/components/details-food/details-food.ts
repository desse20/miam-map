import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FoodingService } from '../../services/food/fooding.service';
import { FoodCardInfo } from '../../food-card';
import { OrderService } from '../../services/order/order.service';
import { Cart } from "../cart/cart";
import { CartIcon } from "../cart-icon/cart-icon";

@Component({
  selector: 'app-details-food',
  imports: [CommonModule, RouterLink, Cart, CartIcon],
  templateUrl: './details-food.html',
})
export class DetailsFood implements OnInit {
  foodId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private foodingService: FoodingService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.foodId = Number(this.route.snapshot.paramMap.get('id'));
  }

  foodCard(): FoodCardInfo | undefined {
    return this.foodingService.getfoodCardById(this.foodId);
  }

  getStarArray(rating: number): number[] {
    return Array(Math.floor(rating)).fill(0);
  }

  orderDirectly(): void {
    const food = this.foodCard();
    if (food) {
      this.orderService.orderDirectly(food, 1);
    }
  }

  addToCart(): void {
    const food = this.foodCard();
    if (food) {
      this.orderService.addToCart(food, 1);
    }
  }
}
