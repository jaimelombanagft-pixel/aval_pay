import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pi-alert-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isVisible()) {
      <div class="modal-overlay" (click)="close()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <!-- Header -->
          <div class="modal-header">
            <div class="modal-title">
              <span class="alert-icon">⚠️</span>
              <h3>ALERTA DE PAGO DUPLICADO</h3>
            </div>
            <button class="close-btn" (click)="close()" type="button">✕</button>
          </div>

          <!-- Body -->
          <div class="modal-body">
            <p class="modal-description">
              🔍 Hemos detectado un pago reciente para este servicio:
            </p>

            <div class="payment-details">
              <div class="detail-row">
                <span class="label">📄 Servicio:</span>
                <span class="value">Av Villas - Crédito Hipotecario</span>
              </div>
              <div class="detail-row">
                <span class="label">💰 Monto:</span>
                <span class="value">$1,250,000</span>
              </div>
              <div class="detail-row">
                <span class="label">📅 Fecha:</span>
                <span class="value">29 Dic 2025, 10:30:15</span>
              </div>
              <div class="detail-row">
                <span class="label">✅ Estado:</span>
                <span class="value status-approved">APROBADO</span>
              </div>
              <div class="detail-row">
                <span class="label">🎫 Comprobante:</span>
                <span class="value">#APC-20251226-001234</span>
              </div>
              <div class="detail-row">
                <span class="label">📌 Referencia:</span>
                <span class="value">123565446</span>
              </div>
            </div>

            <div class="time-indicator">
              <span class="time-icon">⏰</span>
              <span>Hace: <strong>2 horas 15 minutos</strong></span>
            </div>

            <div class="question">
              ❓ ¿Seguro que quieres pagar nuevamente?
            </div>

            <div class="tip-box">
              <div class="tip-icon">💡</div>
              <div class="tip-text">
                <strong>Tip:</strong> Si no recibes confirmación del primer pago,
                verifica con tu banco antes de pagar nuevamente
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="viewReceipt()" type="button">
              📄 Ver Comprobante
            </button>
            <button class="btn btn-primary" (click)="cancel()" type="button">
              ❌ Cancelar Pago
            </button>
            <button class="btn btn-danger" (click)="confirmAnyway()" type="button">
              ✅ Sí, Pagar Igual
            </button>
          </div>

          <!-- Demo Badge -->
          <div class="demo-badge">🎮 MODO DEMO</div>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      padding: 20px;
      backdrop-filter: blur(4px);
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .modal-content {
      background: white;
      border-radius: 20px;
      max-width: 600px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: slideUp 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(50px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .modal-header {
      padding: 24px;
      border-bottom: 2px solid #f0f0f0;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      background: linear-gradient(135deg, #E31E24 0%, #c41a1f 100%);
      color: white;
    }

    .modal-title {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .alert-icon {
      font-size: 32px;
      animation: shake 0.5s infinite;
    }

    @keyframes shake {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-10deg); }
      75% { transform: rotate(10deg); }
    }

    .modal-title h3 {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .close-btn {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      font-size: 24px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .close-btn:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: rotate(90deg);
    }

    .modal-body {
      padding: 24px;
    }

    .modal-description {
      font-size: 16px;
      color: #555;
      margin: 0 0 20px 0;
      font-weight: 500;
    }

    .payment-details {
      background: #f8f9fa;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      border-left: 4px solid #E31E24;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #e0e0e0;
    }

    .detail-row:last-child {
      border-bottom: none;
    }

    .detail-row .label {
      font-weight: 500;
      color: #666;
      font-size: 14px;
    }

    .detail-row .value {
      font-weight: 600;
      color: #333;
      font-size: 14px;
      text-align: right;
    }

    .status-approved {
      color: #4caf50 !important;
      background: rgba(76, 175, 80, 0.1);
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 12px;
    }

    .time-indicator {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: #fff3cd;
      border-left: 4px solid #ffc107;
      border-radius: 8px;
      margin-bottom: 20px;
      font-size: 15px;
      color: #856404;
    }

    .time-icon {
      font-size: 20px;
    }

    .question {
      text-align: center;
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin: 20px 0;
      padding: 16px;
      background: #f0f0f0;
      border-radius: 12px;
    }

    .tip-box {
      display: flex;
      gap: 12px;
      padding: 16px;
      background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
      border-radius: 12px;
      margin-top: 20px;
    }

    .tip-icon {
      font-size: 24px;
      flex-shrink: 0;
    }

    .tip-text {
      font-size: 13px;
      color: #1565c0;
    }

    .tip-text strong {
      display: block;
      margin-bottom: 4px;
    }

    .modal-footer {
      padding: 20px 24px;
      border-top: 2px solid #f0f0f0;
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }

    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .btn-secondary {
      background: #e0e0e0;
      color: #333;
    }

    .btn-secondary:hover {
      background: #d0d0d0;
    }

    .btn-primary {
      background: linear-gradient(135deg, #0033A0 0%, #002173 100%);
      color: white;
    }

    .btn-danger {
      background: linear-gradient(135deg, #E31E24 0%, #c41a1f 100%);
      color: white;
    }

    .demo-badge {
      position: absolute;
      top: 16px;
      right: 80px;
      background: #6B7280;
      color: white;
      padding: 6px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 11px;
      letter-spacing: 1px;
      opacity: 0.8;
    }

    /* Responsive */
    @media (max-width: 640px) {
      .modal-footer {
        flex-direction: column;
      }

      .btn {
        width: 100%;
        justify-content: center;
      }

      .modal-title h3 {
        font-size: 16px;
      }

      .alert-icon {
        font-size: 24px;
      }
    }
  `]
})
export class PIAlertModalComponent {
  public isVisible = signal(false);

  public open(): void {
    this.isVisible.set(true);
  }

  public close(): void {
    this.isVisible.set(false);
  }

  public viewReceipt(): void {
    console.log('📄 Ver comprobante del pago anterior');
    alert('🎮 DEMO: En producción, aquí se mostraría el comprobante PDF del pago anterior.');
    this.close();
  }

  public cancel(): void {
    console.log('❌ Pago cancelado - Duplicado evitado');
    alert('✅ Pago cancelado correctamente.\n\n¡Has evitado un pago duplicado!\n\n+5 puntos en tu Score 📊');
    this.close();
  }

  public confirmAnyway(): void {
    console.log('✅ Usuario confirma pagar de todas formas');
    alert('⚠️ Pago confirmado.\n\nRecuerda verificar el estado con tu banco para evitar cargos duplicados.');
    this.close();
  }
}
