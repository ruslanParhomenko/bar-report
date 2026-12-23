"use client";

import { useShowAnimation } from "@/providers/show-animation";
import styles from "./santa-sleigh.module.css";

function Leg({ x, delay }: { x: number; delay: number }) {
  return (
    <g transform={`translate(${x} 4)`}>
      <path
        className={styles.leg}
        style={{ animationDelay: `${delay}s` }}
        d="M0 0 L-2 8 L0 15"
        stroke="#75401F"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Reindeer({ x, delay }: { x: number; delay: number }) {
  return (
    <g transform={`translate(${x} 52)`}>
      <g className={styles.reindeer} style={{ animationDelay: `${delay}s` }}>
        {/* Дальние ноги */}
        <g opacity="0.65">
          <Leg x={-6} delay={delay - 0.12} />
          <Leg x={11} delay={delay - 0.42} />
        </g>

        {/* Хвост и тело */}
        <path
          d="M-13 -3 L-18 -7"
          stroke="#A96B3D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse rx="14" ry="7.5" fill="#A96B3D" stroke="#75401F" />

        {/* Ближние ноги */}
        <Leg x={-9} delay={delay} />
        <Leg x={8} delay={delay - 0.3} />

        {/* Шея и голова */}
        <path d="M6 -3 L14 -16 L21 -13 L13 3 Z" fill="#A96B3D" />
        <path
          d="M17 -19 L15 -28 L11 -31 M15 -25 L19 -30 M19 -19 L22 -27 L27 -29 M22 -25 L21 -30"
          stroke="#8B542E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M15 -17 L10 -21 L17 -19 Z" fill="#8B542E" />
        <ellipse cx="20" cy="-15" rx="7" ry="4.5" fill="#A96B3D" />
        <circle cx="20" cy="-17" r="0.9" fill="#222" />
        <circle
          className={styles.nose}
          cx="27"
          cy="-14"
          r="2.2"
          fill="#E31B23"
        />

        {/* Ошейник */}
        <path d="M9 -6 L16 -2" stroke="#B51E2B" strokeWidth="2.5" />
      </g>
    </g>
  );
}

const sparkles = [
  { x: 10, y: 66, r: 2.5, delay: 0 },
  { x: 2, y: 58, r: 1.8, delay: -0.3 },
  { x: -6, y: 70, r: 2, delay: -0.6 },
  { x: -14, y: 62, r: 1.3, delay: -0.9 },
  { x: -23, y: 68, r: 1, delay: -1.2 },
];

export default function SantaSleigh() {
  const { isShow } = useShowAnimation();

  if (!isShow) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className={styles.flight}>
        <svg viewBox="0 0 200 80" className={styles.sleigh} fill="none">
          {/* Волшебный след */}
          {sparkles.map((s) => (
            <circle
              key={s.x}
              className={styles.sparkle}
              style={{ animationDelay: `${s.delay}s` }}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#F5CF76"
            />
          ))}

          {/* Поводья */}
          <path
            d="M69 41 Q95 62 130 49 Q152 60 176 49"
            stroke="#C49A52"
            strokeWidth="1"
          />

          <Reindeer x={120} delay={0} />
          <Reindeer x={166} delay={-0.2} />

          {/* Сани и Дед Мороз */}
          <g transform="translate(-95 0)">
            <g className={styles.cart}>
              {/* Мешок с подарками */}
              <path
                d="M119 52 Q108 38 120 33 L117 27 L127 29 L124 34 Q136 39 132 52 Z"
                fill="#3F7D4A"
                stroke="#285634"
              />

              {/* Тело */}
              <path
                d="M132 43 Q130 29 141 26 Q153 25 158 42 L155 58 L132 58 Z"
                fill="#C91F2C"
                stroke="#861522"
                strokeWidth="1.5"
              />
              <path d="M140 29 L141 55" stroke="#F5D8B9" strokeWidth="2" />

              {/* Машущая рука */}
              <g transform="translate(136 34)">
                <g className={styles.wave}>
                  <path
                    d="M0 0 L-9 -10"
                    stroke="#C91F2C"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="-10" cy="-11" r="3" fill="#F1C49C" />
                </g>
              </g>

              {/* Голова и борода */}
              <circle cx="144" cy="22" r="10" fill="#F1C49C" />
              <path
                d="M135 25 Q131 34 143 39 Q155 34 153 25 Q149 31 144 30 Q139 31 135 25"
                fill="white"
                stroke="#DDD"
                strokeWidth="0.7"
              />
              <circle cx="147" cy="21" r="1" fill="#333" />
              <circle cx="140" cy="21" r="1" fill="#333" />
              <path d="M141 25 Q144 27 147 25" stroke="#B76A55" />

              {/* Шапка */}
              <path
                d="M134 16 Q137 2 150 10 L156 17 Z"
                fill="#C91F2C"
                stroke="#861522"
              />
              <path
                d="M133 16 Q145 12 156 18"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="151" cy="8" r="3" fill="white" />

              {/* Рука с поводьями */}
              <path
                d="M153 34 L163 40"
                stroke="#C91F2C"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="164" cy="41" r="3" fill="#F1C49C" />

              {/* Корпус саней рисуется поверх Деда Мороза */}
              <path
                d="M111 53 Q133 61 171 54 L164 68 L121 68 Z"
                fill="#B51E2B"
                stroke="#8C1420"
                strokeWidth="1.5"
              />
              <path
                d="M108 55 L116 68 M165 68 L181 55"
                stroke="#D4A13D"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M111 69 Q135 81 170 69 Q179 65 184 68"
                stroke="#E7C16B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M119 55 L119 65 M165 55 L165 65"
                stroke="#F5CF76"
                strokeWidth="2"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
