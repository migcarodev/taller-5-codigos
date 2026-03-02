const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let totalLibrosDevueltos = 0;
let totalLibrosConRetraso = 0;
let totalLibrosPuntuales = 0;
let multasRecaudadasTotales = 0;

function pregunta(texto) {
    return new Promise(resolve => rl.question(texto, resolve));
}

async function ejecutarBiblioteca() {
    let cantidadUsuarios = parseInt(await pregunta("¿Cuántos usuarios van a realizar devoluciones hoy? "));

    for (let u = 1; u <= cantidadUsuarios; u++) {
        console.log(`\n--- USUARIO ${u} ---`);
        let nombreUsuario = await pregunta("Nombre del usuario: ");
        let cantidadLibros = parseInt(await pregunta("Cantidad de libros a devolver (máx 3): "));
        
        while (cantidadLibros > 3 || cantidadLibros < 0) {
            cantidadLibros = parseInt(await pregunta("Cantidad inválida. Ingrese máx 3 libros: "));
        }

        let multaUsuarioTotal = 0;

        for (let l = 1; l <= cantidadLibros; l++) {
            let diasPrestamo = parseInt(await pregunta(`Días de préstamo del libro ${l}: `));
            
            let diasRetraso = 0;
            let multaLibro = 0;
            
            if (diasPrestamo > 7) {
                diasRetraso = diasPrestamo - 7;
                multaLibro = diasRetraso * 1500;
                
                if (diasRetraso > 15) {
                    multaLibro += 10000;
                }
                totalLibrosConRetraso++;
            } else {
                totalLibrosPuntuales++;
            }

            multaUsuarioTotal += multaLibro;
            totalLibrosDevueltos++;
            
            let estadoLibro = (diasRetraso > 0) ? "CON RETRASO" : "PUNTUAL";
            console.log(`Libro ${l}: ${diasRetraso} días de retraso - Multa: $${multaLibro.toLocaleString()} (${estadoLibro})`);
        }
        
        console.log(`Total multa para ${nombreUsuario}: $${multaUsuarioTotal.toLocaleString()}`);
        multasRecaudadasTotales += multaUsuarioTotal;
    }

    console.log("\n" + "=".repeat(35));
    console.log("=== RESUMEN BIBLIOTECH ===");
    console.log(`Usuarios atendidos: ${cantidadUsuarios}`);
    console.log(`Total libros devueltos: ${totalLibrosDevueltos}`);
    console.log(`Libros puntuales: ${totalLibrosPuntuales}`);
    console.log(`Libros con retraso: ${totalLibrosConRetraso}`);
    console.log(`MULTAS RECAUDADAS: $${multasRecaudadasTotales.toLocaleString()}`);
    console.log("=".repeat(35));

    rl.close();
}

ejecutarBiblioteca();