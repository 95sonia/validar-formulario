/* ---------------VARIABLES--------------
Acceder al elemento del DOM que quiero modificar -> el formulario (la etiqueta form de html debe tener un id)  */

const formulario = document.querySelector('#miFormulario')
//console.log(formulario) // para comprobar que he seleccionado bien el formulario

/*-----------------EVENTOS--------------
Hay que capturar el EVENTO SUBMIT para que NO envie el formulario por defecto.
Al hacer console.log(ev) veo que me muestra submit,
*/

formulario.addEventListener('submit', (ev) => {
    // console.log(ev)
    ev.preventDefault() // para evitar el envio automatico al pulsar submit
    let valido = true
    validarFormulario() // que ejecute la funcion que voy a crear debajo
})

//----------------FUNCIONES-------------
/*Validar los campos antes de que sean enviados, para ello voy a crear la funcion validarFormulario*/


const validarFormulario = () => {
    //1º obtener los valores del formulario
    const nombre = formulario.nombre.value
    const apellidos = formulario.apellidos.value
    const edad = formulario.edad.value
    const profesion = formulario.profesion.value
    const email = formulario.email.value
    const telefono = formulario.telefono.value
    // console.log(nombre, apellidos, edad, profesion, email, telefono)

    // 2º Expresiones regulares = regex  para comprobar que tienen un formato especifico (email etc)
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/
    const soloNumeros = /^[0-9]+$/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    // 3º Validar los datos con condiconales
    let valido = true

    if (nombre === "" || apellidos === "" || email === "" || telefono === "") {
        alert("Por favor, completa los campos obligatorios: nombre, apellidos, email y telefono")
        valido = false
    }

    if (!soloLetras.test(nombre)) {
        alert("El nombre no puede contener números ni caracteres especiales")
        valido = false
    }

    if (!soloLetras.test(apellidos)) {
        alert("Los apellidos solo pueden contener letras")
        valido = false
    }

    if (!soloNumeros.test(edad)) {
        alert("La edad solo puede contener números")
        valido = false
    }

    if (parseInt(edad) < 18) {
        alert("Debes tener al menos 18 años")
        valido = false
    }
    if (!emailRegex.test(email)) {
        alert("Por favor, introduce un email válido")
        valido = false
    }

    if (telefono !== "" && !soloNumeros.test(telefono)) {
        alert("El telefono solo puede contener números")
        valido = false
    }

    if (telefono.length !==9) {
        alert("El telefono debe tener exactamente 9 números")
        valido = false
    }

    // Enviar formulario si todas las validaciones son correctas
    if (valido) {
        alert("Formulario enviado correctamente")
        formulario.submit()
    }
}

/* 
----Expresiones regulares: objetos que representan patrones de búsqueda de caracteres en cadenas de texto.
son patrones que se utilizan para hacer coincidir combinaciones de caracteres en cadenas.
-----.test() es un método de las expresiones regulares y verifica si un patrón existe dentro de una cadena de texto, 
devolviendo true si lo encuentra y false si no. 
-----trim() elimina los espacios en blanco (espacios, tabulaciones, saltos de línea) del principio y del final de una cadena de texto, sin modificar la cadena original.
------parseInt() onvierte una cadena de texto a un número entero
*/

