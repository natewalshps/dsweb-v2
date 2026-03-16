import { styled } from "@mui/material/styles";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import FirstPageOutlinedIcon from "@mui/icons-material/FirstPageOutlined";
import LastPageOutlinedIcon from "@mui/icons-material/LastPageOutlined";
import { PickersCalendarHeaderProps } from "@mui/x-date-pickers/PickersCalendarHeader";
import { BCStack } from "@components/BCStack";
import { BCIconButton } from "@components/BCIconButton";
import { BCTypography } from "@components/BCTypography";

const CustomCalendarHeaderRoot = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  padding: "8px 16px",
  alignItems: "center",
});

export function CustomCalendarHeader(props: PickersCalendarHeaderProps) {
  const { currentMonth, onMonthChange } = props;

  const selectNextMonth = () => onMonthChange(currentMonth.add(1, "month"));
  const selectNextYear = () => onMonthChange(currentMonth.add(1, "year"));
  const selectPreviousMonth = () => onMonthChange(currentMonth.subtract(1, "month"));
  const selectPreviousYear = () => onMonthChange(currentMonth.subtract(1, "year"));

  return (
    <CustomCalendarHeaderRoot>
      <BCStack spacing={1} direction="row">
        <BCIconButton onClick={selectPreviousYear} title="Previous year">
          <FirstPageOutlinedIcon />
        </BCIconButton>
        <BCIconButton onClick={selectPreviousMonth} title="Previous month">
          <ChevronLeft />
        </BCIconButton>
      </BCStack>
      <BCTypography variant="body2">{currentMonth.format("MMMM YYYY")}</BCTypography>
      <BCStack spacing={1} direction="row">
        <BCIconButton onClick={selectNextMonth} title="Next month">
          <ChevronRight />
        </BCIconButton>
        <BCIconButton onClick={selectNextYear} title="Next year">
          <LastPageOutlinedIcon />
        </BCIconButton>
      </BCStack>
    </CustomCalendarHeaderRoot>
  );
}
