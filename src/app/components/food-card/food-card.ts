import { Component, input } from '@angular/core';
import { FoodCardInfo } from '../../food-card';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-food-card',
  imports: [MatIcon, RouterLink, CommonModule],
  templateUrl: './food-card.html',
  styleUrl: './food-card.css',
})
export class FoodCard {
  foodCard = input.required<FoodCardInfo>();

  getStarArray(rating: number): number[] {
    return Array(Math.floor(rating)).fill(0);
  }

  getRandomOrderCount(): number {
    return Math.floor(Math.random() * 50) + 10;
  }
}
