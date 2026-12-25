const btnGastos = document.getElementById("btnGastos");
const btnIngresos = document.getElementById("btnIngresos");
const btnInicio = document.getElementById("btnInicio");
const pestañaGastos = document.getElementById("pestañaGastos");
const pestañaIngresos = document.getElementById("pestañaIngresos");
const pestañaInicio = document.getElementById("pestañaInicio");
const form = document.getElementById("formulario");
const inputDescripcion = document.getElementById("descripcion");
const inputMonto = document.getElementById("monto");
const selectCategoria = document.getElementById("categoria");
const selectFiltrarCategoria = document.getElementById("filtrar");
const selectOrdenar = document.getElementById("ordenar");
const selectFecha = document.getElementById("periodo-rapido");
const selectPeriodo = document.getElementById("periodo-concreto");
const errorAlert = document.getElementById("errorAlert");
const tbody = document.getElementById("tbody");
const noHayGastosAlert = document.getElementById("noHayGastos");
const totalGeneral = document.getElementById("totalGeneral");
const totalCategoria = document.getElementById("listaPorCategoria");
const inputCambioCategoria = document.getElementById("cambio-categoria");
const btnCambioCategoria = document.getElementById("btnCambioCategoria");
const campoSelectAños = document.getElementById("selectAños");
const campoSelectMeses = document.getElementById("selectMeses");
const selectAños = document.getElementById("años");
const selectMeses = document.getElementById("meses");

let gastos = leerGastos();
let categorias = leerCategorias();
mostrarGastos();
mostrarCategorias(categorias);

function mostrarTabla(gastosLista) {
  tbody.innerHTML = "";
  gastosLista.forEach((g) => {
    const tr = document.createElement("tr");
    const tdDescripcion = document.createElement("td");
    tdDescripcion.textContent = g.descripcion;
    const tdMonto = document.createElement("td");
    tdMonto.textContent = g.monto.toFixed(2);
    const tdCategoria = document.createElement("td");
    tdCategoria.textContent = g.categoria;
    const tdBtnEliminar = document.createElement("td");
    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btnEliminar";
    btnEliminar.textContent = "X";

    btnEliminar.addEventListener("click", function () {
      gastos = gastos.filter(function (gastosLista) {
        return gastosLista !== g;
      });
      guardarGastos();
      mostrarGastos();
    });

    tdBtnEliminar.appendChild(btnEliminar);

    tr.appendChild(tdDescripcion);
    tr.appendChild(tdCategoria);
    tr.appendChild(tdMonto);
    tr.appendChild(tdBtnEliminar);
    tbody.appendChild(tr);
  });

  if (gastosLista.length === 0) {
    noHayGastosAlert.style.display = "";
  } else {
    noHayGastosAlert.style.display = "none";
  }
}

function totales(gastos) {
  const suma = gastos.reduce((acc, g) => acc + g.monto, 0);
  return suma;
}

function mostrarTotales() {
  totalGeneral.textContent = `${totales(listaFiltradaTiempo(gastos)).toFixed(2)}$`;
}

function totalesCategoria(gastos, categoria) {
  const suma = gastos.reduce((acc, g) => {
    if (g.categoria === categoria) {
      return acc + g.monto;
    } else {
      return acc;
    }
  }, 0);
  return suma;
}

function mostrarTotalesCategoria() {
  totalCategoria.innerHTML = "";
  const gastosFiltrados = listaFiltradaTiempo(gastos);
  for (const categoria of categorias) {
    if (totalesCategoria(gastosFiltrados, categoria)) {
      const categoriaValue = totalesCategoria(gastosFiltrados, categoria);
      const liCategoria = document.createElement("li");
      liCategoria.textContent = `${categoria}: ${categoriaValue.toFixed(2)}$`;
      totalCategoria.appendChild(liCategoria);
    }
  }
}

function filtrarCategoria(gastos, categoria) {
  if (categoria === "Todo") {
    return gastos;
  }
  const gastosFiltrados = gastos.filter(function (gasto) {
    return gasto.categoria === categoria;
  });
  return gastosFiltrados;
}

function leerFiltrar() {
  const categoriaFiltrar = selectFiltrarCategoria.value;
  const categoriaFiltrada = filtrarCategoria(gastos, categoriaFiltrar);
  return listaFiltradaTiempo(categoriaFiltrada);
}

function mostrarGastos() {
  mostrarTablaTotales();
  mostrarListaAños(listaAños(gastos));
}

function mostrarTablaTotales() {
  actualizarTabla();
  mostrarTotales();
  mostrarTotalesCategoria();
}

function actualizarTabla() {
  mostrarTabla(ordenarTabla(leerFiltrar()));
}

function ocultarSelectsConcretos() {
  campoSelectMeses.style.display = "none";
  campoSelectAños.style.display = "none";
}

function listaFiltradaTiempo(gastos) {
  const listaNueva = ordenarFechaRapida(gastos);
  const listaNuevaFiltrada = filtrarAño(listaNueva, Number(selectAños.value));
  const listaNuevaFiltradaNueva = filtrarMes(
    listaNuevaFiltrada,
    Number(selectMeses.value),
  );
  return listaNuevaFiltradaNueva;
}

