const bienvenido = alert("Bienvenido");

let pinGuardado = "1234";
let turnoReservado = "";
let turnoDisponible = "16:00";

function validarPin() {
  for (let i = 2; i >= 0; i--) {
    let ingreso = prompt("Ingrese su PIN");
    if (pinGuardado === ingreso) {
      alert(`Bienvenido a la peluquería`);
      return true;
    } else {
      alert("Error. Te quedan " + i + " intentos");
    }
  }
  return false;
}
function mostrarPanel() {
  let ingresoValido = validarPin();
  if (ingresoValido) {
    let opcion = prompt(
      "Elegí una opción: \n 1- Ver turnos disponibles. \n 2- Reservar turno. \n 3- Cancelar turno. \n 4- Ver mi turno. \n Presioná X para salir."
    );
    while (opcion != "x") {
      if (opcion == "1") {
        verTurnos();
      } else if (opcion == "2") {
        reservarTurno();
      } else if (opcion == "3") {
        cancelarTurno();
      } else if (opcion == "4") {
				verMiTurno();
	  }
      opcion = prompt(
        "Elegí una opción: \n 1- Ver turnos disponibles. \n 2- Reservar turno. \n 3- Cancelar turno. \n 4- Ver mi turno. \n Presioná X para salir."
      );
    }
  } else {
    alert("No pudiste ingresar, recupera tu PIN");
  }
}
mostrarPanel();

function verTurnos() {
  if (turnoReservado === "") {
    alert("El turno disponible es: " + turnoDisponible);
  } else {
    alert("No hay turnos disponibles. Ya reservaste el último turno disponible de las " + turnoReservado);
  }
}

function reservarTurno() {
  if (turnoReservado != "") {
    alert("Ya tenés un turno reservado. No podés reservar otro.");
    return;
  }

  let confirmacion = prompt("¿Querés reservar ese turno? si/no");
  if (confirmacion == "si") {
    turnoReservado = turnoDisponible;
    alert("Tu turno se reservó correctamente");
  } else {
    alert("Lo siento, no tengo otro turno disponible en este momento");
  }
}

function cancelarTurno() {
  let cancelTurno = prompt("¿Querés cancelar el turno? si/no");
  if (cancelTurno == "si") {
    turnoReservado = "";
    alert("Tu turno se canceló correctamente");
  } else {
    alert("Tu turno sigue reservado");
  }
}

function verMiTurno() {
	if (turnoReservado != "") {
	alert ("Tu turno es a las: "+ turnoReservado);
} else {
	alert ("No tenés turnos reservados por el momento")
}}
