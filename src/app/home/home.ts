import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  apps,
  caseCards,
  caseStudies,
  education,
  scholarships,
  featuredCase,
  heroStats,
  principles,
  profile,
  Shot,
  toolkit,
  webWork,
} from '../content';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  host: { class: 'home' },
})
export class Home {
  protected readonly email = profile.email;
  protected readonly linkedinUrl = profile.linkedinUrl;
  protected readonly resumeUrl = profile.resumeUrl;

  protected readonly heroStats = heroStats;
  protected readonly featured = featuredCase;
  protected readonly caseCards = caseCards;
  protected readonly principles = principles;
  /** Row 1: sites with a screenshot (MAS, IAS). Row 2: blogs, then intranet. */
  protected readonly publicSites = webWork.filter((w) => w.screenshot);
  protected readonly otherSites = webWork.filter((w) => !w.screenshot).reverse();
  protected readonly apps = apps;
  /** Apps built on the design system: the chips of the design system case study. */
  protected readonly designSystemApps =
    caseStudies.find((cs) => cs.id === 'design-system')?.chips ?? [];
  protected readonly toolkit = toolkit;
  protected readonly education = education;
  protected readonly scholarships = scholarships;

  /** Hero screenshot callouts: position on the image (%) and what each marks. */
  protected readonly pins = [
    {
      x: 2.5,
      y: 36,
      text: 'Every document type is a checkbox with a count, replacing a collapsible tree.',
    },
    { x: 29, y: 19, text: 'Tabs split work by review state, so “To Review” comes first.' },
    { x: 86.5, y: 18.4, text: 'A Columns menu lets people hide what they don’t need.' },
  ];

  /* ---------- Screenshot lightbox (same markup and styles as the case study pages) ---------- */

  protected readonly compareShots: Shot[] = [
    featuredCase.compare.before,
    featuredCase.compare.after,
  ];
  private readonly lightboxEl = viewChild<ElementRef<HTMLDialogElement>>('lightbox');
  /** The set being viewed: Before/After flip as a pair; a case card opens on its own. */
  protected readonly lightboxShots = signal<Shot[]>([]);
  protected readonly lightboxIndex = signal(0);
  protected readonly lightboxShot = computed(() => this.lightboxShots()[this.lightboxIndex()]);

  protected openShot(shots: Shot[], index = 0): void {
    this.lightboxShots.set(shots);
    this.lightboxIndex.set(index);
    this.lightboxEl()?.nativeElement.showModal();
  }

  protected closeShot(): void {
    this.lightboxEl()?.nativeElement.close();
  }

  protected stepShot(delta: number): void {
    const count = this.lightboxShots().length;
    this.lightboxIndex.update((i) => (i + delta + count) % count);
  }

  protected onLightboxKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.stepShot(1);
    if (event.key === 'ArrowLeft') this.stepShot(-1);
  }

  /** Close when the click lands on the backdrop (the dialog element itself). */
  protected onLightboxClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeShot();
  }
}
