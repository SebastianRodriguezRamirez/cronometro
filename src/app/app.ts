import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  tiempo: number = 0;
  subscription!: Subscription;

  crearCronometro(): Observable<number> {
    return new Observable(observer => {
      let contador = 0;
      observer.next(contador);
      const intervalo = setInterval(() => {
        contador++;
        observer.next(contador);
      }, 1000);
      return () => clearInterval(intervalo);
    });
  }

  empezar() {
    if (this.subscription) this.subscription.unsubscribe();
    this.tiempo = 0;
    this.subscription = this.crearCronometro().subscribe({
      next: (valor) => this.tiempo = valor
    });
  }

  reiniciar() {
    if (this.subscription) this.subscription.unsubscribe();
    this.tiempo = 0;
  }
}
