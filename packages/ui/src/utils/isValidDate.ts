import dayjs, { Dayjs } from "dayjs";
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(isBetween);

export function isValidDate(
  date: Date | string | null,
  minDate?: Date | Dayjs | string,
  maxDate?: Date | Dayjs | string
) {
  return (
    date !== null &&
    dayjs(date).isValid() &&
    dayjs(date).isBetween(minDate || date, maxDate || date, "day", "[]")
  );
}
