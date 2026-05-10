import {
  AppBar,
  Toolbar,
  Typography,
  useTheme,
  Box,
  InputAdornment,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import {
  page_changed,
  search_changed,
  selectSearchQuery,
} from "../../../store/filmsSlice.ts";
import { useDispatch, useSelector } from "react-redux";
import useDebounce from "../../../Hooks/useDebounce.ts";
import type { AppDispatch } from "../../../store/store.ts";

const Header = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const searchQuery = useSelector(selectSearchQuery);

  const [localValue, setLocalValue] = useState(searchQuery);
  const debouncedValue = useDebounce(localValue, 300);

  useEffect(() => {
    dispatch(page_changed(1));
    dispatch(search_changed(debouncedValue.trim()));
  }, [debouncedValue, dispatch]);

  useEffect(() => {
    setLocalValue(searchQuery);
  }, [searchQuery]);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      className="animate-fade"
      sx={{
        background:
          "linear-gradient(135deg, rgba(10,20,35,0.88), rgba(8,14,28,0.72))",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 18px 40px rgba(0, 0, 0, 0.24)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          py: 1.2,
          flexWrap: { xs: "wrap", md: "nowrap" },
        }}
      >
        <Box
          className="animate-left"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            minWidth: 0,
            flex: { xs: "1 1 100%", md: "0 0 auto" },
          }}
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="logoGrad"
                x1="0"
                y1="0"
                x2="44"
                y2="44"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#ff6b2c" />
                <stop offset="100%" stopColor="#5ba4cf" />
              </linearGradient>
            </defs>
            {/* Фон — скруглённый квадрат */}
            <rect width="44" height="44" rx="14" fill="url(#logoGrad)" />
            {/* Внешнее кольцо плёнки */}
            <circle
              cx="22"
              cy="22"
              r="11"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="2"
              fill="none"
            />
            {/* Центральный круг катушки */}
            <circle cx="22" cy="22" r="4" fill="rgba(255,255,255,0.92)" />
            {/* Перфорации по краям */}
            <circle cx="22" cy="8" r="2.5" fill="rgba(255,255,255,0.7)" />
            <circle cx="22" cy="36" r="2.5" fill="rgba(255,255,255,0.7)" />
            <circle cx="8" cy="22" r="2.5" fill="rgba(255,255,255,0.7)" />
            <circle cx="36" cy="22" r="2.5" fill="rgba(255,255,255,0.7)" />
          </svg>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h5"
              sx={{ color: theme.palette.primary.main, lineHeight: 1 }}
            >
              Кинопоиск
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 13, mt: 0.3 }}>
              Каталог фильмов с быстрым поиском и детальными карточками
            </Typography>
          </Box>
        </Box>

        <Box
          className="animate-rise"
          sx={{
            display: "flex",
            gap: 1.5,
            alignItems: "center",
            flex: 1,
            justifyContent: "flex-end",
            width: "100%",
          }}
        >
          <TextField
            placeholder="Название фильма или ключевое слово"
            size="small"
            value={localValue}
            onChange={(e) => {
              setLocalValue(e.target.value);
            }}
            sx={{
              width: "100%",
              maxWidth: 520,
              "& .MuiOutlinedInput-root": {
                borderRadius: 99,
                background: "rgba(255,255,255,0.04)",
                transition: "transform 180ms ease, box-shadow 180ms ease",
                "&:hover": {
                  transform: "translateY(-1px)",
                },
                "&.Mui-focused": {
                  boxShadow: "0 0 0 4px rgba(255,107,44,0.12)",
                },
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
