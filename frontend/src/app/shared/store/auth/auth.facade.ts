import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadCurrentUser, updateCurrentUser } from './auth.actions';
import { selectAuthLoading, selectCurrentUser } from './auth.selectors';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private readonly store = inject(Store);

  readonly currentUser$ = this.store.select(selectCurrentUser);
  readonly loading$ = this.store.select(selectAuthLoading);

  init(): void {
    this.store.dispatch(loadCurrentUser());
  }

  updateUser(user: User): void {
    this.store.dispatch(updateCurrentUser({ user }));
  }
}
