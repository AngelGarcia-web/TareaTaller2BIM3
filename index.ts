import promptSync from 'prompt-sync';
import { calcularSubtotal, calcularIva, calcularTotal } from './src/modules/calcularIVA.ts';

const prompt = promptSync();
const IVA = 0.12;
const listaPrecios: number[] = [];
let continuar = true;

while (continuar) {
    console.log("\n--- MENÚ DE OPCIONES ---");
    console.log("1. Agregar precio de producto");
    console.log("2. Mostrar total actual");
    console.log("3. Salir del programa");
    
    const opcion = prompt("Seleccione una opción: ");

    switch (opcion) {
        case '1':
            const entradaPrecio = prompt("Ingrese el precio del producto: Q");
            const precio = parseFloat(entradaPrecio);
            
            if (!isNaN(precio) && precio > 0) {
                listaPrecios.push(precio);
                console.log(`Producto de Q${precio.toFixed(2)} agregado a la lista`);
            } else {
                console.log("Por favor, ingrese un precio numérico válido.");
            }
            break;

        case '2':
            if (listaPrecios.length === 0) {
                console.log("\nNo ha ingresado ningún producto todavía.");
            } else {
                const subtotal = calcularSubtotal(listaPrecios);
                const iva = calcularIva(subtotal, IVA);
                const total = calcularTotal(subtotal, iva);

                console.log("\n=========================================");
                console.log("             COMPRA           ");
                console.log("=========================================");
                console.log(`Precios de productos: Q${listaPrecios.join(', Q')}`);
                console.log(`Subtotal:             Q${subtotal.toFixed(2)}`);
                console.log(`IVA:            Q${iva.toFixed(2)}`);
                console.log("-----------------------------------------");
                console.log(`Total:          Q${total.toFixed(2)}`);
                console.log("=========================================");
            }
            break;

        case '3':
            console.log("Saliendo...............");
            continuar = false;
            break;

        default:
            console.log("Opción invalida");
            break;
    }
}