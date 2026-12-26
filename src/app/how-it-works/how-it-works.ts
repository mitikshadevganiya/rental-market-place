import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface RentalStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.css',
})
export class HowItWorksComponent {
  readonly steps: RentalStep[] = [
    {
      number: '01',
      icon: '✦',
      title: 'Choose & Reserve',
      description:
        'Pick verified gear, furniture, or occasion pieces by city and rental dates with transparent daily pricing.',
    },
    {
      number: '02',
      icon: '◈',
      title: 'Verified Handover',
      description:
        'Meet a vetted host or schedule doorstep delivery with condition checklists and refundable deposit protection.',
    },
    {
      number: '03',
      icon: '❖',
      title: 'Return Effortlessly',
      description:
        'Wrap up your trip, shoot, or event and hand the item back—no storage clutter or resale hassle.',
    },
  ];
}
