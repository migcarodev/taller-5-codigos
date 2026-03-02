const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contMotos = 0;
let contCarros = 0;
let contCamionetas = 0;
let ingresoTotal = 0;
let sumaHoras = 0;
let totalVehiculos = 0;

function pregunta(texto) {
    return new Promise(resolve => rl.question(texto, resolve));
}

async function ejecutarSistema() {
    let opcionMenu = "";

    while (opcionMenu !== "2") {
        console.log("\n--- MENÚ PARQUIFÁCIL ---");
        console.log("1. Registrar vehículo");
        console.log("2. Cerrar jornada");
        opcionMenu = await pregunta("Seleccione una opción: ");

        if (opcionMenu === "1") {
            let tipoVehiculo = await pregunta("Tipo de vehículo (1=Moto, 2=Carro, 3=Camioneta): ");
            let horasPermanencia = parseInt(await pregunta("Horas de permanencia: "));
            
            let tarifaHora = 0;
            let nombreTipo = "";

            if (tipoVehiculo === "1") {
                tarifaHora = 2000;
                nombreTipo = "Moto";
                contMotos++;
            } else if (tipoVehiculo === "2") {
                tarifaHora = 4000;
                nombreTipo = "Carro";
                contCarros++;
            } else if (tipoVehiculo === "3") {
                tarifaHora = 6000;
                nombreTipo = "Camioneta/SUV";
                contCamionetas++;
            } else {
                console.log("Tipo de vehículo inválido.");
                continue;
            }

            let costoTotal = tarifaHora * horasPermanencia;
            let descuento = 0;
            
            if (horasPermanencia > 8) {
                descuento = costoTotal * 0.20;
            }
            
            let totalPagar = costoTotal - descuento;
            let tipoTarifa = (horasPermanencia > 8) ? "TARIFA DÍA COMPLETO (20% desc.)" : "TARIFA POR HORAS";
            
            console.log(`\n--- VEHÍCULO REGISTRADO ---`);
            console.log(`Tipo: ${nombreTipo}`);
            console.log(`Horas: ${horasPermanencia}`);
            console.log(`Subtotal: $${costoTotal.toLocaleString()}`);
            console.log(`Descuento: $${descuento.toLocaleString()}`);
            console.log(`Total a pagar: $${totalPagar.toLocaleString()}`);
            console.log(`Tipo de tarifa: ${tipoTarifa}`);

            ingresoTotal += totalPagar;
            sumaHoras += horasPermanencia;
            totalVehiculos++;

        } else if (opcionMenu === "2") {
            console.log("\n--- CIERRE DE JORNADA ---");
            console.log(`Total Vehículos: ${totalVehiculos}`);
            console.log(`Motos: ${contMotos}`);
            console.log(`Carros: ${contCarros}`);
            console.log(`Camionetas: ${contCamionetas}`);
            console.log(`Ingreso Total: $${ingresoTotal.toLocaleString()}`);
            
            if (totalVehiculos > 0) {
                console.log(`Promedio de horas: ${(sumaHoras / totalVehiculos).toFixed(1)}`);
            } else {
                console.log(`Promedio de horas: 0`);
            }
            
            rl.close();
        } else {
            console.log("Opción no válida.");
        }
    }
}

ejecutarSistema();