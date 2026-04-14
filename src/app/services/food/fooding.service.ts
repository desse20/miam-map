import { Injectable } from '@angular/core';
import { FoodCard } from '../../components/food-card/food-card';
import { FoodCardInfo } from '../../food-card';
@Injectable({
  providedIn: 'root',
})
export class FoodingService {
  protected foodCards:FoodCardInfo [] = [
    {
      id: 1,
      name: "Burger Deluxe",
      image: "/images/burger-deluxe.jpg",
      category: "Burger",
      price: 3500,
      rating: 4.5
    },
    {
      id: 2,
      name: "Pizza Margherita",
      image: "/images/pizza-margherita.jpg",
      category: "Pizza",
      price: 6500,
      rating: 4.2
    },
    {
      id: 3,
      name: "Sushi Combo",
      image: "/images/sushi-combo.webp",
      category: "Sushi",
      price: 8000,
      rating: 4.8
    },
    {
      id: 4,
      name: "Pasta Carbonara",
      image: "/images/pasta-carbonara.jpg",
      category: "Pasta",
      price: 7000,
      rating: 4.3
    },
    {
      id: 5,
      name: "Salade César",
      image: "/images/salade-cesar.jpg",
      category: "Salad",
      price: 5000,
      rating: 4.0
    },
    {
      id: 6,
      name: "Tacos au Poulet",
      image: "/images/tacos-poulet.jpg",
      category: "Tacos",
      price: 3500,
      rating: 4.6
    },
    {
      id: 7,
      name: "Cheesecake Fraise",
      image: "/images/cheesecake-fraise.jpg",
      category: "Dessert",
      price: 3000,
      rating: 4.9
    },
    {
      id: 8,
      name: "Smoothie Tropical",
      image: "/images/smoothie-tropical.jpg",
      category: "Drink",
      price: 2000,
      rating: 4.7
    }
  ];

  constructor(){}
  getAllFoodCards() : FoodCardInfo[] {
    return this.foodCards;
  }
  getfoodCardById(id :number) :FoodCardInfo |
  undefined{
    return this.foodCards.find((foodCards) => foodCards.id === id);
  }

  searchFoodCards(query: string): FoodCardInfo[] {
    if (!query || query.trim() === '') {
      return this.foodCards;
    }

    const searchTerm = query.toLowerCase().trim();
    return this.foodCards.filter(food =>
      food.name.toLowerCase().includes(searchTerm) ||
      food.category.toLowerCase().includes(searchTerm)
    );
  }
}

