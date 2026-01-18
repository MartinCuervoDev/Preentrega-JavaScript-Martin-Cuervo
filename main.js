// ----------------- ESTADO -----------------
const pinGuardado = "1234";
let intentos = 3;
let turnoReservado = "";
const turnoDisponible = "16:00";

// Confirmación
let accionPendiente = null; // "reservar" | "cancelar" | null

// ----------------- UI -----------------
const $ = (id) => document.getElementById(id);

const loginCard = $("loginCard");
const panelCard = $("panelCard");

const pinInput = $("pinInput");
const btnLogin = $("btnLogin");
const triesLeft = $("triesLeft");

const btnVerTurnos = $("btnVerTurnos");
const btnReservar = $("btnReservar");
const btnCancelar = $("btnCancelar");
const btnMiTurno = $("btnMiTurno");
const btnSalir = $("btnSalir");

const btnSi = $("btnSi");
const btnNo = $("btnNo");
const confirmHint = $("confirmHint");

const msg = $("msg");
const loginMsg = $("loginMsg");

// ----------------- Funciones -----------------
function setLoginMensaje(texto, tipo = "") {
  loginMsg.className = "";
  if (tipo) loginMsg.classList.add(tipo);
  loginMsg.textContent = texto;
}

function setMensaje(texto, tipo = "") {
  msg.classList.remove("danger", "ok");
  if (tipo) msg.classList.add(tipo);
  msg.textContent = texto;
}

function mostrarPanel() {
  loginCard.classList.add("hidden");
  panelCard.classList.remove("hidden");
  setMensaje("", "ok");
  activarPanel();
}

function activarPanel() {
  setPanelEnabled(true);
  limpiarConfirmacion();

  btnSi.disabled = true;
  btnNo.disabled = true;
  confirmHint.classList.add("hidden");
}

function setPanelEnabled(enabled) {
  const botones = [btnVerTurnos, btnReservar, btnCancelar, btnMiTurno, btnSalir];
  botones.forEach((b) => (b.disabled = !enabled));
}

function pedirConfirmacion(accion) {
  accionPendiente = accion;
  btnSi.disabled = false;
  btnNo.disabled = false;
  confirmHint.classList.remove("hidden");

  if (accion === "reservar") {
    setMensaje(`¿Confirmás reservar el turno de las ${turnoDisponible}?`);
  }
  if (accion === "cancelar") {
    setMensaje("¿Confirmás cancelar tu turno?");
  }
}

function limpiarConfirmacion() {
  accionPendiente = null;
  btnSi.disabled = true;
  btnNo.disabled = true;
  confirmHint.classList.add("hidden");
}
function volverAlInicio() {
  // Reset de estado
  intentos = 3;
  turnoReservado = "";
  accionPendiente = null;

  // Reset UI login
  pinInput.value = "";
  pinInput.disabled = false;
  btnLogin.disabled = false;
  setLoginMensaje("");

  // Ocultar panel / mostrar login
  panelCard.classList.add("hidden");
  loginCard.classList.remove("hidden");

  // Limpiar panel
  setMensaje("");
}

// ----------------- INIT -----------------
setLoginMensaje("");

// ----------------- LOGIN -----------------
btnLogin.addEventListener("click", () => {
  const ingreso = pinInput.value.trim();

  if (ingreso === pinGuardado) {
    setLoginMensaje("PIN correcto.", "ok");
    mostrarPanel();
    return;
  }
  intentos--;
  setLoginMensaje(
    `PIN incorrecto. Te quedan ${intentos} intento(s).`,"danger"
  );

  pinInput.value = "";
  pinInput.focus();

  if (intentos <= 0) {
    setLoginMensaje("No pudiste ingresar. Recuperá tu PIN.", "danger");
    btnLogin.disabled = true;
    pinInput.disabled = true;
  }
});

pinInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") btnLogin.click();
});

// ----------------- PANEL ACCIONES -----------------
btnVerTurnos.addEventListener("click", () => {
  limpiarConfirmacion();

  if (turnoReservado === "") {
    setMensaje(`El turno disponible es: ${turnoDisponible}`);
  } else {
    setMensaje(
      `No hay turnos disponibles.\nYa reservaste el último turno disponible de las ${turnoReservado}`
    );
  }
});

btnReservar.addEventListener("click", () => {
  limpiarConfirmacion();

  if (turnoReservado !== "") {
    setMensaje(
      "Ya tenés un turno reservado. No podés reservar otro.",
      "danger"
    );
    return;
  }

  pedirConfirmacion("reservar");
});

btnCancelar.addEventListener("click", () => {
  limpiarConfirmacion();

  if (turnoReservado === "") {
    setMensaje("No tenés turnos reservados para cancelar.", "danger");
    return;
  }

  pedirConfirmacion("cancelar");
});

btnMiTurno.addEventListener("click", () => {
  limpiarConfirmacion();

  if (turnoReservado !== "") {
    setMensaje(`Tu turno es a las: ${turnoReservado}`);
  } else {
    setMensaje("No tenés turnos reservados por el momento.");
  }
});

btnSalir.addEventListener("click", () => {
  volverAlInicio();
});

// ----------------- CONFIRMAR SÍ/NO -----------------
btnSi.addEventListener("click", () => {
  if (accionPendiente === "reservar") {
    turnoReservado = turnoDisponible;
    setMensaje("Tu turno se reservó correctamente.", "ok");
  } else if (accionPendiente === "cancelar") {
    turnoReservado = "";
    setMensaje("Tu turno se canceló correctamente.", "ok");
  }
  limpiarConfirmacion();
});

btnNo.addEventListener("click", () => {
  if (accionPendiente === "reservar") {
    setMensaje("Lo siento, no tengo otro turno disponible en este momento.");
  } else if (accionPendiente === "cancelar") {
    setMensaje("Tu turno sigue reservado.");
  }
  limpiarConfirmacion();
});