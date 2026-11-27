import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { QuoteComponent } from '../../components/quote/quote.component';
import { BaseComponent } from '../../components/base/base.component';
import { ServicesComponent } from '../../components/services/services.component';
import { QualityComponent } from '../../components/quality/quality.component';
import { AboutSectionComponent } from '../../components/about-section/about-section.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    QuoteComponent,
    BaseComponent,
  ServicesComponent,
QualityComponent,
AboutSectionComponent,FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
