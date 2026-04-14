import { LocalstorageService } from '../localstorage/localstorage.service';
import { Injectable } from '@angular/core';
import { FoodCardInfo } from '../../food-card';
import { BehaviorSubject } from 'rxjs';

export interface CartItem extends FoodCardInfo {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private whatsappNumber: string = '+2290198181307'; // Numéro WhatsApp à configurer
  private cart: CartItem[] = [];
  private readonly CART_KEY = 'miam_map_cart'; // Clé constante pour le localStorage
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$ = this.cartSubject.asObservable();

  constructor( private LocalstorageService: LocalstorageService ) {
    this.loadCart(); // Charger le panier depuis localStorage au démarrage
  }

  // Charger le panier depuis localStorage
  private loadCart(): void {
    const savedCart = this.LocalstorageService.getItem<CartItem[]>(this.CART_KEY);
    if (savedCart) {
      this.cart = savedCart;
      console.log('Panier chargé depuis localStorage:', this.cart);
    }
    this.notifyCartChange();
  }

  // Sauvegarder le panier dans localStorage
  private saveCart(): void {
    this.LocalstorageService.setItem(this.CART_KEY, this.cart);
    this.notifyCartChange();
  }

  // Notifier les changements du panier
  private notifyCartChange(): void {
    this.cartSubject.next([...this.cart]);
  }

  // Gestion du panier
  addToCart(food: FoodCardInfo, quantity: number = 1): void {
    const existingItem = this.cart.find(item => item.id === food.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ ...food, quantity });
    }
    this.saveCart(); // Sauvegarder automatiquement le panier
    console.log('Ajouté au panier:', food.name, 'Quantité:', quantity);
  }

  removeFromCart(foodId: number): void {
    this.cart = this.cart.filter(item => item.id !== foodId);
    this.saveCart(); // Sauvegarder automatiquement le panier
    console.log('Retiré du panier, ID:', foodId);
  }

  updateQuantity(foodId: number, quantity: number): void {
    const item = this.cart.find(item => item.id === foodId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(foodId);
      } else {
        item.quantity = quantity;
        this.saveCart(); // Sauvegarder automatiquement le panier
      }
    }
  }

  getCart(): CartItem[] {
    return this.cart;
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartItemCount(): number {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  clearCart(): void {
    this.cart = [];
    this.LocalstorageService.removeItem(this.CART_KEY); // Vider le localStorage
    console.log('Panier vidé');
    this.notifyCartChange();
  }

  // Commander un plat directement via WhatsApp
  orderDirectly(food: FoodCardInfo, quantity: number = 1): void {
    const message = this.formatWhatsAppMessage(food, quantity);
    const cleanNumber = this.whatsappNumber.replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    console.log('Envoi WhatsApp vers:', whatsappUrl);
    console.log('Message:', message);

    // Ouvrir WhatsApp
    window.open(whatsappUrl, '_blank');
  }

  // Commander le panier complet
  orderCart(): void {
    if (this.cart.length === 0) {
      alert('Votre panier est vide');
      return;
    }

    const message = this.formatCartWhatsAppMessage();
    const cleanNumber = this.whatsappNumber.replace(/[^\d]/g, '');
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    console.log('Envoi commande panier vers:', whatsappUrl);
    console.log('Message panier:', message);

    window.open(whatsappUrl, '_blank');
  }

  private formatWhatsAppMessage(food: FoodCardInfo, quantity: number): string {
    const totalPrice = food.price * quantity;

    let message = 'Bonjour ! Je souhaite commander :\n\n';
    message += `Plat: ${food.name}\n`;
    message += `Catégorie: ${food.category}\n`;
    message += `Quantité: ${quantity}\n`;
    message += `Prix unitaire: ${food.price} FCFA\n`;
    message += `Total: ${totalPrice} FCFA\n\n`;
    message += 'Merci !';

    return message;
  }

  private formatCartWhatsAppMessage(): string {
    let message = 'Bonjour ! Je souhaite passer la commande suivante :\n\n';

    this.cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   Quantité: ${item.quantity}\n`;
      message += `   Prix unitaire: ${item.price} FCFA\n`;
      message += `   Sous-total: ${item.price * item.quantity} FCFA\n\n`;
    });

    message += `Total: ${this.getCartTotal()} FCFA\n\n`;
    message += 'Merci !';

    return message;
  }

  // Configurer le numéro WhatsApp
  setWhatsAppNumber(number: string): void {
    this.whatsappNumber = number;
    console.log('Numéro WhatsApp mis à jour:', number);
  }

  getWhatsAppNumber(): string {
    return this.whatsappNumber;
  }
}
