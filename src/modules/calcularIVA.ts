export const calcularSubtotal = (precios: number[]): number => {
    let acumulado = 0;
    for (const actual of precios) {
        acumulado += actual;
    }
    return acumulado;
};

export const calcularIva = (subtotal: number, tasaIva: number): number => {
    return subtotal * tasaIva;
};

export const calcularTotal = (subtotal: number, iva: number): number => {
    return subtotal + iva;
};