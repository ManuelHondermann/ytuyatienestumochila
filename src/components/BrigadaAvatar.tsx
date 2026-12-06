import React from 'react';
import { motion } from 'motion/react';
import { PostItItem } from '../data/webdocData';

export type AvatarPose =
  | 'saludando'
  | 'senalando-derecha'
  | 'senalando-izquierda'
  | 'explicando'
  | 'pensando'
  | 'aprobacion';

interface BrigadaAvatarProps {
  pose?: AvatarPose;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrigadaAvatar: React.FC<BrigadaAvatarProps> = ({
  pose = 'saludando',
  className = '',
  size = 'md',
}) => {
  const sizeClasses =
    size === 'sm' ? 'w-20 h-28' : size === 'lg' ? 'w-32 h-44' : 'w-24 h-32';

  const isWaving = pose === 'saludando';
  const pointRight = pose === 'senalando-derecha';
  const pointLeft = pose === 'senalando-izquierda';
  const isThinking = pose === 'pensando';
  const isThumbsUp = pose === 'aprobacion';
  const isExplaining = pose === 'explicando';

  return (
    <svg
      viewBox="0 0 180 240"
      className={`${sizeClasses} shrink-0 select-none ${className}`}
      role="img"
      aria-label={`Guía comunitaria de la Brigada Jicamarca (${pose})`}
    >
      {/* Subtle ground shadow */}
      <ellipse cx="90" cy="226" rx="44" ry="7" fill="rgba(38,27,20,0.18)" />

      {/* Ponytail behind head */}
      <path
        d="M116 56 C135 55, 146 74, 138 102 C133 116, 121 112, 118 96 Z"
        fill="#4A2F20"
      />
      <circle cx="122" cy="60" r="5" fill="#F2B705" />

      {/* Legs & Dark Cargo Pants */}
      <path d="M68 152 L64 206 L82 206 L86 164 Z" fill="#2A3038" />
      <path d="M94 164 L98 206 L116 206 L112 152 Z" fill="#2A3038" />
      <rect x="65" y="150" width="50" height="16" rx="4" fill="#242930" />
      {/* Cargo pockets */}
      <rect x="63" y="174" width="10" height="14" rx="2" fill="#1F242B" />
      <rect x="107" y="174" width="10" height="14" rx="2" fill="#1F242B" />

      {/* Dark brown boots */}
      <path d="M61 206 H84 L85 218 C85 222, 58 222, 58 216 Z" fill="#4B2E1E" />
      <path d="M96 206 H119 L122 216 C122 222, 95 222, 95 218 Z" fill="#4B2E1E" />

      {/* Torso: Yellow collared polo */}
      <path
        d="M58 94 C58 84, 122 84, 122 94 L118 152 H62 Z"
        fill="#F2B705"
      />
      {/* Polo collar */}
      <path d="M77 88 L90 100 L103 88 Z" fill="#D99B04" />

      {/* Navy / Slate utility vest */}
      <path
        d="M64 90 L78 90 L82 152 H60 L62 104 Z"
        fill="#232B35"
      />
      <path
        d="M102 90 L116 90 L118 104 L120 152 H98 Z"
        fill="#232B35"
      />
      {/* Vest zipper center */}
      <rect x="88.5" y="100" width="3" height="52" fill="#3C4652" />

      {/* Reflective grey stripes on vest */}
      <rect x="61" y="128" width="20" height="5" rx="1" fill="#C9D0D8" />
      <rect x="60.5" y="137" width="21" height="5" rx="1" fill="#C9D0D8" />
      <rect x="99" y="128" width="20" height="5" rx="1" fill="#C9D0D8" />
      <rect x="98.5" y="137" width="21" height="5" rx="1" fill="#C9D0D8" />

      {/* Small circular Brigada badge on chest */}
      <circle cx="108" cy="108" r="6" fill="#F2B705" stroke="#FFF9E9" strokeWidth="1.5" />
      <path d="M106 108 L108 110 L111 106" stroke="#232B35" strokeWidth="1.4" fill="none" />

      {/* Whistle on lanyard around neck */}
      <path d="M80 90 L90 116 L100 90" fill="none" stroke="#A92F27" strokeWidth="2.5" />
      <rect x="87" y="114" width="8" height="6" rx="2" fill="#D97724" />
      <circle cx="94" cy="117" r="2.2" fill="#A92F27" />

      {/* Left Arm (viewer's left) */}
      {isWaving ? (
        <g>
          <path d="M62 96 L38 66 L47 58 L66 88 Z" fill="#F2B705" />
          <path d="M40 64 L32 48" stroke="#D9A077" strokeWidth="10" strokeLinecap="round" />
          <circle cx="31" cy="44" r="7" fill="#D9A077" />
        </g>
      ) : pointLeft ? (
        <g>
          <path d="M62 98 L24 106 L27 116 L64 108 Z" fill="#F2B705" />
          <circle cx="20" cy="111" r="6.5" fill="#D9A077" />
          <path d="M15 111 L7 111" stroke="#D9A077" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      ) : isExplaining ? (
        <g>
          <path d="M62 98 L40 120 L48 128 L66 110 Z" fill="#F2B705" />
          <path d="M44 123 L58 122" stroke="#D9A077" strokeWidth="9" strokeLinecap="round" />
          <circle cx="60" cy="122" r="6.5" fill="#D9A077" />
        </g>
      ) : (
        <g>
          <path d="M62 98 L48 134 L58 138 L66 110 Z" fill="#F2B705" />
          <circle cx="53" cy="138" r="6.5" fill="#D9A077" />
        </g>
      )}

      {/* Right Arm (viewer's right) */}
      {pointRight ? (
        <g>
          <path d="M118 98 L156 106 L153 116 L116 108 Z" fill="#F2B705" />
          <circle cx="160" cy="111" r="6.5" fill="#D9A077" />
          <path d="M165 111 L173 111" stroke="#D9A077" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      ) : isThinking ? (
        <g>
          <path d="M118 98 L138 118 L128 125 L114 110 Z" fill="#F2B705" />
          <path d="M132 120 L108 88" stroke="#D9A077" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="106" cy="86" r="6" fill="#D9A077" />
        </g>
      ) : isThumbsUp ? (
        <g>
          <path d="M118 98 L142 110 L137 120 L114 110 Z" fill="#F2B705" />
          <circle cx="144" cy="112" r="7" fill="#D9A077" />
          <path d="M144 106 L144 96" stroke="#D9A077" strokeWidth="5" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M118 98 L132 134 L122 138 L114 110 Z" fill="#F2B705" />
          <circle cx="127" cy="138" r="6.5" fill="#D9A077" />
        </g>
      )}

      {/* Neck & Head */}
      <rect x="83" y="76" width="14" height="16" rx="4" fill="#C98D63" />
      <circle cx="90" cy="60" r="24" fill="#D9A077" />

      {/* Hair framing face */}
      <path
        d="M66 56 C66 40, 114 40, 114 56 C110 47, 70 47, 66 56 Z"
        fill="#4A2F20"
      />
      <path d="M66 55 C64 68, 69 73, 71 63 Z" fill="#4A2F20" />
      <path d="M114 55 C116 68, 111 73, 109 63 Z" fill="#4A2F20" />

      {/* Facial features */}
      <circle cx="81" cy="60" r="2.6" fill="#231814" />
      <circle cx="99" cy="60" r="2.6" fill="#231814" />
      <circle cx="81.8" cy="59.2" r="0.8" fill="#FFFFFF" />
      <circle cx="99.8" cy="59.2" r="0.8" fill="#FFFFFF" />

      {/* Eyebrows */}
      <path
        d={isThinking ? 'M76 53 Q81 50 86 53' : 'M76 54 Q81 52 86 54'}
        stroke="#4A2F20"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={isThinking ? 'M94 52 Q99 48 104 51' : 'M94 54 Q99 52 104 54'}
        stroke="#4A2F20"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Mouth */}
      {isThinking ? (
        <path d="M84 72 Q90 70 95 72" stroke="#7A3E2A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M81 69 Q90 77 99 69" stroke="#7A3E2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}

      {/* Navy Cap reading BRIGADA JICAMARCA */}
      <path d="M64 47 C64 25, 116 25, 116 47 Z" fill="#1F2732" />
      <path d="M62 46 Q90 39 124 48 Q90 51 62 46 Z" fill="#151B24" />
      <rect x="73" y="34" width="34" height="10" rx="2" fill="#293340" />
      <text
        x="90"
        y="38.5"
        textAnchor="middle"
        fill="#F2B705"
        fontSize="4.6"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        BRIGADA
      </text>
      <text
        x="90"
        y="43"
        textAnchor="middle"
        fill="#FFF9E9"
        fontSize="4"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        JICAMARCA
      </text>
    </svg>
  );
};

interface PostItCompanionProps {
  item: PostItItem;
  align?: 'left' | 'right';
}

export const PostItCompanion: React.FC<PostItCompanionProps> = ({
  item,
  align = 'left',
}) => {
  const hasPhoto = Boolean(item.photo);

  return (
    <motion.aside
      initial={{ opacity: 0, y: 34, scale: 0.965 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="postit-note relative rounded-xl p-5 sm:p-6"
    >
      {/* Masking tape visual detail */}
      <div
        aria-hidden="true"
        className="mx-auto -mt-8 mb-3 h-4 w-20 rotate-1 rounded-xs bg-[#e5d2a4]/90 shadow-xs dark:bg-[#8a7542]/80"
      />

      {hasPhoto && item.photo ? (
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start lg:col-span-7">
            <div className="flex justify-center sm:shrink-0">
              <BrigadaAvatar pose={item.pose} size="sm" />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
                {item.kicker}
              </p>
              <h4 className="text-xl font-bold leading-snug text-[#25211c] dark:text-[#fbf4e4]">
                {item.title}
              </h4>
              <p className="text-base leading-relaxed text-[#463f37] dark:text-[#e4d7be]">
                {item.body}
              </p>

              {item.highlights && item.highlights.length > 0 && (
                <dl className="mt-3 grid grid-cols-1 gap-2 border-t border-[#e0c76b]/70 pt-3 sm:grid-cols-2 dark:border-[#6e5a23]">
                  {item.highlights.map((h) => (
                    <div key={h.label} className="flex flex-col">
                      <dt className="text-xs uppercase tracking-wider text-[#6e5e49] dark:text-[#c9b99b]">
                        {h.label}
                      </dt>
                      <dd className="font-mono-tabular text-base font-bold text-[#25211c] dark:text-[#F2B705]">
                        {h.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          <figure className="overflow-hidden rounded-lg border border-[#d5ba5d]/70 bg-[#25211c] shadow-md lg:col-span-5 dark:border-[#786024]">
            <img
              src={item.photo.src}
              alt={item.photo.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="bg-[#25211c]/95 px-3 py-2 font-mono-tabular text-[11px] text-[#e5dbc8]">
              {item.photo.caption}
            </figcaption>
          </figure>
        </div>
      ) : (
        <div
          className={`flex flex-col gap-4 sm:items-center ${
            align === 'right' ? 'sm:flex-row-reverse' : 'sm:flex-row'
          }`}
        >
          <div className="flex justify-center sm:shrink-0">
            <BrigadaAvatar pose={item.pose} size="sm" />
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-[#8B6247] dark:text-[#F2B705]">
              {item.kicker}
            </p>
            <h4 className="text-xl font-bold leading-snug text-[#25211c] dark:text-[#fbf4e4]">
              {item.title}
            </h4>
            <p className="text-base leading-relaxed text-[#463f37] dark:text-[#e4d7be]">
              {item.body}
            </p>

            {item.highlights && item.highlights.length > 0 && (
              <dl className="mt-3 grid grid-cols-1 gap-2 border-t border-[#e0c76b]/70 pt-3 sm:grid-cols-2 dark:border-[#6e5a23]">
                {item.highlights.map((h) => (
                  <div key={h.label} className="flex flex-col">
                    <dt className="text-xs uppercase tracking-wider text-[#6e5e49] dark:text-[#c9b99b]">
                      {h.label}
                    </dt>
                    <dd className="font-mono-tabular text-base font-bold text-[#25211c] dark:text-[#F2B705]">
                      {h.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      )}
    </motion.aside>
  );
};
