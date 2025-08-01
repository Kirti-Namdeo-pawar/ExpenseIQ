import { Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
@Injectable({
  providedIn: 'root'
})


/*
Uses Firebase Auth methods to:

Create new users

Sign in existing users

Save extra data in Firestore (mobile in this case)
*/
export class Authenticate {
  constructor(private auth: Auth, private firestore: Firestore) {}

  async signup(email: string, password: string, mobile: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
      const uid = userCredential.user.uid;

      // Save extra user info in Firestore
      const userDocRef = doc(this.firestore, `users/${uid}`);
      await setDoc(userDocRef, {
        email,
        mobile,
        createdAt: new Date()
      });

      alert('Signup successful!');
    } catch (error) {
      alert('Signup failed: ' + (error as any).message);
    }
  }

  async login(email: string, password: string) {
    try {
      await signInWithEmailAndPassword(this.auth, email, password);
      alert('Login successful!');
    } catch (error) {
      alert('Login failed: ' + (error as any).message);
    }
  }
}
/* 
✅ Key Points:
Function	Purpose
createUserWithEmailAndPassword()	Firebase function to sign up a new user
signInWithEmailAndPassword()	Firebase function to log in
setDoc()	Saves extra user info in Firestore (mobile)
doc(this.firestore, 'users/uid')	Path in Firestore to store per-user data
*/