function ordenarTabla(gastosLista) {
  if (selectOrdenar.value === "original") {
    return gastosLista;
  } else if (selectOrdenar.value === "mayorMenor") {
    const gastosOrdenados = gastosLista.slice().sort(function (a, b) {
      return b.monto - a.monto;
    });
    return gastosOrdenados;
  }
  const gastosOrdenados = gastosLista.slice().sort(function (a, b) {
    return a.monto - b.monto;
  });
  return gastosOrdenados;
}

function ordenarFechaRapida(gastosLista) {
  if (selectFecha.value === "Todo") {
    return gastosLista;
  } else if (selectFecha.value === "Semana") {
    const ahora = new Date();
    const diaSemana = ahora.getDay();
    const diasDesdeLunes = diaSemana === 0 ? 6 : diaSemana - 1;
    const fechaDesdeLunes = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      ahora.getDate() - diasDesdeLunes,
      0,
      0,
      0,
      0,
    ).getTime();
    const gastosPorSemana = gastosLista.filter(
      (g) => g.fecha && g.fecha >= fechaDesdeLunes,
    );
    return gastosPorSemana;
  } else if (selectFecha.value === "Mes") {
    const ahora = new Date();
    const inicioMes = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      1,
      0,
      0,
      0,
      0,
    ).getTime();
    const gastosPorMes = gastosLista.filter(
      (g) => g.fecha && g.fecha >= inicioMes,
    );
    return gastosPorMes;
  }
}

function listaAños(gastosLista) {
  const gastosConFecha = gastosLista.filter((g) => g.fecha);
  const añoGastos = gastosConFecha.map((g) => new Date(g.fecha).getFullYear());
  const listaAñosSinRepepetidos = [...new Set(añoGastos)];
  return listaAñosSinRepepetidos;
}

function mostrarListaAños(añosLista) {
  selectAños.innerHTML = "";
  añosLista.forEach((año) => {
    const optionSelect = document.createElement("option");
    optionSelect.textContent = año;
    optionSelect.value = año;
    selectAños.appendChild(optionSelect);
  });
}

function filtrarAño(gastos, año) {
  if (selectPeriodo.value === "Año" || selectPeriodo.value === "Mes") {
    const gastosFiltrados = gastos.filter(function (g) {
      return new Date(g.fecha).getFullYear() === año;
    });
    return gastosFiltrados;
  } else {
    return gastos;
  }
}

function filtrarMes(gastos, mes) {
  if (selectPeriodo.value === "Mes") {
    const gastosFiltrados = gastos.filter(function (g) {
      return new Date(g.fecha).getMonth() === mes;
    });
    return gastosFiltrados;
  } else {
    return gastos;
  }
}

function guardarGastos() {
  const gastosTexto = JSON.stringify(gastos);
  localStorage.setItem("gastos", gastosTexto);
}

function leerGastos() {
  try {
    const gastosTexto = localStorage.getItem("gastos");
    const gastosOriginal = JSON.parse(gastosTexto);
    if (Array.isArray(gastosOriginal) === false) {
      return [];
    }
    return gastosOriginal;
  } catch (error) {
    return [];
  }
}

function leerCategorias() {
  try {
    const categoriasTexto = localStorage.getItem("categorias");
    const categoriaOriginal = JSON.parse(categoriasTexto);
    if (Array.isArray(categoriaOriginal) === false) {
      return ["Ocio", "Comida"];
    }
    return categoriaOriginal;
  } catch (error) {
    return ["Ocio", "Comida"];
  }
}

function mostrarCategorias(categoriaLista) {
  categoriaLista.forEach((categoria) => {
    const optionSelect = document.createElement("option");
    optionSelect.textContent = categoria;
    optionSelect.value = categoria;
    selectCategoria.appendChild(optionSelect);
    selectFiltrarCategoria.appendChild(optionSelect.cloneNode(true));
  });
}

function filtrarMesGastos(gastosLista) {
  const ahora = new Date();
  const inicioMes = new Date(
    ahora.getFullYear(),
    ahora.getMonth(),
    1,
    0,
    0,
    0,
    0,
  ).getTime();

  const gastosPorMes = gastosLista.filter(
    (g) => g.fecha && g.fecha >= inicioMes,
  );
  return gastosPorMes;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const montoNumber = Number(inputMonto.value);
  if (
    Number.isNaN(montoNumber) ||
    montoNumber <= 0 ||
    montoNumber === Infinity
  ) {
    errorAlert.textContent = "Monto Invalido";
    return;
  } else if (inputDescripcion.value.trim() === "") {
    errorAlert.textContent = "Descripcion Invalida";
    return;
  }
  const datosForm = {
    descripcion: inputDescripcion.value.trim(),
    monto: montoNumber,
    categoria: selectCategoria.value,
    fecha: Date.now(),
  };
  gastos.push(datosForm);
  guardarGastos();
  inputDescripcion.value = "";
  inputMonto.value = "";
  errorAlert.textContent = "";

  mostrarGastos();
});

