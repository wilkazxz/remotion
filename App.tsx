import React, {useMemo, useState} from 'react';
import {Player} from '@remotion/player';
import {TikTokVideo, TikTokProps, getDuration} from './TikTokVideo';

const FPS = 30;

const presets: {name: string; props: TikTokProps}[] = [
  {
    name: 'Tips & Edukasi',
    props: {
      hook: 'Tunggu dulu! 🔥',
      captions:
        'Bikin video keren ala TikTok itu gampang banget pakai Remotion. Cukup tulis kode React, atur teks dan warna, lalu render jadi MP4 siap upload.',
      accent: '#FFE600',
      handle: '@namakamu',
    },
  },
  {
    name: 'Promosi Produk',
    props: {
      hook: 'Promo hari ini! 💥',
      captions:
        'Diskon sampai lima puluh persen khusus hari ini saja. Stok terbatas, jangan sampai kehabisan. Klik link di bio sekarang juga!',
      accent: '#00F5D4',
      handle: '@tokokamu',
    },
  },
  {
    name: 'Motivasi',
    props: {
      hook: 'Dengerin ini 🙌',
      captions:
        'Progres kecil setiap hari lebih baik daripada menunggu waktu yang sempurna. Mulai dari sekarang, sekecil apa pun langkahnya.',
      accent: '#FF8FAB',
      handle: '@motivasikamu',
    },
  },
];

export const App: React.FC = () => {
  const [props, setProps] = useState<TikTokProps>(presets[0].props);
  const [copied, setCopied] = useState(false);

  const duration = useMemo(() => getDuration(props.captions), [props.captions]);

  const update = <K extends keyof TikTokProps>(key: K, value: TikTokProps[K]) =>
    setProps((prev) => ({...prev, [key]: value}));

  const copyRenderCommand = async () => {
    const json = JSON.stringify(props).replace(/'/g, "'\\''");
    const command = `npx remotion render entry.ts TikTokVideo out/tiktok.mp4 --props='${json}'`;
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Salin perintah ini:', command);
    }
  };

  return (
    <div className="page">
      <header className="header">
        <h1>TikTok Video Maker</h1>
        <p>Edit teks di kanan, preview video langsung di kiri.</p>
      </header>

      <main className="layout">
        <section className="preview">
          <div className="phone">
            <Player
              component={TikTokVideo}
              inputProps={props}
              durationInFrames={duration}
              compositionWidth={1080}
              compositionHeight={1920}
              fps={FPS}
              controls
              loop
              autoPlay
              style={{width: '100%'}}
            />
          </div>
          <p className="meta">
            Durasi {(duration / FPS).toFixed(1)} detik · 1080×1920 · {FPS} fps
          </p>
        </section>

        <section className="panel">
          <div className="field">
            <label>Template</label>
            <div className="chips">
              {presets.map((p) => (
                <button key={p.name} className="chip" onClick={() => setProps(p.props)}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="hook">Hook (teks pembuka)</label>
            <input
              id="hook"
              value={props.hook}
              maxLength={40}
              onChange={(e) => update('hook', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="captions">Caption (muncul kata per kata)</label>
            <textarea
              id="captions"
              rows={6}
              value={props.captions}
              onChange={(e) => update('captions', e.target.value)}
            />
          </div>

          <div className="row">
            <div className="field">
              <label htmlFor="accent">Warna sorot</label>
              <input
                id="accent"
                type="color"
                value={props.accent}
                onChange={(e) => update('accent', e.target.value)}
              />
            </div>
            <div className="field grow">
              <label htmlFor="handle">Akun (outro)</label>
              <input
                id="handle"
                value={props.handle}
                maxLength={30}
                onChange={(e) => update('handle', e.target.value)}
              />
            </div>
          </div>

          <button className="primary" onClick={copyRenderCommand}>
            {copied ? 'Tersalin ✓' : 'Salin perintah render MP4'}
          </button>
          <p className="hint">
            Website ini untuk preview. Untuk file MP4, jalankan perintah tadi di komputer Anda
            (setelah <code>npm install</code>).
          </p>
        </section>
      </main>
    </div>
  );
};
