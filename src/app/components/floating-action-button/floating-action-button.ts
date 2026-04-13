import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-floating-action-button',
  imports: [MatIcon, CommonModule],
  templateUrl: './floating-action-button.html',
  styleUrl: './floating-action-button.css',
})
export class FloatingActionButton {
  icon = input<string>('add');
  position = input<'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'>('bottom-right');
  size = input<'small' | 'medium' | 'large'>('medium');
  color = input<'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error'>('primary');
  disabled = input<boolean>(false);
  isVisible = input<boolean>(true);
  tooltip = input<string>('');
  
  clicked = output<void>();

  onClick(): void {
    if (!this.disabled()) {
      this.clicked.emit();
    }
  }

  getPositionClasses(): string {
    const positions = {
      'bottom-right': 'bottom-6 right-6',
      'bottom-left': 'bottom-6 left-6',
      'top-right': 'top-6 right-6',
      'top-left': 'top-6 left-6'
    };
    return positions[this.position()];
  }

  getSizeClasses(): string {
    const sizes = {
      small: 'w-12 h-12',
      medium: 'w-14 h-14',
      large: 'w-16 h-16'
    };
    return sizes[this.size()];
  }

  getColorClasses(): string {
    const colors = {
      primary: 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600',
      secondary: 'bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700',
      accent: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
      success: 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600',
      warning: 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600',
      error: 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600'
    };
    return colors[this.color()];
  }
}
