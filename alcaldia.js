const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const SALARIO_MINIMO = 1300000;
let presupuestoTotal = 0;
let contBeneficiarios60_80 = 0;
let contBeneficiariosMayor80 = 0;
let contNoAplica = 0;
let personas = [];
let contador = 0;
let totalRegistros = 0;

rl.question("¿Cuántas personas va a registrar? ", (respuesta) => {
    totalRegistros = parseInt(respuesta);
    pedirDatos();
});

function pedirDatos() {
    if (contador < totalRegistros) {
        contador++;
        console.log(`\n--- PERSONA ${contador} ---`);
        rl.question("Nombre: ", (nombre) => {
            rl.question("Edad: ", (edadStr) => {
                let edad = parseInt(edadStr);
                let porcentaje = 0;
                let subsidio = 0;

                if (edad >= 60 && edad <= 80) {
                    porcentaje = 0.12;
                    subsidio = SALARIO_MINIMO * porcentaje;
                    contBeneficiarios60_80++;
                } else if (edad > 80) {
                    porcentaje = 0.15;
                    subsidio = SALARIO_MINIMO * porcentaje;
                    contBeneficiariosMayor80++;
                } else {
                    contNoAplica++;
                }

                let categoria = (edad > 80) ? "Adulto Mayor Senior" : (edad >= 60) ? "Adulto Mayor" : "No aplica";
                presupuestoTotal += subsidio;

                console.log(`Categoría: ${categoria}`);
                if (subsidio > 0) console.log(`Subsidio: $${subsidio.toLocaleString()}`);

                pedirDatos();
            });
        });
    } else {
        rl.close();
        mostrarResumen();
    }
}

function mostrarResumen() {
    console.log("\n" + "=".repeat(30));
    console.log("=== INFORME ALCALDÍA DE ARMENIA ===");
    console.log(`Total registrados: ${totalRegistros}`);
    console.log(`Beneficiarios (60-80 años): ${contBeneficiarios60_80}`);
    console.log(`Beneficiarios (>80 años): ${contBeneficiariosMayor80}`);
    console.log(`No aplican: ${contNoAplica}`);
    console.log(`PRESUPUESTO TOTAL: $${presupuestoTotal.toLocaleString()}`);
    console.log("=".repeat(30));
}