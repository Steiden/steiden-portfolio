export function HeroArtwork() {
  return (
    <div
      className="hero-art relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center"
      aria-hidden="true"
    >
      <div className="hero-art-aura absolute inset-[7%] rounded-full" />
      <div className="hero-art-float relative size-full">
        <svg
          className="hero-glass-object absolute inset-0 size-full"
          viewBox="0 0 520 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="glass-band-a"
              x1="84"
              y1="168"
              x2="434"
              y2="370"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#EBD9FF" stopOpacity=".84" />
              <stop offset=".18" stopColor="#A85BCE" stopOpacity=".72" />
              <stop offset=".38" stopColor="#30183F" stopOpacity=".92" />
              <stop offset=".56" stopColor="#C27CE9" stopOpacity=".78" />
              <stop offset=".76" stopColor="#6D388F" stopOpacity=".88" />
              <stop offset="1" stopColor="#E6B9FF" stopOpacity=".58" />
            </linearGradient>
            <linearGradient
              id="glass-band-b"
              x1="141"
              y1="64"
              x2="382"
              y2="447"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#F2DFFF" stopOpacity=".65" />
              <stop offset=".22" stopColor="#6A367E" stopOpacity=".88" />
              <stop offset=".48" stopColor="#D38AF2" stopOpacity=".8" />
              <stop offset=".7" stopColor="#3B204E" stopOpacity=".9" />
              <stop offset="1" stopColor="#C58AE4" stopOpacity=".72" />
            </linearGradient>
            <linearGradient
              id="glass-band-c"
              x1="96"
              y1="359"
              x2="430"
              y2="160"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#271433" stopOpacity=".96" />
              <stop offset=".24" stopColor="#A95DD1" stopOpacity=".78" />
              <stop offset=".52" stopColor="#F0C8FF" stopOpacity=".68" />
              <stop offset=".76" stopColor="#71338D" stopOpacity=".9" />
              <stop offset="1" stopColor="#D7A5F0" stopOpacity=".7" />
            </linearGradient>
            <linearGradient
              id="glass-edge"
              x1="136"
              y1="91"
              x2="381"
              y2="422"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFF2FF" stopOpacity=".86" />
              <stop offset=".3" stopColor="#E1A3FF" stopOpacity=".1" />
              <stop offset=".66" stopColor="#F7DCFF" stopOpacity=".68" />
              <stop offset="1" stopColor="#C47DDF" stopOpacity=".08" />
            </linearGradient>
            <linearGradient
              id="glass-reflection"
              x1="165"
              y1="104"
              x2="347"
              y2="376"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="white" stopOpacity=".82" />
              <stop offset=".3" stopColor="#F5D9FF" stopOpacity=".08" />
              <stop offset=".62" stopColor="#D9A5F4" stopOpacity=".62" />
              <stop offset="1" stopColor="white" stopOpacity=".04" />
            </linearGradient>
            <radialGradient
              id="glass-core"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(126 122 -129 133 246 244)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#E9BFFF" stopOpacity=".44" />
              <stop offset=".48" stopColor="#7E459D" stopOpacity=".22" />
              <stop offset="1" stopColor="#171020" stopOpacity=".04" />
            </radialGradient>
            <filter
              id="glass-shadow"
              x="30"
              y="24"
              width="460"
              height="476"
              colorInterpolationFilters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="17" />
            </filter>
            <filter
              id="glass-glow"
              x="42"
              y="35"
              width="436"
              height="450"
              colorInterpolationFilters="sRGB"
              filterUnits="userSpaceOnUse"
            >
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          <ellipse
            cx="263"
            cy="280"
            rx="188"
            ry="104"
            fill="#130D1D"
            fillOpacity=".42"
            filter="url(#glass-shadow)"
          />
          <ellipse cx="260" cy="265" rx="190" ry="178" fill="url(#glass-core)" />

          {/* Rear ribbon: broad transparent loop with dark refraction at the edges. */}
          <path
            d="M118 260C116 181 188 104 278 105C370 106 427 170 418 250C409 325 344 379 265 381C183 383 121 337 118 260Z"
            stroke="#120B1B"
            strokeWidth="73"
            strokeLinecap="round"
            opacity=".74"
          />
          <path
            d="M118 260C116 181 188 104 278 105C370 106 427 170 418 250C409 325 344 379 265 381C183 383 121 337 118 260Z"
            stroke="url(#glass-band-a)"
            strokeWidth="60"
            strokeLinecap="round"
            opacity=".9"
          />
          <path
            d="M118 260C116 181 188 104 278 105C370 106 427 170 418 250C409 325 344 379 265 381C183 383 121 337 118 260Z"
            stroke="url(#glass-edge)"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity=".84"
          />
          <path
            d="M132 218C153 151 207 116 274 115"
            stroke="white"
            strokeOpacity=".36"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#glass-glow)"
          />

          {/* Upright twisted ribbon crosses the rear loop and returns underneath. */}
          <path
            d="M184 432C115 354 111 252 153 160C188 82 252 51 310 81C380 117 405 212 362 297C333 355 277 407 184 432Z"
            stroke="#100A18"
            strokeWidth="75"
            strokeLinecap="round"
            opacity=".78"
          />
          <path
            d="M184 432C115 354 111 252 153 160C188 82 252 51 310 81C380 117 405 212 362 297C333 355 277 407 184 432Z"
            stroke="url(#glass-band-b)"
            strokeWidth="61"
            strokeLinecap="round"
            opacity=".92"
          />
          <path
            d="M184 432C115 354 111 252 153 160C188 82 252 51 310 81C380 117 405 212 362 297C333 355 277 407 184 432Z"
            stroke="url(#glass-edge)"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M160 186C179 117 232 81 282 83"
            stroke="url(#glass-reflection)"
            strokeWidth="7"
            strokeLinecap="round"
            filter="url(#glass-glow)"
          />

          {/* Front ribbon sweeps across the sculpture and creates the central opening. */}
          <path
            d="M87 310C68 231 130 170 214 159C296 148 382 184 422 252C455 310 424 370 368 396C306 424 226 394 174 348C129 308 110 267 87 310Z"
            stroke="#100A18"
            strokeWidth="72"
            strokeLinecap="round"
            opacity=".82"
          />
          <path
            d="M87 310C68 231 130 170 214 159C296 148 382 184 422 252C455 310 424 370 368 396C306 424 226 394 174 348C129 308 110 267 87 310Z"
            stroke="url(#glass-band-c)"
            strokeWidth="58"
            strokeLinecap="round"
            opacity=".9"
          />
          <path
            d="M87 310C68 231 130 170 214 159C296 148 382 184 422 252C455 310 424 370 368 396C306 424 226 394 174 348C129 308 110 267 87 310Z"
            stroke="url(#glass-edge)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Fine spectral glints and internal reflections make the glass feel polished. */}
          <path
            d="M91 300C99 242 142 201 200 185"
            stroke="#E8B6FF"
            strokeOpacity=".72"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M304 166C353 180 389 215 402 255"
            stroke="white"
            strokeOpacity=".6"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M238 387C293 406 347 390 381 361"
            stroke="#E7BEFF"
            strokeOpacity=".72"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M187 116C208 89 238 77 264 77"
            stroke="white"
            strokeOpacity=".45"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#glass-glow)"
          />
          <path
            d="M151 346C180 381 219 401 254 404"
            stroke="white"
            strokeOpacity=".22"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#glass-glow)"
          />
          <path
            d="M376 297C397 276 410 249 408 224"
            stroke="#F3D0FF"
            strokeOpacity=".48"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <circle cx="420" cy="197" r="3" fill="#EBC6FF" />
          <circle cx="119" cy="354" r="2.5" fill="#C68AE7" />
        </svg>
      </div>
    </div>
  );
}
