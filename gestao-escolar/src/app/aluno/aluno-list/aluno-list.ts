import { Component, OnInit } from '@angular/core';
import { AlunoService } from '../aluno.service';
import { Aluno } from '../aluno.model';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-aluno-list',
  templateUrl: './aluno-list.html',
  imports: [CommonModule]
})
export class AlunoList implements OnInit {
  alunos: Aluno[] = [];
  constructor(private alunoService: AlunoService) { }
  ngOnInit(): void {
    this.alunos = this.alunoService.listar();
  }
}