selectFiltrarCategoria.addEventListener("change", function () {
  actualizarTabla();
});

selectOrdenar.addEventListener("change", function () {
  actualizarTabla();
});

selectAños.addEventListener("change", function () {
  mostrarTablaTotales();
});

selectMeses.addEventListener("change", function () {
  mostrarTablaTotales();
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    inputDescripcion.value = "";
    inputMonto.value = "";
    inputCambioCategoria.value = "";
    errorAlert.textContent = "";
  } else if (
    (evento.altKey && evento.key === "a") ||
    (evento.altKey && evento.key === "A")
  ) {
    inputDescripcion.focus();
  } else if (
    (evento.altKey && evento.key === "s") ||
    (evento.altKey && evento.key === "S")
  ) {
    inputMonto.focus();
  }
});
btnCambioCategoria.addEventListener("click", function () {
  const categoriaNueva = inputCambioCategoria.value;
  if (categoriaNueva.trim() === "") {
    return;
  }
  const categoriaNuevaTrim = categoriaNueva.trim();
  const listaCategoriaNueva = [categoriaNuevaTrim];
  categorias.push(categoriaNuevaTrim);
  mostrarCategorias(listaCategoriaNueva);
  const categoriasTexto = JSON.stringify(categorias);
  localStorage.setItem("categorias", categoriasTexto);
  inputCambioCategoria.value = "";
});
selectFecha.addEventListener("change", function () {
  if (selectFecha.value === "Semana" || selectFecha.value === "Mes") {
    selectPeriodo.value = "Normal";
    ocultarSelectsConcretos();
  }
  actualizarTabla();
});
selectPeriodo.addEventListener("change", function () {
  if (selectPeriodo.value === "Normal") {
    ocultarSelectsConcretos();
    actualizarTabla();
  } else if (selectPeriodo.value === "Año") {
    selectFecha.value = "Todo";
    campoSelectAños.style.display = "flex";
    campoSelectMeses.style.display = "none";
    actualizarTabla();
  } else if (selectPeriodo.value === "Mes") {
    selectFecha.value = "Todo";
    campoSelectMeses.style.display = "flex";
    campoSelectAños.style.display = "flex";
    actualizarTabla();
  }
});
btnGastos.addEventListener("click", function () {
  pestañaGastos.style.display = "flex";
  pestañaIngresos.style.display = "none";
  pestañaInicio.style.display = "none";
  btnGastos.className = "pestañaActiva";
  btnIngresos.className = "";
  btnInicio.className = "";
});
btnIngresos.addEventListener("click", function () {
  pestañaIngresos.style.display = "flex";
  pestañaGastos.style.display = "none";
  pestañaInicio.style.display = "none";
  btnIngresos.className = "pestañaActiva";
  btnGastos.className = "";
  btnInicio.className = "";
});
btnInicio.addEventListener("click", function () {
  pestañaInicio.style.display = "flex";
  pestañaGastos.style.display = "none";
  pestañaIngresos.style.display = "none";
  btnInicio.className = "pestañaActiva";
  btnGastos.className = "";
  btnIngresos.className = "";
  mostrarInicio();
});

///////////////////////INGRESOS///////////////////

const formIngresos = document.getElementById("formularioIngresos");
const descripcionIngreso = document.getElementById("descripcionIngreso");
const montoIngresos = document.getElementById("montoIngreso");
const errorAlertIngresos = document.getElementById("errorAlertIngresos");
const tbodyIngresos = document.getElementById("tbodyIngresos");
const dineroTotalIngresos = document.getElementById("dineroTotalGeneral");
const dineroTotalMes = document.getElementById("totalIngresoMes");
const ingresoMasAltoMes = document.getElementById("ingresoMasAltoMes");
const noHayIngresos = document.getElementById("noHayIngresos");
const selectFiltrarIngresosTiempo = document.getElementById(
  "filtroTiempoHistorial",
);
const btnNuevoRecurrente = document.getElementById("btnNuevoRecurrente");
const formIngresosRecurrentes = document.getElementById(
  "formIngresoRecurrente",
);
const selectFrecuenciaRecurrente = document.getElementById(
  "frecuenciaRecurrente",
);
const selectDiaSemanaRecurrente = document.getElementById(
  "diaSemanaRecurrente",
);
const selectFechaMesRecurrente = document.getElementById(
  "selectFechaMesRecurrente",
);
const btnCancelarRecurrente = document.getElementById("btnCancelarRecurrente");
const inputDescripcionRecurrente = document.getElementById(
  "descripcionRecurrente",
);
const inputMontoRecurrente = document.getElementById("montoRecurrente");
const inputFechaRecurrente = document.getElementById("fechaMesRecurrente");
const errorAlertRecurrentes = document.getElementById("errorAlertRecurrentes");
const ingresosRecurrentesContainer = document.getElementById(
  "recurrentesContainer",
);

let ingresos = leerIngresos();
let ingresosRecurrentes = leerIngresosRecurrentes();

ingresosRecurrentes.forEach((recurrente) => {
  generarIngresosRecurrentes(recurrente);
});
mostrarChipsIngresos(ingresosRecurrentes);
mostrarTablaTotalesIngresos();

