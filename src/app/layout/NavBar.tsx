import { Group } from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  Toolbar,
  Typography,
  Container,
  MenuList,
} from "@mui/material";
import MenuItem from "@mui/material/MenuItem";

type Props = {
  openForm: () => void;
};
export default function NavBar(props: Props) {
  const { openForm } = props;
  const pages = ["Activities", "About", "Contact"];
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{
          backgroundImage:
            "linear-gradient(135deg, #182a73 0%, #218aae 69%, #20a7ac 89%)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box>
              <Toolbar disableGutters sx={{ gap: 2 }}>
                <Group fontSize="large" />
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  Reactivities
                </Typography>
              </Toolbar>
            </Box>
            <Box>
              <MenuList
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 1,
                }}
              >
                {pages.map((page) => (
                  <MenuItem
                    key={page}
                    sx={{
                      fontSize: "1.2rem",
                      textTransform: "uppercase",
                      fontWeight: "bold",
                    }}
                  >
                    {page}
                  </MenuItem>
                ))}
              </MenuList>
            </Box>
            <Button
              size="large"
              variant="contained"
              color="warning"
              onClick={openForm}
            >
              Create Activity
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
}
