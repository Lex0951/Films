import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Link,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import { useDispatch, useSelector } from "react-redux";
import {
  isLogged_changed,
  selectToken,
  token_added,
  userId_changed,
} from "../../../store/authSlice.ts";
import { CookieService } from "../../../Utils/Cookie.ts";
import type { AppDispatch } from "../../../store/store.ts";
import { tmdbRequest, getErrorMessage } from "../../../Utils/tmdb.ts";

interface LoginModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const LoginModal = ({ open, setOpen }: LoginModalProps) => {
  const [tokenInput, setTokenInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const existingToken = useSelector(selectToken);

  const closeModal = () => {
    if (isLoading) return;
    setOpen(false);
    setTokenInput("");
    setError(null);
  };

  const handleSubmit = async () => {
    const effectiveToken = tokenInput.trim() || existingToken;
    if (!effectiveToken) {
      setError("Введите API-токен TMDB");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Валидируем токен и получаем userId одним запросом
      const data = await tmdbRequest<{ id: number }>(
        "/account/account_id",
        effectiveToken,
        { method: "GET" },
      );

      dispatch(token_added(effectiveToken));
      dispatch(userId_changed(data.id));
      dispatch(isLogged_changed(true));
      CookieService.set("token", effectiveToken, 7);
      CookieService.set("userId", `${data.id}`, 7);
      CookieService.set("isLoggedIn", "true", 7);

      closeModal();
    } catch (err) {
      const msg = getErrorMessage(err);
      setError(
        msg.toLowerCase().includes("401") ||
          msg.toLowerCase().includes("unauthorized")
          ? "Неверный токен. Проверьте правильность и попробуйте снова."
          : msg,
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleSubmit();
    }
  };

  const isAlreadyLoggedIn = Boolean(existingToken) && !tokenInput.trim();

  return (
    <Dialog
      open={open}
      onClose={closeModal}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            backgroundColor: "rgba(10, 18, 32, 0.98)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(24px)",
            animation: "surfaceReveal 320ms cubic-bezier(0.22, 1, 0.36, 1)",
            boxShadow: "0 32px 64px rgba(0,0,0,0.4)",
          },
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          pt: 2.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background:
                "linear-gradient(135deg, rgba(255,107,44,0.9), rgba(255,150,80,0.7))",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 8px 20px rgba(255,107,44,0.3)",
            }}
          >
            <KeyRoundedIcon sx={{ fontSize: 18, color: "#fff" }} />
          </Box>
          <DialogTitle sx={{ p: 0, fontSize: 20, fontWeight: 800 }}>
            {isAlreadyLoggedIn ? "Сменить токен" : "Войти через TMDB"}
          </DialogTitle>
        </Box>
        <IconButton onClick={closeModal} disabled={isLoading} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ px: 3, pt: 2, pb: 1 }}>
        <Typography
          color="text.secondary"
          sx={{ fontSize: 14, lineHeight: 1.65, mb: 2.5 }}
        >
          Введите Bearer-токен из настроек аккаунта TMDB.{" "}
          <Link
            href="https://www.themoviedb.org/settings/api"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: "primary.main", fontWeight: 700 }}
          >
            Получить токен →
          </Link>
        </Typography>

        <TextField
          label="API Read Access Token"
          placeholder="eyJhbGciOiJIUzI1NiJ9..."
          value={tokenInput}
          onChange={(e) => {
            setTokenInput(e.target.value);
            if (error) setError(null);
          }}
          onKeyDown={handleKeyDown}
          variant="outlined"
          fullWidth
          multiline
          minRows={2}
          maxRows={4}
          disabled={isLoading}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              fontFamily: "monospace",
              fontSize: 13,
            },
          }}
        />

        {error && (
          <Alert
            severity="error"
            sx={{
              mt: 2,
              borderRadius: "10px",
              background: "rgba(128, 26, 26, 0.22)",
              border: "1px solid rgba(255,100,100,0.2)",
            }}
          >
            {error}
          </Alert>
        )}

        {isAlreadyLoggedIn && (
          <Alert
            severity="info"
            sx={{
              mt: 2,
              borderRadius: "10px",
              background: "rgba(26, 80, 128, 0.18)",
              border: "1px solid rgba(100,160,255,0.2)",
              fontSize: 13,
            }}
          >
            Вы уже авторизованы. Введите новый токен для смены аккаунта.
          </Alert>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, pt: 1.5, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={closeModal}
          disabled={isLoading}
          sx={{ borderRadius: "10px", minWidth: 90 }}
        >
          Отмена
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isLoading || (!tokenInput.trim() && !existingToken)}
          startIcon={
            isLoading ? (
              <CircularProgress size={16} color="inherit" />
            ) : undefined
          }
          sx={{
            borderRadius: "10px",
            minWidth: 130,
            background: "linear-gradient(135deg, #ff6b2c, #ff8c52)",
            boxShadow: "0 8px 24px rgba(255,107,44,0.3)",
            "&:hover": {
              background: "linear-gradient(135deg, #e55a1e, #ff7a40)",
            },
          }}
        >
          {isLoading ? "Проверка..." : "Войти"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LoginModal;
