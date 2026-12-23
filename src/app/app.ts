import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { caseStudies, demos, profile, webWork } from './content';

/** The header's dropdown menus. */
type MenuId = 'cases' | 'demos' | 'sites';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class App {
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly casesButton = viewChild<ElementRef<HTMLButtonElement>>('casesButton');
  private readonly demosButton = viewChild<ElementRef<HTMLButtonElement>>('demosButton');
  private readonly sitesButton = viewChild<ElementRef<HTMLButtonElement>>('sitesButton');
  private readonly navToggle = viewChild<ElementRef<HTMLButtonElement>>('navToggle');

  protected readonly name = profile.name;
  protected readonly role = profile.role;
  protected readonly caseStudies = caseStudies;
  protected readonly demos = demos;
  /** Public websites (MAS, IAS), in their own header menu. */
  protected readonly publicSites = webWork.filter((w) => w.url && w.domain);

  /* ---------- Header dropdowns (Case studies, Consumer websites, Internal apps) ---------- */

  /** Which dropdown is open; only one at a time. */
  protected readonly openMenu = signal<MenuId | null>(null);

  /** Small screens: whether the hamburger menu is open. */
  protected readonly mobileOpen = signal(false);

  constructor() {
    // Any page change closes the menus.
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.openMenu.set(null);
      this.mobileOpen.set(false);
    });
  }

  protected toggleMobile(): void {
    this.mobileOpen.update((open) => !open);
    this.openMenu.set(null);
  }

  /** True on any case study page, so the menu button shows as current. */
  protected readonly onCasePage = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url.startsWith('/case-studies')),
    ),
    { initialValue: false },
  );

  protected toggleMenu(id: MenuId): void {
    this.openMenu.set(this.openMenu() === id ? null : id);
  }

  protected closeMenu(returnFocus = false): void {
    const id = this.openMenu();
    if (!id) return;
    this.openMenu.set(null);
    if (!returnFocus) return;
    const buttons = { cases: this.casesButton, demos: this.demosButton, sites: this.sitesButton };
    const button = buttons[id]();
    button?.nativeElement.focus();
  }

  /** Escape closes the open dropdown first, then the hamburger menu. */
  protected onEscape(): void {
    if (this.openMenu()) {
      this.closeMenu(true);
    } else if (this.mobileOpen()) {
      this.mobileOpen.set(false);
      this.navToggle()?.nativeElement.focus();
    }
  }

  /** Close when a click lands outside every menu, and the hamburger menu outside the header. */
  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node;
    const menus = this.host.nativeElement.querySelectorAll('.nav-menu');
    const inside = Array.from(menus).some((m) => m.contains(target));
    if (!inside) this.closeMenu();
    const header = this.host.nativeElement.querySelector('.site-header');
    if (header && !header.contains(target)) this.mobileOpen.set(false);
  }
}
