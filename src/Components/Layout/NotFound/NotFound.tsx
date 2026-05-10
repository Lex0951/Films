import {Box, Button, Typography} from "@mui/material";
import {Link} from "react-router-dom";
import MovieFilterRoundedIcon from "@mui/icons-material/MovieFilterRounded";

const NotFound = () => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 3,
                px: 2,
                background: '#07111f',
                backgroundImage: `
                    radial-gradient(circle at top left, rgba(255,107,44,0.14), transparent 30%),
                    radial-gradient(circle at 80% 20%, rgba(138,212,255,0.12), transparent 28%)
                `,
            }}
        >
            <Box
                className="animate-surface"
                sx={{
                    textAlign: 'center',
                    p: {xs: 4, md: 6},
                    borderRadius: 6,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'linear-gradient(180deg, rgba(13, 25, 42, 0.92), rgba(8, 16, 30, 0.88))',
                    boxShadow: '0 32px 64px rgba(0,0,0,0.28)',
                    maxWidth: 480,
                    width: '100%',
                }}
            >
                <MovieFilterRoundedIcon
                    sx={{
                        fontSize: 72,
                        color: 'rgba(255,107,44,0.7)',
                        mb: 2,
                        filter: 'drop-shadow(0 8px 20px rgba(255,107,44,0.3))',
                    }}
                />
                <Typography
                    variant="h4"
                    sx={{
                        fontSize: {xs: 28, md: 36},
                        fontWeight: 800,
                        mb: 1,
                        background: 'linear-gradient(135deg, #fff 30%, rgba(226,234,250,0.6))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    404 — Страница не найдена
                </Typography>
                <Typography
                    color="text.secondary"
                    sx={{lineHeight: 1.7, mb: 4, fontSize: 15}}
                >
                    Кажется, такой страницы не существует. Возможно, ссылка устарела или была удалена.
                </Typography>
                <Button
                    component={Link}
                    to="/"
                    variant="contained"
                    size="large"
                    sx={{
                        borderRadius: '12px',
                        px: 4,
                        background: 'linear-gradient(135deg, #ff6b2c, #ff8c52)',
                        boxShadow: '0 8px 24px rgba(255,107,44,0.35)',
                        fontWeight: 800,
                        '&:hover': {
                            background: 'linear-gradient(135deg, #e55a1e, #ff7a40)',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 12px 28px rgba(255,107,44,0.4)',
                        },
                        transition: 'all 220ms ease',
                    }}
                >
                    Вернуться в каталог
                </Button>
            </Box>
        </Box>
    );
};

export default NotFound;
