export class SliderCard4 extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.innerHTML = `
      <style>
        .card_container {
          position: relative;
          display: flex;
          width: 364px;
          height: 484px;
          padding: 40px 32px;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;
          gap: 64px;

          border-radius: 40px;
          background: url(./images/image_card4.webp) lightgray 50% /
            cover no-repeat;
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
        .segmented {
          display: flex;
          padding: 12px 12px 12px 24px;
          justify-content: center;
          align-items: center;
          gap: 24.568px;
          
          position: absolute;
          left: 32px;
          bottom: 34px;
          
          border-radius: 1535.494px;
          border: 0.768px solid rgba(0, 0, 0, 0.04);
          background: #FFF;
          
          color: var(--content-primary, #171D2E);
          font-family: "IBM Plex Mono";
          font-size: 16px;
          font-style: normal;
          font-weight: var(--semantic-font-weight-body-medium, 500);
          line-height: 100%; /* 16px */
          text-transform: uppercase;
        }
        .intersegment{
          display: flex;
          height: 6px;
          padding: 12px 18px;
          justify-content: center;
          align-items: center;
          gap: 15.355px;
          
          border-radius: 1000px;
          border: 0.768px solid rgba(0, 0, 0, 0.04);
          background: var(--bg-tertiary, #F0F1F5);
        }
      
      </style>
      <div class="card_container">
        <div class="protection_text_container">
          <div class="category">Flexibility</div>
          <div class="protection_title">
            Flexible dates. <br/> Because life changes.
          </div>
          <div class="protection_subtitle">
            Your trip. Your rhythm
          </div>
        </div>
        <div class="segmented">
          <div>Dates</div>
          <div class="intersegment">Flexible dates</div>
        </div>
      </div>
    `
  }
}
customElements.define('slider-card4', SliderCard4)
