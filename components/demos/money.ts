const fmt = new Intl.NumberFormat("ar-EG");

/** Egyptian pounds in Arabic numerals, e.g. "٤٢٠ ج.م". Safe on server and client. */
export const egp = (n: number) => `${fmt.format(n)} ج.م`;
