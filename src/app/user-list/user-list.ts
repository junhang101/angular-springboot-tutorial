import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  signal,
  ElementRef,
  ViewChild,
} from '@angular/core';

import {
  LucideRefreshCw,
  LucidePlus,
  LucideUsers,
  LucideCircleCheck,
  LucideCircleAlert,
} from '@lucide/angular';

import { UserService } from '../user.service';
import { User } from '../models/user';
import { AddUser } from '../add-user/add-user';

@Component({
  imports: [
    AddUser,
    LucideRefreshCw,
    LucidePlus,
    LucideUsers,
    LucideCircleCheck,
    LucideCircleAlert,
  ],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList implements OnInit, AfterViewInit, OnDestroy {
  users = signal<User[]>([]);
  loading = signal<boolean>(false);
  errorMessage = signal<string>('');
  showAddUser = signal<boolean>(false);
  successMessage = signal<string>('');

  @ViewChild('pageTop') pageTop!: ElementRef;
  @ViewChild('addUserButton') addUserButton!: ElementRef;

  private observer?: IntersectionObserver;

  showFloatingButton = signal<boolean>(false);

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.refreshUsers();
  }

  refreshUsers(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);

        console.log('Users received:', data);
        console.log('Number of users:', data.length);
      },
      error: (error) => {
        console.error('Error fetching users:', error);
        this.errorMessage.set('Unable to load users. Please try again.');
        this.loading.set(false);
      },
    });
  }

  openAddUser(): void {
    this.showAddUser.set(true);
  }

  closeAddUser(): void {
    this.showAddUser.set(false);
    this.scrollToTop();
  }

  onUserAdded(): void {
    this.closeAddUser();
    this.successMessage.set('User registered successfully!');
    this.refreshUsers();
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(([entry]) => {
      this.showFloatingButton.set(!entry.isIntersecting);
    });

    this.observer.observe(this.addUserButton.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
