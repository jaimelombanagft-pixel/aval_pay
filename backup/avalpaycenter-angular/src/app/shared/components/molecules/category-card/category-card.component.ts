/* Category Card Component - Molecule */
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CategoryCard {
  id: string;
  title: string;
  icon: string;
  bank?: string;
  productType?: string;
  reference?: string;
  link?: string;
}

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="category-card" [class.category-card--clickable]="isClickable" role="article">
      <a 
        [href]="category.link || '#'" 
        class="category-card__link"
        [attr.aria-label]="'Ver ' + getCardDescription()"
        (click)="handleClick($event)"
      >
        <div class="category-card__logo-wrapper">
          <img 
            [src]="category.icon" 
            [alt]="category.title"
            class="category-card__logo"
            [class.category-card__logo--small]="isSmallLogo()"
            loading="lazy"
          />
        </div>
        <div class="category-card__content">
          <p class="category-card__description">
            <span class="category-card__bank" *ngIf="category.bank">{{ category.bank }}</span>
            <span class="category-card__separator" *ngIf="category.bank && category.productType"> - </span>
            <span class="category-card__product" *ngIf="category.productType">{{ category.productType }}</span>
          </p>
          <p class="category-card__reference" *ngIf="category.reference">
            Referencia de pago {{ category.reference }}
          </p>
        </div>
      </a>
    </article>
  `,
  styleUrls: ['./category-card.component.scss']
})
export class CategoryCardComponent {
  @Input() category!: CategoryCard;

  get isClickable(): boolean {
    return !!this.category.link;
  }

  getCardDescription(): string {
    if (this.category.bank && this.category.productType) {
      return `${this.category.bank} - ${this.category.productType}`;
    }
    return this.category.title;
  }

  isSmallLogo(): boolean {
    const smallLogoBanks = ['Av Villas', 'Banco Popular'];
    return this.category.bank ? smallLogoBanks.includes(this.category.bank) : false;
  }

  handleClick(event: Event): void {
    if (!this.category.link || this.category.link === '#') {
      event.preventDefault();
    }
  }
}
