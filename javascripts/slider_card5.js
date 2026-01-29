export class SliderCard5 extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.innerHTML = `
      <style>
        .card_container {
          display: flex;
          width: 364px;
          height: 484px;
          padding: 40px 32px;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;
          gap: 64px;

          border-radius: 40px;
          background: var(--bg-primary, #fff);

          /* shadow/card */
          box-shadow:
            0 0 2px 0 rgba(23, 29, 46, 0.04),
            0 1px 3px 0 rgba(23, 29, 46, 0.12);
          cursor: pointer;
          transition: 0.3s transform cubic-bezier(0.3, 0, 0, 1);
        }
        .card_container:hover {
          transform: translateY(-16px);
        }
        .protection_text_container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          gap: 16px;
          align-self: stretch;
        }
        .category {
          color: var(--content-tertiary, #555b6d);
          font-family: 'IBM Plex Mono';
          font-size: 16px;
          font-style: normal;
          font-weight: 500;
          line-height: 100%; /* 16px */
          text-transform: uppercase;
        }
        .protection_title {
          color: var(--content-primary, #171d2e);

          /* Display/XS/Heavy/Default */
          font-family: var(--semantic-font-family-title, Geist);
          font-size: var(--semantic-font-size-display-xs, 32px);
          font-style: normal;
          font-weight: var(--semantic-font-weight-display-heavy, 700);
          line-height: var(--semantic-line-height-display-xs, 40px); /* 125% */
          letter-spacing: -0.64px;
        }
        .protection_subtitle {
          color: var(--content-tertiary, #555b6d);

          /* Title/MD/Normal/Default */
          font-family: var(--semantic-font-family-title, Geist);
          font-size: var(--semantic-font-size-title-md, 20px);
          font-style: normal;
          font-weight: var(--semantic-font-weight-title-normal, 400);
          line-height: var(--semantic-line-height-title-md, 24px); /* 120% */
          letter-spacing: -0.4px;
        }
        .imagine {
          display: flex;
          padding: 56px 22px 22.96px 22px;
          justify-content: center;
          align-items: center;
          flex: 1 0 0;
          align-self: stretch;
        }
        .calendar_container {
          display: flex;
          width: 100%;
          flex-direction: column;
          align-items: flex-start;
          gap: 7.584px;
          flex-shrink: 0;
        }
        .calendar_header {
          position: relative;
          display: flex;
          width: 100%;
          height: 40px;
          align-items: center;
          justify-content: center;

          color: var(--content-primary, #171d2e);
          text-align: center;
          font-family: Geist;
          font-size: 15.168px;
          font-style: normal;
          font-weight: 500;
          line-height: 18.959px; /* 125% */
        }
        .calendar_day_week {
          display: flex;
          flex-direction: row;
          width: 100%;
          align-items: flex-start;
        }
        .day_week {
          height: 15.168px;
          justify-content: center;
          flex: 1 0 0;

          color: var(--content-tertiary, #555b6d);
          text-align: center;
          font-family: Geist;
          font-size: 12.324px;
          font-style: normal;
          font-weight: 400;
          line-height: 15.168px; /* 123.077% */
        }
        .calendar_month {
          display: flex;
          width: 318.519px;
          min-width: 265.433px;
          flex-direction: column;
          align-items: flex-start;
          gap: 3.792px;
        }
        .calendar_row {
          display: flex;
          align-items: center;
          gap: 8.349px;
        }
        .calendar_day {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 37.9px;
          width: 37.9px;
          gap: 7.584px;

          border-radius: 104.364px;

          text-align: center;
          font-family: Geist;
          font-size: 13.272px;
          font-style: normal;
          font-weight: 500;
          line-height: 17.064px; /* 128.571% */
        }
        @keyframes animatie_red {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          20% {
            transform: scale(1);
            opacity: 1;
          }
          80% {
            transform: scale(0.6);
            opacity: 0.5;
          }
          100% {
            transform: scale(0.6);
            opacity: 0.5;
          }
        }
        .day_red {
          color: #fff;
          background: #eb556b;
          animation: animatie_red 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }
        @keyframes animatie_green {
          0% {
            transform: scale(1);
          }
          20% {
            transform: scale(1);
          }
          80% {
            transform: scale(1.4);
          }
          100% {
            transform: scale(1.6);
          }
        }
        .day_green {
          color: #fff;
          background: #40a0a0;
          border: 4px solid #FFF;
          animation: animatie_green 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }
        .day_orange {
          color: #fff;
          background: #f9850f;
        }
        .day_white {
          color: #000;
          background: #fff;
        }
        .arow{
          position: absolute;
          top: 0;
          right: 0;
        }
      </style>
      <div class="card_container">
        <div class="protection_text_container">
          <div class="category">Savings</div>
          <div class="protection_title">Cheapest day to fly</div>
          <div class="protection_subtitle">
            Our smart calendar finds the sweet spot — so you always fly for less
          </div>
        </div>
        <div class="imagine">
          <div class="calendar_container">
            <div class="calendar_header">
              December 2026
              <svg class="arow" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M17.9582 13.8098C18.2359 13.5321 18.6861 13.5321 18.9637 13.8098L23.9812 18.8273C23.9889 18.835 23.9966 18.8427 24.0043 18.8504C24.1419 18.9879 24.2906 19.1365 24.3992 19.2788C24.5265 19.4456 24.6635 19.6843 24.6635 20.0004C24.6635 20.3165 24.5265 20.5552 24.3992 20.7219C24.2906 20.8643 24.1419 21.0129 24.0043 21.1504C23.9966 21.1581 23.9889 21.1658 23.9812 21.1734L18.9637 26.191C18.6861 26.4686 18.2359 26.4686 17.9582 26.191C17.6806 25.9133 17.6806 25.4632 17.9582 25.1855L22.9758 20.168C23.0422 20.1016 23.096 20.0477 23.1418 20.0004C23.096 19.9531 23.0422 19.8992 22.9758 19.8328L17.9582 14.8153C17.6806 14.5376 17.6806 14.0875 17.9582 13.8098Z" fill="#3A3E4A"/>
              </svg>
            </div>
            <div class="calendar_day_week">
              <div class="day_week">Su</div>
              <div class="day_week">Mo</div>
              <div class="day_week">Tu</div>
              <div class="day_week">We</div>
              <div class="day_week">Th</div>
              <div class="day_week">Fr</div>
              <div class="day_week">Sa</div>
            </div>
            <div class="calendar_month">
              <div class="calendar_row">
                <div class="calendar_day day_red">1</div>
                <div class="calendar_day day_orange">2</div>
                <div class="calendar_day day_orange">3</div>
                <div class="calendar_day day_white">4</div>
                <div class="calendar_day day_white">5</div>
                <div class="calendar_day day_white">6</div>
                <div class="calendar_day day_white">7</div>
              </div>
              <div class="calendar_row">
                <div class="calendar_day day_red">8</div>
                <div class="calendar_day day_orange">9</div>
                <div class="calendar_day day_green">10</div>
                <div class="calendar_day day_red">11</div>
                <div class="calendar_day day_red">12</div>
                <div class="calendar_day day_red">13</div>
                <div class="calendar_day day_red">14</div>
              </div>
              <div class="calendar_row">
                <div class="calendar_day day_white">15</div>
                <div class="calendar_day day_white">16</div>
                <div class="calendar_day day_white">17</div>
                <div class="calendar_day day_red">18</div>
                <div class="calendar_day day_orange">19</div>
                <div class="calendar_day day_orange">20</div>
                <div class="calendar_day day_orange">21</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }
}
customElements.define('slider-card5', SliderCard5)
