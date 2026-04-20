"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Calculadora {
    sumar(a, b) {
        return a + b;
    }
    restar(a, b) {
        return a - b;
    }
    multiplicar(a, b) {
        return a * b;
    }
    dividir(a, b) {
        if (b === 0) {
            throw new Error(" no se puede dividir por cero ");
        }
        return a / b;
    }
    calcular(operacion, a, b) {
        switch (operacion.toLowerCase()) {
            case "sumar":
                return this.sumar(a, b);
            case "restar":
                return this.restar(a, b);
            case "multiplicar":
                return this.multiplicar(a, b);
            case "dividir":
                return this.dividir(a, b);
            default:
                throw new Error("Operación no válida");
        }
    }
}
const calc = new Calculadora();
try {
    const resultado = calc.calcular("sumar", 10, 5);
    console.log("Resultado:", resultado);
}
catch (error) {
    console.log("Error:", error.message);
}
//# sourceMappingURL=Calculadora.js.map