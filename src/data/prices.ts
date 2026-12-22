// Every price on the site comes from this file, including the ones inside sentences.
export const price = {
  minimum: "$50",
  quarter: "$150",
  half: "$300",
  full: "$600",
  sofa: "$90",
  mattressTwin: "$50",
  mattressQueen: "$60",
  mattressKing: "$80",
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

export const tables = {
  single: {
    title: "Common single items",
    rows: [
      ["Queen mattress", price.mattressQueen],
      ["Sofa with recliner", price.sofa],
      ["Refrigerator or freezer", price.fridge],
      ["Hot tub, empty and disconnected", price.hotTub],
      ["Minimum for any pickup", price.minimum],
    ],
  },
  furniture: {
    title: "Furniture prices",
    rows: [
      ["Sofa with recliner", price.sofa],
      ["Queen mattress", price.mattressQueen],
      ["Quarter trailer of furniture", price.quarter],
      ["Half trailer of furniture", price.half],
      ["Full trailer of furniture", price.full],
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
