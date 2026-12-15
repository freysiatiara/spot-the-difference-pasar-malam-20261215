// Scene definitions. Panel space is 596 x 428; every difference is a real drawn
// change between the left (side 0) and right (side 1) picture at (x, y).
export const PANEL_W = 596, PANEL_H = 428;

export const SCENES = [
  {
    id: 'pasar', name: 'Pasar Malam', sub: 'Night Market', time: 180, hints: 3,
    diffs: [
      { x: 532, y: 54, r: 30, label: 'the moon' },
      { x: 196, y: 112, r: 27, label: 'a lantern colour' },
      { x: 104, y: 252, r: 34, label: 'the left awning' },
      { x: 342, y: 332, r: 30, label: 'the cat on the counter' },
      { x: 516, y: 232, r: 32, label: 'a balloon colour' },
      { x: 216, y: 382, r: 30, label: 'a hat colour' },
      { x: 452, y: 398, r: 32, label: 'the fruit crate' },
    ],
  },
  {
    id: 'warung', name: 'Warung Kopi Pagi', sub: 'Morning Coffee Stall', time: 210, hints: 3,
    diffs: [
      { x: 512, y: 78, r: 32, label: 'the wall clock' },
      { x: 150, y: 104, r: 34, label: 'the menu board' },
      { x: 318, y: 150, r: 28, label: 'the hanging lamp' },
      { x: 92, y: 238, r: 30, label: 'the window bird' },
      { x: 432, y: 252, r: 30, label: 'the poster sun' },
      { x: 250, y: 330, r: 28, label: 'a coffee cup colour' },
      { x: 520, y: 348, r: 30, label: 'the plant flower' },
      { x: 392, y: 392, r: 30, label: 'the sleeping cat' },
    ],
  },
  {
    id: 'pelabuhan', name: 'Pelabuhan Senja', sub: 'Harbour at Dusk', time: 240, hints: 3,
    diffs: [
      { x: 82, y: 150, r: 34, label: 'the lighthouse stripe' },
      { x: 300, y: 92, r: 28, label: 'a gull' },
      { x: 486, y: 222, r: 30, label: 'the boat flag' },
      { x: 196, y: 238, r: 34, label: 'the sail colour' },
      { x: 408, y: 262, r: 30, label: 'the boat lantern' },
      { x: 300, y: 322, r: 32, label: 'the sun reflection' },
      { x: 118, y: 372, r: 30, label: 'the fish crate' },
      { x: 520, y: 368, r: 28, label: 'the buoy colour' },
      { x: 452, y: 64, r: 30, label: 'the harbour sign' },
    ],
  },
];
