import {AppBar, Box, Container, Toolbar, Typography} from "@mui/material";
import {useAppDispatch} from "../../../app/hooks.ts";
import {toggleModal} from "../../../features/messages/messageSlice.ts";

const ToolBar = () => {
  const dispatch = useAppDispatch();

  return (
    <Box sx={{flexGrow: 1, marginBottom: 3}}>
      <AppBar position="static">
        <Container>
          <Toolbar>
            <Typography
              variant="h5"
              sx={{
                flexGrow: 1,
                display: {
                  xs: 'none',
                  sm: 'block',
                  textDecoration: 'none',
                  color: 'white',
                }
              }}
            >
              Hotel Book
            </Typography>
              <Box sx={{marginLeft: 'auto'}}>
                <Typography
                  variant="h6"
                  sx={{
                    textDecoration: 'none',
                    color: 'white',
                    padding: '0 10px',
                    '&.active': {color: '#afafaf'},
                    '&:hover': {color: '#afafaf'}

                  }}
                  onClick={() => dispatch(toggleModal())}
                >
                  Leave feedback</Typography>
              </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </Box>
  );
};

export default ToolBar;