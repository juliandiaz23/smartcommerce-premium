const API =
"http://127.0.0.1:3000/api/productos";

let productosGlobal = [];


// ===============================
// OBTENER PRODUCTOS
// ===============================

async function obtenerProductos(){

    try{

        const respuesta =
        await fetch(API);

        const productos =
        await respuesta.json();

        productosGlobal = productos;

        mostrarProductos(productos);

    }catch(error){

        console.log(error);

        alert(
            "Error al conectar servidor"
        );

    }

}


// ===============================
// MOSTRAR PRODUCTOS
// ===============================

function mostrarProductos(productos){

    const contenedor =
    document.getElementById("productos");

    contenedor.innerHTML = "";

    let stockTotal = 0;

    productos.forEach(producto => {

        stockTotal += Number(producto.stock);

        contenedor.innerHTML += `

            <div class="card">

                <div class="imagen-container">

                    <img
                        src="${validarImagen(producto.imagen)}"

                        onerror="
                        this.src='https://cdn-icons-png.flaticon.com/512/3081/3081559.png'
                        "
                    >

                </div>

                <div class="card-body">

                    <h2>
                        ${producto.nombre}
                    </h2>

                    <p class="precio">

                        💲 $${producto.precio}

                    </p>

                    <p class="stock">

                        📦 Stock:
                        ${producto.stock}

                    </p>

                    <div class="acciones">

                        <button
                        class="btn-editar"
                        onclick="editarProducto(${producto.id})">

                            ✏️ Editar

                        </button>

                        <button
                        class="btn-eliminar"
                        onclick="eliminarProducto(${producto.id})">

                            🗑️ Eliminar

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

    document.getElementById(
        "totalProductos"
    ).innerText = productos.length;

    document.getElementById(
        "totalStock"
    ).innerText = stockTotal;

}


// ===============================
// VALIDAR IMAGEN
// ===============================

function validarImagen(url){

    if(!url){

        return "https://cdn-icons-png.flaticon.com/512/3081/3081559.png";

    }

    return url;

}


// ===============================
// GUARDAR PRODUCTO
// ===============================

async function guardarProducto(){

    const nombre =
    document.getElementById("nombre").value;

    const precio =
    document.getElementById("precio").value;

    const stock =
    document.getElementById("stock").value;

    const imagen =
    document.getElementById("imagen").value;


    if(

        nombre === "" ||
        precio === "" ||
        stock === ""

    ){

        alert(
            "Completa todos los campos"
        );

        return;

    }

    try{

        await fetch(API, {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                nombre,
                precio,
                stock,
                imagen

            })

        });

        limpiarFormulario();

        obtenerProductos();

        alert(
            "✅ Producto agregado"
        );

    }catch(error){

        console.log(error);

    }

}


// ===============================
// ELIMINAR PRODUCTO
// ===============================

async function eliminarProducto(id){

    const confirmar =
    confirm(
        "¿Eliminar producto?"
    );

    if(!confirmar){

        return;

    }

    await fetch(`${API}/${id}`, {

        method:"DELETE"

    });

    obtenerProductos();

}


// ===============================
// EDITAR PRODUCTO
// ===============================

async function editarProducto(id){

    const producto =
    productosGlobal.find(
        p => p.id === id
    );

    const nuevoNombre =
    prompt(
        "Nuevo nombre",
        producto.nombre
    );

    const nuevoPrecio =
    prompt(
        "Nuevo precio",
        producto.precio
    );

    const nuevoStock =
    prompt(
        "Nuevo stock",
        producto.stock
    );

    const nuevaImagen =
    prompt(
        "Nueva imagen",
        producto.imagen
    );

    await fetch(`${API}/${id}`, {

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            nombre:nuevoNombre,
            precio:nuevoPrecio,
            stock:nuevoStock,
            imagen:nuevaImagen

        })

    });

    obtenerProductos();

}


// ===============================
// FILTRAR PRODUCTOS
// ===============================

function filtrarProductos(){

    const texto =
    document.getElementById("buscar")
    .value
    .toLowerCase();

    const filtrados =
    productosGlobal.filter(producto =>

        producto.nombre
        .toLowerCase()
        .includes(texto)

    );

    mostrarProductos(filtrados);

}


// ===============================
// LIMPIAR FORMULARIO
// ===============================

function limpiarFormulario(){

    document.getElementById("nombre").value = "";

    document.getElementById("precio").value = "";

    document.getElementById("stock").value = "";

    document.getElementById("imagen").value = "";

}


// ===============================
// IR A PRODUCTOS
// ===============================

function irProductos(){

    document
    .getElementById("productosSection")
    .scrollIntoView({

        behavior:"smooth"

    });

}


// ===============================
// INICIAR
// ===============================

obtenerProductos();