import { Component, OnInit } from '@angular/core';
import { Auth, signOut, onAuthStateChanged, User } from '@angular/fire/auth';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
declare var bootstrap: any;

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {
  userData: {
    name?: string;
    age?: string;
    gender?: string;
    email?: string;
    phone?: string;
  } = {};

  isEditing = false;
  uid: string = '';

  constructor(
    private afAuth: Auth,
    private firestore: Firestore,
    private router: Router
  ) {}

  ngOnInit(): void {
    onAuthStateChanged(this.afAuth, async (user: User | null) => {
      if (user) {
        this.uid = user.uid;
           // ✅ Get email and phone from Auth object
        this.userData.email = user.email || '';
        this.userData.phone = user.phoneNumber || '';
        const userDocRef = doc(this.firestore, `users/${this.uid}`);
        const userSnap = await getDoc(userDocRef);
       if (userSnap.exists()) {
          const profileData = userSnap.data();
          this.userData = {
            ...this.userData,  // retain email & phone
            ...profileData     // overwrite name, age, gender from Firestore
          };
        }
      } else {
        this.router.navigate(['/auth']);
      }
    });
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
  }

  async saveProfile() {
    if (!this.uid) return;

    try {
      const userDocRef = doc(this.firestore, `users/${this.uid}`);
      await setDoc(userDocRef, this.userData, { merge: true }); // ✅ merge updates only specific fields
      this.isEditing = false;
      alert('Profile updated!');
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Something went wrong while saving your profile.');
    }
  }

  logout(): void {
    signOut(this.afAuth).then(() => this.router.navigate(['/auth']));
  }

  navigateToAddExpense(): void {
    const modalTrigger = document.getElementById('addExpenseModal');
    if (modalTrigger) new bootstrap.Modal(modalTrigger).show();
  }

  navigateHome(): void {
    this.router.navigate(['/home']);
  }
}
