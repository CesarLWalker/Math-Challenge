import { Injectable } from "@angular/core";
import { Operacion } from "../models/operacion.model";

@Injectable({
  providedIn: 'root'
})
export class OperacionService {

  generarOperacion(): Operacion {

    const a = this.numeroAleatorio(2, 12);
    const b = this.numeroAleatorio(2, 12);
    const c = this.numeroAleatorio(2, 12);
    const d = this.numeroAleatorio(2, 12);

    const ejercicios = [
      {
        expresion: `${a} + ${b} × ${c}`,
        resultado: a + b * c
      },
      {
        expresion: `(${a} + ${b}) × ${c}`,
        resultado: (a + b) * c
      },
      {
        expresion: `${a} × ${b} - ${c}`,
        resultado: a * b - c
      },
      {
        expresion: `${a} + (${b} - ${c})`,
        resultado: a + (b - c)
      },
      {
        expresion: `(${a} + ${b}) × ${c} - ${d}`,
        resultado: (a + b) * c - d
      },
      {
        expresion: `${a} × ${b} ÷ ${a} + ${c}`,
        resultado: (a * b) / a + c
      }
    ];

    const indice = Math.floor(Math.random() * ejercicios.length);
    const ejercicio = ejercicios[indice];

    return {
      expresion: ejercicio.expresion,
      resultado: ejercicio.resultado,
      tipo: 'COMBINADA'
    };
  }

  private numeroAleatorio(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
