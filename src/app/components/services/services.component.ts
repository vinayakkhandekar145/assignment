import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      name: 'Hair Disorders',
      image: '../../../../../assets/Icons/Hair Disorder.png'
    },
    {
      name: 'Migraine Disorder',
      image: '../../../../../assets/Icons/Migraine Green.png'
    },
    {
      name: 'Thyroid Disorders',
      image: '../../../../../assets/Icons/Thyroid gren.png'
    },
    {
      name: 'Skin Disorders',
      image: '../../../../../assets/Icons/Skin Disorder Green.png'
    },
    {
      name: 'Eye Disorders',
      image: '../../../../../assets/Icons/Eye Disorder Green.png'
    },
    {
      name: 'Dental Disorders',
      image: '../../../../../assets/Icons/Dental Disorder Gren.png'
    },
    {
      name: 'Rspiratory Disorders',
      image: '../../../../../assets/Icons/Rspiratory Disorder Gren.png'
    },
    {
      name: 'Gastro disorders',
      image: '../../../../../assets/Icons/Gastro disorder green.png'
    },
    {
      name: 'Endocrine disorders',
      image: '../../../../../assets/Icons/Endocrine green.png'
    }
  ];

}
