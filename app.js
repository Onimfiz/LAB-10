const main = document.querySelector('main');
const totalDiv = document.getElementById('totalPrecios');

const arregloProductos = [];

function mostrarProductos() {
    main.innerHTML = '';
    arregloProductos.forEach((item) => {
        main.innerHTML += `<p>Producto: ${item.nombre} - Precio: $${item.precio}</p>`;
    });
}

// RETO 1: Botón para vaciar las tareas
const buttonVaciar = document.getElementById('buttonVaciar');

buttonVaciar.addEventListener('click', () => {
    arregloProductos.length = 0;
    main.innerHTML = '';
    totalDiv.innerHTML = '';
});


// RETO 2: Productos y Precios (2 inputs)
const inputProducto = document.getElementById('producto');
const inputPrecio = document.getElementById('precio');
const buttonRegistrar = document.getElementById('buttonRegistrar');

buttonRegistrar.addEventListener('click', () => {
   
    if (inputProducto.value && inputPrecio.value) {
       
        const producto = {
            nombre: inputProducto.value,
            precio: Number(inputPrecio.value)
        };
        arregloProductos.push(producto);
        mostrarProductos();
        
        inputProducto.value = '';
        inputPrecio.value = '';
    }
});

// RETO 3: Suma total de precios
const buttonSumar = document.getElementById('buttonSumar');

buttonSumar.addEventListener('click', () => {
    const total = arregloProductos.reduce(
        (sum, producto) => sum + producto.precio, 
        0
    );
    totalDiv.innerHTML = `<h3>Total de Precios: $${total.toFixed(2)}</h3>`;
});