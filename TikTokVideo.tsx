import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type TikTokProps = {
  hook: string;
  captions: string;
  accent: string;
  handle: string;
};

const HOOK_FRAMES = 75; // 2.5 detik
const WORD_FRAMES = 12; // 0.4 detik per kata
const OUTRO_FRAMES = 45; // 1.5 detik
const WORDS_PER_CHUNK = 3;

const splitWords = (text: string) => text.trim().split(/\s+/).filter(Boolean);

export const getDuration = (captions: string) =>
  HOOK_FRAMES +
  Math.max(1, splitWords(captions).length) * WORD_FRAMES +
  OUTRO_FRAMES;

const FONT =
  '"Montserrat", "Poppins", "Segoe UI", Arial, "Apple Color Emoji", "Noto Color Emoji", sans-serif';

const Background: React.FC<{accent: string}> = ({accent}) => {
  const frame = useCurrentFrame();
  const angle = 135 + frame * 0.4;
  const blobs = [0, 1, 2, 3];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${angle}deg, #14002e 0%, #3a0ca3 50%, #7209b7 100%)`,
        overflow: 'hidden',
      }}
    >
      {blobs.map((i) => {
        const x = 540 + Math.sin(frame / 45 + i * 1.7) * 380;
        const y = 300 + i * 420 + Math.cos(frame / 55 + i) * 120;
        const size = 380 + i * 60;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: '50%',
              background: i % 2 === 0 ? accent : '#4cc9f0',
              opacity: 0.16,
              filter: 'blur(60px)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Hook: React.FC<{text: string; accent: string}> = ({text, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pop = spring({frame, fps, config: {damping: 9, stiffness: 140}});
  const exit = interpolate(frame, [HOOK_FRAMES - 10, HOOK_FRAMES], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wobble = Math.sin(frame / 4) * 2;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: 80,
        opacity: exit,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 140,
          lineHeight: 1.1,
          textAlign: 'center',
          color: accent,
          textTransform: 'uppercase',
          transform: `scale(${pop}) rotate(${wobble}deg)`,
          WebkitTextStroke: '10px #000',
          paintOrder: 'stroke fill',
          textShadow: '0 12px 0 rgba(0,0,0,0.45)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const Captions: React.FC<{text: string; accent: string}> = ({text, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const words = splitWords(text);
  if (words.length === 0) {
    return null;
  }
  const activeIndex = Math.min(Math.floor(frame / WORD_FRAMES), words.length - 1);
  const chunkStart = Math.floor(activeIndex / WORDS_PER_CHUNK) * WORDS_PER_CHUNK;
  const chunk = words.slice(chunkStart, chunkStart + WORDS_PER_CHUNK);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 70px 260px 70px', // sisakan area bawah untuk UI TikTok
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px 28px',
        }}
      >
        {chunk.map((word, i) => {
          const index = chunkStart + i;
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;
          const local = Math.max(0, frame - index * WORD_FRAMES);
          const pop = spring({
            frame: local,
            fps,
            config: {damping: 8, stiffness: 180},
          });
          const scale = isActive ? 0.8 + pop * 0.3 : 1;

          return (
            <span
              key={index}
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: 116,
                lineHeight: 1.15,
                color: isActive ? accent : '#fff',
                opacity: isPast || isActive ? 1 : 0.4,
                transform: `scale(${scale})`,
                display: 'inline-block',
                WebkitTextStroke: '9px #000',
                paintOrder: 'stroke fill',
                textShadow: '0 10px 0 rgba(0,0,0,0.4)',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{handle: string; accent: string}> = ({handle, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame, fps, config: {damping: 10, stiffness: 120}});
  const pulse = 1 + Math.sin(frame / 5) * 0.04;

  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          fontFamily: FONT,
          textAlign: 'center',
          transform: `scale(${pop * pulse})`,
        }}
      >
        <div style={{fontSize: 80, fontWeight: 800, color: '#fff'}}>
          Follow untuk tips lainnya
        </div>
        <div
          style={{
            marginTop: 30,
            fontSize: 120,
            fontWeight: 900,
            color: accent,
            WebkitTextStroke: '8px #000',
            paintOrder: 'stroke fill',
          }}
        >
          {handle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ProgressBar: React.FC<{accent: string}> = ({accent}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = frame / (durationInFrames - 1);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        height: 14,
        width: `${progress * 100}%`,
        background: accent,
      }}
    />
  );
};

export const TikTokVideo: React.FC<TikTokProps> = ({
  hook,
  captions,
  accent,
  handle,
}) => {
  const wordCount = Math.max(1, splitWords(captions).length);
  const captionFrames = wordCount * WORD_FRAMES;

  return (
    <AbsoluteFill>
      <Background accent={accent} />

      <Sequence from={0} durationInFrames={HOOK_FRAMES}>
        <Hook text={hook} accent={accent} />
      </Sequence>

      <Sequence from={HOOK_FRAMES} durationInFrames={captionFrames}>
        <Captions text={captions} accent={accent} />
      </Sequence>

      <Sequence from={HOOK_FRAMES + captionFrames} durationInFrames={OUTRO_FRAMES}>
        <Outro handle={handle} accent={accent} />
      </Sequence>

      <ProgressBar accent={accent} />

      {/* Tambah musik: taruh file di public/music.mp3, lalu aktifkan
          import {Audio, staticFile} from 'remotion';
          <Audio src={staticFile('music.mp3')} volume={0.6} /> */}
    </AbsoluteFill>
  );
};
