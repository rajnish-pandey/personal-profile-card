// src/app/components/profile-card/profile-card.component.ts
import { Component, Input } from '@angular/core';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-profile-card',
  templateUrl: './profile-card.component.html',
  styleUrls: ['./profile-card.component.scss']
})
export class ProfileCardComponent {
  title='personal-profile-card';
  @Input() user!: User;

  // edit mode state
  editMode = false;
  // local copy while editing (so we can cancel)
  editProfile: Partial<User> = {};

  // new skill input
  newSkill = '';

  toggleEdit(): void {
    if (!this.user) return;
    this.editMode = true;
    // shallow copy so we can cancel edits
    this.editProfile = { ...this.user, skills: [...this.user.skills] };
  }

  saveEdit(): void {
    if (!this.user) return;
    // copy edited values back into original object (maintains parent's reference)
    Object.assign(this.user, this.editProfile);
    // ensure skills array is the saved array
    if (!this.user.skills) this.user.skills = [];
    this.editMode = false;
    this.editProfile = {};
  }

  cancelEdit(): void {
    this.editMode = false;
    this.editProfile = {};
  }

  addSkill(): void {
    const s = this.newSkill.trim();
    if (!s) return;
    if (!this.user.skills) this.user.skills = [];
    this.user.skills.push(s);
    this.newSkill = '';
  }

  removeSkill(index: number): void {
    if (!this.user.skills || index < 0) return;
    this.user.skills.splice(index, 1);
  }

  trackBySkill(index: number, skill: string): string {
    // use skill text as unique id for trackBy (ok for demo)
    return skill || String(index);
  }

  sayHello(): void {
    alert(`Hello — I am ${this.user.name}!`);
  }
}
