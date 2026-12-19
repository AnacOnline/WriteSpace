// Sticker border palette + the five refresh-safe mockups that live on the desk.
// User stickers are created in memory only (see Board.jsx) and vanish on refresh.

export const BORDER_COLORS = [
  {
    id: 'marigold',
    name: 'Marigold',
    border: '#e3a008',
    tape: '#f3d27a',
    ink: '#765000',
    wash: '#fbf0cb',
  },
  {
    id: 'coral',
    name: 'Coral',
    border: '#ea6042',
    tape: '#f4a38d',
    ink: '#8b2a15',
    wash: '#fde3d9',
  },
  {
    id: 'teal',
    name: 'Teal',
    border: '#128f84',
    tape: '#8dd3c8',
    ink: '#0b5750',
    wash: '#d9f1ec',
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    border: '#4468e6',
    tape: '#9cb0f5',
    ink: '#233b9c',
    wash: '#e1e8ff',
  },
  {
    id: 'violet',
    name: 'Violet',
    border: '#8960d4',
    tape: '#c3a9ee',
    ink: '#4e2f8d',
    wash: '#eee4fb',
  },
  {
    id: 'rose',
    name: 'Rose',
    border: '#dc4d7e',
    tape: '#f2a5bd',
    ink: '#8c2147',
    wash: '#fce0ea',
  },
];

export const DEFAULT_USER_COLOR = 'coral';

export function getBorderColor(id) {
  return BORDER_COLORS.find((color) => color.id === id) || BORDER_COLORS[0];
}

export function createMockupStickers() {
  return [
    {
      id: 'mock-diary',
      mockup: true,
      variant: 'diary',
      size: 'md',
      colorId: 'marigold',
      tag: 'Mon · Diary',
      headline: 'Small win',
      body: 'Wrote three pages before checking my phone. The blank page blinked first.',
      footer: 'Day 14 · 7:12 am',
      rotation: -2.2,
      z: 2,
      anchor: { x: 0.02, y: 0.024 },
      mobileAnchor: true,
    },
    {
      id: 'mock-todo',
      mockup: true,
      variant: 'todo',
      size: 'sm',
      colorId: 'coral',
      tag: 'Trello-ish · Today',
      headline: 'Three tiny things',
      items: [
        { text: 'Draft the letter', done: true },
        { text: 'Water the basil', done: true },
        { text: 'Send the email', done: false },
      ],
      footer: '2 of 3 tucked away',
      rotation: 1.8,
      z: 3,
      anchor: { x: 0.875, y: 0.028 },
      mobileAnchor: true,
    },
    {
      id: 'mock-quote',
      mockup: true,
      variant: 'quote',
      size: 'sm',
      colorId: 'teal',
      tag: 'Overheard · Platform 4',
      headline: '“We’ll figure it out on the train.”',
      body: 'A stranger, to nobody in particular.',
      footer: '6:48 pm · just before the doors closed',
      rotation: 2.3,
      z: 4,
      anchor: { x: 0.886, y: 0.588 },
      mobileAnchor: true,
    },
    {
      id: 'mock-idea',
      mockup: true,
      variant: 'note',
      size: 'lg',
      colorId: 'cobalt',
      tag: 'Idea · 11:42 pm',
      headline: 'A diary with drag handles',
      body: 'What if a journal felt less like a form and more like a pinboard you can rearrange?',
      footer: 'Keep · Try · Share',
      rotation: 1.2,
      z: 3,
      anchor: { x: 0.025, y: 0.567 },
      mobileAnchor: true,
    },
    {
      id: 'mock-reminder',
      mockup: true,
      variant: 'scribble',
      size: 'xs',
      colorId: 'violet',
      tag: 'Remember',
      body: 'Buy more washi tape. The good one.',
      footer: '— me, again',
      rotation: -1.8,
      z: 5,
      anchor: { x: 0.425, y: 0.944 },
      mobileAnchor: true,
    },
  ];
}
