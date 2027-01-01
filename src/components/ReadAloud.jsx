import { useEffect, useState } from 'react';

export default function ReadAloud({ text, label = 'Listen' }) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => {
    if (supported) window.speechSynthesis.cancel();
  }, [supported]);

  if (!supported) return null;

  function toggle() {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  }

  return (
    <button className={`btn btn-sm ${speaking ? 'btn-ink' : 'btn-outline'} read-aloud`} onClick={toggle} aria-pressed={speaking}>
      {speaking ? '■ Stop reading' : `🔊 ${label}`}
    </button>
  );
}
