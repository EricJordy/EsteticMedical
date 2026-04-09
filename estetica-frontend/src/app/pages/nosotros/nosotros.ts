import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css'
})
export class Nosotros {
  valores = [
    {
      icono: '🛡️',
      titulo: 'Seguridad',
      descripcion: 'Todos los procedimientos se realizan bajo los más altos estándares de seguridad médica.'
    },
    {
      icono: '🎯',
      titulo: 'Precisión',
      descripcion: 'Técnicas de última generación para resultados exactos y naturales.'
    },
    {
      icono: '❤️',
      titulo: 'Compromiso',
      descripcion: 'Te acompañamos antes, durante y después de cada procedimiento.'
    },
    {
      icono: '✨',
      titulo: 'Excelencia',
      descripcion: 'Formación continua y actualización permanente en las últimas técnicas estéticas.'
    }
  ];
}