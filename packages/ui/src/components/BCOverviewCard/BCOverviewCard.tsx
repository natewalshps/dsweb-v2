import React, { ReactNode } from "react";
import { BCBasicCard } from "@components/BCBasicCard";
import { BCBox } from "@components/BCBox";
import { BCDivider } from "@components/BCDivider";
import { BCTypography } from "@components/BCTypography";
import { BCOverviewCardProps } from "./types/BCOverviewCardProps";

export const BCOverviewCard = ({
  dataTestId,
  borderRadiusSize,
  borderStyle,
  cardColor,
  zeroPadding,
  title,
  items,
  itemLayout = "horizontal",
  showGroupDividers = true,
  showSectionDividers = true,
  columns = 2,
  footerItems,
  sections,
  sx = {},
  ...rest
}: BCOverviewCardProps) => {
  const updatedDataTestId = dataTestId ? `${dataTestId}-` : "";
  const itemsPerGroup = showGroupDividers ? 4 : (items?.length ?? 0);
  const groupedItems =
    items?.reduce<Array<Array<{ label: ReactNode; value: ReactNode }>>>((groups, item, index) => {
      const groupIndex = Math.floor(index / itemsPerGroup);
      if (!groups[groupIndex]) {
        groups[groupIndex] = [];
      }
      groups[groupIndex].push(item);
      return groups;
    }, []) ?? [];

  const renderItemsGroup = (
    groupItems: Array<{ label: ReactNode; value: ReactNode }>,
    groupIndex: number,
    sectionIndex?: number
  ) => {
    const testIdPrefix = sectionIndex !== undefined ? `section-${sectionIndex}-` : "";
    return (
      <BCBox
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: `repeat(${columns}, minmax(0, 1fr))`,
          },
          gridAutoFlow: {
            xs: "row",
            sm: "column",
          },
          gridTemplateRows: {
            xs: "auto",
            sm: `repeat(${Math.ceil(groupItems.length / columns)}, auto)`,
          },
        }}
        data-testid={`${updatedDataTestId}${testIdPrefix}items-group-${groupIndex}`}
      >
        {groupItems.map((item, itemIndex) => (
          <BCBox
            key={`${testIdPrefix}group-${groupIndex}-item-${itemIndex}`}
            sx={{
              display: itemLayout === "horizontal" ? "flex" : "block",
              gap: itemLayout === "horizontal" ? 1 : 0,
              alignItems: itemLayout === "horizontal" ? "center" : "flex-start",
            }}
          >
            <BCTypography variant="body1" fontWeight={700} color="text.secondary">
              {item.label}
            </BCTypography>
            <BCTypography variant="body1">{item.value}</BCTypography>
          </BCBox>
        ))}
      </BCBox>
    );
  };

  const renderFooterItems = (
    footer: Array<{ label: ReactNode; value: ReactNode }>,
    sectionIndex?: number
  ) => {
    const testIdPrefix = sectionIndex !== undefined ? `section-${sectionIndex}-` : "";
    return (
      <>
        <BCDivider sx={{ my: 3 }} />
        <BCBox
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1.5,
          }}
          data-testid={`${updatedDataTestId}${testIdPrefix}footer-items`}
        >
          {footer.map((item, index) => (
            <React.Fragment key={`${testIdPrefix}footer-${index}`}>
              {index > 0 && (
                <BCBox
                  component="span"
                  sx={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    backgroundColor: "text.secondary",
                  }}
                />
              )}
              <BCBox sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
                <BCTypography variant="subtitle2" fontWeight={600} color="text.secondary">
                  {item.label}
                </BCTypography>
                <BCTypography variant="subtitle2" color="text.primary">
                  {item.value}
                </BCTypography>
              </BCBox>
            </React.Fragment>
          ))}
        </BCBox>
      </>
    );
  };

  return (
    <BCBasicCard
      borderStyle={borderStyle}
      borderRadiusSize={borderRadiusSize}
      cardColor={cardColor}
      zeroPadding={zeroPadding}
      data-testid={`${updatedDataTestId}overview-card`}
      sx={sx}
      {...rest}
    >
      {title && (
        <BCTypography
          variant="h5"
          color="grey.900"
          gutterBottom
          data-testid={`${updatedDataTestId}title`}
        >
          {title}
        </BCTypography>
      )}
      {sections ? (
        sections.map((section, sectionIndex) => {
          return (
            <React.Fragment key={`section-${sectionIndex}`}>
              {sectionIndex > 0 && showSectionDividers && <BCDivider sx={{ my: 3 }} />}
              <BCBox sx={{ ...(sectionIndex > 0 && !showSectionDividers && { mt: 3 }) }}>
                {section.subtitle && (
                  <BCTypography
                    variant="h6"
                    fontWeight={400}
                    color="grey.900"
                    gutterBottom
                    data-testid={`${updatedDataTestId}section-${sectionIndex}-subtitle`}
                  >
                    {section.subtitle}
                  </BCTypography>
                )}
                {section.items && section.items.length > 0 && (
                  <BCBox>{renderItemsGroup(section.items, 0, sectionIndex)}</BCBox>
                )}
                {section.footerItems &&
                  section.footerItems.length > 0 &&
                  renderFooterItems(section.footerItems, sectionIndex)}
              </BCBox>
            </React.Fragment>
          );
        })
      ) : (
        <>
          {groupedItems.map((group, groupIndex) => (
            <React.Fragment key={`group-${groupIndex}`}>
              {groupIndex > 0 && showGroupDividers && <BCDivider sx={{ my: 2 }} />}
              <BCBox sx={{ ...(groupIndex > 0 && !showGroupDividers && { mt: 2 }) }}>
                {renderItemsGroup(group, groupIndex)}
              </BCBox>
            </React.Fragment>
          ))}
          {footerItems && footerItems.length > 0 && renderFooterItems(footerItems)}
        </>
      )}
    </BCBasicCard>
  );
};
