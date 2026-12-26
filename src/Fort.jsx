// The fort and lighthouse from the photo in the About section. The lamp lights up in dark mode.
export default function Fort() {
  return (
    <svg className="fort" viewBox="0 0 1440 320" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <linearGradient id="beam" x1="1" x2="0">
        <stop className="beam-near" />
        <stop className="beam-far" offset="1" />
      </linearGradient>
      <path className="beam" d="M1130 58L380 4V168Z" />
      <path className="hill" d="M0 250C220 205 420 232 640 214S1040 190 1440 226V320H0Z" />
      <g>
        <path className="tower" d="M1078 104H1182L1204 300H1056Z" />
        <path className="tower-shade" d="M1078 104H1118L1108 300H1056Z" />
        <path className="band" d="M1070 160H1190M1062 226H1198" />
        <path className="roof" d="M1062 106L1098 82H1162L1198 106Z" />
        <path className="roof-shade" d="M1062 106L1098 82H1122L1112 106Z" />
        <path className="tower" d="M1100 70H1160V84H1100Z" />
        <path className="lamp" d="M1115 46H1145V70H1115Z" />
        <path className="tower" d="M1112 46C1114 30 1146 30 1148 46Z" />
        <path className="band" d="M1130 34V16M1125 46V70M1135 46V70" />
        <path className="window" d="M1140 124H1152V142H1140ZM1144 184H1156V202H1144Z" />
      </g>
      <path className="wall" d="M0 262H250V240H420V262H700V244H880V262H1240V238H1440V320H0Z" />
      <path className="wall-light" d="M0 262H250V240H420V262H700V244H880V262H1240V238H1440V245H1247V269H873V251H707V269H413V247H257V269H0Z" />
      <path
        className="joints"
        d="M0 292H1440M90 269V292M210 269V292M330 247V292M470 269V292M600 269V292M780 251V292M930 269V292M1060 269V292M1190 269V292M1330 245V292M40 292V320M150 292V320M275 292V320M400 292V320M540 292V320M680 292V320M830 292V320M990 292V320M1120 292V320M1270 292V320M1390 292V320"
      />
    </svg>
  );
}
