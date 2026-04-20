class Producto {
    constructor(
        public id: number,
        public nombre: string,
        public precio: number,
        public stock: number
    ) {}
}

class Inventario {
    private productos: Producto[] = [];

    agregar(producto: Producto): void {
        this.productos.push(producto);
    }

    listar(): Producto[] {
        return this.productos;
    }

    calcularTotal(): number {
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