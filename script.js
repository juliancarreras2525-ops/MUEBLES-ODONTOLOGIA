// Base de datos de productos
const productos = [
  {
    id: 1,
    nombre: 'Sillón Dental Premium',
    categoria: 'sillones',
    precio: 3500,
    descripcion: 'Sillón ergonómico con sistema de posicionamiento avanzado',
    stock: 5,
    icono: '💺'
  },
  {
    id: 2,
    nombre: 'Cabezal Odontológico Digital',
    categoria: 'cabezales',
    precio: 2800,
    descripcion: 'Cabezal con control digital de velocidad',
    stock: 8,
    icono: '⚙️'
  },
  {
    id: 3,
    nombre: 'Mesa Auxiliar Inoxidable',
    categoria: 'auxiliares',
    precio: 1200,
    descripcion: 'Mesa auxiliar en acero inoxidable quirúrgico',
    stock: 12,
    icono: '🛠️'
  },
  {
    id: 4,
    nombre: 'Taburete Giratorio Regulable',
    categoria: 'taburetes',
    precio: 450,
    descripcion: 'Taburete con altura regulable y base estable',
    stock: 15,
    icono: '🧗'
  },
  {
    id: 5,
    nombre: 'Eyector de Saliva',
    categoria: 'accesorios',
    precio: 350,
    descripcion: 'Eyector de saliva de alta potencia',
    stock: 20,
    icono: '💧'
  },
  {
    id: 6,
    nombre: 'Luz LED Quirúrgica',
    categoria: 'accesorios',
    precio: 1500,
    descripcion: 'Luz LED con brillo ajustable y brazo flexible',
    stock: 6,
    icono: '💡'
  },
  {
    id: 7,
    nombre: 'Sillón Auxiliar',
    categoria: 'sillones',
    precio: 800,
    descripcion: 'Sillón confortable para acompañante',
    stock: 10,
    icono: '💺'
  },
  {
    id: 8,
    nombre: 'Unidad de Control',
    categoria: 'cabezales',
    precio: 4200,
    descripcion: 'Unidad de control completa para sillón dental',
    stock: 3,
    icono: '🎛️'
  },
  {
    id: 9,
    nombre: 'Bandeja de Instrumentos',
    categoria: 'auxiliares',
    precio: 280,
    descripcion: 'Bandeja de acero inoxidable para instrumentos',
    stock: 25,
    icono: '🧰'
  },
  {
    id: 10,
    nombre: 'Desinfectador Ultrasónico',
    categoria: 'accesorios',
    precio: 950,
    descripcion: 'Desinfectador ultrasónico para instrumentos',
    stock: 7,
    icono: '🧼'
  },
  {
    id: 11,
    nombre: 'Aspirador Quirúrgico',
    categoria: 'auxiliares',
    precio: 2100,
    descripcion: 'Aspirador de alto rendimiento y bajo ruido',
    stock: 4,
    icono: '🌪️'
  },
  {
    id: 12,
    nombre: 'Pedal de Control',
    categoria: 'accesorios',
    precio: 550,
    descripcion: 'Pedal de control para sillón y pieza de mano',
    stock: 9,
    icono: '🦶'
  }
];

// Carrito
let carrito = [];

// Cargar productos al iniciar
window.addEventListener('DOMContentLoaded', () => {
  renderProductos();
  cargarCarritoDelLocalStorage();
});

