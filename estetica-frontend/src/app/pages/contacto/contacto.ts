import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  enviando = false;
  enviado = false;

  formulario = {
    nombre: '',
    email: '',
    telefono: '',
    servicio: '',
    mensaje: ''
  };

  enviarFormulario() {
    if (!this.formulario.nombre || !this.formulario.email) {
      alert('Por favor completa los campos obligatorios.');
      return;
    }
    this.enviando = true;
    // Simulación de envío (luego conectaremos con Django)
    setTimeout(() => {
      this.enviando = false;
      this.enviado = true;
      this.formulario = { nombre: '', email: '', telefono: '', servicio: '', mensaje: '' };
      setTimeout(() => this.enviado = false, 5000);
    }, 1500);
  }
}