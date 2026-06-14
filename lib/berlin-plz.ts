import type { Coords } from "./geo";

// Berlin-Mitte als Fallback-Zentrum.
export const BERLIN_CENTER: Coords = { lat: 52.52, lng: 13.405 };

// Approximate Centroids gängiger Berliner PLZ (kein externer Geocoder nötig).
// Deckt alle Bezirke der Apotheken-Liste + häufige PLZ ab. Unbekannte PLZ
// fallen auf BERLIN_CENTER zurück.
export const BERLIN_PLZ: Record<string, Coords> = {
  // Mitte
  "10115": { lat: 52.5326, lng: 13.3846 },
  "10117": { lat: 52.5167, lng: 13.3886 },
  "10119": { lat: 52.5295, lng: 13.4072 },
  "10178": { lat: 52.5219, lng: 13.4096 },
  "10179": { lat: 52.5121, lng: 13.4181 },
  // Tiergarten / Moabit
  "10551": { lat: 52.5283, lng: 13.3431 },
  "10553": { lat: 52.5331, lng: 13.3297 },
  "10555": { lat: 52.5236, lng: 13.3372 },
  "10557": { lat: 52.5251, lng: 13.3667 },
  "10559": { lat: 52.5333, lng: 13.3458 },
  "10785": { lat: 52.5072, lng: 13.3666 },
  "10787": { lat: 52.5089, lng: 13.3431 },
  // Wedding / Gesundbrunnen
  "13347": { lat: 52.5503, lng: 13.3667 },
  "13349": { lat: 52.5536, lng: 13.3508 },
  "13351": { lat: 52.5497, lng: 13.3431 },
  "13353": { lat: 52.5447, lng: 13.3589 },
  "13355": { lat: 52.5419, lng: 13.3897 },
  "13357": { lat: 52.5497, lng: 13.3897 },
  "13359": { lat: 52.5556, lng: 13.3897 },
  // Prenzlauer Berg
  "10405": { lat: 52.5311, lng: 13.4256 },
  "10407": { lat: 52.5331, lng: 13.4364 },
  "10409": { lat: 52.5467, lng: 13.4344 },
  "10435": { lat: 52.5378, lng: 13.4131 },
  "10437": { lat: 52.5443, lng: 13.4181 },
  "10439": { lat: 52.5497, lng: 13.4131 },
  // Friedrichshain
  "10243": { lat: 52.5142, lng: 13.4344 },
  "10245": { lat: 52.5067, lng: 13.4561 },
  "10247": { lat: 52.5158, lng: 13.4544 },
  "10249": { lat: 52.5256, lng: 13.4344 },
  // Kreuzberg
  "10961": { lat: 52.4928, lng: 13.3897 },
  "10963": { lat: 52.4989, lng: 13.3811 },
  "10965": { lat: 52.4856, lng: 13.3897 },
  "10967": { lat: 52.4889, lng: 13.4181 },
  "10969": { lat: 52.5031, lng: 13.4072 },
  "10997": { lat: 52.5008, lng: 13.4439 },
  "10999": { lat: 52.4992, lng: 13.4256 },
  // Neukölln
  "12043": { lat: 52.4759, lng: 13.4364 },
  "12045": { lat: 52.4811, lng: 13.4344 },
  "12047": { lat: 52.4869, lng: 13.4256 },
  "12049": { lat: 52.4761, lng: 13.4256 },
  "12051": { lat: 52.4664, lng: 13.4364 },
  "12053": { lat: 52.4711, lng: 13.4439 },
  "12055": { lat: 52.4719, lng: 13.4561 },
  "12057": { lat: 52.4644, lng: 13.4644 },
  "12059": { lat: 52.4719, lng: 13.4439 },
  // Charlottenburg
  "10585": { lat: 52.5167, lng: 13.3072 },
  "10587": { lat: 52.5208, lng: 13.3208 },
  "10589": { lat: 52.5283, lng: 13.3208 },
  "10623": { lat: 52.5103, lng: 13.3289 },
  "10625": { lat: 52.5089, lng: 13.3147 },
  "10627": { lat: 52.5072, lng: 13.3072 },
  "10629": { lat: 52.5008, lng: 13.3147 },
  "10707": { lat: 52.4956, lng: 13.3147 },
  "10711": { lat: 52.4944, lng: 13.3008 },
  // Wilmersdorf
  "10709": { lat: 52.4889, lng: 13.3147 },
  "10713": { lat: 52.4856, lng: 13.3208 },
  "10715": { lat: 52.4789, lng: 13.3289 },
  "10717": { lat: 52.4889, lng: 13.3289 },
  "10719": { lat: 52.4992, lng: 13.3289 },
  "10777": { lat: 52.4956, lng: 13.3431 },
  "10779": { lat: 52.4944, lng: 13.3372 },
  "14197": { lat: 52.4719, lng: 13.3147 },
  "14199": { lat: 52.4828, lng: 13.3072 },
  // Schöneberg
  "10781": { lat: 52.4945, lng: 13.3527 },
  "10783": { lat: 52.4944, lng: 13.3589 },
  "10823": { lat: 52.4869, lng: 13.3527 },
  "10825": { lat: 52.4828, lng: 13.3458 },
  "10827": { lat: 52.4836, lng: 13.3531 },
  "10829": { lat: 52.4756, lng: 13.3589 },
  // Tempelhof
  "12099": { lat: 52.4631, lng: 13.3855 },
  "12101": { lat: 52.4556, lng: 13.3855 },
  "12103": { lat: 52.4528, lng: 13.3897 },
  "12105": { lat: 52.4361, lng: 13.3897 },
  // Steglitz
  "12161": { lat: 52.4664, lng: 13.3208 },
  "12163": { lat: 52.4565, lng: 13.3217 },
  "12165": { lat: 52.4514, lng: 13.3242 },
  "12167": { lat: 52.4444, lng: 13.3372 },
  "12169": { lat: 52.4556, lng: 13.3431 },
  // Zehlendorf
  "14163": { lat: 52.4333, lng: 13.2461 },
  "14165": { lat: 52.4181, lng: 13.2592 },
  "14167": { lat: 52.4264, lng: 13.2731 },
  "14169": { lat: 52.4339, lng: 13.2592 },
  // Pankow
  "13156": { lat: 52.5781, lng: 13.4131 },
  "13187": { lat: 52.5694, lng: 13.4019 },
  "13189": { lat: 52.5644, lng: 13.4181 },
  // Weißensee
  "13086": { lat: 52.5556, lng: 13.4639 },
  "13088": { lat: 52.5556, lng: 13.4639 },
  // Lichtenberg
  "10315": { lat: 52.5083, lng: 13.5008 },
  "10317": { lat: 52.5008, lng: 13.4889 },
  "10318": { lat: 52.4894, lng: 13.5147 },
  "10319": { lat: 52.5031, lng: 13.5283 },
  "10365": { lat: 52.5197, lng: 13.4889 },
  "10367": { lat: 52.5256, lng: 13.4783 },
  "10369": { lat: 52.5283, lng: 13.4783 },
  // Treptow
  "12435": { lat: 52.4922, lng: 13.4561 },
  "12437": { lat: 52.4719, lng: 13.4783 },
  "12439": { lat: 52.4556, lng: 13.4889 },
  // Adlershof / Köpenick
  "12487": { lat: 52.4361, lng: 13.5283 },
  "12489": { lat: 52.4356, lng: 13.5447 },
  "12555": { lat: 52.4556, lng: 13.5783 },
  "12557": { lat: 52.4528, lng: 13.5897 },
  // Marzahn / Hellersdorf
  "12679": { lat: 52.5447, lng: 13.5447 },
  "12681": { lat: 52.5419, lng: 13.5589 },
  "12683": { lat: 52.5197, lng: 13.5783 },
  "12689": { lat: 52.5556, lng: 13.5589 },
  // Reinickendorf
  "13403": { lat: 52.5781, lng: 13.3372 },
  "13405": { lat: 52.5644, lng: 13.3289 },
  "13407": { lat: 52.5644, lng: 13.3589 },
  "13409": { lat: 52.5639, lng: 13.3667 },
  // Spandau
  "13581": { lat: 52.5364, lng: 13.2003 },
  "13585": { lat: 52.5447, lng: 13.2003 },
  "13587": { lat: 52.5556, lng: 13.2003 },
  "13593": { lat: 52.5256, lng: 13.1781 },
  "13597": { lat: 52.5364, lng: 13.2003 },
};

/** PLZ → Centroid; Fallback BERLIN_CENTER. Liefert null bei ungültiger Eingabe. */
export function plzToCoords(plz: string): Coords | null {
  const clean = plz.trim();
  if (!/^\d{5}$/.test(clean)) return null;
  return BERLIN_PLZ[clean] ?? BERLIN_CENTER;
}

/** Ist die PLZ eine Berliner PLZ (grob: 10xxx–14xxx)? */
export function isBerlinPlz(plz: string): boolean {
  const clean = plz.trim();
  return /^1[0-4]\d{3}$/.test(clean);
}
