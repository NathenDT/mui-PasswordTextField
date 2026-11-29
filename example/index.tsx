import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import PasswordTextField from '../src'

const theme = createTheme()

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PasswordTextField
        label="Password"
        withToggleVisibility={<span>hint</span>}
        slotProps={{
          input: {
            endAdornment: <span>units</span>,
          },
        }}
      />
    </ThemeProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
