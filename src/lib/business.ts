/** Registration and contact details shown across the site. Change them here only. */
export const BUSINESS = {
  name: "StockTech Investments",
  owner: "Vinay Agrawal",
  arn: "ARN-310674",
  address: "D.64/52 E-2, Madhopur, Sigra, Varanasi, U.P. - 221010",
  phone: "+91 96517 27272",
  email: "stocktechinvestments@gmail.com",
};

/** Authorised Person registration numbers of the owner, by exchange. */
export const AP_NUMBERS = [
  { exchange: "NSE", segments: "CM, F&O, CD", number: "AP0297140971" },
  { exchange: "BSE", segments: "", number: "AP01044601123315" },
  { exchange: "MCX", segments: "", number: "MCX/AP/146027" },
];
export const AP_TEXT = AP_NUMBERS.map(
  ({ exchange, segments, number }) =>
    `${exchange}${segments ? ` (${segments})` : ""}: ${number}`
).join(" | ");

export const BROKER = {
  name: "Motilal Oswal Financial Services Limited",
  sebi: "INZ000158836",
  depository: "IN-DP-16-2015",
  address:
    "Motilal Oswal Tower, Rahimtullah Sayani Road, Opposite Parel ST Depot, Prabhadevi, Mumbai - 400025",
};

export const MF_WARNING =
  "Mutual Fund investments are subject to market risks, read all scheme related documents carefully.";
export const SECURITIES_WARNING =
  "Investments in securities market are subject to market risks. Read all the related documents carefully before investing.";
