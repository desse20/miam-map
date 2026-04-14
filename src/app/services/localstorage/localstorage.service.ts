import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalstorageService {
  constructor() {}

  //  Stocker un élément dans le localstorage
  setItem(key: string, value: any): void {
    try {
      const jsonValue = JSON.stringify(value);
      localStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error('Error saving to local storage', error);
    }
  }
  // Récupérer un élément du local storage
  getItem<T>(key: string): T | null {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Error reading from local storage', error);
      return null;
    }
  }
  // Supprime un élément du local storage (la clé avec sa valeur)
  removeItem(key: string): void {
    localStorage.removeItem(key);
  }
  // Supprime tous les éléments du local storage
  clear(): void {
    localStorage.clear();
  }
}
