import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Project = {
  title: string;
  description: string;
  tech: string[];
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  domain = 'kamilahmad.dev';

  skills = [
    'Angular 8–14', 'TypeScript', 'JavaScript ES6+', 'RxJS',
    'AG Grid', 'Custom Data Grid', 'Highcharts', 'Highstock',
    'Leaflet', 'SCSS', 'Micro Frontend', 'REST APIs',
    'Node.js Basic', 'MySQL', 'Git', 'Jira'
  ];

  projects: Project[] = [
    {
      title: 'NeuralGrid UI Framework',
      description: 'Reusable Angular component library with custom grid, theming, export, inline editing and enterprise-ready UI components.',
      tech: ['Angular', 'SCSS', 'Reusable Components', 'Grid']
    },
    {
      title: 'Power Monitoring Dashboard',
      description: 'Real-time monitoring dashboard for power and energy systems with charts, maps and optimized polling.',
      tech: ['Angular 14', 'RxJS', 'Highcharts', 'Leaflet']
    },
    {
      title: 'Custom Data Grid',
      description: 'Advanced grid with sorting, filtering, inline editing, drag-drop columns, state persistence and exports.',
      tech: ['Angular', 'AG Grid', 'TypeScript', 'RxJS']
    },
    {
      title: 'Enterprise Reporting Apps',
      description: 'Multiple dashboard and reporting applications including Veras Reporting, AirAttix and GrameenPay.',
      tech: ['Angular', 'Ionic', 'REST APIs', 'Charts']
    }
  ];

  experience = [
    {
      company: 'Larsen & Toubro (L&T)',
      role: 'Senior Angular Developer',
      duration: 'April 2023 – Present',
      points: [
        'Developing enterprise-level monitoring dashboards using Angular 14.',
        'Built NeuralGrid UI Framework reusable Angular component library.',
        'Implemented advanced data grids, Highcharts visualizations and RxJS optimized API polling.',
        'Worked on Light/Dark theming using SCSS design tokens.'
      ]
    },
    {
      company: 'Prismatic Softwares Pvt. Ltd.',
      role: 'Angular Developer',
      duration: 'Feb 2019 – March 2023',
      points: [
        'Built custom data grid with inline editing, drag-drop, sorting and filtering persistence.',
        'Integrated Highcharts dashboards and Leaflet map modules.',
        'Delivered multiple enterprise applications for clients.'
      ]
    }
  ];
}
