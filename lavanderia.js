const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const pregunta = (texto) => new Promise((resolve) => rl.question(texto, resolve));

async function ejecutarLavanderia() {

    let cant = await pregunta("¿Cuántos clientes va a registrar en el día? ");
    let cantidadclientes = parseInt(cant);
    
    let acumuladoringresos = 0;
    let contadordescuentos = 0;
    for (let i = 1; i <= cantidadclientes; i++) {
        console.log(`\n--- Registro Cliente #${i} ---`);

        let nombrecliente = await pregunta("Ingrese el nombre del cliente: ");
        let horas = await pregunta(`¿Cuántas horas alquiló ${nombrecliente}? `);
        let horasalquiler = parseInt(horas);
        
        const costoporhora = 5000;
    let costototal = horasalquiler * costoporhora;
        let descuento = 0;

        if (horasalquiler > 12) {
            descuento = costototal * 0.30;
            contadordescuentos++;
        } else {
            descuento = 0;
        }

        let totalpagar = costototal - descuento;
        let mensajedescuento = (horasalquiler > 12) ? "CON DESCUENTO" : "SIN DESCUENTO";
        console.log(`Cliente: ${nombrecliente}`);
        console.log(`Horas alquiladas: ${horasalquiler}`);
        console.log(`Subtotal: $${costototal}`);
        console.log(`Descuento (30%): $${descuento}`);
        console.log(`${mensajedescuento} - Total a pagar: $${totalpagar}`);

        acumuladoringresos += totalpagar;
    }

    console.log("\n==========================");
    console.log("=== RESUMEN DEL DÍA ===");
    console.log(`Clientes atendidos: ${cantidadclientes}`);
    console.log(`Ingreso total del día: $${acumuladoringresos}`);
    console.log(`Clientes con descuento: ${contadordescuentos}`);
    console.log("==========================\n");

    rl.close();
}

ejecutarLavanderia();