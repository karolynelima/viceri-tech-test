import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

/**
 * Componente compartilhado de header de páginas de listagem.
 * Exibe título, subtítulo opcional, campo de busca e botão de ação principal.
 * Pensado para reutilizar entre MFEs (ex: Pessoas, Planos, etc.).
 */
@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule],
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.scss']
})
export class PageHeaderComponent {
  /** Título principal da página */
  @Input() title: string = '';
  /** Subtítulo opcional */
  @Input() subtitle?: string;
  /** Exibe campo de busca */
  @Input() showSearch: boolean = true;
  /** Placeholder do input de busca */
  @Input() searchPlaceholder: string = 'Buscar...';
  /** Termo atual (two-way de fora opcional via evento) */
  @Input() searchTerm: string = '';
  /** Exibe botão primário */
  @Input() showPrimary: boolean = true;
  /** Label do botão primário */
  @Input() primaryLabel: string = 'Adicionar';
  /** Ícone do botão primário */
  @Input() primaryIcon: string = 'pi pi-plus';
  /** Severidade do botão (PrimeNG) */
  @Input() primarySeverity: 'success' | 'info' | 'warn' | 'danger' | 'help' | 'primary' | 'secondary' | 'contrast' | null | undefined = 'primary';
  /** Modo compacto (reduz espaços para headers embutidos) */
  @Input() compact: boolean = false;

  /** Emite quando o usuário digita na busca */
  @Output() searchChange = new EventEmitter<string>();
  /** Emite ação primária (ex: abrir modal) */
  @Output() primary = new EventEmitter<void>();
}
