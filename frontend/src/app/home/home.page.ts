import { Component, inject, OnDestroy, OnInit,  ChangeDetectorRef } from '@angular/core';
import { Operacion } from '../models/operacion.model';
import { OperacionService } from '../services/operacion.service';
import { TemporizadorService } from '../services/temporizador.service';
import { Subscription, timer } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, OnDestroy {

  // Inyección moderna de dependencias
  private operacionService = inject(OperacionService);
  private temporizadorService = inject(TemporizadorService);
  private cdr = inject(ChangeDetectorRef);

  private suscripcion?: Subscription;
  private suscripcionRespuesta?: Subscription;

  operacion!: Operacion;
  tiempoRestante = 30;
  tiempoRespuesta = 5;
  mostrarRespuesta = false;
  juegoIniciado = false;
  juegoPausado = false;

  constructor() {}

  ngOnInit(): void {
    // El juego espera a que el usuario presione Iniciar.
    console.log('El juego espera a que el usuario presione Iniciar.');
  }

  iniciarJuego(): void {
    this.juegoIniciado = true;
    this.juegoPausado = false;

    if (!this.operacion) {
      this.iniciarCiclo();
    } else {
      this.continuarTemporizador();
    }
  }

  pausarJuego(): void {
    this.juegoPausado = true;
    this.suscripcion?.unsubscribe();
    this.suscripcionRespuesta?.unsubscribe();
    this.cdr.detectChanges();
  }

  continuarTemporizador(): void {
    this.juegoPausado = false;

    if (this.mostrarRespuesta) {
      this.iniciarTemporizadorRespuesta();
    } else {
      this.iniciarTemporizadorOperacion();
    }

    this.cdr.detectChanges();
  }

  iniciarCiclo(): void {
    this.operacion = this.operacionService.generarOperacion();

    this.tiempoRestante = 30;
    this.tiempoRespuesta = 5;
    this.mostrarRespuesta = false;

    this.iniciarTemporizadorOperacion();
  }

  iniciarTemporizadorOperacion(): void {
    this.suscripcion?.unsubscribe();

    this.suscripcion = this.temporizadorService
      .iniciarCuentaRegresiva(this.tiempoRestante)
      .subscribe({
        next: (tiempo) => {
          this.tiempoRestante = tiempo;
          this.cdr.detectChanges();
        },
        complete: () => {
          this.mostrarRespuesta = true;
          this.tiempoRespuesta = 5;

          this.cdr.detectChanges();

          this.iniciarTemporizadorRespuesta();
        }
      });
  }

  iniciarTemporizadorRespuesta(): void {
    this.suscripcionRespuesta?.unsubscribe();

    this.suscripcionRespuesta = this.temporizadorService
      .iniciarCuentaRegresiva(this.tiempoRespuesta)
      .subscribe({
        next: (tiempo) => {
          this.tiempoRespuesta = tiempo;
          this.cdr.detectChanges();
        },
        complete: () => {
          this.iniciarCiclo();
          this.cdr.detectChanges();
        }
      });
  }

  get tiempoFormateado(): string {
    return `00:${this.tiempoRestante.toString().padStart(2, '0')}`;
  }

  get tiempoRespuestaFormateado(): string {
    return `00:${this.tiempoRespuesta.toString().padStart(2, '0')}`;
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
    this.suscripcionRespuesta?.unsubscribe();
  }

}
