import { Component, OnInit, OnDestroy, HostListener, AfterViewInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-header-nav',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header-nav.component.html',
  styleUrl: './header-nav.component.scss'
})
export class HeaderNavComponent implements OnInit, AfterViewInit, OnDestroy {
  isMenuOpen = false;
  isMobile = false;
  hasScrolled = false;
  private destroy$ = new Subject<void>();

  navItems: any[] = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      route: ['/home', 'home-wellcome']
    },
    {
      label: 'Pessoas',
      icon: 'pi pi-users',
      route: ['/pessoas']
    },
    {
      label: 'Agenda',
      icon: 'pi pi-calendar',
      route: ['/agenda']
    },
    {
      label: 'Plano de Ação',
      icon: 'pi pi-tasks',
      route: ['/planos']
    }
  ];

  constructor(
    private router: Router,
    private breakpointObserver: BreakpointObserver
  ) {}

  ngOnInit(): void {
    this.breakpointObserver
      .observe([Breakpoints.Handset])
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => {
        this.isMobile = result.matches;
        if (!result.matches) {
          this.isMenuOpen = false;
        }
      });
  }

  ngAfterViewInit(): void {
    // Define variável CSS global com a altura do header para empurrar o conteúdo
    setTimeout(() => this.updateHeaderHeight());
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.hasScrolled = window.scrollY > 50;
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateHeaderHeight();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  navigateToLogin(): void {
    this.router.navigate(['/home', 'login']);
    this.closeMenu();
  }

  private updateHeaderHeight(): void {
    const el = document.querySelector('.app-header') as HTMLElement | null;
    if (!el) return;
    const h = Math.round(el.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--app-header-height', `${h}px`);
  }
}
