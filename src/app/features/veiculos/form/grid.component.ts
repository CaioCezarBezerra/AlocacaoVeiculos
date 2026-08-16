import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatExpansionModule } from '@angular/material/expansion';

export interface PeriodicElement {
  modelo: string;
  placa: string;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { modelo: 'Modelo 1', placa: 'PLACA 1', weight: 1.0079, symbol: 'H' },
  { modelo: 'Modelo 2', placa: 'PLACA 2', weight: 4.0026, symbol: 'He' },
  { modelo: 'Modelo 3', placa: 'PLACA 3', weight: 6.941, symbol: 'Li' },
  { modelo: 'Modelo 4', placa: 'PLACA 4', weight: 9.0122, symbol: 'Be' },
  { modelo: 'Modelo 5', placa: 'PLACA 5', weight: 10.811, symbol: 'B' },
];

@Component({
  selector: 'app-grid',
  imports: [
    FormsModule,
    MatPaginatorModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatExpansionModule
  ],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.scss',
})
export class GridComponent implements AfterViewInit {

  displayedColumns: string[] = [
    'modelo',
    'placa',
    'weight',
    'symbol',
    'acoes'
  ];

  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  @ViewChild(MatPaginator)
  paginador!: MatPaginator;

  editando: PeriodicElement | null = null;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginador;
  }

  editar(element: PeriodicElement) {
    this.editando = element;
  }

  salvar(element: PeriodicElement) {
    console.log('Dados alterados:', element);

    this.editando = null;
  }

  excluir(element: PeriodicElement) {
    console.log('Excluir:', element);
  }
}