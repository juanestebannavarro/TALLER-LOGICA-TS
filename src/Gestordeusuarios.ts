interface Usuario {
    id: number;
    nombre: string;
    correo: string;
    activo: boolean;
}

class UsuarioService {
    private usuarios: Usuario[] = [];

    crear(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    desactivar(id: number): void {
        const usuario = this.usuarios.find(u => u.id === id);
        if (usuario) {
            usuario.activo = false;
        } else {
            console.log(" Usuario no encontrado");
        }
    }

    listarActivos(): Usuario[] {
        return this.usuarios.filter(u => u.activo);
    }

    listarTodos(): Usuario[] {
        return this.usuarios;
    }
}


const servicio = new UsuarioService();

servicio.crear({ id: 1, nombre: "Navis", correo: "Navitaspro77@gmail.com", activo: true });
servicio.crear({ id: 2, nombre: " Guarumin ", correo: "Guarumitopro77@gmail.com", activo: true });
servicio.crear({ id: 3, nombre: "Miguelin de los miguuueles", correo: "miguelinpro77@gmail.com", activo: true });

console.log(" Todos los usuarios:");
console.log(servicio.listarTodos());

console.log(" Usuarios activos:");
console.log(servicio.listarActivos());


servicio.desactivar(2);

console.log(" Después de desactivar usuario con id=2:");
console.log(servicio.listarActivos());