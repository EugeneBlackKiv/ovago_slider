export class SliderCard3 extends HTMLElement {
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
          width: 100%;
          height: 268px;
          position: relative;
          overflow-x: clip;
          box-shadow: -16px 0 16px 0 #fff inset;
          border: 1px solid #fff;
        }
        .margine_transparenta {
          position: absolute;
          top: 0;
          right: -1px;
          width: 35px;
          height: 268px;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            #fff 100%
          );
          z-index: 10;
        }
        .margine_transparenta2 {
          position: absolute;
          top: 0;
          left: -1px;
          width: 35px;
          height: 268px;
          background: linear-gradient(
            -90deg,
            rgba(255, 255, 255, 0) 0%,
            #fff 100%
          );
          z-index: 10;
        }
        @keyframes animatie_graph1 {
          0% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(0);
          }
          80% {
            transform: translateX(-728px);
          }
          100% {
            transform: translateX(-728px);
          }
        }
        .graph_position {
          position: absolute;
          top: 91px;
          left: 0px;
          animation: animatie_graph1 3s cubic-bezier(0.8, 0, 0.2, 1) infinite;
        }
        @keyframes animatie_increase1 {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          20% {
            transform: translateY(0);
            opacity: 1;
          }
          60% {
            transform: translateY(-32px);
            opacity: 0;
          }
          61% {
            transform: translateY(32px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .increase {
          display: flex;
          width: 34.309px;
          height: 34.309px;
          justify-content: center;
          align-items: center;
          aspect-ratio: 1/1;

          border-radius: 107.216px;
          border: 2.144px solid #eb556b;
          background:
            radial-gradient(
              50% 50% at 50% 50%,
              rgba(255, 255, 255, 0.23) 0%,
              rgba(235, 85, 107, 0.23) 100%
            ),
            #fff;
          position: absolute;
          top: 74px;
          left: 128px;
          animation: animatie_increase1 3s cubic-bezier(0.8, 0, 0.2, 1) infinite;
        }
        @keyframes animatie_drop1 {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          20% {
            transform: translateY(0);
            opacity: 1;
          }
          60% {
            transform: translateY(32px);
            opacity: 0;
          }
          61% {
            transform: translateY(-32px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .drop {
          display: flex;
          width: 34.309px;
          height: 34.309px;
          justify-content: center;
          align-items: center;
          aspect-ratio: 1/1;
          border-radius: 107.216px;
          border: 2.144px solid #5cd144;
          background:
            radial-gradient(
              50% 50% at 50% 50%,
              rgba(255, 255, 255, 0.23) 0%,
              rgba(34, 216, 120, 0.23) 100%
            ),
            #fff;
          position: absolute;
          top: 160px;
          left: 232px;
          animation: animatie_drop1 3s cubic-bezier(0.8, 0, 0.2, 1) infinite;
        }
        .waite {
          display: flex;
          width: 34.309px;
          height: 34.309px;
          justify-content: center;
          align-items: center;
          aspect-ratio: 1/1;

          border-radius: 107.216px;
          border: 2.144px solid #86d3d3;
          background:
            radial-gradient(
              50% 50% at 50% 50%,
              rgba(255, 255, 255, 0.23) 0%,
              rgba(134, 211, 211, 0.23) 100%
            ),
            rgba(255, 255, 255, 1);
          position: absolute;
          top: 116px;
          left: 0px;
          animation: animatie_detalii2 3s cubic-bezier(0.8, 0, 0.2, 1) infinite;
          z-index: 20;
        }
        .detali {
          display: inline-flex;
          padding: 8px 12px;
          justify-content: center;
          align-items: center;

          border-radius: 12px;
          background: var(--bg-primary, #fff);

          /* shadow/card */
          box-shadow:
            0 0 2px 0 rgba(23, 29, 46, 0.04),
            0 1px 3px 0 rgba(23, 29, 46, 0.12);

          color: var(--content-secondary, #3a3e4a);
          text-align: center;

          /* Body/XXS/Normal/Default */
          font-family: var(--semantic-font-family-body, Geist);
          font-size: var(--semantic-font-size-body-xxs, 10px);
          font-style: normal;
          font-weight: var(--semantic-font-weight-body-normal, 400);
          line-height: var(--semantic-line-height-body-xxs, 12px); /* 120% */
        }
        @keyframes animatie_detalii1 {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          20% {
            transform: translateY(0);
            opacity: 1;
          }
          70% {
            transform: translateY(-56px);
            opacity: 0;
          }
          71% {
            transform: translateY(32px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .datali_positie1{
          position: absolute;
          top: 17px;
          left: 69px;
          animation: animatie_detalii1 3s cubic-bezier(0.8, 0, 0.2, 1) infinite;
        }
        @keyframes animatie_detalii2 {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          20% {
            transform: translateY(0);
            opacity: 1;
          }
          70% {
            transform: translateY(56px);
            opacity: 0;
          }
          71% {
            transform: translateY(-32px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .datali_positie2{
          position: absolute;
          top: 208px;
          left: 181px;
          animation: animatie_detalii2 3s cubic-bezier(0.8, 0, 0.2, 1) infinite;
        }
      </style>
      <div class="card_container">
        <div class="protection_text_container">
          <div class="category">Protection</div>
          <div class="protection_title">
            Lock the price. <br />
            Fly later.
          </div>
          <div class="protection_subtitle">Plan ahead without pressure</div>
        </div>
        <div class="imagine">
          <svg
            class="graph_position"
            xmlns="http://www.w3.org/2000/svg"
            width="1096"
            height="89"
            viewBox="0 0 1096 89"
            fill="none"
          >
            <path
              d="M1093.61 42.6082C1060.91 42.6082 1048.49 40.5171 1021.46 67.5466C1005.38 83.629 1001.09 86.8454 981.793 86.8454C962.494 86.8454 948.02 83.6285 928.185 46.1029C905.843 3.83395 893.403 1.60796 872.969 1.60824C854.206 1.6085 842.948 13.9381 832.763 24.6597C827.515 30.1836 818.763 42.6082 801.608 42.6082H729.608C696.907 42.6082 684.492 40.5171 657.463 67.5466C641.38 83.629 637.092 86.8454 617.793 86.8454C598.494 86.8454 584.02 83.6285 564.185 46.1029C541.843 3.83395 529.403 1.60796 508.969 1.60824C490.206 1.6085 478.948 13.9381 468.763 24.6597C463.515 30.1836 454.763 42.6082 437.608 42.6082H365.608C332.907 42.6082 320.492 40.5171 293.463 67.5466C277.38 83.629 273.092 86.8454 253.793 86.8454C234.494 86.8454 220.02 83.6285 200.185 46.1029C177.843 3.83395 165.403 1.60796 144.969 1.60824C126.206 1.6085 114.948 13.9381 104.763 24.6597C99.5148 30.1836 90.7627 42.6082 73.6082 42.6082H1.60815"
              stroke="url(#paint0_linear_2146_27421)"
              stroke-width="3.21648"
              stroke-linecap="round"
            />
            <defs>
              <linearGradient
                id="paint0_linear_2146_27421"
                x1="182.326"
                y1="1.60824"
                x2="182.326"
                y2="86.6082"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#FC6881" />
                <stop offset="0.150616" stop-color="#F682AC" />
                <stop offset="0.302668" stop-color="#A8A4F2" />
                <stop offset="0.44603" stop-color="#84D5D1" />
                <stop offset="0.702345" stop-color="#8AD5D7" />
                <stop offset="0.845708" stop-color="#ADC92F" />
                <stop offset="1" stop-color="#01D95A" />
              </linearGradient>
            </defs>
          </svg>
          <div class="waite">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
            >
              <path
                d="M10.7227 14.7401V12.9531"
                stroke="#86D3D3"
                stroke-width="2.14432"
                stroke-linecap="round"
              />
              <path
                d="M3.8135 16.835C4.01442 18.3273 5.25048 19.4964 6.75466 19.5656C8.02035 19.6238 9.30608 19.6541 10.722 19.6541C12.1378 19.6541 13.4236 19.6238 14.6893 19.5656C16.1934 19.4965 17.4295 18.3273 17.6304 16.835C17.7615 15.8611 17.8697 14.863 17.8697 13.8466C17.8697 12.8302 17.7615 11.8321 17.6304 10.8582C17.4295 9.36588 16.1934 8.19675 14.6893 8.1276C13.4236 8.06941 12.1378 8.03906 10.722 8.03906C9.30608 8.03906 8.02035 8.06941 6.75465 8.1276C5.25048 8.19675 4.01442 9.36588 3.8135 10.8582C3.68237 11.8321 3.57422 12.8302 3.57422 13.8466C3.57422 14.863 3.68237 15.8611 3.8135 16.835Z"
                stroke="#86D3D3"
                stroke-width="2.14432"
              />
              <path
                d="M6.69922 8.03943V5.80576C6.69922 3.58524 8.4993 1.78516 10.7198 1.78516C12.9403 1.78516 14.7404 3.58524 14.7404 5.80576V8.03943"
                stroke="#86D3D3"
                stroke-width="2.14432"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="increase">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
            >
              <path
                d="M16.709 8.79492C17.0544 9.14035 17.0544 9.70047 16.709 10.0459C16.3635 10.391 15.8033 10.3912 15.458 10.0459L11.6074 6.19531L11.6074 18.0928C11.6074 18.5811 11.212 18.9773 10.7236 18.9775C10.2351 18.9775 9.83887 18.5813 9.83887 18.0928L9.83887 6.19434L5.9873 10.0459C5.64185 10.391 5.08164 10.3912 4.73633 10.0459C4.39104 9.70058 4.39126 9.14037 4.73633 8.79492L9.4873 4.04394C9.61411 3.91704 9.7652 3.76518 9.91309 3.65234C10.0891 3.51811 10.3592 3.35948 10.7227 3.35937C11.0864 3.35937 11.3571 3.51804 11.5332 3.65234C11.6071 3.70875 11.6819 3.77498 11.7539 3.84277L11.959 4.04395L16.709 8.79492Z"
                fill="#EB556B"
              />
              <path
                d="M16.709 8.79492C17.0544 9.14035 17.0544 9.70047 16.709 10.0459C16.3635 10.391 15.8033 10.3912 15.458 10.0459L11.6074 6.19531L11.6074 18.0928C11.6074 18.5811 11.212 18.9773 10.7236 18.9775C10.2351 18.9775 9.83887 18.5813 9.83887 18.0928L9.83887 6.19434L5.9873 10.0459C5.64185 10.391 5.08164 10.3912 4.73633 10.0459C4.39104 9.70058 4.39126 9.14037 4.73633 8.79492L9.4873 4.04394C9.61411 3.91704 9.7652 3.76518 9.91309 3.65234C10.0891 3.51811 10.3592 3.35948 10.7227 3.35937C11.0864 3.35937 11.3571 3.51804 11.5332 3.65234C11.6071 3.70875 11.6819 3.77498 11.7539 3.84277L11.959 4.04395L16.709 8.79492Z"
                stroke="black"
                stroke-width="0.428864"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M16.709 8.79492C17.0544 9.14035 17.0544 9.70047 16.709 10.0459C16.3635 10.391 15.8033 10.3912 15.458 10.0459L11.6074 6.19531L11.6074 18.0928C11.6074 18.5811 11.212 18.9773 10.7236 18.9775C10.2351 18.9775 9.83887 18.5813 9.83887 18.0928L9.83887 6.19434L5.9873 10.0459C5.64185 10.391 5.08164 10.3912 4.73633 10.0459C4.39104 9.70058 4.39126 9.14037 4.73633 8.79492L9.4873 4.04394C9.61411 3.91704 9.7652 3.76518 9.91309 3.65234C10.0891 3.51811 10.3592 3.35948 10.7227 3.35937C11.0864 3.35937 11.3571 3.51804 11.5332 3.65234C11.6071 3.70875 11.6819 3.77498 11.7539 3.84277L11.959 4.04395L16.709 8.79492Z"
                stroke="#EB556B"
                stroke-width="0.428864"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="drop">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
            >
              <path
                d="M16.709 12.6483C17.0544 12.3029 17.0544 11.7427 16.709 11.3973C16.3635 11.0522 15.8033 11.052 15.458 11.3973L11.6074 15.2479L11.6074 3.35044C11.6074 2.86207 11.212 2.46591 10.7236 2.46567C10.2351 2.46566 9.83887 2.86192 9.83887 3.35044L9.83887 15.2489L5.9873 11.3973C5.64185 11.0522 5.08164 11.052 4.73633 11.3973C4.39104 11.7426 4.39126 12.3028 4.73633 12.6483L9.4873 17.3993C9.61411 17.5262 9.7652 17.678 9.91309 17.7909C10.0891 17.9251 10.3592 18.0837 10.7227 18.0838C11.0864 18.0838 11.3571 17.9252 11.5332 17.7909C11.6071 17.7345 11.6819 17.6682 11.7539 17.6004L11.959 17.3993L16.709 12.6483Z"
                fill="#5BD144"
              />
              <path
                d="M16.709 12.6483C17.0544 12.3029 17.0544 11.7427 16.709 11.3973C16.3635 11.0522 15.8033 11.052 15.458 11.3973L11.6074 15.2479L11.6074 3.35044C11.6074 2.86207 11.212 2.46591 10.7236 2.46567C10.2351 2.46566 9.83887 2.86192 9.83887 3.35044L9.83887 15.2489L5.9873 11.3973C5.64185 11.0522 5.08164 11.052 4.73633 11.3973C4.39104 11.7426 4.39126 12.3028 4.73633 12.6483L9.4873 17.3993C9.61411 17.5262 9.7652 17.678 9.91309 17.7909C10.0891 17.9251 10.3592 18.0837 10.7227 18.0838C11.0864 18.0838 11.3571 17.9252 11.5332 17.7909C11.6071 17.7345 11.6819 17.6682 11.7539 17.6004L11.959 17.3993L16.709 12.6483Z"
                stroke="black"
                stroke-width="0.428864"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M16.709 12.6483C17.0544 12.3029 17.0544 11.7427 16.709 11.3973C16.3635 11.0522 15.8033 11.052 15.458 11.3973L11.6074 15.2479L11.6074 3.35044C11.6074 2.86207 11.212 2.46591 10.7236 2.46567C10.2351 2.46566 9.83887 2.86192 9.83887 3.35044L9.83887 15.2489L5.9873 11.3973C5.64185 11.0522 5.08164 11.052 4.73633 11.3973C4.39104 11.7426 4.39126 12.3028 4.73633 12.6483L9.4873 17.3993C9.61411 17.5262 9.7652 17.678 9.91309 17.7909C10.0891 17.9251 10.3592 18.0837 10.7227 18.0838C11.0864 18.0838 11.3571 17.9252 11.5332 17.7909C11.6071 17.7345 11.6819 17.6682 11.7539 17.6004L11.959 17.3993L16.709 12.6483Z"
                stroke="#5BD144"
                stroke-width="0.428864"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="margine_transparenta"></div>
          <div class="margine_transparenta2"></div>
          <div class="detali datali_positie1">
            if the price increase, you pay <br />
            price you lock
          </div>
          <div class="detali datali_positie2">
            if the price drops, you pay <br />
            new, lower price
          </div>
        </div>
      </div>
    `
  }
}
customElements.define('slider-card3', SliderCard3)
