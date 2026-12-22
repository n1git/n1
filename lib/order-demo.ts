export type DemoItem = { qty: number | null; unit: string; name: string };
export type DemoOrder = { items: DemoItem[]; destination: string; unclear: boolean };

const NUMBERS: Record<string, number> = {
  satu: 1, dua: 2, tiga: 3, empat: 4, lima: 5, enam: 6, tujuh: 7, delapan: 8, sembilan: 9, sepuluh: 10, selusin: 12, setengah: 0.5,
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
};
const UNITS =
  "pcs|pc|buah|bh|biji|lembar|dus|kardus|karton|boxes|box|kg|kilo|gram|gr|liter|lusin|kodi|pak|packs|pack|toples|porsi|kotak|sak|set|botol|bungkus|bks|loyang|karung|ikat|ekor|butir|potong|jars?|bags?|bottles?";
const MONTHS =
  "jan(?:uari)?|feb(?:ruari)?|mar(?:et)?|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|agu(?:stus)?|agt|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|des(?:ember)?";
const FILLERS = new Set(
  (
    "assalamualaikum sy halo hai kak kakak ka min admin gan sis bu bun pak mas mbak mba mau pesan pesen order beli minta tolong tlg dong donk ya yaa y nih deh saya aku lagi untuk utk buat " +
    "atas nama makasih mksh thanks thx terima kasih kirim antar pesanan pesanannya total totalnya harga jadi hub hubungi wa hp no " +
    "hi hello please i i'd id like to want can get would and the some of"
  ).split(" "),
);
const DOUBTS =
  /\?|\b(ada|masih|ready|berapa|brp|biasa|kemarin|kmrn|kayak|kyk|seperti|bukan|jangan|batal|cancel|ganti|jadinya|tf|transfer|trf|yg|yang|bisa|kapan|sama kaya|same|yesterday|instead|change)\b/i;
const NUMBER = `(?:\\d+(?:\\.\\d+)?|(?:${Object.keys(NUMBERS).join("|")})\\b)`;
const QUANTITY = `(${NUMBER})\\s*(?:x\\s)?\\s*(?:(${UNITS})\\b)?`;

const hold = (text: string) => text.replace(/\d/g, (digit) => String.fromCharCode(0xe000 + Number(digit)));
const release = (text: string) => text.replace(/[\ue000-\ue009]/g, (char) => String(char.charCodeAt(0) - 0xe000));

function trimFillers(text: string): string {
  const words = text.split(/\s+/).filter((word) => /[\p{L}\p{N}\ue000-\ue009]/u.test(word));
  while (words.length && FILLERS.has(words[0].toLowerCase())) words.shift();
  while (words.length && FILLERS.has(words[words.length - 1].toLowerCase())) words.pop();
  return words.join(" ");
}

function takeDestination(text: string): [string, string] {
  const patterns = [
    /(?:^|\n)\s*(?:alamat|address)\s*:\s*([^\n]+)/i,
    /\b(?:(?:di)?kirim(?:kan|in)?|(?:di)?antar(?:kan|in)?|kirimnya|ship|send|deliver)\s+(?:it\s+)?(?:ke|to)\s+([^,;\n]+?)(?=\s*(?:[,;\n]|\.\s|\.?$))/i,
    /\balamat(?:nya)?\s*:?\s+(?:di\s+)?([^,;\n]+?)(?=\s*(?:[,;\n]|\.\s|\.?$))/i,
    /\s(?:ke|to)\s+([^,;\n]+?)(?=\s*(?:[,;\n]|\.\s|\.?$))/i,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return [trimFillers(match[1]), text.replace(match[0], "\n")];
  }
  return ["", text];
}

function splitQuantities(part: string): string[] {
  const starts = [...part.matchAll(new RegExp(`(?<![\\p{L}\\d.])${QUANTITY}`, "giu"))];
  if (starts.length < 2) return [part];
  const leading = !trimFillers(part.slice(0, starts[0].index));
  const cuts = starts.map((match) => (leading ? match.index : match.index + match[0].length));
  const edges = leading ? [0, ...cuts.slice(1), part.length] : [0, ...cuts, part.length];
  return edges.slice(1).map((edge, index) => part.slice(edges[index], edge));
}

