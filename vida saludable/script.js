document.getElementById("cambiarTexto").addEventListener("click", function() {
    document.getElementById("miParrafo").textContent = "vida saludave :(";
  });
  
  document.getElementById("validarBtn").addEventListener("click", function() {
    let nombre = document.getElementById("nombre").value;
    if (nombre === "") {
      alert("escribe tu nombre.");
    } else {
      alert("Gracias " + nombre + ",eres genial");
    }
  });