function evaluar() {

    let cantidad = parseFloat(prompt("Ingrese la cantidad de empleados:"));

    if (cantidad > 100) 
        {
        alert(
            "Empresa grande"
        );
    }

    let nombre = prompt("Ingrese el nombre del empleado:");
    let estado = parseFloat(prompt("Ingrese asistencia para " + nombre + ":\n1 = Presente\n2 = Tardanza\n3 = Falta"));

    if (estado == 1) {

        alert(
            "Empleado: " + nombre + "\n" + "\nAsistencia: PRESENTE" + "Estado: Registro exitoso"
        );
    }

    else if (estado == 2) {

        alert(
            "Empleado: " + nombre + "\n" + "\nAsistencia: TARDANZA" + "Estado: Registro con retraso"
        );
    }

    else if (estado == 3) {

        alert(
            "Empleado: " + nombre + "\n" + "\nAsistencia: FALTA" +  "Estado: Inasistencia registrada"
        );
    }
}