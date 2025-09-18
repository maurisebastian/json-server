import { deleteclientes, getclientes } from "./servise.js";


let clientes = [];

(function () {

    document.addEventListener('DOMContentLoaded', mostrarclientes)

    async function mostrarclientes() {


        clientes = await getclientes();

        const tabla = document.getElementById("tbody");
        tabla.innerHTML = '';

        clientes.forEach(cliente => {

            const { nombre, apellido, dni, fechaInicio, id } = cliente

            const fila = document.createElement("tr");

            const tnombre = document.createElement("td");
            tnombre.textContent = nombre;

            const tapellido = document.createElement("td");
            tapellido.textContent = apellido;

            const tdni = document.createElement("td");
            tdni.textContent = dni;

            const tfechainicio = document.createElement("td");
            tfechainicio.textContent = fechaInicio;

            const boton = document.createElement("button");
            boton.textContent = "Eliminar"

            boton.addEventListener('click', () => {
                deleteclientes(id);

            });

            fila.appendChild(tapellido);
            fila.appendChild(tnombre);
            fila.appendChild(tdni);
            fila.appendChild(tfechainicio);
            fila.appendChild(boton);

            tabla.appendChild(fila);






        });

    }









})();
