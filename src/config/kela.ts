export type Toivetaksi = { tunnus: string; nimi: string };

export const kelaAreas = [
  {
    id: "kymenlaakso",
    name: { fi: "Kymenlaakso", en: "Kymenlaakso" },
    desc: { fi: "Kymenlaakson maakunnan Kela-kuljetusten matkatilaukset", en: "Kela transport bookings for the Kymenlaakso region" },
    number: "0800 414 720",
    toivetaksit: [
      { tunnus: "8417", nimi: "Petteri" },
      { tunnus: "8418", nimi: "Pasi" },
      { tunnus: "8429", nimi: "Mika" },
      { tunnus: "8430", nimi: "Henri" },
      { tunnus: "8437", nimi: "Isto" },
      { tunnus: "8449", nimi: "Toni" },
    ] as Toivetaksi[],
  },
  {
    id: "paijat-hame",
    name: { fi: "Päijät-Häme", en: "Päijät-Häme" },
    desc: { fi: "Päijät-Hämeen Kela-kuljetusten matkatilaukset", en: "Kela transport bookings for the Päijät-Häme region" },
    number: "0800 414 740",
    toivetaksit: [
      { tunnus: "8417", nimi: "Pasi" },
      { tunnus: "8429", nimi: "Mika" },
    ] as Toivetaksi[],
  },
];

export const kelaTel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
