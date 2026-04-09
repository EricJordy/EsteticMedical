import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class Servicios {
  cirugiasPlasticas = [
    {
      icono: '✂️',
      nombre: 'Liposucción',
      descripcion: 'Eliminación de grasa localizada mediante técnicas mínimamente invasivas para moldear tu silueta.'
    },
    {
      icono: '🌀',
      nombre: 'Lipoescultura',
      descripcion: 'Redefinición del contorno corporal extrayendo e inyectando grasa en zonas estratégicas.'
    },
    {
      icono: '⭕',
      nombre: 'Aumento de Busto',
      descripcion: 'Implantes de alta calidad con resultados naturales, adaptados a tu anatomía y deseos.'
    },
    {
      icono: '💆',
      nombre: 'Cirugía Facial',
      descripcion: 'Procedimientos para rejuvenecer y armonizar los rasgos del rostro con resultados naturales.'
    },
    {
      icono: '👃',
      nombre: 'Rinoplastia',
      descripcion: 'Corrección y embellecimiento de la nariz mejorando tanto la estética como la funcionalidad.'
    },
    {
      icono: '👁️',
      nombre: 'Blefaroplastia',
      descripcion: 'Rejuvenecimiento del área de los ojos eliminando el exceso de piel y bolsas.'
    }
  ];

  medicinaEstetica = [
    {
      icono: '🩸',
      nombre: 'Plasma Rico en Plaquetas',
      descripcion: 'Tratamiento regenerativo con factores de crecimiento propios para rejuvenecer la piel.'
    },
    {
      icono: '💉',
      nombre: 'Toxina Botulínica',
      descripcion: 'Reducción de arrugas de expresión con resultados naturales y duraderos hasta 6 meses.'
    },
    {
      icono: '💧',
      nombre: 'Ácido Hialurónico',
      descripcion: 'Relleno de arrugas y voluminización de labios y pómulos con resultados inmediatos.'
    },
    {
      icono: '〰️',
      nombre: 'Hidrolipoclasia Ultrasónica',
      descripcion: 'Destrucción de células de grasa localizada mediante ultrasonido sin cirugía.'
    },
    {
      icono: '🔵',
      nombre: 'Cavitación Ultrasónica',
      descripcion: 'Reducción de medidas y celulitis mediante ondas ultrasónicas de alta frecuencia.'
    },
    {
      icono: '✨',
      nombre: 'Mesoterapia',
      descripcion: 'Microinyecciones de vitaminas y minerales para revitalizar la piel y reducir grasa.'
    }
  ];
}