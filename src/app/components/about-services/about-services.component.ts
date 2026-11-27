import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-services.component.html',
  styleUrl: './about-services.component.scss'
})
export class AboutServicesComponent {
services = [
    {
      icon: '🤝',
      title: 'Ongoing Support',
      description: 'Healing is a journey. Regular follow-up consultations help us monitor progress and make appropriate adjustments to your personalized treatment plan whenever needed.'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Family Healthcare',
      description: 'We provide homoeopathic consultations for people of all age groups, including children, adults, and senior citizens, with individualized care for each patient.'
    },
    {
      icon: '🩺',
      title: 'Individualized Consultations',
      description: 'Every consultation is thorough and focused on understanding your complete health picture rather than only addressing individual symptoms. This helps us develop a personalized homoeopathic treatment plan tailored to your needs.'
    },
    {
      icon: '👨‍⚕️',
      title: 'Experienced Medical Care',
      description: 'Led by a qualified homoeopathic physician, Homoeodynamics follows a patient-centred approach based on detailed case-taking, clinical assessment, and continuous follow-up.'
    },
    {
      icon: '✚',
      title: 'Ethical & Transparent Practice',
      description: 'We believe in honest communication, realistic expectations, and informed decision-making. Patients receive clear guidance regarding treatment, follow-up, and when referral or emergency medical care may be appropriate.'
    },
    {
      icon: '💚',
      title: 'Our Commitment',
      description: 'At Homoeodynamics, our goal is to partner with you in achieving better health through evidence-informed, ethical, and compassionate homoeopathic care. We value trust, respect, and long-term relationships with every patient who walks through our doors.'
    },
     {
      icon: '🤝',
      title: 'Holistic Approach',
      description: 'We consider physical, emotional, mental, lifestyle, and environmental factors while planning treatment, promoting overall wellness alongside disease management.'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Comfortable Clinical Environment',
      description: 'Our clinic offers a welcoming atmosphere where patients can openly discuss their health concerns with confidence and privacy.'
    },
    {
      icon: '🩺',
      title: 'Individualized Consultations',
      description: 'Every consultation is thorough and focused on understanding your complete health picture rather than only addressing individual symptoms. This helps us develop a personalized homoeopathic treatment plan tailored to your needs.'
    }
  ];
}
