const productos = [
    {
      nombre: 'Aventador',
      descripcion: '1000 hp',
      precio: 60000.00,
      imagen: 'ave.jpeg'
    },
    {
      nombre: 'CTS-V',
      descripcion: '1200 hp',
      precio: 75000.99,
      imagen: 'CTS-V.jpeg'
    },
    {
      nombre: 'Urus',
      descripcion: '1200hp',
      precio: 500000.00,
      imagen:'Urus.jpeg'
    },
    {   nombre:'mercedes',
        descripcion: '1150 hp',
        precio: 32500.99,
        imagen:'meche.jpeg'
    }
    ];

    const catalogo = document.getElementById('catalogo');
  
  function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
  
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
  
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
  
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
  
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`; 
  
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
  
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
  
    return card;
  }
  
  function renderizarCatalogo() {
    productos.forEach(producto => {
      const tarjeta = crearTarjetaProducto(producto);
      catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;