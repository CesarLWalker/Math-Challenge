import { Injectable } from "@angular/core";
import { tick } from "@angular/core/testing";
import { map, Observable, take, timer } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class TemporizadorService {

  iniciarCuentaRegresiva(segundos: number): Observable<number> {

    return timer(0, 1000).pipe(map(tick => segundos - tick), take(segundos + 1));
  }
}
