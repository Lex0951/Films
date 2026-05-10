import { Badge, Box, IconButton, Typography } from "@mui/material";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";

interface ToggleButtonProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeFilterCount?: number;
}

const SidebarToggleButton = ({
  open,
  setOpen,
  activeFilterCount = 0,
}: ToggleButtonProps) => {
  return (
    <IconButton
      onClick={() => setOpen(!open)}
      sx={{
        px: 1.25,
        py: 0.95,
        width: "100%",
        justifyContent: "space-between",
        borderRadius: "10px",
        display: "flex",
        gap: 0.8,
        alignItems: "center",
        color: "text.primary",
        background: "rgba(14, 24, 40, 0.92)",
        boxShadow: "0 12px 30px rgba(4, 10, 20, 0.18)",
        border:
          activeFilterCount > 0
            ? "1px solid rgba(255,107,44,0.35)"
            : "1px solid rgba(255,255,255,0.12)",
        transition: "background 180ms ease, border-color 180ms ease",
        "&:hover": {
          background: "rgba(20, 32, 52, 0.96)",
        },
      }}
    >
      <Badge
        badgeContent={activeFilterCount}
        color="primary"
        sx={{
          "& .MuiBadge-badge": {
            fontSize: 10,
            fontWeight: 800,
            minWidth: 18,
            height: 18,
            background: "linear-gradient(135deg, #ff6b2c, #ff8c52)",
            boxShadow: "0 2px 8px rgba(255,107,44,0.4)",
          },
        }}
      >
        <TuneRoundedIcon
          sx={{
            fontSize: 18,
            color: activeFilterCount > 0 ? "primary.main" : "primary.main",
          }}
        />
      </Badge>
      <Typography
        sx={{ fontSize: 12, fontWeight: 800, flex: 1, textAlign: "left" }}
      >
        {open ? "Скрыть фильтры" : "Показать фильтры"}
        {!open && activeFilterCount > 0 && (
          <Box
            component="span"
            sx={{
              ml: 0.8,
              color: "primary.main",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            ({activeFilterCount} активн.)
          </Box>
        )}
      </Typography>
      <ChevronLeftRoundedIcon
        sx={{
          fontSize: 18,
          transform: `rotate(${open ? "-90deg" : "90deg"})`,
          transition: "transform 220ms ease",
          color: "text.secondary",
        }}
      />
    </IconButton>
  );
};

export default SidebarToggleButton;
