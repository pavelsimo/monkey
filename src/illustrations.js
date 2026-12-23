// Simple outlines keep the proportions of the shapes clear at any size.
const drawings = {
  círculo:'<circle cx="50" cy="50" r="45" fill="#ff5951"/>',
  cuadrado:'<rect x="7" y="7" width="86" height="86" fill="#52baff"/>',
  triángulo:'<path d="M50 8 97 90H3Z" fill="#ffcf24"/>',
  rectángulo:'<rect x="3" y="20" width="94" height="60" fill="#52cf84"/>',
  óvalo:'<ellipse cx="50" cy="50" rx="33" ry="47" fill="#b68aff"/>',
  rombo:'<path d="M50 3 84 50 50 97 16 50Z" fill="#ff8e31"/>',
  estrella:'<path d="M50 3 64 34 97 38 72 61 79 94 50 77 21 94 28 61 3 38 36 34Z" fill="#ffda38"/>',
  corazón:'<path d="M50 93C40 82 4 60 4 34 4 8 33 0 50 22 67 0 96 8 96 34 96 60 60 82 50 93Z" fill="#fa4e74"/>'
};

export function illustration(icon) {
  if(!drawings[icon])return;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"
    stroke="#67331d" stroke-width="3" stroke-linejoin="round">${drawings[icon]}</svg>`;
}
