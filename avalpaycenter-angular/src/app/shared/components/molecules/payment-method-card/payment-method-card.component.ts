/* Payment Method Card Component - Molecule */
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  logo: string;
  alt: string;
}

@Component({
  selector: 'app-payment-method-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="payment-card">
      <div class="payment-card__logo-wrapper">
        <img 
          [src]="method.logo" 
          [alt]="method.alt"
          class="payment-card__logo"
          loading="lazy"
        />
      </div>
      <div class="payment-card__content">
        <h3 class="payment-card__title">{{ method.name }}</h3>
        <p class="payment-card__description">{{ method.description }}</p>
      </div>
    </article>
  `,
  styleUrls: ['./payment-method-card.component.scss']
})
export class PaymentMethodCardComponent {
  @Input() method!: PaymentMethod;
}
