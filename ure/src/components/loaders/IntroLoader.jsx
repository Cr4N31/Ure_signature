
import { useEffect } from 'react';
import VineArt from './VineArt';

export default function IntroLoader({ onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 4600);
    return () => window.clearTimeout(timer);
  }, [onComplete]);
  return <div className="intro-loader" aria-label="Urè introduction" role="status">
    <div className="intro-slogan">Design with intention</div>
    <div className="intro-mark">
      <div className="intro-word">URÈ</div>
      <VineArt className="intro-vine intro-vine-left" />
      <VineArt className="intro-vine intro-vine-right" />
    </div>
  </div>;
}
