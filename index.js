// Importamos los módulos necesarios de Node.js
const fs = require('fs');
const readline = require('readline');
const { stdin: input, stdout: output } = require('process');

// Creamos una interfaz de readline que nos permite hacer preguntas
// y leer las respuestas del usuario.
const rl = readline.createInterface({ input, output });

// Creamos una función asíncrona para hacer una pregunta y esperar una respuesta.
// Esta función es útil porque nos permite usar 'await', haciendo el código más legible.
const leerCampo = (texto) => {
  return new Promise((resolve) => {
    rl.question(`${texto}: `, (respuesta) => {
      resolve(respuesta);
    });
  });
}

const leerArchivo = async () => {
  let archivo = await leerCampo('Introduce el nombre del archivo');
  console.log(`Leyendo el archivo: ${archivo}`);
  try {
    const contenido = fs.readFileSync(archivo, 'utf8');
    console.log(`Contenido del archivo: `);
    console.log(contenido);
  } catch (error) {
    console.error(`\x1b[31mError al leer el archivo: ${error.message}\x1b[0m`);
  }
};

const imprimirMenu = () =>{
    console.log('\nMenu:');
    console.log('1. Leer archivo.inv e imprimir su contenido');
    console.log('2. Salir')
}

const ejecutarOpcion = async (opcion) => {
    switch (opcion) {
        case '1':
            await leerArchivo();
            main();
            break;
        case '2':
            console.log('Saliendo...');
            rl.close();
            break;
        default:
            console.log('Opcion no valida');
            main();
            break;
    }
}

// Usamos 'async' para poder utilizar 'await' dentro de ella.
const main = () => {
    imprimirMenu();
    rl.question('Seleccione una opcion: ', ejecutarOpcion);
}

main();