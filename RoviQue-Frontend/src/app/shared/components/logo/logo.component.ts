import { Component, input } from '@angular/core';

@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <span class="rq-logo" [class.rq-logo-lg]="size() === 'lg'">
      <svg
        class="rq-logo-mark"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill="#072B1C" />
        <rect x="2.5" y="2.5" width="59" height="59" rx="11.5" stroke="#AA5B2B" stroke-width="2.5" />
        <path
          d="M13.5 45V19H25C30 19 33 21.8 33 26.2C33 29.6 31.1 32.1 27.9 33L34 45H27.8L22.6 34H19V45H13.5ZM19 29.4H24.4C26.7 29.4 27.7 28.2 27.7 26.4C27.7 24.5 26.6 23.4 24.4 23.4H19V29.4Z"
          fill="#F7F3EE"
        />
        <path
          d="M42.5 18.6C49.6 18.6 54.5 24 54.5 31.8C54.5 36.1 53 39.8 50.3 42.1L53.9 45.8L50 49.4L46.4 45.6C45.1 46 43.8 46.2 42.5 46.2C35.4 46.2 30.5 40.8 30.5 32.4C30.5 24 35.4 18.6 42.5 18.6ZM42.5 23.4C38.6 23.4 36.2 27 36.2 32.4C36.2 37.8 38.6 41.4 42.5 41.4C46.4 41.4 48.8 37.8 48.8 32.4C48.8 27 46.4 23.4 42.5 23.4Z"
          fill="#AA5B2B"
        />
        <circle cx="51" cy="46.5" r="3.4" fill="#DA6119" />
      </svg>
      @if (showWordmark()) {
        <span class="rq-wordmark font-display">
          <span class="rq-word-rovi">Rovi</span><span class="rq-word-que">Que</span>
        </span>
      }
    </span>
  `,
  styles: [
    `
      .rq-logo {
        display: inline-flex;
        align-items: center;
        gap: 0.65rem;
        user-select: none;
      }

      .rq-logo-mark {
        width: 38px;
        height: 38px;
        flex-shrink: 0;
      }

      .rq-wordmark {
        font-size: 1.35rem;
        font-weight: 800;
        letter-spacing: -0.03em;
        line-height: 1;
      }

      .rq-word-rovi {
        color: var(--rq-text);
      }

      .rq-word-que {
        color: var(--rq-coffee);
      }

      .rq-logo-lg .rq-logo-mark {
        width: 48px;
        height: 48px;
      }

      .rq-logo-lg .rq-wordmark {
        font-size: 1.65rem;
      }
    `,
  ],
})
export class LogoComponent {
  readonly size = input<'md' | 'lg'>('md');
  readonly showWordmark = input<boolean>(true);
}
