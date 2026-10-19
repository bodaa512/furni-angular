import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  teamMembers = [
    {
      name: 'Lawson Arnold',
      role: 'CEO, Founder, Atty.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      bio: 'Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.'
    },
    {
      name: 'Jeremy Walker',
      role: 'Head of Architecture & Design',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      bio: 'Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.'
    },
    {
      name: 'Patrik White',
      role: 'Master Craftsman & Materials',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.'
    },
    {
      name: 'Kathryn Ryan',
      role: 'Lead Interior Stylist',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: 'Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.'
    }
  ];
}
