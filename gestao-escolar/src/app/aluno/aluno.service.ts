import { Injectable } from '@angular/core';
import { Aluno } from './aluno.model';
@Injectable({ providedIn: 'root' })
export class AlunoService {
    private alunos: Aluno[] = [
        { id: 1, nome: 'João Silva', matricula: '2023101', curso: 'Engenharia' },
        { id: 2, nome: 'Maria Oliveira', matricula: '2023102', curso: 'Administração' }
    ];
    /** Retorna uma cópia para evitar mutação externa */
    listar(): Aluno[] {
        return [...this.alunos];
    }
    /** Adiciona um aluno (apenas em memória) */
    adicionar(aluno: Omit<Aluno, 'id'>): void {
        const novo: Aluno = { id: this.alunos.length + 1, ...aluno };
        this.alunos.push(novo);
    }
}