import { useId } from 'react';
import {
  BG_PALETTES,
  DEFAULT_AVATAR_CONFIG,
  HILITO_STROKE,
  HILITO_TERRACOTTA,
  HILITO_WOOD,
  WOOL_PALETTES,
  YARN_PALETTES,
} from '../data/options';
import { AvatarConfig } from '../types';

interface HilitoAvatarProps {
  config?: Partial<AvatarConfig>;
  size?: number | string;
  className?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  showBg?: boolean;
  title?: string;
}

/**
 * Cuerpo esponjoso simétrico con bordes festoneados estilo amigurumi (grid 512×512).
 */
const BODY_PATH =
  'M 256 146 ' +
  'Q 282 134 304 152 ' +
  'Q 332 148 344 174 ' +
  'Q 370 180 372 208 ' +
  'Q 394 224 386 254 ' +
  'Q 402 282 388 312 ' +
  'Q 396 344 372 366 ' +
  'Q 362 394 332 394 ' +
  'Q 308 408 282 398 ' +
  'Q 256 411 230 398 ' +
  'Q 204 408 180 394 ' +
  'Q 150 394 140 366 ' +
  'Q 116 344 124 312 ' +
  'Q 110 282 126 254 ' +
  'Q 118 224 140 208 ' +
  'Q 142 180 168 174 ' +
  'Q 180 148 208 152 ' +
  'Q 230 134 256 146 Z';

/**
 * Ovillo de lana modular reutilizable (color personalizable).
 */
function YarnBall({
  cx,
  cy,
  r = 35,
  yarnColor,
  withTail = true,
}: {
  cx: number;
  cy: number;
  r?: number;
  yarnColor: { fill: string; highlight: string; shadow: string };
  withTail?: boolean;
}) {
  return (
    <g>
      {withTail && (
        <path
          d={`M ${cx + r * 0.72} ${cy + r * 0.42} C ${cx + r * 1.35} ${cy + r * 0.55}, ${cx + r * 1.1} ${cy + r * 1.25}, ${cx + r * 1.65} ${cy + r * 1.32}`}
          fill="none"
          stroke={HILITO_STROKE}
          strokeWidth={8.5}
          strokeLinecap="round"
        />
      )}
      {withTail && (
        <path
          d={`M ${cx + r * 0.72} ${cy + r * 0.42} C ${cx + r * 1.35} ${cy + r * 0.55}, ${cx + r * 1.1} ${cy + r * 1.25}, ${cx + r * 1.65} ${cy + r * 1.32}`}
          fill="none"
          stroke={yarnColor.fill}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      )}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={yarnColor.fill}
        stroke={HILITO_STROKE}
        strokeWidth={6}
      />
      {/* Highlight suave */}
      <ellipse
        cx={cx - r * 0.28}
        cy={cy - r * 0.3}
        rx={r * 0.32}
        ry={r * 0.18}
        fill={yarnColor.highlight}
        opacity={0.65}
        transform={`rotate(-28 ${cx - r * 0.28} ${cy - r * 0.3})`}
      />
      {/* Hebras cruzadas del ovillo */}
      <path
        d={`M ${cx - r * 0.76} ${cy - r * 0.34} Q ${cx - r * 0.1} ${cy - r * 0.08} ${cx + r * 0.72} ${cy - r * 0.45}`}
        fill="none"
        stroke={HILITO_STROKE}
        strokeWidth={3.6}
        strokeLinecap="round"
        opacity={0.78}
      />
      <path
        d={`M ${cx - r * 0.85} ${cy + r * 0.04} Q ${cx} ${cy + r * 0.34} ${cx + r * 0.84} ${cy - r * 0.06}`}
        fill="none"
        stroke={HILITO_STROKE}
        strokeWidth={3.6}
        strokeLinecap="round"
        opacity={0.78}
      />
      <path
        d={`M ${cx - r * 0.54} ${cy + r * 0.65} Q ${cx + r * 0.08} ${cy + r * 0.52} ${cx + r * 0.66} ${cy + r * 0.48}`}
        fill="none"
        stroke={HILITO_STROKE}
        strokeWidth={3.4}
        strokeLinecap="round"
        opacity={0.72}
      />
      <path
        d={`M ${cx - r * 0.38} ${cy - r * 0.78} Q ${cx - r * 0.08} ${cy - r * 0.15} ${cx - r * 0.44} ${cy + r * 0.68}`}
        fill="none"
        stroke={HILITO_STROKE}
        strokeWidth={3.4}
        strokeLinecap="round"
        opacity={0.72}
      />
      <path
        d={`M ${cx + r * 0.16} ${cy - r * 0.86} Q ${cx + r * 0.36} ${cy - r * 0.1} ${cx + r * 0.06} ${cy + r * 0.84}`}
        fill="none"
        stroke={HILITO_STROKE}
        strokeWidth={3.4}
        strokeLinecap="round"
        opacity={0.72}
      />
    </g>
  );
}

/**
 * Bracito regordete de Hilito.
 */
