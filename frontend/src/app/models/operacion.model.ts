export interface Operacion {

    expresion: string;
    resultado: number;
    tipo: 'SUMA' | 'RESTA' | 'MULTIPLICACION' | 'DIVISION' | 'COMBINADA';
}