function mostrarTablaIngresos(ingresosLista) {
  tbodyIngresos.innerHTML = "";
  ingresosLista.forEach((i) => {
    const tr = document.createElement("tr");
    const tdDescripcion = document.createElement("td");
    tdDescripcion.textContent = i.descripcion;
    const tdFecha = document.createElement("td");
    tdFecha.textContent = new Date(i.fecha).toLocaleDateString();
    const tdMonto = document.createElement("td");
    tdMonto.textContent = i.monto.toFixed(2);
    const tdBtnEliminar = document.createElement("td");
    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btnEliminar";
    btnEliminar.textContent = "X";

    btnEliminar.addEventListener("click", function () {
      ingresos = ingresos.filter(function (ingresosLista) {
        return ingresosLista !== i;
      });
      guardarIngresos();
      mostrarTablaTotalesIngresos();
    });
    tdBtnEliminar.appendChild(btnEliminar);

    tr.appendChild(tdDescripcion);
    tr.appendChild(tdFecha);
    tr.appendChild(tdMonto);
    tr.appendChild(tdBtnEliminar);
    tbodyIngresos.appendChild(tr);
  });
  if (ingresosLista.length === 0) {
    noHayIngresos.style.display = "";
  } else {
    noHayIngresos.style.display = "none";
  }
}

function mostrarChipsIngresos(ingresosRecurrentesLista) {
  ingresosRecurrentesContainer.innerHTML = "";
  ingresosRecurrentesLista.forEach((recurrente) => {
    const chipDiv = document.createElement("div");
    chipDiv.className = "chipContainer";
    const descripcion = document.createElement("span");
    descripcion.textContent = recurrente.descripcion;
    const monto = document.createElement("span");
    monto.textContent = `${recurrente.monto.toFixed(2)}$`;
    const vencimiento = document.createElement("span");
    vencimiento.className = "chipFecha";
    vencimiento.textContent =
      "Próx: " +
      new Date(recurrente.vencimiento).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
      });
    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btnEliminarRecurrente";
    btnEliminar.textContent = "X";
    btnEliminar.addEventListener("click", function () {
      ingresosRecurrentes = ingresosRecurrentes.filter(
        (ingresosRecurrentesLista) => {
          return ingresosRecurrentesLista !== recurrente;
        },
      );
      guardarIngresosRecurrentes();
      mostrarChipsIngresos(ingresosRecurrentes);
    });
    chipDiv.appendChild(descripcion);
    chipDiv.appendChild(monto);
    chipDiv.appendChild(vencimiento);
    chipDiv.appendChild(btnEliminar);
    ingresosRecurrentesContainer.appendChild(chipDiv);
  });
}

function totalIngresos(ingresos) {
  const suma = ingresos.reduce((acc, i) => acc + i.monto, 0);
  return suma;
}

function mostrarTotalesIngresos() {
  dineroTotalIngresos.textContent = `${totalIngresos(ingresos).toFixed(2)}$`;
}

function mostrarIngresosDelMes() {
  dineroTotalMes.textContent = `${totalIngresos(filtrarMesIngresos(ingresos)).toFixed(2)}$`;
}

function ingresoMayorMes() {
  if (listaMontosIngresos(filtrarMesIngresos(ingresos)).length === 0) {
    return 0;
  }
  const mayorIngreso = Math.max(
    ...listaMontosIngresos(filtrarMesIngresos(ingresos)),
  );
  return mayorIngreso;
}

function mostrarIngresoMayorMes() {
  ingresoMasAltoMes.textContent = `${ingresoMayorMes(ingresos).toFixed(2)}$`;
}

function listaMontosIngresos(ingresosLista) {
  const listaMontos = ingresosLista.map((i) => i.monto);
  return listaMontos;
}

function mostrarTablaTotalesIngresos() {
  actualizarTablaIngresos();
  mostrarTotalesIngresos();
  mostrarIngresosDelMes();
  mostrarIngresoMayorMes();
}

function actualizarTablaIngresos() {
  mostrarTablaIngresos(listaFiltradaHistorial(ingresos));
}

function guardarIngresos() {
  const ingresosTexto = JSON.stringify(ingresos);
  localStorage.setItem("ingresos", ingresosTexto);
}

function leerIngresos() {
  try {
    const ingresosTexto = localStorage.getItem("ingresos");
    const ingresosOriginal = JSON.parse(ingresosTexto);
    if (Array.isArray(ingresosOriginal) === false) {
      return [];
    }
    return ingresosOriginal;
  } catch (error) {
    return [];
  }
}

function guardarIngresosRecurrentes() {
  const ingresosRecurrentesTexto = JSON.stringify(ingresosRecurrentes);
  localStorage.setItem("recurrentes", ingresosRecurrentesTexto);
}

function leerIngresosRecurrentes() {
  try {
    const ingresosRecurrentesTexto = localStorage.getItem("recurrentes");
    const ingresosRecurrentesOriginal = JSON.parse(ingresosRecurrentesTexto);
    if (Array.isArray(ingresosRecurrentesOriginal) === false) {
      return [];
    }
    return ingresosRecurrentesOriginal;
  } catch (error) {
    return [];
  }
}

