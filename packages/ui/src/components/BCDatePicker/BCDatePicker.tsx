import React, { useState, useEffect } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import EventIcon from "@mui/icons-material/Event";
import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import { useTheme } from "@mui/material/styles";
import { mergeSlotProps } from "@mui/material/utils";
import { isValidDate } from "@utils/index";
import { BCDatePickerProps } from "./types/BCDatePickerProps";
import { BCBox } from "@components/BCBox";
import { CustomCalendarHeader } from "./CalenderHeader";
import { getDefaultSlotProps } from "./DatePickerSlotProps";

// Helper function to set roles on week elements
function setWeekElementRoles(weekElements: ArrayLike<Element>) {
  Array.from(weekElements).forEach((element) => {
    element.setAttribute("role", "row");
    const { children } = element;
    if (children) {
      Array.from(children).forEach((child) => {
        child.removeAttribute("role");
      });
    }
  });
}

// Helper function to set aria labels on date elements
function setDateElementLabels(
  dateElements: ArrayLike<Element>,
  monthYearValue: ArrayLike<Element>,
  days: ArrayLike<Element>
) {
  Array.from(dateElements).forEach((element, index) => {
    const dayLabel = days[index % 7]?.getAttribute("aria-label");
    let dateLabel = "";
    if (dayLabel) {
      dateLabel += dayLabel;
    }
    if (monthYearValue[0]?.textContent) {
      dateLabel += ` ${monthYearValue[0].textContent}`;
    }
    element.setAttribute("aria-label", element.textContent?.concat(dateLabel) || dateLabel);
  });
}

// Helper function to set roles and tabindex on day elements
function setDayElementRoles(dateElements: ArrayLike<Element>) {
  Array.from(dateElements).forEach((element) => {
    element.setAttribute("role", "gridcell");
    element.setAttribute("tabindex", "-1");
  });
}

export const BCDatePicker: React.FC<BCDatePickerProps> = (props) => {
  const {
    minDate,
    maxDate,
    disablePast = true,
    defaultValue = null,
    label,
    onOpen,
    isIconCalender,
    format,
    onSelectDate,
    slotProps,
    customHelperText,
  } = props;
  const theme = useTheme();
  const defaultSlotProps = getDefaultSlotProps(theme);
  const initialSelectedDate = defaultValue ? dayjs(defaultValue).toDate() : null;
  const [selectedDate, handleDateChange] = useState<Date | null>(initialSelectedDate);
  const [expanded, setExpanded] = useState(false);

  function setFullDate() {
    // Sets aria label on individual date items
    setTimeout(() => {
      const weekElements = document.getElementsByClassName("MuiDayCalendar-weekContainer");
      setWeekElementRoles(weekElements);

      let dateElements = document.getElementsByClassName("MuiPickersDay-root");
      const monthYearValue = document.getElementsByClassName("MuiPickersCalendarHeader-label");
      const days = document.getElementsByClassName("MuiDayCalendar-weekDayLabel");

      setDateElementLabels(dateElements, monthYearValue, days);

      dateElements = document.getElementsByClassName("MuiPickersDay-root");
      setDayElementRoles(dateElements);

      const dateSelected = document.getElementsByClassName("MuiPickersDay-daySelected");
      dateSelected[0]?.setAttribute("tabindex", "0");
    }, 1);
  }

  function setDayNames() {
    // Sets aria labels on day headers
    const pickerView = document.getElementsByClassName("MuiDateCalendar-root");
    pickerView[0]?.setAttribute("role", "grid");

    const daysHeader = document.querySelector(".MuiDayCalendar-header");
    daysHeader?.setAttribute("role", "row");

    const weekday = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    const days = daysHeader?.children || [];

    for (let i = 0; i < days.length; i += 1) {
      days[i]?.setAttribute("scope", "col");
      days[i]?.setAttribute("role", "columnheader");
      days[i]?.setAttribute("aria-label", weekday[i] || "");
    }

    setFullDate();
  }

  useEffect(() => {
    if (expanded) {
      setTimeout(() => {
        setDayNames();
      }, 0);
      onOpen?.();
    }
  }, [expanded]);

  const hasError =
    selectedDate !== null ? !isValidDate(dayjs(selectedDate).toDate(), minDate, maxDate) : false;
  const helperText =
    !isValidDate(selectedDate, minDate, maxDate) && (customHelperText || "Enter valid date");
  const internalSlotProps = {
    textField: {
      placeholder: "__/__/____",
      variant: "outlined",
      error: hasError,
      helperText: hasError ? (
        <BCBox component="span" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <CancelRoundedIcon
            sx={{
              width: "15px",
              height: "15px",
              opacity: 1,
              top: "1.5px",
              left: 1.5,
            }}
          />
          <span>{customHelperText || helperText}</span>
        </BCBox>
      ) : null,
      ...defaultSlotProps.textField,
    },
  };

  return (
    <BCBox>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MuiDatePicker
          {...props}
          open={expanded}
          onOpen={() => setExpanded(true)}
          onClose={() => setExpanded(false)}
          disablePast={disablePast}
          minDate={minDate || undefined}
          maxDate={maxDate || undefined}
          autoFocus
          views={["year", "month", "day"]}
          openTo="day"
          label={label}
          format={format || "MM/DD/YYYY"}
          value={selectedDate ? dayjs(selectedDate) : null}
          defaultValue={defaultValue ? dayjs(defaultValue) : null}
          onChange={(value) => {
            handleDateChange(dayjs(value).toDate());
            onSelectDate?.(dayjs(value).toDate());
          }}
          onMonthChange={setFullDate}
          slots={{
            openPickerIcon: isIconCalender ? CalendarMonthOutlinedIcon : EventIcon,
            calendarHeader: CustomCalendarHeader,
          }}
          slotProps={{
            ...slotProps,
            textField: mergeSlotProps(props.slotProps?.textField, internalSlotProps.textField),
            day: mergeSlotProps(props.slotProps?.day, defaultSlotProps.day),
            desktopPaper: mergeSlotProps(
              props.slotProps?.desktopPaper,
              defaultSlotProps.desktopPaper
            ),
          }}
          dayOfWeekFormatter={(date: Dayjs) => date.format("ddd").toUpperCase()}
        />
      </LocalizationProvider>
    </BCBox>
  );
};
