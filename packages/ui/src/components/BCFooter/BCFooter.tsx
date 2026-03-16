import React from "react";
import { Box, Button, Typography, Stack, Divider } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

import { BCA11yIconLink as Link } from "../BCA11yIconLink/BCA11yIconLink";
import { BCFooterProps, BCFooterSection } from "./types/BCFooterProps";

const BCFooterColumn: React.FC<BCFooterSection> = (props) => {
  const { title, footerLinks, onLinkClick } = props;
  const titleId = `GlobalFooter_${title}`;

  return (
    <Box sx={{ width: { xs: "100%", md: 240, lg: 160 }, mr: 3, mb: 3 }}>
      <Typography id={titleId} variant="h6" component="p">
        {title}
      </Typography>
      {footerLinks.length > 0 && (
        <Stack sx={{ gap: 1, mt: { xs: 2, md: 3 } }} aria-labelledby={titleId}>
          {footerLinks.map((link) => {
            if (link.url) {
              return (
                <Link
                  href={link.url}
                  target={link.target}
                  onClick={() => onLinkClick?.(link)}
                  data-testid={`${link.title}-footer-links`}
                  endIcon={
                    link.target === "_blank" && (
                      <OpenInNewIcon
                        sx={{ "&.MuiSvgIcon-root": { height: "12px", width: "12px" } }}
                      />
                    )
                  }
                  key={link.title}
                  iconTitle="Opens in new window"
                  displayIconInline
                >
                  {link.title}
                </Link>
              );
            }
            return (
              <Typography
                variant="body2"
                data-testid={`${link.title}-footer-links`}
                key={link.title}
              >
                {link.title}
              </Typography>
            );
          })}
        </Stack>
      )}
    </Box>
  );
};

const BCFooterButton: React.FC<{ scrollTopText: string }> = (props) => {
  const { scrollTopText } = props;
  return (
    <Button
      href="#main"
      startIcon={<ArrowUpwardIcon />}
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "auto" });
      }}
      sx={{ width: "fit-content", whiteSpace: "nowrap" }}
    >
      {scrollTopText}
      <Box component="span" sx={visuallyHidden}>
        of Page
      </Box>
    </Button>
  );
};

const FOOTER_SCROLL_TOP_TEXT = "To Top";

export const BCFooter: React.FC<BCFooterProps> = ({ footerMain, footerSections, onLinkClick }) => {
  const showFooterSections = footerSections && footerSections.length > 0;
  const showFooterMainLinks = footerMain && footerMain.disclosureLinks?.length > 0;

  return (
    <Box
      component="footer"
      aria-label="Page"
      sx={{ borderTop: 2, borderTopColor: "grey.200", borderTopStyle: "solid", mt: 4, p: 4 }}
    >
      {showFooterSections && (
        <>
          <Box sx={{ maxWidth: 1230, m: "auto", display: "flex", justifyContent: "space-between" }}>
            <Box display="flex" flexWrap="wrap" component="nav" aria-label="Global Footer">
              {footerSections.map((section) => (
                <BCFooterColumn key={section.title} onLinkClick={onLinkClick} {...section} />
              ))}
            </Box>
            <BCFooterButton scrollTopText={footerMain?.scrollTopText ?? FOOTER_SCROLL_TOP_TEXT} />
          </Box>
          <Divider aria-hidden sx={{ borderColor: "grey.200" }} />
        </>
      )}
      <Box
        display="flex"
        sx={{
          maxWidth: 1230,
          mx: "auto",
          my: showFooterSections ? 3 : 0,
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {footerMain?.disclosure && (
            <Typography variant="body2" mr={1}>
              {footerMain.disclosure}
            </Typography>
          )}

          {showFooterMainLinks && (
            <Stack
              aria-label="Footer Disclosure"
              sx={{ gap: 1, flexDirection: "row", flexWrap: "wrap" }}
              divider={<Divider flexItem orientation="vertical" sx={{ borderColor: "grey.200" }} />}
            >
              {footerMain.disclosureLinks?.map((link) => {
                if (link.url) {
                  return (
                    <Link
                      href={link.url}
                      target={link.target}
                      onClick={() => onLinkClick?.(link)}
                      endIcon={
                        link.target === "_blank" && (
                          <OpenInNewIcon
                            sx={{ "&.MuiSvgIcon-root": { height: "12px", width: "12px" } }}
                          />
                        )
                      }
                      iconTitle="Opens in new window"
                      displayIconInline
                      key={link.title}
                    >
                      {link.title}
                    </Link>
                  );
                }
                return (
                  <Typography variant="body2" key={link.title}>
                    {link.title}
                  </Typography>
                );
              })}
            </Stack>
          )}
        </Box>
        {!showFooterSections && (
          <BCFooterButton scrollTopText={footerMain?.scrollTopText ?? FOOTER_SCROLL_TOP_TEXT} />
        )}
      </Box>
    </Box>
  );
};

BCFooter.displayName = "BCFooter";
