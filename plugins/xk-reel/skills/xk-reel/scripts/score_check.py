"""Objective sanity check for a generated score (you cannot listen). Usage: python score_check.py music.wav
FAIL if: NaN, flat/DC signal (std < 0.01, e.g. the -1.0 VAE failure), clipping > 0.1 %, or > 3 s of silence before the last 3 s."""
import sys, numpy as np, soundfile as sf
y, sr = sf.read(sys.argv[1]); m = y.mean(1) if y.ndim > 1 else y
nan = int(np.isnan(m).sum()); m = np.nan_to_num(m); std = float(m.std()); clip = float((np.abs(m) > .999).mean())
w = sr; rms = [20*np.log10(np.sqrt((m[i:i+w]**2).mean())+1e-9) for i in range(0, len(m)-w, w)]
sil = sum(1 for v in rms[:-3] if v < -50)
print(f'dur {len(m)/sr:.1f}s peak {np.abs(m).max():.3f} std {std:.4f} clip {clip*100:.2f}% nan {nan} silent-seconds {sil}')
print('RMS dB per second:', ' '.join(str(int(v)) for v in rms))
ok = nan == 0 and std > .01 and clip < .001 and sil <= 3
print('PASS' if ok else 'FAIL'); sys.exit(0 if ok else 1)
