//IVA 21 %//
function impuestoIVA(monto) {
    return monto + (monto * 0.21);
}

//IVA reducido 10.5 %//
function impuestoIVAReducido(monto) {
    return monto + (monto * 0.105);
}

//Sin impuesto//
function sinImpuesto(monto) {
    return monto;
}

//Procesar Factura//
function procesarFactura(monto, callbackCalculo) {
    console.log("Calculando total de la factura...");

    let resultado = callbackCalculo(monto);
    console.log("El total a pagar con impuestos es: $ + {resultado}")
}

procesarFactura(1000, impuestoIVA);
procesarFactura(1000, impuestoIVAReducido);
procesarFactura(1000, sinImpuesto);     