function StubbyArm({
  d,
  fill,
}: {
  d: string;
  fill: string;
}) {
  return (
    <path
      d={d}
      fill={fill}
      stroke={HILITO_STROKE}
      strokeWidth={6.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function HilitoAvatar({
  config,
  size = 128,
  className,
  svgRef,
  showBg = true,
  title = 'Avatar Hilito de Entre Hilos',
}: HilitoAvatarProps) {
  const uid = useId().replace(/:/g, '');
  const bodyClipId = `hilito-body-clip-${uid}`;

  const merged: AvatarConfig = {
    ...DEFAULT_AVATAR_CONFIG,
    ...config,
  };

  const wool = WOOL_PALETTES[merged.woolColor] ?? WOOL_PALETTES.crudo;
  const yarn = YARN_PALETTES[merged.yarnColor] ?? YARN_PALETTES.mauve;
  const bg = BG_PALETTES[merged.bgColor] ?? BG_PALETTES.peony;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>

      <defs>
        <clipPath id={bodyClipId}>
          <path d={BODY_PATH} />
        </clipPath>
      </defs>

      {/* ── CAPA 1: FONDO CIRCULAR (ÁREA SEGURA) ── */}
      {showBg && merged.bgColor !== 'ninguno' && (
        <g id="layer-background">
          <circle cx="256" cy="268" r="208" fill={bg.fill} />
          <circle
            cx="256"
            cy="268"
            r="204"
            fill="none"
            stroke={bg.ring}
            strokeWidth="3"
            opacity="0.55"
          />
        </g>
      )}

      {/* ── CAPA 2: OREJAS INTERCAMBIABLES ── */}
      <g id="layer-ears">
        {merged.ears === 'oveja' && (
          <>
            {/* Oreja izquierda ovejita */}
            <path
              d="M 142 204 C 110 198, 72 214, 78 238 C 84 260, 118 256, 144 238 Z"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
              strokeLinejoin="round"
            />
            <path
              d="M 134 218 C 114 216, 94 224, 96 234 C 98 242, 118 240, 134 230"
              fill={wool.innerEar}
              stroke={HILITO_STROKE}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Oreja derecha ovejita */}
            <path
              d="M 370 204 C 402 198, 440 214, 434 238 C 428 260, 394 256, 368 238 Z"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
              strokeLinejoin="round"
            />
            <path
              d="M 378 218 C 398 216, 418 224, 416 234 C 414 242, 394 240, 378 230"
              fill={wool.innerEar}
              stroke={HILITO_STROKE}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        )}

        {merged.ears === 'osito' && (
          <>
            <circle
              cx="154"
              cy="168"
              r="34"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
            />
            <circle cx="156" cy="170" r="18" fill={wool.innerEar} />
            <circle
              cx="358"
              cy="168"
              r="34"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
            />
            <circle cx="356" cy="170" r="18" fill={wool.innerEar} />
          </>
        )}

        {merged.ears === 'conejo' && (
          <>
            <path
              d="M 178 164 C 150 120, 124 72, 152 62 C 180 54, 206 106, 208 156 Z"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
              strokeLinejoin="round"
            />
            <path
              d="M 176 146 C 160 116, 146 86, 158 82 C 170 78, 186 110, 190 144 Z"
              fill={wool.innerEar}
            />
            <path
              d="M 334 164 C 362 120, 388 72, 360 62 C 332 54, 306 106, 304 156 Z"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
              strokeLinejoin="round"
            />
            <path
              d="M 336 146 C 352 116, 366 86, 354 82 C 342 78, 326 110, 322 144 Z"
              fill={wool.innerEar}
            />
          </>
        )}

        {merged.ears === 'gatito' && (
          <>
            <path
              d="M 142 190 L 146 118 Q 148 104 162 112 L 212 152 Z"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
              strokeLinejoin="round"
            />
            <path
              d="M 156 174 L 158 134 L 194 156 Z"
              fill={wool.innerEar}
            />
            <path
              d="M 370 190 L 366 118 Q 364 104 350 112 L 300 152 Z"
              fill={wool.fill}
              stroke={HILITO_STROKE}
              strokeWidth="7.5"
              strokeLinejoin="round"
            />
            <path
              d="M 356 174 L 354 134 L 318 156 Z"
              fill={wool.innerEar}
            />
          </>
        )}
      </g>

      {/* ── CAPA 3: PATITAS ── */}
      <g id="layer-feet">
        <path
          d="M 178 386 C 174 414, 188 426, 204 426 C 220 426, 228 412, 226 392"
          fill={wool.fill}
          stroke={HILITO_STROKE}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 286 392 C 284 412, 292 426, 308 426 C 324 426, 338 414, 334 386"
          fill={wool.fill}
          stroke={HILITO_STROKE}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* ── CAPA 4: CUERPO BASE & TEXTURA DE PUNTOS AMIGURUMI ── */}
      <g id="layer-body">
        <path d={BODY_PATH} fill={wool.fill} />

        {/* Sombreado interno suave estilo peluche */}
        <g clipPath={`url(#${bodyClipId})`}>
          <path
            d="M 100 326 Q 256 394 412 326 L 412 430 L 100 430 Z"
            fill={wool.shade}
            opacity="0.58"
          />

          {/* Textura modular de puntadas de crochet (w suave) */}
          <g
            fill="none"
            stroke={wool.stitch}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Frente / Corona */}
            <path d="M 206 172 q 7 10 14 0 q 7 10 14 0 q 7 10 14 0" />
            <path d="M 272 174 q 7 10 14 0 q 7 10 14 0" />
            <path d="M 176 196 q 7 9 14 0 q 7 9 14 0" />
            <path d="M 306 196 q 7 9 14 0 q 7 9 14 0" />
            <path d="M 244 196 q 6 8 12 0 q 6 8 12 0" />

            {/* Costados */}
            <path d="M 138 238 q 6 9 12 0 q 6 9 12 0" />
            <path d="M 350 238 q 6 9 12 0 q 6 9 12 0" />
            <path d="M 134 280 q 6 9 12 0 q 6 9 12 0" />
            <path d="M 354 280 q 6 9 12 0 q 6 9 12 0" />
            <path d="M 148 318 q 6 9 12 0 q 6 9 12 0" />
            <path d="M 340 318 q 6 9 12 0 q 6 9 12 0" />

            {/* Pancita inferior */}
            <path d="M 206 314 q 7 9 14 0 q 7 9 14 0" />
            <path d="M 278 314 q 7 9 14 0 q 7 9 14 0" />
            <path d="M 176 356 q 7 9 14 0 q 7 9 14 0" />
            <path d="M 234 368 q 7 10 14 0 q 7 10 14 0 q 7 10 14 0" />
            <path d="M 306 356 q 7 9 14 0 q 7 9 14 0" />
          </g>

          {/* ── CAPA 5A: ROPA RECORTADA AL CUERPO (Sweater / Delantal) ── */}
          {merged.outfit === 'sweater' && (
            <g id="layer-outfit-sweater">
              <path
                d="M 110 306 Q 256 326 402 306 L 406 420 L 106 420 Z"
                fill="#E8B8BC"
                stroke={HILITO_STROKE}
                strokeWidth="6"
              />
              {/* Cuello tejido acanalado */}
              <path
                d="M 170 300 Q 256 326 342 300 Q 334 322 256 334 Q 178 322 170 300 Z"
                fill="#F2D1D4"
                stroke={HILITO_STROKE}
                strokeWidth="5"
                strokeLinejoin="round"
              />
              {/* Líneas de tejido punto canalé */}
              <g stroke="#C9888E" strokeWidth="3.5" strokeLinecap="round" opacity="0.75">
                <line x1="196" y1="334" x2="192" y2="394" />
                <line x1="226" y1="340" x2="224" y2="400" />
                <line x1="256" y1="342" x2="256" y2="404" />
                <line x1="286" y1="340" x2="288" y2="400" />
                <line x1="316" y1="334" x2="320" y2="394" />
              </g>
            </g>
          )}

          {merged.outfit === 'sweater_navidad' && (
            <g id="layer-outfit-sweater-navidad">
              {/* Base roja artesanal */}
              <path
                d="M 110 306 Q 256 326 402 306 L 406 420 L 106 420 Z"
                fill="#C95F55"
                stroke={HILITO_STROKE}
                strokeWidth="6"
              />
              {/* Franja navideña verde pino */}
              <path
                d="M 112 340 Q 256 360 400 340 L 400 374 Q 256 394 112 374 Z"
                fill="#7E9B76"
              />
              {/* Guarda zig-zag crema tejida */}
              <path
                d="M 128 362 L 144 348 L 160 362 L 176 348 L 192 362 L 208 348 L 224 364 L 240 350 L 256 365 L 272 350 L 288 364 L 304 348 L 320 362 L 336 348 L 352 362 L 368 348 L 384 362"
                fill="none"
                stroke="#FAF5ED"
                strokeWidth="4.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Puntitos dorados de tejido festivo */}
              <g fill="#F3D68A">
                <circle cx="176" cy="336" r="3.8" />
                <circle cx="216" cy="341" r="3.8" />
                <circle cx="256" cy="343" r="4.2" />
                <circle cx="296" cy="341" r="3.8" />
                <circle cx="336" cy="336" r="3.8" />
                <circle cx="196" cy="384" r="3.6" />
                <circle cx="236" cy="389" r="3.6" />
                <circle cx="276" cy="389" r="3.6" />
                <circle cx="316" cy="384" r="3.6" />
              </g>
              {/* Cuello crema esponjoso */}
              <path
                d="M 168 299 Q 256 326 344 299 Q 336 323 256 335 Q 176 323 168 299 Z"
                fill="#FAF5ED"
                stroke={HILITO_STROKE}
                strokeWidth="5.2"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>

        {/* Borde principal del cuerpo */}
        <path
          d={BODY_PATH}
          fill="none"
          stroke={HILITO_STROKE}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* ── CAPA 5B: ROPA SOBRE EL CUERPO ── */}
      <g id="layer-outfit">
        {merged.outfit === 'delantal' && (
          <g>
            {/* Tiras laterales */}
            <path
              d="M 150 326 Q 170 328 190 326"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 322 326 Q 342 328 362 326"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Tirantes sobre hombros */}
            <path
              d="M 196 296 L 198 326 M 316 296 L 314 326"
              stroke={HILITO_WOOD}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 190 296 L 192 326 M 202 296 L 204 326 M 310 296 L 308 326 M 322 296 L 320 326"
              stroke={HILITO_STROKE}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Panel principal del delantal */}
            <path
              d="M 192 314 L 320 314 L 330 384 Q 256 398 182 384 Z"
              fill={HILITO_WOOD}
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Bolsillo delantero con pespunte */}
            <rect
              x="224"
              y="336"
              width="64"
              height="38"
              rx="10"
              fill="#D4BC9F"
              stroke={HILITO_STROKE}
              strokeWidth="4.8"
            />
            <line
              x1="234"
              y1="346"
              x2="278"
              y2="346"
              stroke={HILITO_STROKE}
              strokeWidth="2.8"
              strokeDasharray="5 5"
              strokeLinecap="round"
              opacity="0.7"
            />
          </g>
        )}

        {merged.outfit === 'bufanda' && (
          <g>
            {/* Punta colgante derecha con flecos */}
            <path
              d="M 278 318 L 316 314 L 324 374 Q 302 380 282 374 Z"
              fill="#9FB99A"
              stroke={HILITO_STROKE}
              strokeWidth="5.8"
              strokeLinejoin="round"
            />
            <line x1="286" y1="354" x2="318" y2="352" stroke="#FAF5ED" strokeWidth="5" />
            {/* Flequitos */}
            <g stroke={HILITO_STROKE} strokeWidth="4" strokeLinecap="round">
              <line x1="289" y1="376" x2="288" y2="388" />
              <line x1="302" y1="378" x2="302" y2="390" />
              <line x1="315" y1="376" x2="317" y2="388" />
            </g>
            {/* Cuello envolvente de bufanda */}
            <path
              d="M 148 294 Q 256 324 364 294 Q 368 316 356 324 Q 256 350 156 324 Q 144 316 148 294 Z"
              fill="#A8C2A3"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Franjitas crema */}
            <path
              d="M 186 308 L 182 329 M 224 316 L 222 336 M 288 316 L 290 336 M 326 308 L 330 329"
              stroke="#FAF5ED"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        )}

        {merged.outfit === 'cinta_metrica' && (
          <g>
            {/* Cinta métrica de costurera cruzada en la pancita */}
            <path
              d="M 144 318 Q 256 354 368 318 L 372 342 Q 256 378 140 342 Z"
              fill="#F3D68A"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Punta que cuelga adelante */}
            <path
              d="M 274 344 L 314 388 L 334 374 L 296 336 Z"
              fill="#F8E2A5"
              stroke={HILITO_STROKE}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Rayitas de medición */}
            <g stroke={HILITO_STROKE} strokeWidth="3.2" strokeLinecap="round">
              <line x1="164" y1="326" x2="162" y2="338" />
              <line x1="184" y1="332" x2="182" y2="342" />
              <line x1="204" y1="337" x2="203" y2="349" />
              <line x1="224" y1="341" x2="223" y2="351" />
              <line x1="244" y1="343" x2="244" y2="355" />
              <line x1="264" y1="343" x2="264" y2="353" />
              <line x1="316" y1="336" x2="318" y2="348" />
              <line x1="336" y1="332" x2="338" y2="342" />
              <line x1="354" y1="326" x2="356" y2="337" />
              <line x1="296" y1="356" x2="306" y2="349" />
              <line x1="308" y1="369" x2="317" y2="362" />
            </g>
          </g>
        )}

        {merged.outfit === 'mono' && (
          <g>
            <path
              d="M 256 306 L 216 288 Q 204 306 216 324 Z"
              fill="#DF959E"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <path
              d="M 256 306 L 296 288 Q 308 306 296 324 Z"
              fill="#DF959E"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <circle
              cx="256"
              cy="306"
              r="11"
              fill="#F2D1D4"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
            />
          </g>
        )}

        {merged.outfit === 'capa_navidad' && (
          <g>
            {/* Capita navideña roja sobre los hombros */}
            <path
              d="M 146 296 Q 256 320 366 296 Q 384 334 362 356 Q 312 374 256 364 Q 200 374 150 356 Q 128 334 146 296 Z"
              fill="#C95F55"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Borde esponjoso crema inferior */}
            <path
              d="M 148 346 Q 178 364 210 356 Q 236 370 256 358 Q 276 370 302 356 Q 334 364 364 346 Q 370 360 356 368 Q 308 386 256 374 Q 204 386 156 368 Q 142 360 148 346 Z"
              fill="#FAF5ED"
              stroke={HILITO_STROKE}
              strokeWidth="5.2"
              strokeLinejoin="round"
            />
            {/* Cuellito crema */}
            <path
              d="M 164 294 Q 256 322 348 294 Q 344 314 256 328 Q 168 314 164 294 Z"
              fill="#FAF5ED"
              stroke={HILITO_STROKE}
              strokeWidth="5.2"
              strokeLinejoin="round"
            />
            {/* Moñito y cascabel dorado */}
            <path
              d="M 256 318 L 236 336 M 256 318 L 276 336"
              stroke="#F3D68A"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle
              cx="256"
              cy="322"
              r="11"
              fill="#F3D68A"
              stroke={HILITO_STROKE}
              strokeWidth="4.8"
            />
            <path
              d="M 251 325 Q 256 329 261 325"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      {/* ── CAPA 6: EXPRESIÓN FACIAL BORDADA ── */}
      <g id="layer-face">
        {/* Mejillas rosadas */}
        <ellipse
          cx="176"
          cy="266"
          rx="18"
          ry="11"
          fill="#F2A9A7"
          opacity={merged.expression === 'celebrando' || merged.expression === 'enamorada' ? 0.75 : 0.55}
        />
        <ellipse
          cx="336"
          cy="266"
          rx="18"
          ry="11"
          fill="#F2A9A7"
          opacity={merged.expression === 'celebrando' || merged.expression === 'enamorada' ? 0.75 : 0.55}
        />

        {/* Ojos según expresión */}
        {(merged.expression === 'feliz' || merged.expression === 'concentrada') && (
          <g>
            <circle cx="204" cy="248" r="13.5" fill={HILITO_STROKE} />
            <circle cx="200" cy="243" r="4.5" fill="#FFFFFF" />
            <circle cx="209" cy="253" r="2" fill="#FFFFFF" opacity="0.8" />

            <circle cx="308" cy="248" r="13.5" fill={HILITO_STROKE} />
            <circle cx="304" cy="243" r="4.5" fill="#FFFFFF" />
            <circle cx="313" cy="253" r="2" fill="#FFFFFF" opacity="0.8" />
          </g>
        )}

        {merged.expression === 'celebrando' && (
          <g fill="none" stroke={HILITO_STROKE} strokeWidth="7" strokeLinecap="round">
            <path d="M 188 252 Q 204 232 220 252" />
            <path d="M 292 252 Q 308 232 324 252" />
          </g>
        )}

        {merged.expression === 'sorprendida' && (
          <g>
            {/* Cejitas sorprendidas */}
            <path
              d="M 194 224 Q 204 218 214 223"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M 298 223 Q 308 218 318 224"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="204" cy="248" r="15" fill={HILITO_STROKE} />
            <circle cx="199" cy="242" r="5" fill="#FFFFFF" />
            <circle cx="308" cy="248" r="15" fill={HILITO_STROKE} />
            <circle cx="303" cy="242" r="5" fill="#FFFFFF" />
          </g>
        )}

        {merged.expression === 'guino' && (
          <g>
            {/* Ojo izquierdo abierto */}
            <circle cx="204" cy="248" r="13.5" fill={HILITO_STROKE} />
            <circle cx="200" cy="243" r="4.5" fill="#FFFFFF" />
            {/* Ojo derecho guiñando */}
            <path
              d="M 294 248 Q 308 236 322 250"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        )}

        {merged.expression === 'enamorada' && (
          <g>
            {/* Ojos con destello de corazoncito */}
            <path
              d="M 204 259 C 204 259 189 248 189 240 C 189 234 195 231 200 235 C 202 237 204 239 204 239 C 204 239 206 237 208 235 C 213 231 219 234 219 240 C 219 248 204 259 204 259 Z"
              fill="#D4747E"
              stroke={HILITO_STROKE}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M 308 259 C 308 259 293 248 293 240 C 293 234 299 231 304 235 C 306 237 308 239 308 239 C 308 239 310 237 312 235 C 317 231 323 234 323 240 C 323 248 308 259 308 259 Z"
              fill="#D4747E"
              stroke={HILITO_STROKE}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Boquita según expresión */}
        {(merged.expression === 'feliz' ||
          merged.expression === 'guino' ||
          merged.expression === 'enamorada') && (
          <path
            d="M 239 260 Q 247.5 271 256 261 Q 264.5 271 273 260"
            fill="none"
            stroke={HILITO_STROKE}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {merged.expression === 'concentrada' && (
          <path
            d="M 244 263 Q 256 270 268 263"
            fill="none"
            stroke={HILITO_STROKE}
            strokeWidth="5.8"
            strokeLinecap="round"
          />
        )}

        {merged.expression === 'celebrando' && (
          <g>
            <path
              d="M 240 258 Q 256 282 272 258 Z"
              fill="#DF8E94"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <path
              d="M 247 268 Q 256 263 265 268"
              fill="none"
              stroke="#F7C2C6"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        )}

        {merged.expression === 'sorprendida' && (
          <ellipse
            cx="256"
            cy="266"
            rx="8.5"
            ry="10"
            fill="#DF8E94"
            stroke={HILITO_STROKE}
            strokeWidth="5.2"
          />
        )}
      </g>

      {/* ── CAPA 7: ANTEOJOS / LENTES ── */}
      <g id="layer-glasses">
        {merged.glasses === 'redondos' && (
          <g>
            <circle
              cx="204"
              cy="248"
              r="28"
              fill="#FFFFFF"
              fillOpacity="0.22"
              stroke={HILITO_STROKE}
              strokeWidth="5.2"
            />
            <circle
              cx="308"
              cy="248"
              r="28"
              fill="#FFFFFF"
              fillOpacity="0.22"
              stroke={HILITO_STROKE}
              strokeWidth="5.2"
            />
            {/* Puente */}
            <path
              d="M 232 246 Q 256 239 280 246"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            {/* Patillas */}
            <line x1="158" y1="242" x2="176" y2="246" stroke={HILITO_STROKE} strokeWidth="5" strokeLinecap="round" />
            <line x1="336" y1="246" x2="354" y2="242" stroke={HILITO_STROKE} strokeWidth="5" strokeLinecap="round" />
            {/* Destellos cristal */}
            <path d="M 188 234 Q 194 228 202 228" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
            <path d="M 292 234 Q 298 228 306 228" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          </g>
        )}

        {merged.glasses === 'corazon' && (
          <g>
            <path
              d="M 204 275 C 204 275 174 256 174 239 C 174 227 185 221 196 228 C 200 231 204 236 204 236 C 204 236 208 231 212 228 C 223 221 234 227 234 239 C 234 256 204 275 204 275 Z"
              fill="#F2D1D4"
              fillOpacity="0.32"
              stroke="#C9737D"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <path
              d="M 308 275 C 308 275 278 256 278 239 C 278 227 289 221 300 228 C 304 231 308 236 308 236 C 308 236 312 231 316 228 C 327 221 338 227 338 239 C 338 256 308 275 308 275 Z"
              fill="#F2D1D4"
              fillOpacity="0.32"
              stroke="#C9737D"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            <path
              d="M 234 244 Q 256 238 278 244"
              fill="none"
              stroke="#C9737D"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        )}

        {merged.glasses === 'sol' && (
          <g>
            <rect
              x="170"
              y="224"
              width="68"
              height="48"
              rx="22"
              fill="#5C4D46"
              fillOpacity="0.88"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
            />
            <rect
              x="274"
              y="224"
              width="68"
              height="48"
              rx="22"
              fill="#5C4D46"
              fillOpacity="0.88"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
            />
            <path d="M 238 242 Q 256 236 274 242" fill="none" stroke={HILITO_STROKE} strokeWidth="5.5" />
            <line x1="184" y1="238" x2="198" y2="256" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
            <line x1="288" y1="238" x2="302" y2="256" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
          </g>
        )}
      </g>

      {/* ── CAPA 8: CABEZA / BROTE / SOMBREROS ── */}
      <g id="layer-headwear">
        {merged.headwear === 'brote' && (
          <g>
            {/* Espiral de hilo de crochet */}
            <path
              d="M 255 144 C 254 120, 232 108, 236 93 C 240 80, 258 84, 255 98 C 252 110, 235 110, 235 122"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            {/* Hoja de crochet salvia */}
            <path
              d="M 258 142 C 260 112, 282 94, 308 98 C 306 124, 286 144, 258 142 Z"
              fill="#8FA876"
              stroke={HILITO_STROKE}
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
            <path
              d="M 264 136 Q 282 118 298 106"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {merged.headwear === 'gorro_invierno' && (
          <g>
            {/* Pompón superior */}
            <circle
              cx="256"
              cy="92"
              r="22"
              fill="#FAF5ED"
              stroke={HILITO_STROKE}
              strokeWidth="6.5"
            />
            {/* Copa del gorro */}
            <path
              d="M 176 168 C 180 112, 214 96, 256 96 C 298 96, 332 112, 336 168 Z"
              fill="#9AB594"
              stroke={HILITO_STROKE}
              strokeWidth="7"
              strokeLinejoin="round"
            />
            {/* Franja crema */}
            <path
              d="M 186 144 Q 256 130 326 144"
              fill="none"
              stroke="#FAF5ED"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Borde acanalado doblado */}
            <path
              d="M 164 162 Q 256 144 348 162 Q 352 184 340 190 Q 256 172 172 190 Q 160 184 164 162 Z"
              fill="#B3CAAF"
              stroke={HILITO_STROKE}
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
            {/* Puntadas verticales del puño */}
            <g stroke={HILITO_STROKE} strokeWidth="3.5" strokeLinecap="round" opacity="0.65">
              <line x1="196" y1="162" x2="196" y2="182" />
              <line x1="226" y1="157" x2="226" y2="178" />
              <line x1="256" y1="156" x2="256" y2="176" />
              <line x1="286" y1="157" x2="286" y2="178" />
              <line x1="316" y1="162" x2="316" y2="182" />
            </g>
          </g>
        )}

        {merged.headwear === 'gorro_fiesta' && (
          <g>
            {/* Cono de fiesta inclinado */}
            <path
              d="M 220 152 L 284 74 L 314 160 Q 266 166 220 152 Z"
              fill="#F3D68A"
              stroke={HILITO_STROKE}
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
            {/* Rayas festivas */}
            <path
              d="M 244 124 L 298 118"
              stroke="#DF959E"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M 230 144 L 306 140"
              stroke="#9AB594"
              strokeWidth="9"
              strokeLinecap="round"
            />
            {/* Re-trazo contorno del cono */}
            <path
              d="M 220 152 L 284 74 L 314 160 Q 266 166 220 152 Z"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
            {/* Pompón en la punta */}
            <circle
              cx="286"
              cy="68"
              r="15"
              fill="#DF959E"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
            />
          </g>
        )}

        {merged.headwear === 'gorro_navidad' && (
          <g>
            {/* Copa roja de gorro Papá Noel cayendo suave a la derecha */}
            <path
              d="M 174 166 C 182 104, 240 72, 298 88 C 334 98, 356 120, 366 146 C 344 148, 330 146, 318 156 Q 248 144 174 166 Z"
              fill="#C95F55"
              stroke={HILITO_STROKE}
              strokeWidth="6.8"
              strokeLinejoin="round"
            />
            {/* Pompón esponjoso colgante */}
            <circle
              cx="372"
              cy="152"
              r="20"
              fill="#FAF5ED"
              stroke={HILITO_STROKE}
              strokeWidth="6.2"
            />
            {/* Borde blanco esponjoso estilo peluche */}
            <path
              d="M 164 162 Q 184 146 206 154 Q 230 142 256 150 Q 282 142 306 154 Q 328 146 348 162 Q 354 182 336 188 Q 308 182 282 184 Q 256 178 230 184 Q 204 182 176 188 Q 158 182 164 162 Z"
              fill="#FAF5ED"
              stroke={HILITO_STROKE}
              strokeWidth="6.5"
              strokeLinejoin="round"
            />
          </g>
        )}

        {merged.headwear === 'cuernos_reno' && (
          <g>
            {/* Cuerno izquierdo */}
            <path
              d="M 196 152 C 184 128, 166 106, 162 80 M 176 118 C 160 112, 148 104, 142 92 M 172 102 C 184 94, 192 86, 196 76"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="17"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 196 152 C 184 128, 166 106, 162 80 M 176 118 C 160 112, 148 104, 142 92 M 172 102 C 184 94, 192 86, 196 76"
              fill="none"
              stroke="#B28B67"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cuerno derecho */}
            <path
              d="M 316 152 C 328 128, 346 106, 350 80 M 336 118 C 352 112, 364 104, 370 92 M 340 102 C 328 94, 320 86, 316 76"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="17"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 316 152 C 328 128, 346 106, 350 80 M 336 118 C 352 112, 364 104, 370 92 M 340 102 C 328 94, 320 86, 316 76"
              fill="none"
              stroke="#B28B67"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Vincha roja navideña */}
            <path
              d="M 176 168 Q 256 130 336 168"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 176 168 Q 256 130 336 168"
              fill="none"
              stroke="#C95F55"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Detalle de muérdago con hojitas y frutitos */}
            <g transform="translate(292 146)">
              <ellipse
                cx="-14"
                cy="-4"
                rx="13"
                ry="7"
                fill="#7E9B76"
                stroke={HILITO_STROKE}
                strokeWidth="4.2"
                transform="rotate(-24 -14 -4)"
              />
              <ellipse
                cx="14"
                cy="-2"
                rx="13"
                ry="7"
                fill="#7E9B76"
                stroke={HILITO_STROKE}
                strokeWidth="4.2"
                transform="rotate(24 14 -2)"
              />
              <circle cx="-5" cy="4" r="6" fill="#C95F55" stroke={HILITO_STROKE} strokeWidth="3.5" />
              <circle cx="6" cy="4" r="6" fill="#C95F55" stroke={HILITO_STROKE} strokeWidth="3.5" />
              <circle cx="0" cy="-4" r="6" fill="#D96B61" stroke={HILITO_STROKE} strokeWidth="3.5" />
            </g>
          </g>
        )}

        {merged.headwear === 'mono_cabeza' && (
          <g>
            <path
              d="M 256 144 L 210 118 Q 196 142 214 164 Z"
              fill="#DF959E"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d="M 256 144 L 302 118 Q 316 142 298 164 Z"
              fill="#DF959E"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <circle
              cx="256"
              cy="144"
              r="14"
              fill="#F2D1D4"
              stroke={HILITO_STROKE}
              strokeWidth="6"
            />
          </g>
        )}

        {merged.headwear === 'flor' && (
          <g transform="translate(310 152)">
            {/* Hojitas */}
            <ellipse
              cx="-22"
              cy="14"
              rx="14"
              ry="7"
              fill="#8FA876"
              stroke={HILITO_STROKE}
              strokeWidth="4.5"
              transform="rotate(-24 -22 14)"
            />
            <ellipse
              cx="22"
              cy="14"
              rx="14"
              ry="7"
              fill="#8FA876"
              stroke={HILITO_STROKE}
              strokeWidth="4.5"
              transform="rotate(24 22 14)"
            />
            {/* Pétalos */}
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 18}
                cy={Math.sin((deg * Math.PI) / 180) * 18}
                r="13"
                fill="#FAF5ED"
                stroke={HILITO_STROKE}
                strokeWidth="4.8"
              />
            ))}
            <circle
              cx="0"
              cy="0"
              r="12"
              fill="#F3D68A"
              stroke={HILITO_STROKE}
              strokeWidth="4.8"
            />
          </g>
        )}

        {merged.headwear === 'corona' && (
          <g>
            <path
              d="M 212 148 L 204 106 L 234 126 L 256 96 L 278 126 L 308 106 L 300 148 Q 256 156 212 148 Z"
              fill="#F3D68A"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <circle cx="204" cy="103" r="6" fill="#F2D1D4" stroke={HILITO_STROKE} strokeWidth="3.5" />
            <circle cx="256" cy="92" r="7" fill="#DF959E" stroke={HILITO_STROKE} strokeWidth="3.5" />
            <circle cx="308" cy="103" r="6" fill="#F2D1D4" stroke={HILITO_STROKE} strokeWidth="3.5" />
          </g>
        )}

        {merged.headwear === 'boina' && (
          <g>
            <path
              d="M 262 104 Q 268 88 278 90"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 164 168 C 166 116, 224 96, 276 104 C 330 112, 356 138, 344 166 C 296 154, 212 156, 164 168 Z"
              fill={HILITO_TERRACOTTA}
              stroke={HILITO_STROKE}
              strokeWidth="6.8"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>

      {/* ── CAPA 9: BRACITOS Y HERRAMIENTAS ── */}
      <g id="layer-tools">
        {merged.tool === 'aguja_ovillo' && (
          <g>
            {/* Aguja de crochet de madera (lado izquierdo) */}
            <g>
              <path
                d="M 148 264 C 142 252, 158 242, 164 256 C 166 262, 160 267, 156 268 L 198 370 C 201 377, 191 381, 187 374 Z"
                fill={HILITO_WOOD}
                stroke={HILITO_STROKE}
                strokeWidth="5.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Bracito izquierdo agarrando la aguja */}
              <StubbyArm
                d="M 134 306 C 148 300, 186 306, 190 322 C 194 336, 162 344, 144 334"
                fill={wool.fill}
              />
            </g>

            {/* Ovillo de lana personalizable (lado derecho) */}
            <YarnBall cx={318} cy={346} r={36} yarnColor={yarn} withTail />
            {/* Bracito derecho abrazando el ovillo */}
            <StubbyArm
              d="M 374 306 C 358 302, 326 312, 324 326 C 322 338, 348 344, 368 334"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'tejiendo' && (
          <g>
            {/* Dos agujas de madera cruzadas detrás del ovillo */}
            <line
              x1="204"
              y1="306"
              x2="306"
              y2="378"
              stroke={HILITO_STROKE}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <line
              x1="204"
              y1="306"
              x2="306"
              y2="378"
              stroke={HILITO_WOOD}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <line
              x1="308"
              y1="306"
              x2="206"
              y2="378"
              stroke={HILITO_STROKE}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <line
              x1="308"
              y1="306"
              x2="206"
              y2="378"
              stroke={HILITO_WOOD}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Ovillo centrado */}
            <YarnBall cx={256} cy={350} r={34} yarnColor={yarn} withTail={false} />
            {/* Ambos bracitos tejiendo */}
            <StubbyArm
              d="M 152 316 C 176 314, 212 324, 214 338 C 216 350, 186 356, 164 344"
              fill={wool.fill}
            />
            <StubbyArm
              d="M 360 316 C 336 314, 300 324, 298 338 C 296 350, 326 356, 348 344"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'cartel_pedido' && (
          <g>
            {/* Bracito izquierdo festejando hacia arriba */}
            <StubbyArm
              d="M 142 308 C 118 294, 114 266, 130 260 C 144 256, 158 276, 162 296"
              fill={wool.fill}
            />
            {/* Tarjetita de pedido */}
            <g transform="translate(362 318) rotate(10)">
              <rect
                x="-38"
                y="-44"
                width="76"
                height="86"
                rx="14"
                fill="#FAF5ED"
                stroke={HILITO_STROKE}
                strokeWidth="5.8"
              />
              <circle cx="0" cy="-32" r="5" fill={HILITO_STROKE} />
              <text
                x="0"
                y="-4"
                textAnchor="middle"
                fill={HILITO_STROKE}
                fontSize="14"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                ¡LISTO!
              </text>
              <line x1="-22" y1="12" x2="22" y2="12" stroke="#DF959E" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="-16" y1="24" x2="16" y2="24" stroke="#9AB594" strokeWidth="4.5" strokeLinecap="round" />
            </g>
            {/* Bracito derecho sosteniendo la tarjeta */}
            <StubbyArm
              d="M 374 304 C 354 302, 326 312, 324 326 C 322 338, 346 344, 366 334"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'lupa' && (
          <g>
            {/* Bracito izquierdo en reposo */}
            <StubbyArm
              d="M 146 316 C 166 316, 192 326, 188 340 C 184 352, 160 350, 146 340"
              fill={wool.fill}
            />
            {/* Lupa */}
            <g>
              <line
                x1="348"
                y1="348"
                x2="378"
                y2="386"
                stroke={HILITO_STROKE}
                strokeWidth="18"
                strokeLinecap="round"
              />
              <line
                x1="348"
                y1="348"
                x2="378"
                y2="386"
                stroke={HILITO_WOOD}
                strokeWidth="8"
                strokeLinecap="round"
              />
              <circle
                cx="326"
                cy="322"
                r="34"
                fill="#DCECF5"
                stroke={HILITO_STROKE}
                strokeWidth="6.5"
              />
              <path
                d="M 308 310 Q 316 298 332 300"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </g>
            {/* Bracito derecho agarrando la lupa */}
            <StubbyArm
              d="M 376 312 C 358 310, 336 324, 338 338 C 340 348, 360 350, 376 338"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'mate_cafe' && (
          <g>
            {/* Bracito izquierdo relajado */}
            <StubbyArm
              d="M 146 316 C 166 316, 192 326, 188 340 C 184 352, 160 350, 146 340"
              fill={wool.fill}
            />
            {/* Vaporcito tibio */}
            <path
              d="M 310 300 Q 304 290 312 280 M 328 298 Q 322 288 330 278"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="3.8"
              strokeLinecap="round"
              opacity="0.55"
            />
            {/* Asa de la taza */}
            <path
              d="M 344 326 C 362 326, 362 352, 344 352"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Taza pastel */}
            <path
              d="M 294 316 L 346 316 L 342 356 Q 320 368 298 356 Z"
              fill="#F2D1D4"
              stroke={HILITO_STROKE}
              strokeWidth="5.8"
              strokeLinejoin="round"
            />
            {/* Corazoncito en la taza */}
            <path
              d="M 320 347 C 320 347 310 340 310 335 C 310 331 314 329 318 332 L 320 334 L 322 332 C 326 329 330 331 330 335 C 330 340 320 347 320 347 Z"
              fill="#D4747E"
            />
            {/* Bracito derecho */}
            <StubbyArm
              d="M 374 312 C 358 310, 336 322, 336 334 C 336 344, 356 348, 372 338"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'corazon_tejido' && (
          <g>
            {/* Corazón amigurumi grande en el centro */}
            <path
              d="M 256 382 C 256 382 204 350 204 322 C 204 302 222 292 238 302 C 247 308 256 318 256 318 C 256 318 265 308 274 302 C 290 292 308 302 308 322 C 308 350 256 382 256 382 Z"
              fill={yarn.fill}
              stroke={HILITO_STROKE}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Puntitos de tejido en el corazón */}
            <path
              d="M 232 326 q 5 6 10 0 q 5 6 10 0 M 260 326 q 5 6 10 0 q 5 6 10 0 M 244 346 q 6 7 12 0 q 6 7 12 0"
              fill="none"
              stroke={yarn.highlight}
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Ambos bracitos abrazando */}
            <StubbyArm
              d="M 152 316 C 178 314, 218 324, 220 338 C 222 350, 190 356, 166 344"
              fill={wool.fill}
            />
            <StubbyArm
              d="M 360 316 C 334 314, 294 324, 292 338 C 290 350, 322 356, 346 344"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'regalito' && (
          <g>
            {/* Caja de regalo navideña */}
            <rect
              x="212"
              y="314"
              width="88"
              height="70"
              rx="12"
              fill="#8DA884"
              stroke={HILITO_STROKE}
              strokeWidth="5.8"
            />
            {/* Tapa del regalito */}
            <rect
              x="206"
              y="306"
              width="100"
              height="20"
              rx="8"
              fill="#A1BC98"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
            />
            {/* Cinta roja vertical y horizontal */}
            <rect
              x="248"
              y="306"
              width="16"
              height="78"
              fill="#C95F55"
              stroke={HILITO_STROKE}
              strokeWidth="4.5"
            />
            <line
              x1="214"
              y1="350"
              x2="298"
              y2="350"
              stroke="#C95F55"
              strokeWidth="12"
            />
            <line
              x1="214"
              y1="344"
              x2="298"
              y2="344"
              stroke={HILITO_STROKE}
              strokeWidth="3.5"
            />
            <line
              x1="214"
              y1="356"
              x2="298"
              y2="356"
              stroke={HILITO_STROKE}
              strokeWidth="3.5"
            />
            {/* Moñito superior */}
            <path
              d="M 256 306 C 240 288, 224 294, 232 306 Z"
              fill="#C95F55"
              stroke={HILITO_STROKE}
              strokeWidth="4.8"
              strokeLinejoin="round"
            />
            <path
              d="M 256 306 C 272 288, 288 294, 280 306 Z"
              fill="#C95F55"
              stroke={HILITO_STROKE}
              strokeWidth="4.8"
              strokeLinejoin="round"
            />
            <circle cx="256" cy="306" r="7" fill="#F3D68A" stroke={HILITO_STROKE} strokeWidth="4" />
            {/* Ambos bracitos abrazando el regalito */}
            <StubbyArm
              d="M 152 318 C 176 318, 214 328, 216 342 C 218 354, 188 358, 166 346"
              fill={wool.fill}
            />
            <StubbyArm
              d="M 360 318 C 336 318, 298 328, 296 342 C 294 354, 324 358, 346 346"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'baston_caramelo' && (
          <g>
            {/* Bracito izquierdo relajado */}
            <StubbyArm
              d="M 146 316 C 166 316, 192 326, 188 340 C 184 352, 160 350, 146 340"
              fill={wool.fill}
            />
            {/* Bastón de caramelo clásico */}
            <g transform="rotate(8 334 334)">
              <path
                d="M 326 386 L 326 292 C 326 266, 366 266, 366 292"
                fill="none"
                stroke={HILITO_STROKE}
                strokeWidth="26"
                strokeLinecap="round"
              />
              <path
                d="M 326 386 L 326 292 C 326 266, 366 266, 366 292"
                fill="none"
                stroke="#FAF5ED"
                strokeWidth="15"
                strokeLinecap="round"
              />
              {/* Franjas rojas de caramelo */}
              <path
                d="M 326 380 L 326 292 C 326 266, 366 266, 366 292"
                fill="none"
                stroke="#C95F55"
                strokeWidth="14"
                strokeDasharray="11 13"
                strokeLinecap="butt"
              />
              {/* Moñito verde salvia en el bastón */}
              <path
                d="M 326 320 L 308 310 Q 304 320 310 328 Z M 326 320 L 344 310 Q 348 320 342 328 Z"
                fill="#7E9B76"
                stroke={HILITO_STROKE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <circle cx="326" cy="320" r="5" fill="#F3D68A" stroke={HILITO_STROKE} strokeWidth="3.2" />
            </g>
            {/* Bracito derecho sosteniendo el bastón */}
            <StubbyArm
              d="M 374 316 C 356 314, 330 326, 332 340 C 334 350, 356 352, 372 342"
              fill={wool.fill}
            />
          </g>
        )}

        {merged.tool === 'ninguna' && (
          <g>
            <StubbyArm
              d="M 146 316 C 166 316, 194 326, 190 340 C 186 352, 160 350, 146 340"
              fill={wool.fill}
            />
            <StubbyArm
              d="M 366 316 C 346 316, 318 326, 322 340 C 326 352, 352 350, 366 340"
              fill={wool.fill}
            />
          </g>
        )}
      </g>

      {/* ── CAPA 10: EFECTOS FLOTANTES ── */}
      <g id="layer-effects">
        {merged.effect === 'confeti' && (
          <g>
            {/* Serpentinas */}
            <path
              d="M 116 146 Q 130 124 114 106 Q 102 94 118 82"
              fill="none"
              stroke="#DF959E"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 392 152 Q 378 130 396 112 Q 408 100 392 88"
              fill="none"
              stroke="#8FA876"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 164 104 Q 178 88 192 98"
              fill="none"
              stroke="#8CB3CC"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Papelitos */}
            <circle cx="144" cy="134" r="6" fill="#F3D68A" />
            <circle cx="366" cy="126" r="6.5" fill="#DF959E" />
            <circle cx="204" cy="84" r="5" fill="#8FA876" />
            <circle cx="336" cy="96" r="5.5" fill="#8CB3CC" />
            <rect
              x="126"
              y="172"
              width="12"
              height="7"
              rx="3"
              fill="#8CB3CC"
              transform="rotate(-24 132 175)"
            />
            <rect
              x="384"
              y="170"
              width="12"
              height="7"
              rx="3"
              fill="#F3D68A"
              transform="rotate(28 390 173)"
            />
          </g>
        )}

        {merged.effect === 'alerta' && (
          <g transform="translate(384 146)">
            <circle
              cx="0"
              cy="0"
              r="28"
              fill="#C95F55"
              stroke={HILITO_STROKE}
              strokeWidth="5.5"
            />
            <line
              x1="0"
              y1="-13"
              x2="0"
              y2="3"
              stroke="#FAF5ED"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="0" cy="14" r="4" fill="#FAF5ED" />
          </g>
        )}

        {merged.effect === 'corazones' && (
          <g>
            <path
              d="M 122 142 C 122 142 102 128 102 116 C 102 108 110 104 117 110 L 122 115 L 127 110 C 134 104 142 108 142 116 C 142 128 122 142 122 142 Z"
              fill="#DF959E"
              stroke={HILITO_STROKE}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M 388 156 C 388 156 372 145 372 135 C 372 128 378 125 384 130 L 388 134 L 392 130 C 398 125 404 128 404 135 C 404 145 388 156 388 156 Z"
              fill="#F2A9B1"
              stroke={HILITO_STROKE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <path
              d="M 366 108 C 366 108 355 100 355 93 C 355 88 360 86 364 90 L 366 92 L 368 90 C 372 86 377 88 377 93 C 377 100 366 108 366 108 Z"
              fill="#DF959E"
              stroke={HILITO_STROKE}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>
        )}

        {merged.effect === 'brillitos' && (
          <g>
            <path
              d="M 126 118 L 131 131 L 144 136 L 131 141 L 126 154 L 121 141 L 108 136 L 121 131 Z"
              fill="#F3D68A"
              stroke={HILITO_STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M 384 114 L 388 125 L 399 129 L 388 133 L 384 144 L 380 133 L 369 129 L 380 125 Z"
              fill="#F3D68A"
              stroke={HILITO_STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M 358 170 L 361 177 L 368 180 L 361 183 L 358 190 L 355 183 L 348 180 L 355 177 Z"
              fill="#DF959E"
            />
            <circle cx="154" cy="100" r="4.5" fill="#9AB594" />
          </g>
        )}

        {merged.effect === 'nieve' && (
          <g>
            {/* Copito principal izquierdo */}
            <g transform="translate(118 134)" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round">
              <circle cx="0" cy="0" r="14" fill="#9BBAD0" opacity="0.22" stroke="none" />
              <line x1="0" y1="-15" x2="0" y2="15" />
              <line x1="-13" y1="-7.5" x2="13" y2="7.5" />
              <line x1="-13" y1="7.5" x2="13" y2="-7.5" />
              <circle cx="0" cy="0" r="3" fill="#FFFFFF" stroke="none" />
            </g>
            {/* Copito principal derecho */}
            <g transform="translate(390 126)" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round">
              <circle cx="0" cy="0" r="13" fill="#9BBAD0" opacity="0.22" stroke="none" />
              <line x1="0" y1="-13" x2="0" y2="13" />
              <line x1="-11" y1="-6.5" x2="11" y2="6.5" />
              <line x1="-11" y1="6.5" x2="11" y2="-6.5" />
              <circle cx="0" cy="0" r="2.8" fill="#FFFFFF" stroke="none" />
            </g>
            {/* Copito mediano arriba izquierda */}
            <g transform="translate(174 88)" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round">
              <line x1="0" y1="-10" x2="0" y2="10" />
              <line x1="-8.5" y1="-5" x2="8.5" y2="5" />
              <line x1="-8.5" y1="5" x2="8.5" y2="-5" />
            </g>
            {/* Copitos suaves flotando */}
            <circle cx="136" cy="184" r="5.5" fill="#FFFFFF" stroke="#9BBAD0" strokeWidth="2" />
            <circle cx="384" cy="186" r="5" fill="#FFFFFF" stroke="#9BBAD0" strokeWidth="2" />
            <circle cx="338" cy="84" r="5" fill="#FFFFFF" stroke="#9BBAD0" strokeWidth="2" />
            <circle cx="102" cy="176" r="3.5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="408" cy="164" r="4" fill="#FFFFFF" opacity="0.9" />
            <circle cx="116" cy="364" r="4.5" fill="#FFFFFF" stroke="#9BBAD0" strokeWidth="1.8" />
            <circle cx="396" cy="366" r="4.5" fill="#FFFFFF" stroke="#9BBAD0" strokeWidth="1.8" />
          </g>
        )}

        {merged.effect === 'luces_navidad' && (
          <g>
            {/* Cable arqueado de guirnalda navideña bordeando el halo */}
            <path
              d="M 84 156 Q 256 -16 428 156"
              fill="none"
              stroke={HILITO_STROKE}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Foquitos pastel encendidos */}
            {[
              { x: 125, y: 120, color: '#D96B61', rot: -32 },
              { x: 170, y: 92, color: '#F3D68A', rot: -20 },
              { x: 213, y: 75, color: '#8EA884', rot: -9 },
              { x: 256, y: 70, color: '#93B7CE', rot: 0 },
              { x: 299, y: 75, color: '#D96B61', rot: 9 },
              { x: 342, y: 92, color: '#F3D68A', rot: 20 },
              { x: 387, y: 120, color: '#8EA884', rot: 32 },
            ].map((bulb, idx) => (
              <g key={idx} transform={`translate(${bulb.x} ${bulb.y}) rotate(${bulb.rot})`}>
                <circle cx="0" cy="14" r="14" fill={bulb.color} opacity="0.28" />
                <rect x="-4" y="0" width="8" height="6" rx="2" fill={HILITO_STROKE} />
                <ellipse
                  cx="0"
                  cy="14"
                  rx="7"
                  ry="10"
                  fill={bulb.color}
                  stroke={HILITO_STROKE}
                  strokeWidth="3.5"
                />
                <ellipse cx="-2" cy="11" rx="2" ry="3.5" fill="#FFFFFF" opacity="0.7" />
              </g>
            ))}
          </g>
        )}
      </g>
    </svg>
  );
}
