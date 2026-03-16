import { Theme } from "@mui/material/styles";

export const getDefaultSlotProps = (theme: Theme) => ({
  textField: {
    sx: {
      width: "11.2rem",
      height: "2.5rem",
      ".MuiIconButton-root": {
        margin: 0,
        marginLeft: -1,
        backgroundColor: theme.palette.text.primary,
        borderRadius: "0px",
        borderTopRightRadius: "8px",
        borderBottomRightRadius: "8px",
        "&:hover": {
          backgroundColor: theme.palette.text.primary,
        },
        "& .MuiSvgIcon-root": {
          color: theme.palette.background.paper,
        },
      },
      "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.text.primary,
      },
      "& .MuiInputLabel-root.Mui-focused": {
        color: theme.palette.text.primary,
      },
      "& .MuiPickersOutlinedInput-root": {
        padding: "0px",
        borderRadius: "8px",
        border: `1px solid ${theme.palette.text.primary}`,
        "& .Mui-focused": {
          borderColor: theme.palette.text.primary,
        },
      },
      "& .MuiPickersSectionList-root": {
        color: theme.palette.text.primary,
        padding: "8.5px 10px",
      },
      "& .MuiFormHelperText-root.Mui-error": {
        color: theme.palette.error.main,
      },
      // Targets the Border color when in error state
      "& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.error.main,
      },
    },
  },
  day: {
    sx: {
      "&.MuiPickersDay-root": {
        "&:hover": {
          backgroundColor: theme.palette.action.hover,
          color: theme.palette.text.primary,
        },
      },
      "&.MuiPickersDay-today": {
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        border: `2px dashed ${theme.palette.error.main}`,
      },
      "&.MuiPickersDay-root.Mui-selected": {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.background.paper,
        border: `2x solid ${theme.palette.text.primary}`,
        "&.MuiPickersDay-today": {
          border: "none",
        },
        "&:hover": {
          backgroundColor: theme.palette.action.hover,
          color: theme.palette.text.primary,
          border: `2px solid ${theme.palette.text.primary}`,
        },
      },
    },
  },
  desktopPaper: {
    sx: {
      "& .MuiDateCalendar-root": {
        maxHeight: "22.25rem",
        height: "18.75rem",
      },
      backgroundColor: theme.palette.background.paper,
      "& .MuiDayCalendar-slideTransition": {
        minHeight: "12.5rem",
      },
    },
  },
});
