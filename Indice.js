const titulo = document.querySelector("#titulo"); console.log(titulo);

const mensaje = document.querySelector("#mensaje"); console.log(mensaje);

const producto = document.querySelector("#Producto"); console.log(producto);

const precio = document.querySelector("#precio"); console.log(precio);

const stock = document.querySelector("#stock"); console.log(stock);

//Actividad 2
//2.1
titulo.textContent =
    "StoreApp - Gestion de Inventario";
//2.2
mensaje.textContent =
    "Producto Registrado Correctamente";
//2.3
Producto.textContent =
    "Laptop Lenovo ThinkPad";
//2.4
console.log(producto.getAttribute("data-id"));
console.log(producto.getAttribute("data-precio"));
//2.5
producto.setAttribute("data-stock", "5");
//2.6 
producto.removeAttribute("title");

//Actividad 3
//3.1
producto.style.padding = "30px";
//Seleccionar los botones
const destacar = document.querySelector("#destacar");
const desactivar = document.querySelector("#desactivar");
destacar.addEventListener("click", function(){
    producto.classList.toggle("destacada");

    console.log(producto.classList);
    console.log("¿Producto destacado?:", producto.classList.contains("destacada"));

});
desactivar.addEventListener("click", function() {
    producto.classList.remove("destacada");
    console.log("¿Producto destacado?:", producto.classList.contains("destacada"));

});