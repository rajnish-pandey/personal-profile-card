import { Component, HostBinding, OnInit } from '@angular/core';
import { User } from './models/user.model';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
  // HostBinding toggles a CSS class on <app-root>
  @HostBinding('class.dark-theme') isDark = false;

  isLoading = true;   // Simulated async load
  showProfile = true; // Show/Hide profile card

  profile: User = {
    name: 'Rajnish Pandey',
    age: 24,
    bio: 'Angular Developer passionate about clean code and UI/UX',
    skills: ['Angular', 'TypeScript', 'SCSS', 'RxJs'],
    profileImage: 'assets/images/profile.png'
  };

  ngOnInit(): void {
    // restore theme from LocalStorage
    const saved = localStorage.getItem('darkTheme');
    this.isDark = saved === 'true';

    // simulate network delay
    setTimeout(() => {
      this.isLoading = false;
    }, 1200);
  }

  toggleDarkMode(): void {
      this.isDark = !this.isDark;
      localStorage.setItem('darkTheme', String(this.isDark));
  };

  toggleShowProfile(): void {
    this.showProfile = !this.showProfile;
  }
}
