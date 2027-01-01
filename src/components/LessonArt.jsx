import PartArt from './PartArt.jsx';

const map = {
  electron: 'battery',
  battery: 'battery',
  led: 'led',
  switch: 'switch',
  loop: 'bulb',
  series: 'bulb',
  parallel: 'breadboard',
  transistor: 'transistor',
  motherboard: 'motherboard',
  cpu: 'cpu',
  gpu: 'gpu',
  tower: 'tower',
  gate: 'ic',
  puzzle: 'ram',
  wrench: 'fan',
  sliders: 'resistor',
};

const glyphs = {
  formula: 'V=IR',
  binary: '1011',
  magnifier: '?',
  rocket: '★',
};

export default function LessonArt({ art, size = 160 }) {
  if (glyphs[art]) {
    return (
      <span className="lesson-glyph" style={{ fontSize: size * 0.32, width: size, height: size }}>
        {glyphs[art]}
      </span>
    );
  }
  return <PartArt part={map[art] || 'ic'} size={size} />;
}
