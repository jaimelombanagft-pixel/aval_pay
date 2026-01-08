/* Home Page Component - Template */
import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '@shared/components/organisms/header/header.component';
import { FooterComponent } from '@shared/components/organisms/footer/footer.component';
import { SearchBarComponent } from '@shared/components/molecules/search-bar/search-bar.component';
import { CategoryCardComponent, CategoryCard } from '@shared/components/molecules/category-card/category-card.component';
import { PaymentMethodCardComponent, PaymentMethod } from '@shared/components/molecules/payment-method-card/payment-method-card.component';
import { ButtonComponent } from '@shared/components/atoms/button/button.component';
import { PIWidgetComponent } from '../payment-intelligence/components/pi-widget.component';
import { PIAlertModalComponent } from '../payment-intelligence/components/pi-alert-modal.component';
import { PIRecommendationBannerComponent } from '../payment-intelligence/components/pi-recommendation-banner.component';

interface PendingInvoice {
  id: string;
  company: string;
  logo: string;
  productType: string;
  reference: string;
  amount: number;
}

interface RegisteredPayment {
  id: string;
  company: string;
  logo: string;
  productType: string;
  reference: string;
}

interface PaymentHistory {
  id: string;
  service: string;
  date: string;
  time: string;
  amount: number;
  status: string;
  reference: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    SearchBarComponent,
    CategoryCardComponent,
    PaymentMethodCardComponent,
    ButtonComponent,
    PIWidgetComponent,
    PIAlertModalComponent,
    PIRecommendationBannerComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  @ViewChild(PIAlertModalComponent) alertModal!: PIAlertModalComponent;
  
  categories: CategoryCard[] = [];
  pendingInvoices: PendingInvoice[] = [];
  registeredPayments: RegisteredPayment[] = [];
  paymentHistory: PaymentHistory[] = [];
  
  // Payment Intelligence Demo Controls
  showPaymentIntelligence = signal(true);

  ngOnInit(): void {
    this.loadCategories();
    this.loadPendingInvoices();
    this.loadRegisteredPayments();
    this.loadPaymentHistory();
  }

  private loadCategories(): void {
    this.categories = [
      {
        id: '1',
        title: 'AV Villas - Crédito Hipotecario',
        icon: '/assets/images/avvillas.png',
        bank: 'Av Villas',
        productType: 'Crédito Hipotecario',
        reference: '123565446',
        link: '#'
      },
      {
        id: '2',
        title: 'Banco de Bogotá - Tarjeta de Crédito',
        icon: '/assets/images/bancobogota.png',
        bank: 'Banco de Bogotá',
        productType: 'Tarjeta de Crédito',
        reference: '987654321',
        link: '#'
      },
      {
        id: '3',
        title: 'Banco de Occidente - Crédito Vehicular',
        icon: '/assets/images/bancooccidente.png',
        bank: 'Banco de Occidente',
        productType: 'Crédito Vehicular',
        reference: '456789123',
        link: '#'
      },
      {
        id: '4',
        title: 'Banco Popular - Cuenta de Ahorros',
        icon: '/assets/images/bancopopular.png',
        bank: 'Banco Popular',
        productType: 'Cuenta de Ahorros',
        reference: '321654987',
        link: '#'
      },
      {
        id: '5',
        title: 'AV Villas - Crédito Libre Inversión',
        icon: '/assets/images/avvillas.png',
        bank: 'Av Villas',
        productType: 'Crédito Libre Inversión',
        reference: '741852963',
        link: '#'
      }
    ];
  }

  private loadPendingInvoices(): void {
    this.pendingInvoices = [
      {
        id: '1',
        company: 'Av Villas',
        logo: '/assets/images/avvillas.png',
        productType: 'Crédito Hipotecario',
        reference: 'Referencia de pago 123565446',
        amount: 1250000
      },
      {
        id: '2',
        company: 'Banco de Bogotá',
        logo: '/assets/images/bancobogota.png',
        productType: 'Tarjeta de Crédito',
        reference: 'Referencia de pago 987654321',
        amount: 850000
      },
      {
        id: '3',
        company: 'Banco de Occidente',
        logo: '/assets/images/bancooccidente.png',
        productType: 'Crédito Vehicular',
        reference: 'Referencia de pago 456789123',
        amount: 2100000
      }
    ];
  }

  private loadRegisteredPayments(): void {
    this.registeredPayments = [
      {
        id: '1',
        company: 'Banco de Bogotá',
        logo: '/assets/images/bancobogota.png',
        productType: 'Préstamo Personal',
        reference: 'Referencia de pago 159753486'
      },
      {
        id: '2',
        company: 'Banco de Occidente',
        logo: '/assets/images/bancooccidente.png',
        productType: 'Tarjeta de Crédito',
        reference: 'Referencia de pago 258369147'
      }
    ];
  }

  private loadPaymentHistory(): void {
    this.paymentHistory = [
      {
        id: '1',
        service: 'Av Villas - Tarjeta de Crédito',
        date: '20/12/2025',
        time: '14:30:45',
        amount: 450000,
        status: 'Aprobado',
        reference: '987654321'
      },
      {
        id: '2',
        service: 'Banco Popular - Cuenta de Ahorros',
        date: '15/12/2025',
        time: '09:15:22',
        amount: 320000,
        status: 'Aprobado',
        reference: '456789123'
      },
      {
        id: '3',
        service: 'Banco de Bogotá - Préstamo Personal',
        date: '10/12/2025',
        time: '16:45:10',
        amount: 1250000,
        status: 'Pendiente',
        reference: '321456789'
      },
      {
        id: '4',
        service: 'Banco de Occidente - Crédito Hipotecario',
        date: '05/12/2025',
        time: '11:20:33',
        amount: 2100000,
        status: 'Aprobado',
        reference: '789123456'
      }
    ];
  }

  onSearch(query: string): void {
    console.log('Búsqueda:', query);
    // Implementar lógica de búsqueda
  }

  // Demo methods for Payment Intelligence
  triggerDuplicateAlert(): void {
    this.alertModal?.open();
  }

  togglePaymentIntelligence(): void {
    this.showPaymentIntelligence.update(v => !v);
  }
}
