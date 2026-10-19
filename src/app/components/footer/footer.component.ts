import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  subscriberName = '';
  subscriberEmail = '';
  subscribed = false;

  onSubscribe(): void {
    if (this.subscriberEmail) {
      this.subscribed = true;
      this.subscriberName = '';
      this.subscriberEmail = '';
      setTimeout(() => {
        this.subscribed = false;
      }, 5000);
    }
  }
}
