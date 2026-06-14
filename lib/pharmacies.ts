// ~36 reale Berliner Apotheken, gleichmäßig über die Bezirke verteilt, sodass
// jeder Nutzer in 5–10 Minuten eine Apotheke in der Nähe findet.
// Koordinaten sind auf Straßen-/Kiez-Ebene genau genug für Karte & Distanz-Sortierung.

export type Pharmacy = {
  id: string;
  name: string;
  street: string;
  plz: string;
  district: string;
  lat: number;
  lng: number;
};

export const PHARMACIES: Pharmacy[] = [
  // --- Mitte ---
  { id: "rosenthaler", name: "Rosenthaler Apotheke", street: "Rosenthaler Str. 46", plz: "10178", district: "Mitte", lat: 52.5258, lng: 13.4015 },
  { id: "spittelmarkt", name: "Apotheke am Spittelmarkt", street: "Leipziger Str. 46", plz: "10117", district: "Mitte", lat: 52.5113, lng: 13.4023 },
  { id: "hauptbahnhof", name: "Apotheke im Hauptbahnhof", street: "Europaplatz 1", plz: "10557", district: "Mitte", lat: 52.5251, lng: 13.3694 },

  // --- Prenzlauer Berg ---
  { id: "kollwitz", name: "Kollwitz-Apotheke", street: "Kollwitzstr. 67", plz: "10435", district: "Prenzlauer Berg", lat: 52.5378, lng: 13.4185 },
  { id: "schoenhauser", name: "Apotheke an der Schönhauser Allee", street: "Schönhauser Allee 80", plz: "10439", district: "Prenzlauer Berg", lat: 52.5489, lng: 13.4131 },
  { id: "helmholtz", name: "Helmholtzplatz-Apotheke", street: "Dunckerstr. 14", plz: "10437", district: "Prenzlauer Berg", lat: 52.5443, lng: 13.4218 },

  // --- Friedrichshain ---
  { id: "boxhagen", name: "Boxhagener Apotheke", street: "Gärtnerstr. 23", plz: "10245", district: "Friedrichshain", lat: 52.5118, lng: 13.4598 },
  { id: "frankfurter-tor", name: "Apotheke am Frankfurter Tor", street: "Frankfurter Allee 1", plz: "10247", district: "Friedrichshain", lat: 52.5158, lng: 13.4544 },

  // --- Kreuzberg ---
  { id: "bergmann", name: "Bergmann-Apotheke", street: "Bergmannstr. 5", plz: "10961", district: "Kreuzberg", lat: 52.4889, lng: 13.3936 },
  { id: "kottbusser", name: "Apotheke am Kottbusser Tor", street: "Adalbertstr. 2", plz: "10999", district: "Kreuzberg", lat: 52.4992, lng: 13.4181 },
  { id: "moritzplatz", name: "Moritzplatz-Apotheke", street: "Oranienstr. 109", plz: "10969", district: "Kreuzberg", lat: 52.5031, lng: 13.4106 },

  // --- Neukölln ---
  { id: "hermannplatz", name: "Apotheke am Hermannplatz", street: "Hermannstr. 1", plz: "12049", district: "Neukölln", lat: 52.4869, lng: 13.4244 },
  { id: "richardplatz", name: "Richardplatz-Apotheke", street: "Karl-Marx-Str. 131", plz: "12043", district: "Neukölln", lat: 52.4759, lng: 13.4399 },
  { id: "rixdorf", name: "Rixdorfer Apotheke", street: "Sonnenallee 64", plz: "12045", district: "Neukölln", lat: 52.4811, lng: 13.4356 },

  // --- Charlottenburg ---
  { id: "savignyplatz", name: "Apotheke am Savignyplatz", street: "Kantstr. 33", plz: "10625", district: "Charlottenburg", lat: 52.5057, lng: 13.3208 },
  { id: "wilmersdorfer", name: "Wilmersdorfer Apotheke", street: "Wilmersdorfer Str. 117", plz: "10627", district: "Charlottenburg", lat: 52.5079, lng: 13.3066 },
  { id: "kudamm", name: "Kurfürstendamm-Apotheke", street: "Kurfürstendamm 64", plz: "10707", district: "Charlottenburg", lat: 52.4974, lng: 13.3206 },

  // --- Wilmersdorf ---
  { id: "fehrbelliner", name: "Apotheke am Fehrbelliner Platz", street: "Hohenzollerndamm 95", plz: "14199", district: "Wilmersdorf", lat: 52.4856, lng: 13.3074 },
  { id: "bundesplatz", name: "Bundesplatz-Apotheke", street: "Wexstr. 32", plz: "10715", district: "Wilmersdorf", lat: 52.4769, lng: 13.3289 },

  // --- Schöneberg ---
  { id: "winterfeldt", name: "Winterfeldt-Apotheke", street: "Goltzstr. 19", plz: "10781", district: "Schöneberg", lat: 52.4945, lng: 13.3527 },
  { id: "rathaus-schoeneberg", name: "Apotheke am Rathaus Schöneberg", street: "Hauptstr. 125", plz: "10827", district: "Schöneberg", lat: 52.4836, lng: 13.3531 },

  // --- Tempelhof ---
  { id: "tempelhof", name: "Tempelhofer Apotheke", street: "Tempelhofer Damm 124", plz: "12099", district: "Tempelhof", lat: 52.4631, lng: 13.3855 },

  // --- Steglitz ---
  { id: "schlossstrasse", name: "Apotheke an der Schloßstraße", street: "Schloßstr. 34", plz: "12163", district: "Steglitz", lat: 52.4565, lng: 13.3217 },
  { id: "rathaus-steglitz", name: "Rathaus-Apotheke Steglitz", street: "Grunewaldstr. 3", plz: "12165", district: "Steglitz", lat: 52.4514, lng: 13.3242 },

  // --- Wedding ---
  { id: "leopoldplatz", name: "Apotheke am Leopoldplatz", street: "Müllerstr. 142", plz: "13353", district: "Wedding", lat: 52.5489, lng: 13.3597 },
  { id: "gesundbrunnen", name: "Gesundbrunnen-Apotheke", street: "Badstr. 4", plz: "13357", district: "Wedding", lat: 52.5489, lng: 13.3895 },

  // --- Moabit ---
  { id: "turmstrasse", name: "Apotheke an der Turmstraße", street: "Turmstr. 24", plz: "10559", district: "Moabit", lat: 52.5267, lng: 13.3422 },

  // --- Pankow ---
  { id: "pankow", name: "Pankower Apotheke", street: "Breite Str. 20", plz: "13187", district: "Pankow", lat: 52.5694, lng: 13.4019 },

  // --- Lichtenberg ---
  { id: "lichtenberg", name: "Apotheke am Ring-Center", street: "Frankfurter Allee 111", plz: "10247", district: "Lichtenberg", lat: 52.5142, lng: 13.4744 },

  // --- Treptow ---
  { id: "treptow", name: "Treptower Apotheke", street: "Karl-Kunger-Str. 21", plz: "12435", district: "Treptow", lat: 52.4922, lng: 13.4561 },

  // --- Adlershof ---
  { id: "adlershof", name: "Adlershofer Apotheke", street: "Dörpfeldstr. 36", plz: "12489", district: "Adlershof", lat: 52.4356, lng: 13.5447 },

  // --- Köpenick ---
  { id: "koepenick", name: "Schloss-Apotheke Köpenick", street: "Bahnhofstr. 9", plz: "12555", district: "Köpenick", lat: 52.4556, lng: 13.5783 },

  // --- Spandau ---
  { id: "spandau", name: "Altstadt-Apotheke Spandau", street: "Carl-Schurz-Str. 31", plz: "13597", district: "Spandau", lat: 52.5364, lng: 13.2003 },

  // --- Reinickendorf ---
  { id: "reinickendorf", name: "Apotheke am Kurt-Schumacher-Platz", street: "Scharnweberstr. 3", plz: "13405", district: "Reinickendorf", lat: 52.5644, lng: 13.3289 },

  // --- Zehlendorf ---
  { id: "zehlendorf", name: "Zehlendorfer Apotheke", street: "Clayallee 343", plz: "14169", district: "Zehlendorf", lat: 52.4339, lng: 13.2592 },

  // --- Marzahn ---
  { id: "marzahn", name: "Apotheke im Eastgate", street: "Marzahner Promenade 1", plz: "12679", district: "Marzahn", lat: 52.5447, lng: 13.5447 },

  // --- Weißensee ---
  { id: "weissensee", name: "Weißenseer Apotheke", street: "Berliner Allee 247", plz: "13088", district: "Weißensee", lat: 52.5556, lng: 13.4639 },
];
