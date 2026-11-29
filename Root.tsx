import React from 'react';
import {Composition} from 'remotion';
import {TikTokVideo, TikTokProps, getDuration} from './TikTokVideo';

const defaultProps: TikTokProps = {
  hook: 'Tunggu dulu! 🔥',
  captions:
    'Bikin video keren ala TikTok itu gampang banget pakai Remotion. Cukup tulis kode React, atur teks dan warna, lalu render jadi MP4 siap upload.',
  accent: '#FFE600',
  handle: '@namakamu',
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TikTokVideo"
      component={TikTokVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={300}
      defaultProps={defaultProps}
      calculateMetadata={({props}) => ({
        durationInFrames: getDuration(props.captions),
      })}
    />
  );
};
