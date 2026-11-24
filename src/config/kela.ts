export const kelaAreas = [
  {
    id: "kymenlaakso",
    name: { fi: "Kymenlaakso", en: "Kymenlaakso" },
    desc: { fi: "Kymenlaakson maakunnan Kela-kuljetusten matkatilaukset", en: "Kela transport bookings for the Kymenlaakso region" },
    number: "0800 414 720",
  },
  {
    id: "paijat-hame",
    name: { fi: "Päijät-Häme", en: "Päijät-Häme" },
    desc: { fi: "Päijät-Hämeen Kela-kuljetusten matkatilaukset", en: "Kela transport bookings for the Päijät-Häme region" },
    number: "0800 414 740",
  },
];

// Pasi toimittaa 10 toivetaksitunnusta. Jos lista on tyhjä, listaa ei näytetä.
export const toivetaksiTunnukset: string[] = [];

export const kelaTel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
