import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild, ViewContainerRef } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation';

@Component({
  selector: 'app-shared-page-header-host',
  standalone: true,
  imports: [],
  template: `<ng-container #vc></ng-container>`,
})
export class PageHeaderHostComponent implements OnInit, OnChanges, OnDestroy {
  @ViewChild('vc', { read: ViewContainerRef, static: true }) vc!: ViewContainerRef;

  // Inputs compatíveis com o componente remoto
  @Input() title: string = '';
  @Input() subtitle?: string;
  @Input() showSearch: boolean = true;
  @Input() searchPlaceholder: string = 'Buscar...';
  @Input() searchTerm: string = '';
  @Input() showPrimary: boolean = true;
  @Input() primaryLabel: string = 'Adicionar';
  @Input() primaryIcon: string = 'pi pi-plus';
  @Input() primarySeverity: 'success' | 'info' | 'warn' | 'danger' | 'help' | 'primary' | 'secondary' | 'contrast' | null | undefined = 'primary';
  @Input() compact: boolean = false;

  // Outputs
  @Output() searchChange = new EventEmitter<string>();
  @Output() primary = new EventEmitter<void>();

  private remoteInstance: any;
  private readonly remoteEntry = 'http://localhost:4300/remoteEntry.js';
  private readonly exposedModule = './PageHeaderComponent';

  async ngOnInit() {
    await this.ensureRemote();
    this.applyInputs();
    this.wireOutputs();
  }

  async ngOnChanges(changes: SimpleChanges) {
    if (!this.remoteInstance) return;
    this.applyInputs();
  }

  ngOnDestroy(): void {
    // nada específico por enquanto
  }

  private async ensureRemote() {
    if (this.remoteInstance) return;
    const m = await loadRemoteModule({
      type: 'module',
      remoteEntry: this.remoteEntry,
      exposedModule: this.exposedModule,
    });
    this.remoteInstance = this.vc.createComponent(m.PageHeaderComponent).instance;
  }

  private applyInputs() {
    if (!this.remoteInstance) return;
    this.remoteInstance.title = this.title;
    this.remoteInstance.subtitle = this.subtitle;
    this.remoteInstance.showSearch = this.showSearch;
    this.remoteInstance.searchPlaceholder = this.searchPlaceholder;
    this.remoteInstance.searchTerm = this.searchTerm;
    this.remoteInstance.showPrimary = this.showPrimary;
    this.remoteInstance.primaryLabel = this.primaryLabel;
    this.remoteInstance.primaryIcon = this.primaryIcon;
    this.remoteInstance.primarySeverity = this.primarySeverity;
    this.remoteInstance.compact = this.compact;
  }

  private wireOutputs() {
    if (!this.remoteInstance) return;
    if (this.remoteInstance.searchChange?.subscribe) {
      this.remoteInstance.searchChange.subscribe((v: string) => this.searchChange.emit(v));
    }
    if (this.remoteInstance.primary?.subscribe) {
      this.remoteInstance.primary.subscribe(() => this.primary.emit());
    }
  }
}
