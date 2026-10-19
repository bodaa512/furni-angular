import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User, AuthResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USERS_STORAGE_KEY = 'furni_users';
  private readonly CURRENT_USER_KEY = 'furni_current_user';

  // Signals for reactive state
  currentUser = signal<User | null>(this.getStoredUser());
  isLoggedIn = signal<boolean>(!!this.getStoredUser());

  constructor(private router: Router) {
    this.initDefaultUsers();
  }

  private initDefaultUsers(): void {
    const existing = localStorage.getItem(this.USERS_STORAGE_KEY);
    if (!existing) {
      const defaultUsers: User[] = [
        {
          id: '1',
          name: 'Ahmed Mohamed',
          email: 'admin@furni.com',
          password: 'password123',
          phone: '+20 100 123 4567',
          role: 'admin',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Sara Ali',
          email: 'user@furni.com',
          password: 'password123',
          phone: '+20 111 987 6543',
          role: 'user',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(this.USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
    }
  }

  private getStoredUser(): User | null {
    try {
      const raw = localStorage.getItem(this.CURRENT_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private getAllUsers(): User[] {
    try {
      const raw = localStorage.getItem(this.USERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  login(email: string, password: string): AuthResponse {
    const users = this.getAllUsers();
    const user = users.find(
      u => u.email.toLowerCase().trim() === email.toLowerCase().trim() && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Invalid email or password. Please try again.' };
    }

    const sessionUser: User = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      avatar: user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    };

    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(sessionUser));
    this.currentUser.set(sessionUser);
    this.isLoggedIn.set(true);

    return { success: true, message: 'Login successful! Welcome back.', user: sessionUser };
  }

  register(userData: { name: string; email: string; password: string; phone?: string }): AuthResponse {
    const users = this.getAllUsers();
    const exists = users.some(u => u.email.toLowerCase().trim() === userData.email.toLowerCase().trim());

    if (exists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone: userData.phone || '',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(this.USERS_STORAGE_KEY, JSON.stringify(users));

    // Automatically log in newly registered user
    const sessionUser: User = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      avatar: newUser.avatar
    };
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(sessionUser));
    this.currentUser.set(sessionUser);
    this.isLoggedIn.set(true);

    return { success: true, message: 'Account created successfully! Welcome to Furni.', user: sessionUser };
  }

  logout(): void {
    localStorage.removeItem(this.CURRENT_USER_KEY);
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }
}
