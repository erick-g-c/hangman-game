

let words: string[] = [
'COMPUTADORA',
'VEHICULO',
'TELEFONO',
'GATO',
'PERRO',
'GUAYABA',
'MANGO',
'PROGRAMACION',
'TAMAL',
'CHILAQUILES',
'LEAGUEOFLEGUENDS',
'TERMO',
'LAPIZ',
'TELEVISION',
'PERFUME',
'MUJER',
'HOMBRE',
'PELICULA'
];

export function getRandomWord( ) {

const randomIndex = Math.floor(Math.random() * words.length );


    return words [randomIndex];
}