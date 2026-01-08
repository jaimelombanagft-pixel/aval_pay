import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pi-recommendation-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="recommendation-banner">
      <div class="banner-icon">💡</div>
      <div class="banner-content">
        <h3 class="banner-title">OPTIMIZACIÓN INTELIGENTE DE PAGOS</h3>
        <p class="banner-subtitle">
          🎯 Tienes 3 pagos pendientes por <strong>$4,200,000</strong>
        </p>
        
        <div class="strategy-section">
          <h4>Hemos creado una estrategia óptima para ti:</h4>
          
          <!-- Pago 1 - Urgente -->
          <div class="payment-card urgent">
            <div class="card-header">
              <span class="priority-badge urgent">🔴 URGENTE - HOY (29 Dic)</span>
            </div>
            <div class="card-body">
              <div class="payment-info">
                <img src="/assets/images/bancobogota.png" alt="Banco de Bogotá" class="bank-logo">
                <div class="payment-details">
                  <strong>Banco de Bogotá - Tarjeta Crédito</strong>
                  <p class="payment-amount">💰 $850,000</p>
                </div>
              </div>
              <div class="payment-meta">
                <div class="meta-item">
                  <span>⏰ Vence:</span>
                  <span class="value">Mañana (30 Dic)</span>
                </div>
                <div class="meta-item highlight">
                  <span>💸 Ahorra:</span>
                  <span class="value">$42,000 en intereses</span>
                </div>
                <div class="meta-item">
                  <span>📊 Prioridad:</span>
                  <span class="value urgent">🔴 MÁXIMA</span>
                </div>
              </div>
              <button class="btn-pay" type="button">Pagar Ahora</button>
            </div>
          </div>

          <!-- Pago 2 - Próximo -->
          <div class="payment-card medium">
            <div class="card-header">
              <span class="priority-badge medium">🟡 PRÓXIMO - 31 Dic (En 2 días)</span>
            </div>
            <div class="card-body">
              <div class="payment-info">
                <img src="/assets/images/avvillas.png" alt="Av Villas" class="bank-logo">
                <div class="payment-details">
                  <strong>Av Villas - Crédito Hipotecario</strong>
                  <p class="payment-amount">💰 $1,250,000</p>
                </div>
              </div>
              <div class="payment-meta">
                <div class="meta-item">
                  <span>📅 Fecha sugerida:</span>
                  <span class="value">31 Dic (después de tu salario)</span>
                </div>
                <div class="meta-item">
                  <span>💡 Beneficio:</span>
                  <span class="value">Pagas con dinero disponible</span>
                </div>
              </div>
              <button class="btn-schedule" type="button">Programar</button>
            </div>
          </div>

          <!-- Pago 3 - Flexible -->
          <div class="payment-card low">
            <div class="card-header">
              <span class="priority-badge low">🟢 FLEXIBLE - 02 Ene (En 7 días)</span>
            </div>
            <div class="card-body">
              <div class="payment-info">
                <img src="/assets/images/bancooccidente.png" alt="Banco de Occidente" class="bank-logo">
                <div class="payment-details">
                  <strong>Banco de Occidente - Crédito Vehicular</strong>
                  <p class="payment-amount">💰 $2,100,000</p>
                </div>
              </div>
              <div class="payment-meta">
                <div class="meta-item">
                  <span>📅 Vence:</span>
                  <span class="value">05 Ene (Sin urgencia)</span>
                </div>
                <div class="meta-item">
                  <span>💡 Beneficio:</span>
                  <span class="value">3 días de margen</span>
                </div>
              </div>
              <button class="btn-details" type="button">Ver Detalles</button>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div class="summary-box">
          <div class="summary-item">
            <span class="summary-icon">💰</span>
            <div>
              <strong>Ahorros potenciales:</strong>
              <p>$42,000 en intereses evitados</p>
            </div>
          </div>
          <div class="summary-item">
            <span class="summary-icon">📊</span>
            <div>
              <strong>Impacto en tu Score:</strong>
              <p>+8 puntos (87 → 95) 🟢</p>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          <button class="btn-action primary" type="button">
            ✅ Seguir Estrategia
          </button>
          <button class="btn-action secondary" type="button">
            ✏️ Personalizar
          </button>
          <button class="btn-action tertiary" type="button">
            ❌ Ignorar
          </button>
        </div>
      </div>

      <!-- Demo Badge -->
      <div class="demo-badge">🎮 MODO DEMO</div>
    </div>
  `,
  styles: [`
    .recommendation-banner {
      margin: 24px auto;
      max-width: 1200px;
      background: white;
      border-radius: 20px;
      padding: 32px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      position: relative;
      overflow: hidden;
      border: 1px solid #e0e0e0;
    }

    .banner-icon {
      font-size: 48px;
      text-align: center;
      margin-bottom: 16px;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    .banner-content {
      position: relative;
      z-index: 1;
    }

    .banner-title {
      color: #0033A0;
      text-align: center;
      margin: 0 0 12px 0;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .banner-subtitle {
      color: #333;
      text-align: center;
      margin: 0 0 32px 0;
      font-size: 18px;
    }

    .strategy-section h4 {
      color: #333;
      margin: 0 0 20px 0;
      font-size: 18px;
      font-weight: 600;
    }

    .payment-card {
      background: white;
      border-radius: 16px;
      margin-bottom: 16px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      transition: transform 0.2s;
    }

    .payment-card:hover {
      transform: translateX(4px);
    }

    .card-header {
      padding: 12px 20px;
      background: white;
      border-bottom: 2px solid #f0f0f0;
    }

    .priority-badge {
      background: white;
      padding: 6px 14px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      display: inline-block;
    }

    .priority-badge.urgent {
      color: #E31E24;
    }

    .priority-badge.medium {
      color: #FFB500;
    }

    .priority-badge.low {
      color: #00A651;
    }

    .card-body {
      padding: 20px;
    }

    .payment-info {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
    }

    .bank-logo {
      width: 50px;
      height: 50px;
      object-fit: contain;
      border-radius: 8px;
    }

    .payment-details strong {
      display: block;
      font-size: 16px;
      color: #333;
      margin-bottom: 4px;
    }

    .payment-amount {
      font-size: 20px;
      font-weight: 700;
      color: #0033A0;
      margin: 0;
    }

    .payment-meta {
      background: #f8f9fa;
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 16px;
    }

    .meta-item {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      font-size: 14px;
    }

    .meta-item span:first-child {
      color: #666;
    }

    .meta-item .value {
      font-weight: 600;
      color: #333;
    }

    .meta-item.highlight {
      background: #fff9e6;
      padding: 8px 12px;
      border-radius: 8px;
      margin: 8px 0;
    }

    .meta-item.highlight .value {
      color: #FF6B00;
    }

    .btn-pay, .btn-schedule, .btn-details {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
      background: #0033A0;
      color: white;
    }

    .btn-pay:hover, .btn-schedule:hover, .btn-details:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 51, 160, 0.3);
      background: #002173;
    }

    .summary-box {
      background: rgba(255,255,255,0.95);
      border-radius: 16px;
      padding: 24px;
      margin: 24px 0;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
    }

    .summary-item {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .summary-icon {
      font-size: 32px;
    }

    .summary-item strong {
      display: block;
      color: #333;
      margin-bottom: 4px;
      font-size: 15px;
    }

    .summary-item p {
      margin: 0;
      color: #666;
      font-size: 14px;
    }

    .action-buttons {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .btn-action {
      padding: 14px 32px;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      font-size: 15px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-action.primary {
      background: #0033A0;
      color: white;
      box-shadow: 0 4px 12px rgba(0, 51, 160, 0.3);
    }

    .btn-action.secondary {
      background: white;
      color: #0033A0;
      border: 2px solid #0033A0;
    }

    .btn-action.tertiary {
      background: transparent;
      color: #666;
      border: 2px solid #ccc;
    }

    .btn-action:hover {
      transform: translateY(-2px);
    }

    .demo-badge {
      position: absolute;
      top: 20px;
      right: 20px;
      background: #6B7280;
      color: white;
      padding: 8px 16px;
      border-radius: 20px;
      font-weight: 600;
      font-size: 12px;
      letter-spacing: 1px;
      opacity: 0.8;
      z-index: 2;
    }

    @media (max-width: 768px) {
      .recommendation-banner {
        padding: 20px;
      }

      .banner-title {
        font-size: 18px;
      }

      .banner-subtitle {
        font-size: 14px;
      }

      .action-buttons {
        flex-direction: column;
      }

      .btn-action {
        width: 100%;
      }
    }
  `]
})
export class PIRecommendationBannerComponent {}
