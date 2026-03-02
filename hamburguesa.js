const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const pregunta = (texto) => new Promise((resolve) => rl.question(texto, resolve));

async function ejecutarBurgerPalace() {
    let totalCuenta = 0;
    let totalCombos = 0;
    let contadorCombo1 = 0;
    let contadorCombo2 = 0;
    let contadorCombo3 = 0;
    let opcion = 0;

    while (opcion !== 4) {
        console.log("\n--- MENU BURGER PALACE ---");
        console.log("1. Combo 1 - Clásica ($15.000)");
        console.log("2. Combo 2 - Doble Poder ($22.000)");
        console.log("3. Combo 3 - Mega Fest ($35.000)");
        console.log("4. Finalizar pedido");
        
        opcion = parseInt(await pregunta("Seleccione una opción: "));

        if (opcion >= 1 && opcion <= 3) {
            let cantidad = parseInt(await pregunta("Cantidad de combos: "));
            let precioCombo = 0;

            if (opcion === 1) {
                precioCombo = 15000;
                contadorCombo1 += cantidad;
            } else if (opcion === 2) {
                precioCombo = 22000;
                contadorCombo2 += cantidad;
            } else if (opcion === 3) {
                precioCombo = 35000;
                contadorCombo3 += cantidad;
            }

            let subtotal = precioCombo * cantidad;
            totalCuenta += subtotal;
            totalCombos += cantidad;

            console.log(`Subtotal por este combo: $${subtotal}`);
            console.log(`Total acumulado: $${totalCuenta}`);
        } else if (opcion === 4) {
            console.log("\nFinalizando pedido...");
        } else {
            console.log("Opción no válida, intente de nuevo.");
        }
    }

    console.log("\n==========================");
    console.log("=== RESUMEN DE PEDIDO ===");
    console.log(`Total combos pedidos: ${totalCombos}`);
    console.log(`Desglose:`);
    console.log(`- Combos Clásicos: ${contadorCombo1}`);
    console.log(`- Combos Doble Poder: ${contadorCombo2}`);
    console.log(`- Combos Mega Fest: ${contadorCombo3}`);
    console.log(`TOTAL A PAGAR: $${totalCuenta}`);
    console.log("==========================\n");

    rl.close();
}

ejecutarBurgerPalace();