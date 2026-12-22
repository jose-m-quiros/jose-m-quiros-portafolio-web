/** Trazado vectorial del logotipo, calcado del original en public/projects/logojm.png. */
export const MARK_VIEWBOX = { width: 340, height: 319 } as const;

const outline =
  'M53.5 56.3 67.2 42.6A71.5 71.5 0 0 1 168.2 42.2A71.5 71.5 0 0 1 269.2 42.4L283.3 56.3 243.5 96.3 251.5 128 320.6 110.4 325.2 128A71.5 71.5 0 0 1 276 217.2A71.5 71.5 0 0 1 224.3 304.3L205.6 309.2 190 251.2 149.6 240.6 131.3 309.2 112.8 304.3A71.5 71.5 0 0 1 60.8 217.2A71.5 71.5 0 0 1 11.6 128L16.2 110.4 82.8 127.9 103.3 107Z';

const windows = [
  'M81.5 56.5A51.5 51.5 0 0 1 154.2 56.5L117.8 92.7Z',
  'M105.8 134 182.1 56.6A51.5 51.5 0 0 1 255 56.7L162.5 149.2Z',
  'M226.9 113.8 256.2 222.6A51.5 51.5 0 0 1 219.7 284.6L184.9 155.4Z',
  'M30.2 135A51.5 51.5 0 0 0 66.8 197.8L184 228.6 168.6 171.8Z',
  'M306.8 134.9A51.5 51.5 0 0 1 270.2 197.2L257.2 148.4Z',
  'M80.5 222.3A51.5 51.5 0 0 0 117.3 284.6L130.5 235.4Z',
];

export const MARK_PATH = outline + windows.join('');

/** La marca como imagen de máscara, para revelar una superficie en movimiento detrás de ella. */
export const MARK_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}"><path fill-rule="evenodd" d="${MARK_PATH}"/></svg>`
)}")`;
