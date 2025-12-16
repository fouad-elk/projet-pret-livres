import { Injectable, inject, signal, computed, effect } from '@angular/core';
import { Observable, map, tap, catchError, of } from 'rxjs';
import { ApiService } from '../../../../shared/api/service/api.service';
import { ApiURI } from '../../../../shared/routes/enum';

export interface Member {
  id: string;
  nom: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private api = inject(ApiService);
  
  currentMember = signal<Member | null>(null);
  members = signal<Member[]>([]);

  // Computed signals
  membersCount = computed(() => this.members().length);
  hasMemberSelected = computed(() => this.currentMember() !== null);
  memberEmails = computed(() => this.members().map(m => m.email));

  // Effect pour logger les changements
  private memberChangeLogger = effect(() => {
    console.log('📊 Membres mis à jour:', {
      total: this.membersCount(),
      selected: this.hasMemberSelected()
    });
  });

  list(): Observable<Member[]> {
    return this.api.get(ApiURI.MEMBER_LIST).pipe(
      map(response => {
        if (response.result && response.data) {
          const members = response.data.data || response.data || [];
          return members;
        }
        return [];
      }),
      tap(members => {
        this.members.set(members);
      }),
      catchError(error => {
        console.error('Erreur lors du chargement:', error);
        return of([]);
      })
    );
  }

  getMemberById(id: string): Observable<Member | null> {
    return this.api.get(`${ApiURI.MEMBER_DETAIL}/${id}`).pipe(
      map(response => {
        if (response.result && response.data) {
          return response.data.data || response.data;
        }
        return null;
      }),
      tap(member => {
        this.currentMember.set(member);
      })
    );
  }

  create(member: Omit<Member, 'id'>): Observable<Member | null> {
    return this.api.post(ApiURI.MEMBER_CREATE, member).pipe(
      map(response => response.result ? (response.data.data || response.data) : null)
    );
  }

  update(id: string, member: Partial<Member>): Observable<Member | null> {
    return this.api.patch(`${ApiURI.MEMBER_UPDATE}/${id}`, member).pipe(
      map(response => response.result ? (response.data.data || response.data) : null)
    );
  }

  delete(id: string): Observable<boolean> {
    return this.api.delete(`${ApiURI.MEMBER_DELETE}/${id}`).pipe(
      map(response => response.result)
    );
  }
}