export function parseOrder(message: string): DemoOrder {
  let unclear = DOUBTS.test(message);
  let text = message
    .replace(/\banter/gi, "antar")
    .replace(/\bsegi\s+empat\b/gi, "segiempat")
    .replace(/\b(jl|jln|gg|no|rt|rw|kec|kab|blok|uk)\./gi, "$1")
    .replace(/(?:^|\n)\s*(?:nama|atas nama|a\/n|name)\s*:[^\n]*/gi, "\n")
    .replace(/(?:\+?62|0)8[\d\s-]{7,14}\d/g, " ")
    .replace(/(?:^|\n)\s*(?:no\s*)?(?:hp|wa|telp|telepon|phone)\s*:[^\n]*/gi, "\n")
    .replace(/(?:^|\n)\s*(?:pesanan|order|orderan)\s*:/gi, "\n");
  const [destination, rest] = takeDestination(text);
  text = rest
    .replace(/(?:@|\brp\.?)\s*\d[\d.,]*\s*(?:rb|ribu|k|jt|juta)?\b/gi, " ")
    .replace(/\b\d[\d.,]*\s*(?:rb|ribu|k|jt|juta)\b/gi, " ")
    .replace(/\b\d{1,3}(?:\.\d{3})+\b/g, " ")
    .replace(new RegExp(`\\b(?:tgl|tanggal)\\s*\\d{1,2}(?:\\s*(?:[/-]\\s*\\d{1,4})+|\\s+(?:${MONTHS})\\b)?`, "gi"), " ")
    .replace(new RegExp(`\\b\\d{1,2}\\s+(?:${MONTHS})\\b`, "gi"), " ")
    .replace(new RegExp(`\\b(\\d)/(\\d)(?=\\s*(?:${UNITS})\\b)`, "gi"), (_match, top, bottom) => String(Number(top) / Number(bottom)))
    .replace(/(\d),(\d)(?=\s*(?:kg|kilo|liter|gram|gr)\b)/gi, "$1.$2")
    .replace(/\b(?:uk|ukuran|size|sz|no|nomor|isi|paket|jam|umur|usia)\s*\d{1,3}(?:\s*x\s*\d{1,3})?\b/gi, hold)
    .replace(/\b\d{2,3}\s*x\s*\d{2,3}\b/gi, hold)
    .replace(/[()!?"]/g, " ");

  const items: DemoItem[] = [];
  const parts = text.split(/[,;\n+&]|\.(?!\d)|\s(?:dan|sama|sm|plus|trus|terus|and)\s/i).flatMap(splitQuantities);
  for (const part of parts) {
    const match = part.match(new RegExp(`(?<![\\p{L}\\d.])${QUANTITY}`, "iu"));
    if (!match) {
      if (trimFillers(part)) unclear = true;
      continue;
    }
    const before = trimFillers(part.slice(0, match.index));
    const after = trimFillers(part.slice((match.index ?? 0) + match[0].length));
    const name = before && after ? `${before} ${after}` : before || after;
    if (!name || /^(?:uk|ukuran|size|sz|no|nomor|isi|paket|jam)\s*[\ue000-\ue009]+$/i.test(name)) {
      unclear = true;
      continue;
    }
    if (/\d|\b(?:kirim|antar|pesan|order|mau|ambil|umur|usia)\b/i.test(name) || name.split(" ").length > 6 || (before && after)) unclear = true;
    const word = match[1].toLowerCase();
    items.push({ qty: NUMBERS[word] ?? Number(word), unit: (match[2] ?? "").toLowerCase(), name: release(name) });
  }

  const vague = /^(?:biasa|kemarin|sama|kayak|yang)\b/i.test(destination);
  if (items.length) return { items, destination: vague ? "" : destination, unclear };
  const name = release(trimFillers(text.replace(/[,.;\n]/g, " "))) || message.trim();
  return { items: [{ qty: null, unit: "", name }], destination: vague ? "" : destination, unclear: true };
}
