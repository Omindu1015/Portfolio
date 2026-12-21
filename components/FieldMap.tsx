export function FieldMap() {
  return (
    <svg
      className="field-map"
      viewBox="0 0 960 520"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g className="map-contours">
        <path d="M-40 115C116 4 188 178 338 95C473 20 532 118 674 82C790 52 865-3 1006 47" />
        <path d="M-18 171C97 80 226 224 351 151C476 78 555 190 695 135C821 86 885 80 1002 124" />
        <path d="M-30 236C97 144 215 280 357 214C499 147 563 262 709 210C822 170 910 163 1008 204" />
        <path d="M-18 305C130 218 230 344 380 279C504 226 603 323 731 279C850 239 927 249 1010 292" />
        <path d="M-36 380C124 296 250 408 397 351C524 302 623 395 763 355C860 327 927 331 1008 369" />
        <path d="M-20 452C126 380 255 474 414 426C551 384 665 469 797 431C876 409 943 414 1004 447" />
      </g>
      <g className="map-nodes">
        <circle cx="95" cy="326" r="5" />
        <circle cx="246" cy="236" r="5" />
        <circle cx="420" cy="294" r="5" />
        <circle cx="589" cy="193" r="5" />
        <circle cx="754" cy="249" r="5" />
        <circle cx="889" cy="143" r="5" />
      </g>
      <path
        className="map-route"
        pathLength="1"
        d="M74 357C158 277 183 315 258 242C328 174 378 337 460 278C535 224 524 160 604 187C691 216 703 285 773 246C829 214 833 158 902 137"
      />
      <g className="map-crosshairs">
        <path d="M238 236H254M246 228V244" />
        <path d="M581 193H597M589 185V201" />
        <path d="M746 249H762M754 241V257" />
      </g>
    </svg>
  );
}