function filtrarMesIngresos(ingresosLista) {
  const ahora = new Date();
  const inicioMes = new Date(
    ahora.getFullYear(),
    ahora.getMonth(),
    1,
    0,
    0,
    0,
    0,
  ).getTime();

  const ingresosPorMes = ingresosLista.filter(
    (i) => i.fecha && i.fecha >= inicioMes,
  );
  return ingresosPorMes;
}

function filtrarSemanaIngresos(ingresosLista) {
  const ahora = new Date();
  const diaSemana = ahora.getDay();
  const diasDesdeLunes = diaSemana === 0 ? 6 : diaSemana - 1;
  const fechaDesdeLunes = new Date(
    ahora.getFullYear(),
    ahora.getMonth(),
    ahora.getDate() - diasDesdeLunes,
    0,
    0,
    0,
    0,
  ).getTime();
  const ingresosPorSemana = ingresosLista.filter(
    (i) => i.fecha >= fechaDesdeLunes,
  );
  return ingresosPorSemana;
}

function listaFiltradaHistorial(ingresosLista) {
  if (selectFiltrarIngresosTiempo.value === "Semana") {
    const historialFiltradoSemana = filtrarSemanaIngresos(ingresosLista);
    return historialFiltradoSemana;
  } else if (selectFiltrarIngresosTiempo.value === "Mes") {
    const historialFiltradoMes = filtrarMesIngresos(ingresosLista);
    return historialFiltradoMes;
  }
  return ingresosLista;
}

function mostrarOcultarFormRecurrente() {
  formIngresosRecurrentes.style.display = "none";
  formIngresos.style.display = "flex";
  inputDescripcionRecurrente.value = "";
  inputMontoRecurrente.value = "";
  selectFrecuenciaRecurrente.value = "cadaMes";
  selectFechaMesRecurrente.style.display = "inline-block";
  selectDiaSemanaRecurrente.style.display = "none";
  selectDiaSemanaRecurrente.value = "1";
  inputFechaRecurrente.value = "";
  errorAlertRecurrentes.textContent = "";
}

function calcularSiguienteVencimiento(vencimiento, frecuencia) {
  const fecha = new Date(vencimiento);
  if (frecuencia === "cadaMes") {
    const siguienteFecha = new Date(
      fecha.getFullYear(),
      fecha.getMonth() + 1,
      fecha.getDate(),
      0,
      0,
      0,
      0,
    ).getTime();
    return siguienteFecha;
  } else if (frecuencia === "cadaSemana") {
    const siguienteFecha = new Date(
      fecha.getFullYear(),
      fecha.getMonth(),
      fecha.getDate() + 7,
      0,
      0,
      0,
      0,
    ).getTime();
    return siguienteFecha;
  } else {
    throw new Error("Frecuencia Rota");
  }
}

function generarIngresosRecurrentes(recurrente) {
  const hoy = Date.now();
  let vencimientoActual = recurrente.vencimiento;
  while (hoy >= vencimientoActual) {
    const ingresoNuevo = {
      descripcion: recurrente.descripcion,
      monto: recurrente.monto,
      fecha: vencimientoActual,
    };
    ingresos.push(ingresoNuevo);
    guardarIngresos();
    vencimientoActual = calcularSiguienteVencimiento(
      vencimientoActual,
      recurrente.frecuencia,
    );
    recurrente.vencimiento = vencimientoActual;
    guardarIngresosRecurrentes();
  }
}

formIngresos.addEventListener("submit", function (e) {
  e.preventDefault();
  const montoNumber = Number(montoIngresos.value);
  if (
    Number.isNaN(montoNumber) ||
    montoNumber <= 0 ||
    montoNumber === Infinity
  ) {
    errorAlertIngresos.textContent = "Monto invalido";
    return;
  } else if (descripcionIngreso.value.trim() === "") {
    errorAlertIngresos.textContent = "Descripcion invalida";
    return;
  }
  const datosIngresos = {
    descripcion: descripcionIngreso.value.trim(),
    monto: montoNumber,
    fecha: Date.now(),
  };
  ingresos.push(datosIngresos);
  guardarIngresos();
  descripcionIngreso.value = "";
  montoIngresos.value = "";
  errorAlertIngresos.textContent = "";

  mostrarTablaTotalesIngresos();
});

