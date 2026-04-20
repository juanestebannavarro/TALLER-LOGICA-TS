"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    id;
    nombre;
    precio;
    stock;
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}
class Inventario {
    productos = [];
    agregar(producto) {
        this.productos.push(producto);
    }
    listar() {
        return this.productos;
    }
    calcularTotal() {
        return this.productos.reduce((total, p) => total + (p.precio * p.stock), 0);
    }
}
const inventario = new Inventario();
inventario.agregar(new Producto(1, "Camisa", 50000, 2));
inventario.agregar(new Producto(2, "Pantalón", 80000, 1));
console.log(" Productos:");
console.log(inventario.listar());
console.log(" Total:");
console.log(inventario.calcularTotal());
//# sourceMappingURL=Gestordeproductos.js.map