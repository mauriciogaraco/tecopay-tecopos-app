import moment from "moment";

export const toPricePrecision = (value: number) => {
  return Math.ceil(value);
};

export const getShortPaymentWay = (value: string) => {
  let spanish = "";

  switch (value) {
    case "CASH":
      spanish = "E";
      break;
    case "TRANSFER":
      spanish = "Tr";
      break;
    case "CARD":
      spanish = "Tar";
      break;
    case "CREDIT_POINTS":
      spanish = "Ptos";
      break;
  }

  return spanish;
};

export function printTicketPrice(price: number | undefined) {
  if (!price) {
    return "0.00";
  }

  if (typeof price === "string" && !isNaN(price)) {
    return Number(price).toFixed(2);
  }

  return price?.toFixed(2) || "";
}

export function printPrice(price: number | undefined) {
  if (!price) {
    return 0;
  }

  return price;
}

export function formatPrice(price?: number, currency?: string | null) {
  return new Intl.NumberFormat("es", {
    style: "currency",
    currency: currency || "CUP",
    currencyDisplay: "code",
    maximumFractionDigits: 2,
  }).format(printPrice(price));
}

export function formatNumber(number?: number, currency?: string | null) {
  return new Intl.NumberFormat("es", {
    maximumFractionDigits: 2,
  }).format(printPrice(number));
}

export function compactNumber(num: number) {
  return new Intl.NumberFormat("en", {
    style: "decimal",
    compactDisplay: "short",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(num);
}

export function formatPercentage(percent: number) {
  return new Intl.NumberFormat("es", {
    style: "percent",
    maximumFractionDigits: 2,
  }).format(percent);
}

export function formatDate(date: any, format: string) {
  const res = moment(date);
  return res.isValid() ? res.format(format) : "";
}

export const convertBoolean = (status: string | null) => {
  switch (status?.toLowerCase()) {
    case "true":
      return true;

    case "false":
      return false;

    default:
      return "";
  }
};

export const roundToFixedAmount = (
  value: number,
  precission: number | string | undefined,
  measure?: string
) => {
  try {
    let localPrecission = Number(precission) || 0;

    if (measure === "UNIT") {
      localPrecission = 2;
    }

    let re = new RegExp("^-?\\d+(?:.\\d{0," + (localPrecission || -1) + "})?");
    return Number(value.toString().match(re)![0]);
  } catch (error) {
    return ceilToFixedAmount(value, precission, measure);
  }
};

export const ceilToFixedAmount = (
  value: number,
  precission: number | string | undefined,
  measure?: string
) => {
  let multiplicator = 1;
  let localPrecission = Number(precission) || 0;

  if (measure === "UNIT") {
    localPrecission = 2;
  }

  for (let index = 0; index < localPrecission; index++) {
    multiplicator *= 10;
  }

  if (localPrecission === 0) {
    return Math.round(value * multiplicator) / multiplicator;
  }

  return Math.ceil(value * multiplicator) / multiplicator;
};
