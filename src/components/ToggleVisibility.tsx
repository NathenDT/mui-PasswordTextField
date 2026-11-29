import { Dispatch, MouseEvent, ReactNode, SetStateAction } from 'react'
import { IconButton, IconButtonProps } from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'

export interface ToggleVisibilityProps {
  /** Whether the password is currently shown as plain text. */
  visible: boolean
  /** Updates whether the password is shown. */
  setVisible: Dispatch<SetStateAction<boolean>>
  /** Props forwarded to the visibility toggle button. */
  iconButtonProps?: IconButtonProps
  /** Content rendered immediately before the visibility toggle. */
  withToggleVisibility?: ReactNode
}

/**
 * Button that switches a password field between hidden and visible text.
 */
export default function ToggleVisibility({
  visible,
  setVisible,
  iconButtonProps,
  withToggleVisibility,
}: ToggleVisibilityProps) {
  const handleToggleVisibilityClick = () => setVisible(!visible)

  const handleToggleVisibilityMouseDown = (
    event: MouseEvent<HTMLButtonElement>
  ) => event.preventDefault()

  return (
    <>
      {withToggleVisibility}

      <IconButton
        aria-label="toggle password visibility"
        onClick={handleToggleVisibilityClick}
        onMouseDown={handleToggleVisibilityMouseDown}
        edge="end"
        {...iconButtonProps}
      >
        {visible ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </>
  )
}