selectFiltrarIngresosTiempo.addEventListener("change", function () {
  actualizarTablaIngresos();
});
btnNuevoRecurrente.addEventListener("click", function () {
  formIngresosRecurrentes.style.display = "flex";
  formIngresos.style.display = "none";
});
selectFrecuenciaRecurrente.addEventListener("change", function () {
  if (selectFrecuenciaRecurrente.value === "cadaSemana") {
    selectDiaSemanaRecurrente.style.display = "inline-block";
    selectFechaMesRecurrente.style.display = "none";
  } else if (selectFrecuenciaRecurrente.value === "cadaMes") {
    selectFechaMesRecurrente.style.display = "inline-block";
    selectDiaSemanaRecurrente.style.display = "none";
  }
});
formIngresosRecurrentes.addEventListener("submit", function (e) {
  e.preventDefault();
  const montoNumber = Number(inputMontoRecurrente.value);
  const fechaNumber = Number(inputFechaRecurrente.value);
  const diaSemanaNumber = Number(selectDiaSemanaRecurrente.value);
  if (
    Number.isNaN(montoNumber) ||
    montoNumber <= 0 ||
    montoNumber === Infinity
  ) {
    errorAlertRecurrentes.textContent = "Monto invalido";
    return;
  } else if (inputDescripcionRecurrente.value.trim() === "") {
    errorAlertRecurrentes.textContent = "Descripcion invalida";
    return;
  }
  let ingresoRecurrenteDatos;
  if (selectFrecuenciaRecurrente.value === "cadaMes") {
    if (
      Number.isInteger(fechaNumber) === false ||
      fechaNumber > 28 ||
      fechaNumber <= 0
    ) {
      errorAlertRecurrentes.textContent = "fecha invalida";
      return;
    }
    const ahora = new Date();
    const mesVencimiento =
      fechaNumber >= ahora.getDate() ? ahora.getMonth() : ahora.getMonth() + 1;
    const proximoVencimiento = new Date(
      ahora.getFullYear(),
      mesVencimiento,
      fechaNumber,
      0,
      0,
      0,
      0,
    ).getTime();
    ingresoRecurrenteDatos = {
      descripcion: inputDescripcionRecurrente.value.trim(),
      monto: montoNumber,
      frecuencia: selectFrecuenciaRecurrente.value,
      fecha: fechaNumber,
      vencimiento: proximoVencimiento,
    };
  } else if (selectFrecuenciaRecurrente.value === "cadaSemana") {
    const ahora = new Date();
    let diferencia = diaSemanaNumber - ahora.getDay();
    if (diferencia < 0) {
      diferencia += 7;
    }
    const proximoVencimiento = new Date(
      ahora.getFullYear(),
      ahora.getMonth(),
      diferencia + ahora.getDate(),
      0,
      0,
      0,
      0,
    ).getTime();
    ingresoRecurrenteDatos = {
      descripcion: inputDescripcionRecurrente.value.trim(),
      monto: montoNumber,
      frecuencia: selectFrecuenciaRecurrente.value,
      dia: selectDiaSemanaRecurrente.value,
      vencimiento: proximoVencimiento,
    };
  }
  ingresosRecurrentes.push(ingresoRecurrenteDatos);
  guardarIngresosRecurrentes();
  mostrarChipsIngresos(ingresosRecurrentes);
  mostrarOcultarFormRecurrente();
});
btnCancelarRecurrente.addEventListener("click", function () {
  mostrarOcultarFormRecurrente();
});

//////////////////////////////INICIO////////////////////////

const balanceTotal = document.getElementById('balanceTotal');
const balanceEstado = document.getElementById('balanceEstado');
const ingresosMes = document.getElementById('ingresoTotalMes');
const gastosMes = document.getElementById('gastoTotalMes');
const balanceMes = document.getElementById('balanceTotalMes');
const tasaAhorro = document.getElementById('tasaAhorro');
const mensajeAhorro = document.getElementById('mensajeAhorro');
const mensajeMesActualInicio = document.getElementById('mesActualInicio');
const comparacionMeses = document.getElementById('comparacionMeses');
const mensajeComparacion = document.getElementById('rangoDeComparacion');
const categoriasTopContainer = document.getElementById('categoriasTop');
const ultimosMovimientosContainer = document.getElementById('ultimosMovimientos');
const mensajeRecientes = document.getElementById('mensajeMovimientos');
const proximosRecurrentes = document.getElementById('proximosIngresos');
const mensajeProximosIngresos = document.getElementById('mensajeProximosRecurrentes');

mostrarInicio();

function mostrarInicio() {
  mostrarBalanceTotal();
  ingresosTotalesMes();
  gastosTotalesMes();
  mostrarBalanceMes();
  mostrarTasaDeAhorro();
  calculoMesActualInicio();
  mostrarComparacionMes();
  mostrarTopCategorias();
  mostrarUltimosMovimientos();
  mostrarProximosRecurrentes();
}

