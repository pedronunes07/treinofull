import { Component } from '@angular/core';
import { AlunoService } from '../aluno.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-aluno-add',
  templateUrl: './aluno-add.html',
  imports: [FormsModule]
})
export class AlunoAdd {
  nome = '';
  matricula = '';
  curso = '';
  constructor(private alunoService: AlunoService, private router: Router) { }
  adicionar(): void {
    if (this.nome.trim() && this.matricula.trim() && this.curso.trim()) {
      this.alunoService.adicionar({
        nome: this.nome,
        matricula: this.matricula,
        curso: this.curso
      });
      alert('Aluno adicionado com sucesso!');
      this.nome = this.matricula = this.curso = '';
      this.router.navigate(['/aluno-list']);
    }
  }
}