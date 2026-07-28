import { jsPDF } from "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/+esm";

const root=document.getElementById("root")

const formulario=document.createElement("form")
formulario.className="contenedor"

const titulo = document.createElement("h2");
titulo.textContent = "Generar PDF";

const inputNombre = document.createElement("input");
inputNombre.type = "text";
inputNombre.placeholder = "Nombre";


const inputCorreo = document.createElement("input");
inputCorreo.type = "email";
inputCorreo.placeholder = "Correo";

const boton = document.createElement("button");
boton.type = "submit";
boton.textContent = "Generar PDF";

formulario.append(
    titulo,
    inputNombre,
    inputCorreo,
    boton
);

root.appendChild(formulario);

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const pdf = new jsPDF();

    pdf.setFontSize(18);
    pdf.text("Datos del Usuario", 20, 20);

    pdf.setFontSize(12);
    pdf.text(`Nombre: ${inputNombre.value}`, 20, 40);
    pdf.text(`Correo: ${inputCorreo.value}`, 20, 50);

    pdf.save("usuario.pdf");
});