// Every price on the site comes from this file, including the ones inside sentences.
export const price = {
  minimum: "$50",
  quarter: "$150",
  half: "$300",
  threeQuarter: "$450",
  full: "$600",
  sofa: "$60",
  sofaLarge: "$90",
  sectional: "$120",
  furniture: "$60",
  furnitureLarge: "$90",
  mattressTwin: "$50",
  mattressQueen: "$60",
  mattressKing: "$80",
  boxSpring: "$20",
  bedFrameMetal: "$10",
  bedFrameWood: "$20",
  fridge: "$60–$100",
  washer: "$40–$60",
  tvSmall: "$50",
  tvMedium: "$75",
  tvLarge: "$100",
  tvTube: "$125",
  tvMount: "$25",
  computer: "$20",
  laptop: "$15",
  printer: "$25–$50",
  hotTub: "$400",
  hotTubDisconnect: "$50",
  hotTubDrain: "$100",
  hotTubTotal: "$550",
};

export const militaryDiscount = "20%";

export interface PriceTableData {
  title: string;
  rows: [item: string, price: string][];
}

export const loads = [
  { name: "Quarter load", yards: 4, fill: 0.25, price: price.quarter },
  { name: "Half load", yards: 8, fill: 0.5, price: price.half },
  { name: "Full load", yards: 16, fill: 1, price: price.full },
];

const furnitureRows: PriceTableData["rows"] = [
  ["Sofa up to 84 inches", price.sofa],
  ["Larger sofa or recliner sofa", price.sofaLarge],
  ["Sectional couch", price.sectional],
  ["Desk, dresser, or similar", price.furniture],
  ["Armoire, corner desk, or TV cabinet", price.furnitureLarge],
];

export const tables = {
  sofas: {
    title: "Furniture prices",
    rows: [
      ...furnitureRows,
      ["Other pieces", "Text a photo"],
    ],
  },
  furniture: {
    title: "Furniture prices",
    rows: [
      ...furnitureRows,
      ["Queen mattress", price.mattressQueen],
      ["Quarter load of furniture", price.quarter],
      ["Half load of furniture", price.half],
      ["Full load of furniture", price.full],
    ],
  },
  mattress: {
    title: "Mattress prices",
    rows: [
      ["Twin", price.mattressTwin],
      ["Full or double", price.mattressQueen],
      ["Queen", price.mattressQueen],
      ["King", price.mattressKing],
      ["California king", price.mattressKing],
      ["Add a box spring", `+${price.boxSpring}`],
      ["Add a metal bed frame", `+${price.bedFrameMetal}`],
      ["Add a wood bed frame", `+${price.bedFrameWood}`],
    ],
  },
  appliances: {
    title: "Appliance prices",
    rows: [
      ["Refrigerator or freezer", price.fridge],
      ["Washer or dryer", price.washer],
      ["Oven, stove, or range", "$60–$100"],
      ["Dishwasher or garbage disposal", "$30–$100"],
      ["Water heater", "$60–$100"],
      ["Window or portable air conditioner", "$40–$100"],
      ["Furnace or heater", "$70–$200"],
      ["Wine fridge or cooler", "$50–$100"],
      ["Ice maker or ice machine", "$40–$120"],
      ["Trash compactor", "$30–$100"],
      ["Range hood or exhaust fan", "$30–$80"],
      ["Microwave or toaster oven", "$20–$50"],
      ["Humidifier or dehumidifier", "$20–$60"],
      ["Vacuum cleaner", "$10–$40"],
      ["Small appliance, like a blender", "$10–$30"],
    ],
  },
  tv: {
    title: "TV prices",
    rows: [
      ['Flat screen under 32"', price.tvSmall],
      ['Flat screen 32" to 55"', price.tvMedium],
      ['Flat screen over 55"', price.tvLarge],
      ["Tube or projection TV", price.tvTube],
      ["Wall mount removal", `+${price.tvMount}`],
    ],
  },
  electronics: {
    title: "Other electronics",
    rows: [
      ["Computer monitor", price.computer],
      ["Desktop computer", price.computer],
      ["Laptop", price.laptop],
      ["Printer or scanner", price.printer],
      ["Gaming console", price.laptop],
    ],
  },
  hotTub: {
    title: "Hot tub prices",
    rows: [
      ["Removal, empty and disconnected", price.hotTub],
      ["Disconnect from utilities", `+${price.hotTubDisconnect}`],
      ["Drain the water", `+${price.hotTubDrain}`],
    ],
  },
} satisfies Record<string, PriceTableData>;
