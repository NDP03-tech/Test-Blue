import { Pagination as MuiPagination, Box } from "@mui/material";

interface Props {
  page: number;
  onChange: (page: number) => void;
}

const Pagination = ({ page, onChange }: Props) => (
  <Box display="flex" justifyContent="center" mt={3}>
    <MuiPagination
      count={10}
      page={page}
      onChange={(_, value) => onChange(value)}
      color="primary"
    />
  </Box>
);

export default Pagination;
