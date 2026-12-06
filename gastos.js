const form = document.getElementById('formulario');
const inputDescripcion = document.getElementById('descripcion');
const inputMonto = document.getElementById('monto');
const selectCategoria = document.getElementById('categoria');
const selectFiltrarCategoria = document.getElementById('filtrar');
const selectOrdenar = document.getElementById('ordenar');
const errorAlert = document.getElementById('errorAlert');
const tbody = document.getElementById('tbody');
const noHayGastosAlert = document.getElementById('noHayGastos');
const totalGeneral = document.getElementById('totalGeneral');
const totalCategoria = document.getElementById('listaPorCategoria');
const inputCambioCategoria = document.getElementById('cambio-categoria');
const btnCambioCategoria = document.getElementById('btnCambioCategoria');

let gastos = leerGastos();
let categorias = leerCategorias();
mostrarGastos();
mostrarCategorias(categorias);

function mostrarTabla (gastosLista) {
    tbody.innerHTML = '';
    gastosLista.forEach((g) => {
    const tr = document.createElement('tr');
    const tdDescripcion = document.createElement('td');
    tdDescripcion.textContent = g.descripcion;
    const tdMonto = document.createElement('td');
    tdMonto.textContent = g.monto.toFixed(2);
    const tdCategoria = document.createElement('td');
    tdCategoria.textContent = g.categoria;
    const tdBtnEliminar = document.createElement('td');
    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btnEliminar';
    btnEliminar.textContent = 'X';

    btnEliminar.addEventListener('click', function() {
        gastos = gastos.filter(function (gastosLista) { return gastosLista !== g;})
        guardarGastos();
        mostrarGastos();
    })

    tdBtnEliminar.appendChild(btnEliminar);
    
    tr.appendChild(tdDescripcion);
    tr.appendChild(tdCategoria);
    tr.appendChild(tdMonto);
    tr.appendChild(tdBtnEliminar);
    tbody.appendChild(tr);
    });

    if (gastosLista.length === 0) {
        noHayGastosAlert.style.display = '';
    } else {
        noHayGastosAlert.style.display = 'none';
    }
}

function totales (gastos) {
    const suma = gastos.reduce((acc, g) => acc + g.monto, 0);
    return suma;
}

function mostrarTotales () {
    totalGeneral.textContent = `${totales(gastos).toFixed(2)}$`;
}

function totalesCategoria (gastos, categoria) {
    const suma = gastos.reduce((acc, g) => {
        if (g.categoria === categoria) {
           return acc + g.monto;
        } else {
            return acc;
        }
    }, 0);
    return suma;
}

function mostrarTotalesCategoria () {
    totalCategoria.innerHTML = '';
    for (const categoria of categorias) {
        if (totalesCategoria(gastos, categoria) ) {
            const categoriaValue = totalesCategoria(gastos, categoria);
            const liCategoria = document.createElement('li');
            liCategoria.textContent = `${categoria}: ${categoriaValue.toFixed(2)}$`;
            totalCategoria.appendChild(liCategoria);
        }
    }
}

function filtrarCategoria (gastos, categoria) {
    if (categoria === 'Todo') {
        return gastos
    } 
   const gastosFiltrados = gastos.filter(function (gasto) { return gasto.categoria === categoria})
   return gastosFiltrados;
}

function leerFiltrar () {
    const categoriaFiltrar = selectFiltrarCategoria.value;
    const categoriaFiltrada = filtrarCategoria(gastos, categoriaFiltrar);
    return categoriaFiltrada
}

function mostrarGastos () {
    actualizarTabla();
    mostrarTotales();
    mostrarTotalesCategoria();
}

function actualizarTabla () {
    mostrarTabla(ordenarTabla(leerFiltrar()));
}

function ordenarTabla (gastosLista) {
    if (selectOrdenar.value === 'original') {
        return gastosLista;
    } else if (selectOrdenar.value === 'mayorMenor') {
        const gastosOrdenados = gastosLista.slice().sort(function (a, b) {return b.monto - a.monto});
        return gastosOrdenados;
    } 
    const gastosOrdenados = gastosLista.slice().sort(function (a, b) {return a.monto - b.monto});
    return gastosOrdenados;
}

function guardarGastos () {
    const gastosTexto = JSON.stringify(gastos);
    localStorage.setItem('gastos', gastosTexto)
}

function leerGastos () {
    try {
       const gastosTexto = localStorage.getItem('gastos');
       const gastosOriginal = JSON.parse(gastosTexto);
       if (Array.isArray(gastosOriginal) === false) {
        return [];
       }
       return gastosOriginal;
} catch (error) {
    return [];
}
}

function leerCategorias () {
    try {
    const categoriasTexto = localStorage.getItem('categorias');
    const categoriaOriginal = JSON.parse(categoriasTexto);
    if (Array.isArray(categoriaOriginal) === false) {
        return ['Ocio', 'Comida'];
    }
    return categoriaOriginal;
    } catch (error) {
        return ['Ocio', 'Comida'];
}
}

function mostrarCategorias (categoriaLista) {
    categoriaLista.forEach(categoria => {
        const optionSelect = document.createElement('option');
        optionSelect.textContent = categoria;
        optionSelect.value = categoria;
        selectCategoria.appendChild(optionSelect);
        selectFiltrarCategoria.appendChild(optionSelect.cloneNode(true));
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const montoNumber = Number(inputMonto.value);
    if (Number.isNaN(montoNumber) || montoNumber <= 0 || montoNumber === Infinity) {
        errorAlert.textContent = 'Monto Invalido'
        return;
    } else if (inputDescripcion.value.trim() === '') {
        errorAlert.textContent = 'Descripcion Invalida'
        return;
    }
    const datosForm = {
        descripcion: inputDescripcion.value.trim(),
        monto: montoNumber,
        categoria: selectCategoria.value
    };
    gastos.push(datosForm);
    guardarGastos();
    inputDescripcion.value = '';
    inputMonto.value = '';
    errorAlert.textContent = '';

    mostrarGastos();
})

selectFiltrarCategoria.addEventListener('change', function() {
    actualizarTabla();
});

selectOrdenar.addEventListener('change', function() {
    actualizarTabla()
})

document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
       inputDescripcion.value = '';
       inputMonto.value = '';
       inputCambioCategoria.value = '';
       errorAlert.textContent = '';
    } else if (evento.altKey && evento.key === 'a' || (evento.altKey && evento.key === 'A')) {
        inputDescripcion.focus();
    } else if (evento.altKey && evento.key === 's' || (evento.altKey && evento.key === 'S')) {
        inputMonto.focus();
    } 
});
btnCambioCategoria.addEventListener('click', function() {
    const categoriaNueva = inputCambioCategoria.value;
    if (categoriaNueva.trim() === '') {
        return;
    }
    const categoriaNuevaTrim = categoriaNueva.trim();
    const listaCategoriaNueva = [categoriaNuevaTrim]
    categorias.push(categoriaNuevaTrim);
    mostrarCategorias(listaCategoriaNueva);
    const categoriasTexto = JSON.stringify(categorias);
    localStorage.setItem('categorias', categoriasTexto);
    inputCambioCategoria.value = '';
})