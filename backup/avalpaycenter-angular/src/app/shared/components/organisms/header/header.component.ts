/* Header Component - Organism */
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../atoms/button/button.component';
import { IconComponent } from '../../atoms/icon/icon.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent],
  template: `
    <header class="header" [class.header--scrolled]="isScrolled">
      <div class="container">
        <div class="header__content">
          <!-- Logo -->
          <a href="/" class="header__logo" aria-label="Portal de pagos avalpay center">
            <img 
              src="/assets/images/avalpay.jpg" 
              alt="AvalPay"
              class="header__logo-img header__logo-img--avalpay"
            />
            <span class="header__logo-divider"></span>
            <img 
              src="/assets/images/grupo_aval.png" 
              alt="Grupo AVAL"
              class="header__logo-img header__logo-img--aval"
            />
          </a>

          <!-- Desktop Navigation -->
          <nav class="header__nav" aria-label="Navegación principal">
            <ul class="header__nav-list">
              <li><a href="/" class="header__nav-link">Inicio</a></li>
              <li><a href="#pagar" class="header__nav-link">¿Qué quieres pagar hoy?</a></li>
              <li><a href="#validar" class="header__nav-link">Validar mi pago</a></li>
              <li><a href="#ayuda" class="header__nav-link">Centro de ayuda</a></li>
            </ul>
          </nav>

          <!-- User Dropdown -->
          <div class="header__user">
            <button 
              class="header__user-trigger"
              (click)="toggleUserDropdown()"
              [attr.aria-expanded]="isUserDropdownOpen"
              aria-label="Menú de usuario"
            >
              <div class="header__user-avatar">
                <app-icon name="user" [size]="20"></app-icon>
              </div>
              <span class="header__user-name">Jaime</span>
              <app-icon 
                [name]="isUserDropdownOpen ? 'chevron-up' : 'chevron-down'" 
                [size]="16"
              ></app-icon>
            </button>

            <div 
              class="header__user-dropdown" 
              [class.header__user-dropdown--open]="isUserDropdownOpen"
            >
              <ul class="header__user-menu">
                <li>
                  <a href="#gestionar" class="header__user-menu-item">
                    <app-icon name="credit-card" [size]="18"></app-icon>
                    <span>Gestiona tus pagos</span>
                  </a>
                </li>
                <li>
                  <a href="#editar" class="header__user-menu-item">
                    <app-icon name="edit" [size]="18"></app-icon>
                    <span>Edita tu información</span>
                  </a>
                </li>
                <li>
                  <a href="#cambiar-password" class="header__user-menu-item">
                    <app-icon name="lock" [size]="18"></app-icon>
                    <span>Cambia tu contraseña</span>
                  </a>
                </li>
                <li>
                  <a href="#info-acceso" class="header__user-menu-item">
                    <app-icon name="info" [size]="18"></app-icon>
                    <span>Información de acceso</span>
                  </a>
                </li>
                <li class="header__user-menu-divider"></li>
                <li>
                  <button class="header__user-logout">
                    Cerrar sesión
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <!-- Mobile Menu Button -->
          <button 
            class="header__menu-button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="isMobileMenuOpen"
            aria-label="Menú"
          >
            <span class="header__menu-text">Menú</span>
            <app-icon [name]="isMobileMenuOpen ? 'close' : 'menu'" [size]="24"></app-icon>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div class="header__mobile-menu" [class.header__mobile-menu--open]="isMobileMenuOpen">
          <nav class="header__mobile-nav" aria-label="Navegación móvil">
            <ul class="header__mobile-nav-list">
              <li><a href="/" class="header__mobile-nav-link" (click)="closeMobileMenu()">Inicio</a></li>
              <li><a href="#pagar" class="header__mobile-nav-link" (click)="closeMobileMenu()">¿Qué quieres pagar hoy?</a></li>
              <li><a href="#validar" class="header__mobile-nav-link" (click)="closeMobileMenu()">Validar mi pago</a></li>
              <li><a href="#ayuda" class="header__mobile-nav-link" (click)="closeMobileMenu()">Centro de ayuda</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  `,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  isScrolled = false;
  isMobileMenuOpen = false;
  isUserDropdownOpen = false;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 20;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const userDropdown = target.closest('.header__user');
    if (!userDropdown && this.isUserDropdownOpen) {
      this.isUserDropdownOpen = false;
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    document.body.style.overflow = this.isMobileMenuOpen ? 'hidden' : '';
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';
  }

  toggleUserDropdown(): void {
    this.isUserDropdownOpen = !this.isUserDropdownOpen;
  }
}
