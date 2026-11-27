import { Component } from '@angular/core';
import { AboutHomeComponent } from '../../components/about-home/about-home.component';
import { ExclusiveComponent } from '../../components/exclusive/exclusive.component';
import { AboutServicesComponent } from '../../components/about-services/about-services.component';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [AboutHomeComponent,ExclusiveComponent,AboutServicesComponent],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss'
})
export class AboutUsComponent {

}
