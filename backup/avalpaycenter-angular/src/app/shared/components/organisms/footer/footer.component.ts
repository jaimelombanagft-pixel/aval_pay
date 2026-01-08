/* Footer Component - Organism */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer__content">
          <!-- Left: Vigilado Logo -->
          <div class="footer__vigilado">
            <img src="/assets/images/vigilado.png" alt="Vigilado Superintendencia Financiera" class="footer__vigilado-logo" />
          </div>

          <!-- Center: Bank Logos -->
          <div class="footer__banks">
            <div class="footer__banks-row">
              <div class="footer__bank-card">
                <img src="/assets/images/avvillas.png" alt="AV Villas" class="footer__bank-logo" />
              </div>
              <div class="footer__bank-card">
                <img src="/assets/images/bancobogota.png" alt="Banco de Bogotá" class="footer__bank-logo" />
              </div>
              <div class="footer__bank-card">
                <img src="/assets/images/bancooccidente.png" alt="Banco de Occidente" class="footer__bank-logo" />
              </div>
              <div class="footer__bank-card">
                <img src="/assets/images/bancopopular.png" alt="Banco Popular" class="footer__bank-logo" />
              </div>
              <img src="/assets/images/grupo_aval.png" alt="Grupo Aval" class="footer__aval-logo" />
              <img src="/assets/images/norton.png" alt="Norton Secured" class="footer__norton-logo" />
            </div>
            
            <!-- First row: Contact information -->
            <div class="footer__info-row">
              <span class="footer__info-text">Línea nacional: 018000512825</span>
              <span class="footer__info-text">Línea Bogotá: (601)7432626</span>
              <span class="footer__info-text">avalpaycenter&#64;ventasyservicios.com.co</span>
            </div>
            
            <!-- Second row: Terms and security -->
            <div class="footer__info-row">
              <a href="/terminos-condiciones" class="footer__info-link">Consulta términos y condiciones de uso</a>
              <a href="/recomendaciones-seguridad" class="footer__info-link">Recomendaciones de seguridad</a>
            </div>
          </div>

          <!-- Right: Empty space for balance -->
          <div class="footer__spacer"></div>
        </div>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {}
