import { Component, computed, input } from '@angular/core';

/**
 * Hero mit Video oder Bild.
 *
 * Desktop: Medium füllt den ganzen Hero, Text liegt unten darüber.
 * Mobil mit `stackOnMobile`: Medium steht oben in einem 4:5-Rahmen, der Text darunter auf
 * dunklem Grund. So verdecken Titel und Buttons nicht das Motiv (z. B. das Paar im Hochzeitsclip),
 * und das 16:9-Video wird nicht auf einen schmalen Streifen zugeschnitten.
 */
@Component({
  selector: 'app-hero',
  template: `
    <section [class]="cls().section">
      <div [class]="cls().media">
        @if (video()) {
          <video
            [class]="cls().video"
            [style.object-position]="mobilePosition()"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
            [attr.poster]="poster()"
            aria-hidden="true"
          >
            <source [attr.src]="video()" type="video/mp4" />
          </video>
        } @else {
          <img
            [src]="poster()"
            [alt]="posterAlt()"
            class="absolute inset-0 h-full w-full object-cover opacity-60"
            [style.object-position]="position()"
            fetchpriority="high"
          />
        }
        <div [class]="cls().shade"></div>
      </div>
      <div [class]="cls().text">
        <h1>
          <span class="block text-[11px] md:text-xs tracking-[0.4em] uppercase text-cream/80 mb-6">{{
            eyebrow()
          }}</span>
          <span class="block font-serif text-5xl md:text-7xl leading-[1.05] max-w-4xl">{{
            title()
          }}</span>
        </h1>
        <p class="mt-8 max-w-xl text-lg text-cream/85 font-light">{{ lead() }}</p>
        <div class="mt-10 flex flex-wrap gap-4"><ng-content /></div>
      </div>
    </section>
  `,
  styles: `
    @media (min-width: 48rem) {
      video {
        object-position: center !important;
      }
    }
  `,
})
export class Hero {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly poster = input.required<string>();
  readonly posterAlt = input<string>('');
  readonly video = input<string>('');
  readonly position = input<string>('center 25%');
  /** Mobil: Medium oben, Text darunter (statt Text über dem Video). */
  readonly stackOnMobile = input<boolean>(false);
  /** Mobil: Bildausschnitt des Videos (CSS object-position). Desktop bleibt zentriert. */
  readonly mobilePosition = input<string>('center');

  protected readonly cls = computed(() =>
    this.stackOnMobile()
      ? {
          section:
            'relative flex flex-col overflow-hidden bg-ink text-cream md:min-h-[88svh] md:flex-row md:items-end',
          media: 'relative aspect-[4/5] w-full md:absolute md:inset-0 md:aspect-auto',
          video: 'absolute inset-0 h-full w-full object-cover opacity-90 md:opacity-75',
          shade:
            'absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent md:via-ink/40',
          text: 'relative mx-auto -mt-16 w-full max-w-6xl px-6 pb-20 md:mt-0 md:pt-40',
        }
      : {
          section: 'relative min-h-[88svh] flex items-end overflow-hidden bg-ink text-cream',
          media: 'absolute inset-0',
          video: 'absolute inset-0 h-full w-full object-cover opacity-75',
          shade: 'absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent',
          text: 'relative mx-auto w-full max-w-6xl px-6 pb-20 pt-40',
        },
  );
}
