import { Box } from "@mui/material";
import Pagination from "@mui/material/Pagination";
import type { MoviesResponse } from "../../../Types/Types.ts";
import { useDispatch } from "react-redux";
import { page_changed } from "../../../store/filmsSlice.ts";
import type { AppDispatch } from "../../../store/store.ts";

const FilmsPagination = ({
  data,
  page,
}: {
  data: MoviesResponse;
  page: number;
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const totalPages = Math.min(data.total_pages, 500);

  if (totalPages <= 1) return null;

  const handlePageChange = (_: React.ChangeEvent<unknown>, newPage: number) => {
    dispatch(page_changed(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      className="animate-rise"
      sx={{
        display: "flex",
        justifyContent: "center",
        marginY: 4,
        px: 1,
        animationDelay: "180ms",
      }}
    >
      <Pagination
        size="large"
        count={totalPages}
        color="primary"
        page={page}
        variant="outlined"
        shape="rounded"
        siblingCount={1}
        boundaryCount={1}
        sx={{
          "& .MuiPaginationItem-root": {
            borderColor: "rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.03)",
            transition:
              "background 180ms ease, border-color 180ms ease, transform 180ms ease",
            "&:hover": {
              background: "rgba(255,107,44,0.1)",
              borderColor: "rgba(255,107,44,0.3)",
              transform: "translateY(-1px)",
            },
            "&.Mui-selected": {
              background: "rgba(255,107,44,0.18)",
              borderColor: "rgba(255,107,44,0.45)",
              fontWeight: 800,
            },
          },
        }}
        onChange={handlePageChange}
      />
    </Box>
  );
};

export default FilmsPagination;
