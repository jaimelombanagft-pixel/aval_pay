/* Search Bar Component - Molecule */
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputComponent } from '../../atoms/input/input.component';
import { ButtonComponent } from '../../atoms/button/button.component';
import { IconComponent } from '../../atoms/icon/icon.component';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, InputComponent, ButtonComponent, IconComponent],
  template: `
    <div class="search-bar">
      <div class="search-bar__input-wrapper">
        <app-icon 
          name="search" 
          [size]="20" 
          class="search-bar__icon"
          ariaLabel="Buscar"
        ></app-icon>
        <input
          type="search"
          [(ngModel)]="searchQuery"
          (keyup.enter)="handleSearch()"
          [placeholder]="placeholder"
          class="search-bar__input"
          aria-label="Campo de búsqueda"
        />
      </div>
      <app-button
        variant="primary"
        size="md"
        (clicked)="handleSearch()"
        ariaLabel="Buscar convenio"
      >
        Buscar
      </app-button>
    </div>
  `,
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<string>();
  
  searchQuery = '';
  placeholder = 'Escribe el nombre del convenio';

  handleSearch(): void {
    if (this.searchQuery.trim()) {
      this.search.emit(this.searchQuery);
    }
  }
}
