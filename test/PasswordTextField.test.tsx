import { ComponentProps } from 'react'
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import userEvent from '@testing-library/user-event'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import PasswordTextField from '../src'

const theme = createTheme()

function renderField(
  props: ComponentProps<typeof PasswordTextField> = {}
) {
  return render(
    <ThemeProvider theme={theme}>
      <PasswordTextField label="Password" {...props} />
    </ThemeProvider>
  )
}

describe('PasswordTextField', () => {
  it('renders a hidden password field', () => {
    renderField()

    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'type',
      'password'
    )
  })

  it('shows and hides the password when the toggle is clicked', async () => {
    const user = userEvent.setup()
    renderField()

    const input = screen.getByLabelText('Password')
    const toggle = screen.getByRole('button', {
      name: 'toggle password visibility',
    })

    await user.click(toggle)
    expect(input).toHaveAttribute('type', 'text')

    await user.click(toggle)
    expect(input).toHaveAttribute('type', 'password')
  })

  it('renders extra adornment content around the toggle', () => {
    renderField({
      withToggleVisibility: <span>hint</span>,
      slotProps: {
        input: {
          endAdornment: <span>units</span>,
        },
      },
    })

    const toggle = screen.getByRole('button', {
      name: 'toggle password visibility',
    })
    const adornment = toggle.parentElement

    expect(adornment).toHaveTextContent('units')
    expect(adornment).toHaveTextContent('hint')
    expect(adornment?.textContent?.indexOf('units')).toBeLessThan(
      adornment?.textContent?.indexOf('hint') ?? -1
    )
  })

  it('forwards icon button props to the toggle', () => {
    renderField({
      iconButtonProps: { 'aria-label': 'show password', size: 'small' },
    })

    expect(
      screen.getByRole('button', { name: 'show password' })
    ).toBeInTheDocument()
  })
})