function balanceTotalCalculo() {
  const gastosTotal = totales(gastos);
  const ingresosTotal = totalIngresos(ingresos);
  const sumaBalance = ingresosTotal - gastosTotal;
  return sumaBalance
}
function mostrarBalanceTotal() {
  const balance = balanceTotalCalculo();
  balanceTotal.textContent = `${balance.toFixed(2)}$`;
  if (balance >= 0) {
    balanceEstado.textContent = 'Positivo'
  } else {
    balanceEstado.textContent = 'Negativo';
  }
}
function ingresosTotalesMes() {
  ingresosMes.textContent = `${totalIngresos(filtrarMesIngresos(ingresos)).toFixed(2)}$`;
}
function gastosTotalesMes() {
  gastosMes.textContent = `${totales(filtrarMesGastos(gastos)).toFixed(2)}$`;
}
function balanceMesCalculo() {
  const ingresosMes = totalIngresos(filtrarMesIngresos(ingresos));
  const gastosMes = totales(filtrarMesGastos(gastos));
  const sumaBalanceMes = ingresosMes - gastosMes;
  return sumaBalanceMes;
}
function mostrarBalanceMes() {
  const balanceTotalMes = balanceMesCalculo();
  if (balanceTotalMes === 0) {
    balanceMes.textContent = '0.00$';
    balanceMes.style.color = '#6ee7a8';
  } else if (balanceTotalMes < 0) {
    balanceMes.style.color = '#ff9b7a';
    balanceMes.textContent = `${balanceTotalMes.toFixed(2)}$`;
  } else {
    balanceMes.textContent = `${balanceTotalMes.toFixed(2)}$`;
    balanceMes.style.color = '#6ee7a8';
  }
}
function tasaDeAhorro() {
  const gastosTotal = totales(gastos);
  const ingresosTotal = totalIngresos(ingresos);
  if (gastosTotal > ingresosTotal) {
   return 'deficit';
  } else if(ingresosTotal === 0 && gastosTotal === 0) {
    return 'sinMovimientos';
  } else {
    const tasaTotal = (((ingresosTotal - gastosTotal) / ingresosTotal) * 100);
    return tasaTotal;
  }
}
function mostrarTasaDeAhorro() {
  const tasaTotal = tasaDeAhorro();
  if (tasaTotal === 'deficit') {
    tasaAhorro.textContent = '0%';
    mensajeAhorro.textContent = 'No se conserva nada';
  } else if (tasaTotal === 'sinMovimientos') {
    tasaAhorro.textContent = '0%';
    mensajeAhorro.textContent = 'No hay movimientos'
  } else {
    tasaAhorro.textContent = `${tasaTotal.toFixed(0)}%`;  
    mensajeAhorro.textContent = 'de tus ingresos se conserva un';
  }
}
function calculoMesActualInicio() {
  const ahora = new Date();
  mensajeMesActualInicio.textContent = `Mes actual · ${new Date(ahora).toLocaleDateString('es-ES', {month: 'long'})}`
}
function filtrarMesAnteriorGastos(gastosLista) {
  const ahora = new Date();
  const inicioMesAnterior = new Date(
    ahora.getFullYear(),
    ahora.getMonth() - 1,
    1,
  )
  const ultimoDiaMes = new Date(
    ahora.getFullYear(),
    ahora.getMonth() - 1,
    ahora.getDate() + 1,
  )
  const inicioMesActual = new Date(ahora.getFullYear(), ahora.getMonth(), 1);
  const limite = Math.min(ultimoDiaMes, inicioMesActual);
  const gastosFiltradosMes = gastosLista.filter((g) => g.fecha >= inicioMesAnterior && g.fecha < limite);
  return gastosFiltradosMes;
}
function calcularComparacionMes() {
  const gastosTotal = totales(filtrarMesGastos(gastos));
  const gastosTotalMesAnterior = totales(filtrarMesAnteriorGastos(gastos));
  if (gastosTotalMesAnterior === 0) {return 'invalido';}
  else {
  const comparacionTotal = (((gastosTotal - gastosTotalMesAnterior) / gastosTotalMesAnterior) * 100);
  return comparacionTotal;
  }
}
function mostrarComparacionMes() {
  const comparacionTotal = calcularComparacionMes();
  if (comparacionTotal === 'invalido') {
    mensajeComparacion.textContent = 'No hay datos suficientes';
    comparacionMeses.textContent = '0%'
  } else if (comparacionTotal < 0){
    mensajeComparacion.textContent = 'Gastas menos que en los mismos días del mes pasado';
    comparacionMeses.textContent = `${comparacionTotal.toFixed(0)}%`
  } else if (comparacionTotal > 0) {
    mensajeComparacion.textContent = 'Gastas más que en los mismos días del mes pasado';
    comparacionMeses.textContent = `${comparacionTotal.toFixed(0)}%`
  } else if (comparacionTotal === 0) {
    mensajeComparacion.textContent = 'Gastas lo mismo que en los mismos días del mes pasado';
    comparacionMeses.textContent = `${comparacionTotal.toFixed(0)}%`
  }
}
function llamarTotalCategoria(categorias, gastos) {
  const categoriasResumen = [];
  categorias.forEach((categoria) => {
    const sumaCategoria = totalesCategoria(filtrarMesGastos(gastos), categoria);
    const resumen = {
      suma: sumaCategoria,
      nombre: categoria,
    }
    categoriasResumen.push(resumen);
  })
  return categoriasResumen;
}
function ordenarTopCategorias(categoriasLista) {  
  return categoriasLista.sort((a, b) => b.suma - a.suma).slice(0, 3);
}
function mostrarTopCategorias() {
  const resumenes = llamarTotalCategoria(categorias, filtrarMesGastos(gastos));
  const topCategorias = ordenarTopCategorias(resumenes);
  const totalMes = totales(filtrarMesGastos(gastos));
  categoriasTopContainer.innerHTML = '';
  topCategorias.forEach((resumen) => {
    if (resumen.suma === 0){
      return;
    }
    const liCategoria = document.createElement('li');
    const divFilaTop = document.createElement('div');
    divFilaTop.className = 'filaTop';
    const nombreCategoria = document.createElement('span');
    nombreCategoria.textContent = resumen.nombre;
    const porcentajeCategoria = document.createElement('span');
    const porcentaje = ((resumen.suma / totalMes) * 100);
    porcentajeCategoria.textContent = `${porcentaje.toFixed(0)}%`;
    const divRiel = document.createElement('div');
    divRiel.className = 'riel';
    const divRelleno = document.createElement('div');
    divRelleno.className = 'relleno';
    divRelleno.style.width = `${porcentaje}%`;
    divFilaTop.appendChild(nombreCategoria);
    divFilaTop.appendChild(porcentajeCategoria);
    divRiel.appendChild(divRelleno);
    liCategoria.appendChild(divFilaTop);
    liCategoria.appendChild(divRiel);
    categoriasTopContainer.appendChild(liCategoria);
  });
}
function calcularUltimosMoviementos(gastosLista, ingresosLista) {
  const gastosTipo = gastosLista.map((gasto) => ({...gasto ,tipo: 'gasto'}));
  const ingresosTipo = ingresosLista.map((ingreso) => ({...ingreso, tipo: 'Ingreso'}));
  const movimientos = [...gastosTipo, ...ingresosTipo];
  return movimientos.sort((a, b) => b.fecha - a.fecha).slice(0, 5);
}
function mostrarUltimosMovimientos() {
  const movimientos = calcularUltimosMoviementos(gastos, ingresos);
  ultimosMovimientosContainer.innerHTML = '';
  if (movimientos.length === 0) {
    mensajeRecientes.textContent = 'No hay movimientos';
    return;
  }
  movimientos.forEach(movimiento => {
    const li = document.createElement('li');
    const divBloqueIzq = document.createElement('div');
    divBloqueIzq.className = 'bloqueIzquierda';
    const spanDescripcion = document.createElement('span');
    spanDescripcion.className = 'movDescripcion';
    spanDescripcion.textContent = movimiento.descripcion;
    const spanEtiqueta = document.createElement('span');
    spanEtiqueta.className = 'movEtiqueta';
    const divBloqueDcha = document.createElement('div');
    divBloqueDcha.className = 'bloqueDcha';
    const spanMonto = document.createElement('span');
    spanMonto.className = 'movMonto';
    const spanFecha = document.createElement('span');
    spanFecha.className = 'movFecha';
    spanFecha.textContent = `${new Date(movimiento.fecha).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}`;

    if (movimiento.tipo === 'Ingreso') {
      li.className = 'movIngreso';
      spanEtiqueta.textContent = movimiento.tipo;
      spanMonto.textContent = `+${movimiento.monto.toFixed(2)}$`;
    } else {
      li.className = 'movGasto';
      spanEtiqueta.textContent = movimiento.categoria;
      spanMonto.textContent = `-${movimiento.monto.toFixed(2)}$`;
    }

    divBloqueIzq.appendChild(spanDescripcion);
    divBloqueIzq.appendChild(spanEtiqueta);
    divBloqueDcha.appendChild(spanMonto);
    divBloqueDcha.appendChild(spanFecha);
    li.appendChild(divBloqueIzq)
    li.appendChild(divBloqueDcha);
    ultimosMovimientosContainer.appendChild(li);
  });
}
function calcularProximosIngresos(recurrentesLista) {
  const recurrentesOrdenados = recurrentesLista.slice().sort((a, b) => a.vencimiento - b.vencimiento);
   return recurrentesOrdenados.slice(0, 2);
}
function mostrarProximosRecurrentes() {
  const recurrentes = calcularProximosIngresos(ingresosRecurrentes);
  proximosRecurrentes.innerHTML = '';
  mensajeProximosIngresos.textContent = '';
  if (recurrentes.length === 0) {
    mensajeProximosIngresos.textContent = 'No hay ingresos programados';
    return;
  }
    recurrentes.forEach((recurrente) => {
      const li = document.createElement('li');
      const divBloqueIzq = document.createElement('div');
      divBloqueIzq.className = 'bloqueIzquierda';
      const spanDescripcion = document.createElement('span');
      spanDescripcion.textContent = recurrente.descripcion;
      const spanVencimiento = document.createElement('span');
      spanVencimiento.className = 'recVencimiento';
      spanVencimiento.textContent = `Próx: ${new Date(recurrente.vencimiento).toLocaleDateString("es-ES", { day: "numeric", month: "short"})}`;
      const divBloqueDcha = document.createElement('div');
      divBloqueDcha.className = 'bloqueDcha';
      const spanMonto = document.createElement('span');
      spanMonto.className = 'recMonto';
      spanMonto.textContent = `+${recurrente.monto.toFixed(2)}$`;
      
      divBloqueIzq.appendChild(spanDescripcion);
      divBloqueIzq.appendChild(spanVencimiento);
      divBloqueDcha.appendChild(spanMonto);
      li.appendChild(divBloqueIzq);
      li.appendChild(divBloqueDcha);
      proximosRecurrentes.appendChild(li);
    })
  }