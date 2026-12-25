const listaTickets = document.getElementById('lista-tickets');
const formTicket = document.getElementById('form-ticket');
const btnRecargar = document.getElementById('btn-recargar');
const selectUsuario = document.getElementById('usuario-activo');
let filtroActual = 'todos';

// 1. Obtener el ID y el ROL del usuario elegido en el menú superior
function obtenerUsuarioActual() {
  const opcionElegida = selectUsuario.options[selectUsuario.selectedIndex];
  return {
    id: parseInt(opcionElegida.value),
    rol: opcionElegida.dataset.rol
  };
}

// 2. Cambiar el filtro de estado
function cambiarFiltro(nuevoFiltro) {
  filtroActual = nuevoFiltro;
  cargarTickets();
}

// 3. Cargar y dibujar los tickets aplicando filtros y permisos por rol
async function cargarTickets() {
  try {
    const respuesta = await fetch('/api/tickets');
    const tickets = await respuesta.json();

    // Revisamos qué usuario está activo y si tiene permisos de gestión
    const usuario = obtenerUsuarioActual();
    const puedeGestionar = usuario.rol === 'tecnico' || usuario.rol === 'admin';
    const esAdmin = usuario.rol === 'admin';

    const ticketsFiltrados = filtroActual === 'todos'
      ? tickets
      : tickets.filter(ticket => ticket.estado === filtroActual);

    if (ticketsFiltrados.length === 0) {
      listaTickets.innerHTML = '<p>No hay tickets con este estado.</p>';
      return;
    }

    listaTickets.innerHTML = ticketsFiltrados.map(ticket => `
      <article class="tarjeta-ticket">
        <div class="tarjeta-header">
          <strong>#${ticket.id} - ${ticket.titulo}</strong>
          <span class="badge estado-${ticket.estado}">${ticket.estado.replace('_', ' ')}</span>
        </div>
        <div class="detalles-ticket">
          Categoría: <b>${ticket.categoria}</b> | Prioridad: <b>${ticket.prioridad.toUpperCase()}</b><br>
          Creado por: <b>${ticket.creado_por}</b> | Técnico: <b>${ticket.asignado_a || 'Sin asignar'}</b>
        </div>
        
        <div class="acciones-ticket">
          ${puedeGestionar && ticket.estado === 'abierto' ? `<button class="btn-accion" onclick="actualizarTicket(${ticket.id}, 'en_proceso', ${usuario.id})">Atender Ticket</button>` : ''}
          ${puedeGestionar && ticket.estado === 'en_proceso' ? `<button class="btn-accion" onclick="actualizarTicket(${ticket.id}, 'resuelto', null)">Marcar Resuelto</button>` : ''}
          ${puedeGestionar && ticket.estado === 'resuelto' ? `<button class="btn-secundario" onclick="actualizarTicket(${ticket.id}, 'en_proceso', null)">↩ Reabrir</button>` : ''}
          ${esAdmin && ticket.estado === 'resuelto' ? `<button class="btn-accion" onclick="actualizarTicket(${ticket.id}, 'cerrado', null)">Cerrar Ticket</button>` : ''}
          ${esAdmin ? `<button class="btn-secundario" style="color: #dc2626;" onclick="eliminarTicket(${ticket.id})">🗑️ Eliminar</button>` : ''}
          <button class="btn-secundario" onclick="alternarComentarios(${ticket.id})">💬 Comentarios</button>
        </div>

        <div id="comentarios-box-${ticket.id}" class="seccion-comentarios">
          <div id="lista-comentarios-${ticket.id}">Cargando mensajes...</div>
          <form class="form-comentario" onsubmit="enviarComentario(event, ${ticket.id})">
            <input type="text" id="input-comentario-${ticket.id}" placeholder="Escribe una respuesta..." required>
            <button type="submit" class="btn-accion">Enviar</button>
          </form>
        </div>
      </article>
    `).join('');
  } catch (error) {
    console.error('Error cargando tickets:', error);
    listaTickets.innerHTML = '<p>Error al conectar con el servidor.</p>';
  }
}

// 4. Mostrar u ocultar caja de comentarios
async function alternarComentarios(ticketId) {
  const caja = document.getElementById(`comentarios-box-${ticketId}`);
  caja.classList.toggle('abierto');

  if (caja.classList.contains('abierto')) {
    await cargarListaComentarios(ticketId);
  }
}

async function cargarListaComentarios(ticketId) {
  const contenedor = document.getElementById(`lista-comentarios-${ticketId}`);
  try {
    const respuesta = await fetch(`/api/tickets/${ticketId}/comentarios`);
    const comentarios = await respuesta.json();

    if (comentarios.length === 0) {
      contenedor.innerHTML = '<p style="font-size: 0.8rem; color: #64748b;">Aún no hay comentarios en este ticket.</p>';
      return;
    }

    contenedor.innerHTML = comentarios.map(c => `
      <div class="item-comentario">
        <strong>${c.autor}</strong> <small>(${c.rol_autor})</small>:
        <p>${c.mensaje}</p>
      </div>
    `).join('');
  } catch (error) {
    contenedor.innerHTML = '<p>Error al cargar mensajes.</p>';
  }
}

// 5. Enviar comentario usando el usuario elegido arriba
async function enviarComentario(event, ticketId) {
  event.preventDefault();
  const input = document.getElementById(`input-comentario-${ticketId}`);
  const mensaje = input.value;
  const usuario = obtenerUsuarioActual();

  try {
    const respuesta = await fetch(`/api/tickets/${ticketId}/comentarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario_id: usuario.id, mensaje })
    });

    if (respuesta.ok) {
      input.value = '';
      await cargarListaComentarios(ticketId);
    }
  } catch (error) {
    console.error('Error al enviar comentario:', error);
  }
}

// 6. Crear ticket nuevo usando el usuario elegido arriba
formTicket.addEventListener('submit', async (e) => {
  e.preventDefault();
  const usuario = obtenerUsuarioActual();

  const nuevoTicket = {
    titulo: document.getElementById('titulo').value,
    descripcion: document.getElementById('descripcion').value,
    categoria_id: parseInt(document.getElementById('categoria').value),
    prioridad: document.getElementById('prioridad').value,
    creado_por: usuario.id
  };

  try {
    const respuesta = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoTicket)
    });

    if (respuesta.ok) {
      formTicket.reset();
      cargarTickets();
    }
  } catch (error) {
    console.error('Error al crear ticket:', error);
  }
});

// 7. Actualizar estado o técnico
async function actualizarTicket(id, nuevoEstado, tecnicoId) {
  try {
    const datos = { estado: nuevoEstado };
    if (tecnicoId) datos.asignado_a = tecnicoId;

    const respuesta = await fetch(`/api/tickets/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });

    if (respuesta.ok) {
      cargarTickets();
    }
  } catch (error) {
    console.error('Error al actualizar ticket:', error);
  }
}

// 8. Eliminar ticket (DELETE)
async function eliminarTicket(id) {
  const confirmar = confirm(`¿Estás seguro de eliminar el Ticket #${id}? Esta acción no se puede deshacer.`);
  if (!confirmar) return;

  try {
    const respuesta = await fetch(`/api/tickets/${id}`, {
      method: 'DELETE'
    });

    if (respuesta.ok) {
      cargarTickets();
    }
  } catch (error) {
    console.error('Error al eliminar ticket:', error);
  }
}

btnRecargar.addEventListener('click', cargarTickets);
cargarTickets();
