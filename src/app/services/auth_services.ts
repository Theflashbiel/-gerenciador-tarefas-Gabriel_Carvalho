import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Auth, GoogleAuthProvider, User, authState, signInWithPopup, signOut } from '@angular/fire/auth';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { Usuario } from '../models/usuario_modelo';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);

 
  public readonly usuario = toSignal(authState(this.auth));

  public entrarComGoogle(): Promise<void> {
    return signInWithPopup(this.auth, new GoogleAuthProvider()).then((resultado) => {
      return this.salvarUsuario(resultado.user);
    });
  }
  public sair(): Promise<void> {
    return signOut(this.auth);
  }

  private salvarUsuario(user: User): Promise<void> {
    const dados: Usuario = {
      nome: user.displayName ?? '',
      email: user.email ?? '',
      tipo: 'Usuário',
    };

    return setDoc(doc(this.firestore, 'users', user.uid), dados);
  }
}