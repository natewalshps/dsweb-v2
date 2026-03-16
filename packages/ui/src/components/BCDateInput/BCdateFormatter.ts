import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export function BCformatMonthDayYear(inputDate: string) {
  // Regex that matches a string in the approximate format of:
  //
  //   mm/dd/yyyy
  //
  // where mm and dd are one or two numbers; yyyy is two to four numbers; and the slashes
  // could be any non-numeric separator
  const dateFormatRegex = /^[0-9]{1,2}[^0-9][0-9]{1,2}[^0-9][0-9]{2,4}$/gim;
  const twoDigitYearRegex = /^[0-9]{1,2}[^0-9][0-9]{1,2}[^0-9][0-9]{2}$/gim;

  let formattedDate = inputDate;

  if (dateFormatRegex.test(inputDate)) {
    const parsedDate = dayjs(inputDate, "MM/DD/YYYY");

    if (parsedDate.isValid()) {
      if (twoDigitYearRegex.test(inputDate) && parsedDate.isAfter(dayjs())) {
        const subtractedDate = parsedDate.subtract(100, "years");
        formattedDate = subtractedDate.format("MM/DD/YYYY");
      } else {
        formattedDate = parsedDate.format("MM/DD/YYYY");
      }
    }
  }

  return formattedDate;
}

export function BCtransformStringToDate(inputString: string) {
  const dateValue = dayjs(inputString, "MM/DD/YYYY", true);

  return dateValue.isValid() ? dateValue.toDate() : new Date("");
}
