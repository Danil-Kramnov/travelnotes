import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  title: string = 'About TravelNotes';
  description: string =
    'TravelNotes is a travel diary. Keep track of the countries, cities and places ' +
    'you have visited or plan to visit, and save notes about each one.';
  features: string[] = [
    'Register and log in securely',
    'Browse countries, cities and places',
    'Mark places as Visited or Planned',
    'Keep notes with ratings',
  ];
  stack: string[] = ['MongoDB Atlas', 'Express', 'Angular', 'Node.js'];
}