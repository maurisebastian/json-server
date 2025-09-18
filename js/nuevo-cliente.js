import { postclientes } from "./servise.js"



(function () {


  const formulario = document.getElementById("formulario");

  formulario.addEventListener("submit", addCliente)

  async function addCliente(e){

     e.preventDefault();

     const c = crearCliente();
     if(!validar(c)){
        alert('todos los campos son requeridos');
        return;

     }

    await postclientes(c);

  }


    const crearCliente = () => {

        let inombre = document.getElementById("nombre");
        let iapellido = document.getElementById("apellido");
        let idni = document.getElementById("dni");
        let ifecha = document.getElementById("fecha");

        const cliente = {
            nombre: inombre.value,
            apellido: iapellido.value,
            dni: idni.value,
            fechaInicio: ifecha.value,
        }

        return cliente;


    }

    function validar(obj){
        return Object.values(obj).every(input => input != '');

    }





})()