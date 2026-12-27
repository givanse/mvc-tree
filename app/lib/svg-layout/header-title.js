var LINE_HEIGHT = 16.8;

// Splits compound header titles such as "A / B" onto two centered lines.
export function headerTitleLines(title) {
  var text = title == null ? '' : String(title);
  var split = text.indexOf(' / ');
  if (split === -1) {
    return [{ text: text, dy: 0 }];
  }

  return [
    { text: text.slice(0, split), dy: -LINE_HEIGHT / 2 },
    { text: text.slice(split + 1), dy: LINE_HEIGHT }
  ];
}
