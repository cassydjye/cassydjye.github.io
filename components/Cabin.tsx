// The central opening spans x=40…180 and y=91…233 in the cabin's coordinate system.
// Nothing is drawn behind the sliding panels so the actual next section is visible.
export function Cabin() {
  return (
    <svg className="cabin" viewBox="0 0 220 258" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="copper">
          <stop stopColor="#321b0f" /><stop offset=".07" stopColor="#b06d37" />
          <stop offset=".18" stopColor="#f8d08c" /><stop offset=".28" stopColor="#a96933" />
          <stop offset=".45" stopColor="#70401d" /><stop offset=".85" stopColor="#4b2816" />
          <stop offset="1" stopColor="#1c0c06" />
        </linearGradient>
        <linearGradient id="enamel" x2="0" y2="1">
          <stop stopColor="#2d1b14" /><stop offset=".1" stopColor="#66371d" />
          <stop offset=".65" stopColor="#482615" /><stop offset=".95" stopColor="#2a1914" />
          <stop offset="1" stopColor="#150b07" />
        </linearGradient>
        <linearGradient id="rim" x2="0" y2="1">
          <stop stopColor="#fff0c8" /><stop offset=".38" stopColor="#ce965e" />
          <stop offset=".52" stopColor="#84512b" /><stop offset=".8" stopColor="#593114" />
          <stop offset="1" stopColor="#ffe2ad" />
        </linearGradient>
        <linearGradient id="glass" x1="0" x2=".28" y2="1">
          <stop stopColor="#4d3423" /><stop offset=".3" stopColor="#995f35" />
          <stop offset=".78" stopColor="#ffc980" /><stop offset="1" stopColor="#f7be76" />
        </linearGradient>
        <linearGradient id="glint" x1="0" y1="0" x2="1" y2=".4">
          <stop stopColor="#fff9d8" stopOpacity=".6" /><stop offset="1" stopColor="#fff9d8" stopOpacity="0" />
        </linearGradient>
        <g id="cabin-flank" strokeLinejoin="round">
          <path d="M22 88 40 86V236L22 235Q6 233 5 192L4 135Q5 99 22 88Z" fill="url(#copper)" stroke="#25130c" strokeWidth="2" />
          <path d="M23 95 36 94V178H10V134Q12 103 23 95Z" fill="#241509" />
          <path d="M24 99H32V173H14V130Q16 106 24 99Z" fill="url(#glass)" />
          <path d="M14 163 22 148 28 152 33 144V174H14" fill="#583622" />
          <path d="M15 130Q17 107 24 100H31L15 153Z" fill="url(#glint)" />
          <path d="M6 180H38V194H7Z" fill="url(#rim)" />
          <path d="M9 199Q9 227 24 230H36V199Z" fill="url(#enamel)" />
          <path d="M28 202V225M22 202V221M16 202V213" stroke="#996039" strokeWidth="2" />
          <path d="M37 89V234" stroke="#2b170d" strokeWidth="3" />
        </g>
        <g id="cabin-wheel">
          <circle r="5.6" fill="#281911" />
          <circle r="3.6" fill="#63432b" stroke="#d4ab72" />
          <path d="M-3 0H3M0-3V3" stroke="#2c1a0e" strokeWidth="1.3" />
        </g>
        <g id="cabin-door">
          <path fill="url(#enamel)" d="M39 88H111V236H39Z" />
          <rect x="44" y="95" width="62" height="84" rx="8" fill="#25130a" stroke="#af7946" />
          <rect x="48" y="99" width="54" height="76" rx="5" fill="url(#glass)" />
          <path d="M48 154 66 137 72 140 83 133 102 145V170Q102 175 97 175H53Q48 175 48 170Z" fill="#a8673b" />
          <path d="M48 161 59 154 65 156 85 146 90 149 102 142V170Q102 175 97 175H53Q48 175 48 170Z" fill="#61381f" />
          <path d="M48 170 62 160 76 164 93 152 102 155V170Q102 175 97 175H53Q48 175 48 170Z" fill="#351b10" />
          <path d="M66 100H79L49 158V134ZM84 100H89L52 169V162Z" fill="url(#glint)" opacity=".7" />
          <path d="M39 180H110V194H39Z" fill="url(#rim)" />
          <rect x="45" y="199" width="56" height="30" rx="4" stroke="#8c5933" strokeWidth="1.3" />
          <path d="M108.5 89V235" stroke="#241108" strokeWidth="3" />
          <rect x="99" y="180" width="6" height="17" rx="2.8" fill="url(#copper)" stroke="#28150e" />
        </g>
      </defs>

      <g className="clamp">
        <path d="M87 1H133L128 8H92Z" fill="url(#rim)" stroke="#21150b" strokeWidth="2" />
        {[-18, -6, 6, 18].map(x => (
          <g key={x} transform={'translate(' + (110 + x) + ' -4)'}>
            <use className="roller" href="#cabin-wheel" />
          </g>
        ))}
      </g>
      <g className="attention">
        <g className="pendulum">
          <path d="M110 3V25L91 52V70H129V52L110 25" stroke="#2c1b10" strokeWidth="7" strokeLinejoin="round" />
          <path d="M108 3V24L89 51V68M127 65V52L111 29" stroke="#d3a26b" strokeWidth="1.5" />
          <circle cx="110" cy="5" r="7" fill="#28160e" stroke="#d5aa77" />
          <circle cx="110" cy="5" r="3" fill="url(#rim)" />
          <path d="M78 68V61H142V68" fill="url(#copper)" stroke="#301c0e" strokeWidth="2" />

          <use href="#cabin-flank" />
          <use href="#cabin-flank" transform="translate(220 0) scale(-1 1)" />
          <g className="door-left">
            <use href="#cabin-door" />
            <circle cx="76" cy="129" r="7" fill="#fff1bc" />
          </g>
          <g className="door-right">
            <use href="#cabin-door" transform="translate(220 0) scale(-1 1)" />
          </g>
          <path d="M25 92Q14 91 17 83Q22 63 72 65H148Q198 63 203 83Q206 91 195 92Z" fill="url(#copper)" stroke="#301609" strokeWidth="2" />
          <path d="M18 82H202L197 90H23Z" fill="#28140c" />
          <path d="M23 78H196" stroke="url(#rim)" strokeWidth="4" />
          <path d="M24 233H196L187 245Q182 250 155 250H65Q38 250 33 245Z" fill="url(#enamel)" stroke="#241308" strokeWidth="2" />
          <path d="M25 235H195" stroke="url(#rim)" strokeWidth="4" />
          <path d="M52 251H168" stroke="#221611" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
