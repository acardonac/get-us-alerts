export interface Region {
  id: string;
  name: string;
  abbr: string;
  filterTokens: string[];
  type: "state" | "territory";
}

export const regions: Region[] = [
  { id: "AL", name: "Alabama", abbr: "AL", filterTokens: ["alabama", "al"], type: "state" },
  { id: "AK", name: "Alaska", abbr: "AK", filterTokens: ["alaska", "ak"], type: "state" },
  { id: "AZ", name: "Arizona", abbr: "AZ", filterTokens: ["arizona", "az"], type: "state" },
  { id: "AR", name: "Arkansas", abbr: "AR", filterTokens: ["arkansas", "ar"], type: "state" },
  { id: "CA", name: "California", abbr: "CA", filterTokens: ["california", "ca"], type: "state" },
  { id: "CO", name: "Colorado", abbr: "CO", filterTokens: ["colorado", "co"], type: "state" },
  { id: "CT", name: "Connecticut", abbr: "CT", filterTokens: ["connecticut", "ct"], type: "state" },
  { id: "DE", name: "Delaware", abbr: "DE", filterTokens: ["delaware", "de"], type: "state" },
  { id: "FL", name: "Florida", abbr: "FL", filterTokens: ["florida", "fl"], type: "state" },
  { id: "GA", name: "Georgia", abbr: "GA", filterTokens: ["georgia", "ga"], type: "state" },
  { id: "HI", name: "Hawaii", abbr: "HI", filterTokens: ["hawaii", "hi"], type: "state" },
  { id: "ID", name: "Idaho", abbr: "ID", filterTokens: ["idaho", "id"], type: "state" },
  { id: "IL", name: "Illinois", abbr: "IL", filterTokens: ["illinois", "il"], type: "state" },
  { id: "IN", name: "Indiana", abbr: "IN", filterTokens: ["indiana", "in"], type: "state" },
  { id: "IA", name: "Iowa", abbr: "IA", filterTokens: ["iowa", "ia"], type: "state" },
  { id: "KS", name: "Kansas", abbr: "KS", filterTokens: ["kansas", "ks"], type: "state" },
  { id: "KY", name: "Kentucky", abbr: "KY", filterTokens: ["kentucky", "ky"], type: "state" },
  { id: "LA", name: "Louisiana", abbr: "LA", filterTokens: ["louisiana", "la"], type: "state" },
  { id: "ME", name: "Maine", abbr: "ME", filterTokens: ["maine", "me"], type: "state" },
  { id: "MD", name: "Maryland", abbr: "MD", filterTokens: ["maryland", "md"], type: "state" },
  { id: "MA", name: "Massachusetts", abbr: "MA", filterTokens: ["massachusetts", "ma"], type: "state" },
  { id: "MI", name: "Michigan", abbr: "MI", filterTokens: ["michigan", "mi"], type: "state" },
  { id: "MN", name: "Minnesota", abbr: "MN", filterTokens: ["minnesota", "mn"], type: "state" },
  { id: "MS", name: "Mississippi", abbr: "MS", filterTokens: ["mississippi", "ms"], type: "state" },
  { id: "MO", name: "Missouri", abbr: "MO", filterTokens: ["missouri", "mo"], type: "state" },
  { id: "MT", name: "Montana", abbr: "MT", filterTokens: ["montana", "mt"], type: "state" },
  { id: "NE", name: "Nebraska", abbr: "NE", filterTokens: ["nebraska", "ne"], type: "state" },
  { id: "NV", name: "Nevada", abbr: "NV", filterTokens: ["nevada", "nv"], type: "state" },
  { id: "NH", name: "New Hampshire", abbr: "NH", filterTokens: ["new hampshire", "nh"], type: "state" },
  { id: "NJ", name: "New Jersey", abbr: "NJ", filterTokens: ["new jersey", "nj"], type: "state" },
  { id: "NM", name: "New Mexico", abbr: "NM", filterTokens: ["new mexico", "nm"], type: "state" },
  { id: "NY", name: "New York", abbr: "NY", filterTokens: ["new york", "ny"], type: "state" },
  { id: "NC", name: "North Carolina", abbr: "NC", filterTokens: ["north carolina", "nc"], type: "state" },
  { id: "ND", name: "North Dakota", abbr: "ND", filterTokens: ["north dakota", "nd"], type: "state" },
  { id: "OH", name: "Ohio", abbr: "OH", filterTokens: ["ohio", "oh"], type: "state" },
  { id: "OK", name: "Oklahoma", abbr: "OK", filterTokens: ["oklahoma", "ok"], type: "state" },
  { id: "OR", name: "Oregon", abbr: "OR", filterTokens: ["oregon", "or"], type: "state" },
  { id: "PA", name: "Pennsylvania", abbr: "PA", filterTokens: ["pennsylvania", "pa"], type: "state" },
  { id: "RI", name: "Rhode Island", abbr: "RI", filterTokens: ["rhode island", "ri"], type: "state" },
  { id: "SC", name: "South Carolina", abbr: "SC", filterTokens: ["south carolina", "sc"], type: "state" },
  { id: "SD", name: "South Dakota", abbr: "SD", filterTokens: ["south dakota", "sd"], type: "state" },
  { id: "TN", name: "Tennessee", abbr: "TN", filterTokens: ["tennessee", "tn"], type: "state" },
  { id: "TX", name: "Texas", abbr: "TX", filterTokens: ["texas", "tx"], type: "state" },
  { id: "UT", name: "Utah", abbr: "UT", filterTokens: ["utah", "ut"], type: "state" },
  { id: "VT", name: "Vermont", abbr: "VT", filterTokens: ["vermont", "vt"], type: "state" },
  { id: "VA", name: "Virginia", abbr: "VA", filterTokens: ["virginia", "va"], type: "state" },
  { id: "WA", name: "Washington", abbr: "WA", filterTokens: ["washington", "wa"], type: "state" },
  { id: "WV", name: "West Virginia", abbr: "WV", filterTokens: ["west virginia", "wv"], type: "state" },
  { id: "WI", name: "Wisconsin", abbr: "WI", filterTokens: ["wisconsin", "wi"], type: "state" },
  { id: "WY", name: "Wyoming", abbr: "WY", filterTokens: ["wyoming", "wy"], type: "state" },
  { id: "DC", name: "District of Columbia", abbr: "DC", filterTokens: ["district of columbia", "washington dc", "dc"], type: "territory" },
  { id: "PR", name: "Puerto Rico", abbr: "PR", filterTokens: ["puerto rico", "pr"], type: "territory" },
  { id: "VI", name: "U.S. Virgin Islands", abbr: "VI", filterTokens: ["virgin islands", "usvi", "vi", "st. thomas", "st. croix", "st. john"], type: "territory" },
  { id: "GU", name: "Guam", abbr: "GU", filterTokens: ["guam", "gu"], type: "territory" },
  { id: "AS", name: "American Samoa", abbr: "AS", filterTokens: ["american samoa", "as"], type: "territory" },
  { id: "MP", name: "Northern Mariana Islands", abbr: "MP", filterTokens: ["northern mariana", "mp", "saipan"], type: "territory" },
];

export function getRegionById(id: string): Region | undefined {
  return regions.find((r) => r.id === id);
}

export function getRegionByAbbr(abbr: string): Region | undefined {
  return regions.find((r) => r.abbr.toLowerCase() === abbr.toLowerCase());
}