// Renderizar productos
function renderProductos(productosAMostrar = productos) {
  const grid = document.getElementById('productosGrid');
  grid.innerHTML = '';
  
  productosAMostrar.forEach(producto => {
    const card = document.createElement('div');
    card.className = 'producto-card';
    card.innerHTML = `
      <div class="producto-imagen">${producto.icono}</div>
      <div class="producto-info">
        <div class="producto-categoria">${producto.categoria}</div>
        <div class="producto-nombre">${producto.nombre}</div>
        <div class="producto-descripcion">${producto.descripcion}</div>
        <div class="producto-precio">$${producto.precio.toLocaleString('es-AR')}</div>
        <div class="producto-stock ${producto.stock <= 5 ? 'low' : ''}">
          Stock: ${producto.stock} unidades
        </div>
        <button class="btn btn-add" onclick="agregarAlCarrito(${producto.id})">Añadir al Carrito</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Filtrar productos
function filterProducts() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const category = document.getElementById('categoryFilter').value;
  
  const filtered = productos.filter(producto => {
    const matchesSearch = producto.nombre.toLowerCase().includes(searchTerm) ||
                         producto.descripcion.toLowerCase().includes(searchTerm);
    const matchesCategory = category === '' || producto.categoria === category;
    return matchesSearch && matchesCategory;
  });
  
  renderProductos(filtered);
}

// Agregar al carrito
function agregarAlCarrito(productoId) {
  const producto = productos.find(p => p.id === productoId);
  const itemEnCarrito = carrito.find(item => item.id === productoId);
  
  if (itemEnCarrito) {
    itemEnCarrito.cantidad++;
  } else {
    carrito.push({
      ...producto,
      cantidad: 1
    });
  }
  
  guardarCarritoEnLocalStorage();
  actualizarCarrito();
  mostrarNotificacion('Producto añadido al carrito');
}

// Actualizar carrito
function actualizarCarrito() {
  const cartCount = document.querySelector('.cart-count');
  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  cartCount.textContent = totalItems;
  
  renderCarrito();
}

// Renderizar carrito
function renderCarrito() {
  const cartItemsDiv = document.getElementById('cartItems');
  
  if (carrito.length === 0) {
    cartItemsDiv.innerHTML = '<p>Tu carrito está vacío</p>';
    document.getElementById('totalPrice').textContent = '0.00';
    return;
  }
  
  let total = 0;
  cartItemsDiv.innerHTML = '';
  
  carrito.forEach(item => {
    const itemTotal = item.precio * item.cantidad;
    total += itemTotal;
    
    const cartItemDiv = document.createElement('div');
    cartItemDiv.className = 'cart-item';
    cartItemDiv.innerHTML = `
      <div class="cart-item-details">
        <div class="cart-item-name">${item.nombre}</div>
        <div class="cart-item-price">$${item.precio.toLocaleString('es-AR')} x ${item.cantidad} = $${itemTotal.toLocaleString('es-AR')}</div>
      </div>
      <div class="cart-item-quantity">
        <button onclick="decrementarCantidad(${item.id})">−</button>
        <span>${item.cantidad}</span>
        <button onclick="incrementarCantidad(${item.id})">+</button>
        <button class="cart-item-remove" onclick="removerDelCarrito(${item.id})">✕</button>
      </div>
    `;
    cartItemsDiv.appendChild(cartItemDiv);
  });
  
  document.getElementById('totalPrice').textContent = total.toLocaleString('es-AR', {minimumFractionDigits: 2});
}

// Incrementar cantidad
function incrementarCantidad(productoId) {
  const item = carrito.find(item => item.id === productoId);
  if (item && item.cantidad < item.stock) {
    item.cantidad++;
    guardarCarritoEnLocalStorage();
    actualizarCarrito();
  }
}

// Decrementar cantidad
function decrementarCantidad(productoId) {
  const item = carrito.find(item => item.id === productoId);
  if (item && item.cantidad > 1) {
    item.cantidad--;
    guardarCarritoEnLocalStorage();
    actualizarCarrito();
  }
}

// Remover del carrito
function removerDelCarrito(productoId) {
  carrito = carrito.filter(item => item.id !== productoId);
  guardarCarritoEnLocalStorage();
  actualizarCarrito();
  mostrarNotificacion('Producto eliminado del carrito');
}

// Toggle carrito modal
function toggleCart(event) {
  if (event) event.preventDefault();
  const modal = document.getElementById('cartModal');
  modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Cerrar modal si se hace clic fuera
window.onclick = function(event) {
  const modal = document.getElementById('cartModal');
  if (event.target === modal) {
    modal.style.display = 'none';
  }
}

// Checkout
function checkout() {
  if (carrito.length === 0) {
    mostrarNotificacion('El carrito está vacío');
    return;
  }
  
  const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
  alert(`Pedido enviado.\nTotal: $${total.toLocaleString('es-AR')}\n\nNos contactaremos pronto para confirmar tu compra.`);
  
  carrito = [];
  guardarCarritoEnLocalStorage();
  actualizarCarrito();
  toggleCart();
  mostrarNotificacion('Gracias por tu compra!');
}

// Formulario de contacto
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      mostrarNotificacion('¡Mensaje enviado! Nos contactaremos pronto.');
      form.reset();
    });
  }
});

// Notificaciones
function mostrarNotificacion(mensaje) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 15px 20px;
    border-radius: 5px;
    z-index: 2000;
    animation: slideIn 0.3s ease-out;
  `;
  notification.textContent = mensaje;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Local Storage
function guardarCarritoEnLocalStorage() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function cargarCarritoDelLocalStorage() {
  const carritoGuardado = localStorage.getItem('carrito');
  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
    actualizarCarrito();
  }
}