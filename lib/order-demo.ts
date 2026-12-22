export type DemoItem = { qty: number | null; unit: string; name: string };
export type DemoOrder = { items: DemoItem[]; destination: string };

const NUMBERS: Record<string, number> = {
  satu: 1, dua: 2, tiga: 3, empat: 4, lima: 5, enam: 6, tujuh: 7, delapan: 8, sembilan: 9, sepuluh: 10, selusin: 12,
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
};
const UNITS = "pcs|pc|buah|biji|lembar|dus|kardus|box|boxes|kg|kilo|gram|lusin|kodi|pak|pack|packs|toples|porsi|kotak|sak|set|botol|bungkus|jars?|bags?|bottles?";
const FILLERS = new Set(
  "halo hai kak ka min gan sis bu pak mas mbak mau pesan pesen order beli minta tolong dong ya yaa nih deh saya aku lagi hi hello please i i'd like to want can get would and the some of ukuran size".split(" "),
);
const DESTINATION = /[,.]?\s*(?:(?:di)?kirim(?:kan|in)?|(?:di)?antar(?:kan|in)?|alamat(?:nya)?|ship|send|deliver)\s*(?:it|them)?\s*(?:ke|di|to|:)?\s+([^,.;\n]+)/i;
const QUANTITY = new RegExp(`(?:^|\\s)(\\d{1,4}|(?:${Object.keys(NUMBERS).join("|")})\\b)\\s*(?:x\\s*)?(?:(${UNITS})(?=\\s|$))?`, "i");

function trimFillers(text: string): string {
  const words = text.split(/\s+/).filter(Boolean);
  while (words.length && FILLERS.has(words[0].toLowerCase())) words.shift();
  while (words.length && FILLERS.has(words[words.length - 1].toLowerCase())) words.pop();
  return words.join(" ");
}

export function parseOrder(message: string): DemoOrder {
  const text = message.replace(/[?!()]/g, " ").trim();
  const destination = trimFillers(text.match(DESTINATION)?.[1] ?? "");
  const items = text
    .replace(DESTINATION, " ")
    .split(/[,.;\n&+]|\s(?:dan|sama|plus|and)\s/i)
    .map((part): DemoItem | null => {
      const match = part.match(QUANTITY);
      if (!match) return null;
      const before = part.slice(0, match.index);
      const after = part.slice((match.index ?? 0) + match[0].length);
      const name = trimFillers(after) || trimFillers(before);
      if (!name) return null;
      const word = match[1].toLowerCase();
      return { qty: NUMBERS[word] ?? Number(word), unit: (match[2] ?? "").toLowerCase(), name };
    })
    .filter((item): item is DemoItem => item !== null);
  if (items.length) return { items, destination };
  return { items: [{ qty: null, unit: "", name: trimFillers(text.replace(DESTINATION, " ").replace(/[,.;]/g, " ")) || message.trim() }], destination };
}
