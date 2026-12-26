import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  Auth, GoogleAuthProvider, User, authState, createUserWithEmailAndPassword,
  sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup,
  signOut, updateProfile,
} from '@angular/fire/auth';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { map } from 'rxjs';
import { Usuario } from '../models/usuario_modelo';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);

  // só conta como logado quem já verificou o e-mail
  public readonly usuario = toSignal(
    authState(this.auth).pipe(map(user => user?.emailVerified ? user : null)),
  );

  constructor() {
    this.auth.languageCode = 'pt-BR';
  }

  public entrarComGoogle(): Promise<void> {
    return signInWithPopup(this.auth, new GoogleAuthProvider()).then((resultado) => {
      return this.salvarUsuario(resultado.user);
    });
  }

  public entrarComEmail(email: string, senha: string): Promise<void> {
    return signInWithEmailAndPassword(this.auth, email, senha).then((resultado) => {
      if (resultado.user.emailVerified) return;

      return sendEmailVerification(resultado.user).finally(() => this.sair()).then(() => {
        throw { code: 'auth/email-not-verified' };
      });
    });
  }

  public cadastrar(nome: string, email: string, senha: string): Promise<void> {
    return createUserWithEmailAndPassword(this.auth, email, senha).then((resultado) => {
      const user = resultado.user;

      return updateProfile(user, { displayName: nome })
        .then(() => this.salvarUsuario(user))
        .then(() => sendEmailVerification(user))
        .then(() => this.sair());
    });
  }

  public recuperarSenha(email: string): Promise<void> {
    return sendPasswordResetEmail(this.auth, email);
  }

  public sair(): Promise<void> {
    return signOut(this.auth);
  }

  public mensagemDeErro(codigo: string): string {
    switch (codigo) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'E-mail ou senha incorretos.';
      case 'auth/email-not-verified':
        return 'Verifique o seu e-mail antes de entrar. Mandamos um novo link (olhe o spam).';
      case 'auth/email-already-in-use':
        return 'Este e-mail já tem uma conta.';
      case 'auth/invalid-email':
        return 'Digite um e-mail válido.';
      case 'auth/weak-password':
        return 'A senha é muito fraca. Tente outra.';
      case 'auth/too-many-requests':
        return 'Muitas tentativas. Espere um pouco e tente de novo.';
      case 'auth/network-request-failed':
        return 'Sem conexão com a internet.';
      default:
        return 'Algo deu errado. Tente de novo.';
    }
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