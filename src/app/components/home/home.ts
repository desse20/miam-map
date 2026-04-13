import { FoodCardInfo } from '../../food-card';
import { Component, inject } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { FoodCard } from '../food-card/food-card';
import { FoodingService } from '../../services/food/fooding-service';
import { FormsModule } from '@angular/forms';
import { CartIcon } from '../cart-icon/cart-icon';
@Component({
  selector: 'app-home',
  imports: [MatIcon, FoodCard, FormsModule, CartIcon],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  foodCards: FoodCardInfo[] = [];
  filteredFoodCards: FoodCardInfo[] = [];
  searchQuery: string = '';

  foodingService: FoodingService = inject(FoodingService);

  constructor(){
    this.foodCards = this.foodingService.getAllFoodCards();
    this.filteredFoodCards = this.foodCards;
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value;
    this.performSearch();
  }

  onSearchSubmit(): void {
    this.performSearch();
  }

  private performSearch(): void {
    this.filteredFoodCards = this.foodingService.searchFoodCards(this.searchQuery);
  }
}
