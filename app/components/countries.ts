export const COUNTRIES = [
  { code: "RU", name: "Россия", flag: "🇷🇺" },
  { code: "BY", name: "Беларусь", flag: "🇧🇾" },
  { code: "AM", name: "Армения", flag: "🇦🇲" },
  { code: "GE", name: "Грузия", flag: "🇬🇪" },
  { code: "KZ", name: "Казахстан", flag: "🇰🇿" },
  { code: "UZ", name: "Узбекистан", flag: "🇺🇿" },
  { code: "RS", name: "Сербия", flag: "🇷🇸" },
  { code: "TR", name: "Турция", flag: "🇹🇷" },
  { code: "WW", name: "Весь мир (Anywhere)", flag: "🌍" },
] as const

export type CountryCode = typeof COUNTRIES[number]["code"]

export const COUNTRIES_MAP = Object.fromEntries(
  COUNTRIES.map((c) => [c.code, c])
)

export function getCountryName(code: string): string {
  return COUNTRIES_MAP[code as CountryCode]?.name ?? code
}

export function getCountryFlag(code: string): string {
  return COUNTRIES_MAP[code as CountryCode]?.flag ?? "🏳️"
}