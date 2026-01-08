import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pi-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pi-widget" [class.collapsed]="isCollapsed()">
      <div class="pi-widget__header" (click)="toggleCollapse()">
        <div class="pi-widget__title">
          <span class="pi-widget__icon">🧠</span>
          <span>Payment Intelligence</span>
        </div>
        <button class="pi-widget__toggle" type="button">
          {{ isCollapsed() ? '▼' : '▲' }}
        </button>
      </div>

      @if (!isCollapsed()) {
        <div class="pi-widget__content">
          <!-- Score Circle -->
          <div class="pi-widget__score">
            <div class="score-circle" [attr.data-level]="scoreLevel()">
              <svg viewBox="0 0 120 120" class="score-svg">
                <circle cx="60" cy="60" r="54" class="score-bg"/>
                <circle 
                  cx="60" 
                  cy="60" 
                  r="54" 
                  class="score-progress"
                  [style.stroke-dasharray]="circumference"
                  [style.stroke-dashoffset]="scoreOffset()"
                />
              </svg>
              <div class="score-value">
                <span class="score-number">{{ currentScore() }}</span>
                <span class="score-max">/100</span>
              </div>
            </div>
            <p class="score-label" [attr.data-level]="scoreLevel()">
              {{ scoreLabel() }}
            </p>
          </div>

          <!-- Breakdown -->
          <div class="pi-widget__breakdown">
            <h4>📊 Desglose:</h4>
            <ul>
              <li>
                <span>Pagos a tiempo:</span>
                <span class="value good">95% ✅</span>
              </li>
              <li>
                <span>Sin duplicados:</span>
                <span class="value excellent">100% ✅</span>
              </li>
              <li>
                <span>Optimización:</span>
                <span class="value good">82% ✅</span>
              </li>
              <li>
                <span>Uso descuentos:</span>
                <span class="value warning">75% ⚠️</span>
              </li>
            </ul>
          </div>

          <!-- Quick Tip -->
          <div class="pi-widget__tip">
            <div class="tip-icon">💡</div>
            <div class="tip-content">
              <strong>Mejora tu score:</strong>
              <p>Agrupa más pagos para obtener descuentos (+5 pts)</p>
            </div>
          </div>

          <!-- Demo Badge -->
          <div class="pi-widget__demo-badge">
            🎮 MODO DEMO
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .pi-widget {
      position: fixed;
      top: 100px;
      right: 20px;
      width: 340px;
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
      z-index: 1000;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      border: 2px solid #e0e0e0;
    }

    .pi-widget.collapsed {
      width: 280px;
    }

    .pi-widget__header {
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      border-bottom: 2px solid #f5f5f5;
      transition: background 0.2s;
      user-select: none;
    }

    .pi-widget__header:hover {
      background: #fafafa;
    }

    .pi-widget__title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      font-size: 16px;
      color: #333;
    }

    .pi-widget__icon {
      font-size: 24px;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    .pi-widget__toggle {
      background: none;
      border: none;
      font-size: 14px;
      color: #666;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 4px;
      transition: background 0.2s;
    }

    .pi-widget__toggle:hover {
      background: #e0e0e0;
    }

    .pi-widget__content {
      padding: 24px 20px;
    }

    /* Score Circle */
    .pi-widget__score {
      text-align: center;
      margin-bottom: 24px;
    }

    .score-circle {
      position: relative;
      width: 140px;
      height: 140px;
      margin: 0 auto 16px;
    }

    .score-svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    .score-bg {
      fill: none;
      stroke: #f0f0f0;
      stroke-width: 8;
    }

    .score-progress {
      fill: none;
      stroke-width: 8;
      stroke-linecap: round;
      transition: stroke-dashoffset 1s ease;
    }

    .score-circle[data-level="excellent"] .score-progress {
      stroke: #4caf50;
    }

    .score-circle[data-level="good"] .score-progress {
      stroke: #8bc34a;
    }

    .score-circle[data-level="fair"] .score-progress {
      stroke: #ffc107;
    }

    .score-circle[data-level="poor"] .score-progress {
      stroke: #ff5722;
    }

    .score-value {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      line-height: 1;
    }

    .score-number {
      font-size: 48px;
      font-weight: 700;
      color: #333;
    }

    .score-max {
      font-size: 18px;
      color: #999;
      margin-top: 4px;
    }

    .score-label {
      font-size: 18px;
      font-weight: 600;
      margin: 0;
    }

    .score-label[data-level="excellent"] {
      color: #4caf50;
    }

    .score-label[data-level="good"] {
      color: #8bc34a;
    }

    .score-label[data-level="fair"] {
      color: #ffc107;
    }

    .score-label[data-level="poor"] {
      color: #ff5722;
    }

    /* Breakdown */
    .pi-widget__breakdown {
      margin-bottom: 20px;
    }

    .pi-widget__breakdown h4 {
      font-size: 14px;
      font-weight: 600;
      color: #666;
      margin: 0 0 12px 0;
    }

    .pi-widget__breakdown ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .pi-widget__breakdown li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      margin-bottom: 6px;
      background: #f8f9fa;
      border-radius: 8px;
      font-size: 13px;
    }

    .pi-widget__breakdown li span:first-child {
      color: #666;
    }

    .pi-widget__breakdown .value {
      font-weight: 600;
    }

    .pi-widget__breakdown .value.excellent {
      color: #4caf50;
    }

    .pi-widget__breakdown .value.good {
      color: #8bc34a;
    }

    .pi-widget__breakdown .value.warning {
      color: #ff9800;
    }

    /* Tip */
    .pi-widget__tip {
      display: flex;
      gap: 12px;
      padding: 16px;
      background: linear-gradient(135deg, #0033A0 0%, #00B4E6 100%);
      border-radius: 12px;
      color: white;
      margin-bottom: 16px;
    }

    .tip-icon {
      font-size: 24px;
      flex-shrink: 0;
    }

    .tip-content strong {
      display: block;
      margin-bottom: 4px;
      font-size: 14px;
    }

    .tip-content p {
      margin: 0;
      font-size: 13px;
      opacity: 0.95;
    }

    /* Demo Badge */
    .pi-widget__demo-badge {
      text-align: center;
      padding: 8px;
      background: #6B7280;
      color: white;
      font-weight: 600;
      font-size: 11px;
      border-radius: 8px;
      letter-spacing: 1px;
      opacity: 0.8;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .pi-widget {
        right: 10px;
        width: 320px;
      }

      .pi-widget.collapsed {
        width: 260px;
      }
    }
  `]
})
export class PIWidgetComponent {
  public isCollapsed = signal(false);
  public currentScore = signal(87);
  public circumference = 2 * Math.PI * 54; // radius = 54

  public scoreLevel = () => {
    const score = this.currentScore();
    if (score >= 90) return 'excellent';
    if (score >= 75) return 'good';
    if (score >= 60) return 'fair';
    return 'poor';
  };

  public scoreLabel = () => {
    const level = this.scoreLevel();
    const labels: Record<string, string> = {
      excellent: 'Excelente 💚',
      good: 'Bueno 🟢',
      fair: 'Regular 🟡',
      poor: 'Necesita Atención 🔴'
    };
    return labels[level];
  };

  public scoreOffset = () => {
    const score = this.currentScore();
    return this.circumference - (score / 100) * this.circumference;
  };

  public toggleCollapse(): void {
    this.isCollapsed.update(v => !v);
  }
}
