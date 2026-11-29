'use client'

import { ReactNode, useState } from 'react'
import { IconButtonProps, TextField, TextFieldProps } from '@mui/material'
import ToggleVisibility from './components/ToggleVisibility'

type InputSlotProps = NonNullable<TextFieldProps['slotProps']>['input']

export interface PasswordTextFieldProps extends Omit<TextFieldProps, 'type'> {
  /** Props forwarded to the visibility toggle button. */
  iconButtonProps?: IconButtonProps
  /**
   * Content rendered immediately before the visibility toggle,
   * inside the input's end adornment.
   */
  withToggleVisibility?: ReactNode
}

/**
 * MUI Text Field that stores a password and lets the user show or hide it.
 *
 * The field owns the input `type`. Pass any other `TextField` prop through,
 * including `slotProps` for the underlying input. A caller `endAdornment` is
 * kept and rendered before the visibility toggle.
 */
export default function PasswordTextField({
  iconButtonProps,
  withToggleVisibility,
  slotProps,
  ...textFieldProps
}: PasswordTextFieldProps) {
  const [visible, setVisible] = useState(false)
  const inputSlotProps = slotProps?.input

  return (
    <TextField
      {...textFieldProps}
      type={visible ? 'text' : 'password'}
      slotProps={{
        ...slotProps,
        input: (ownerState) => {
          const resolved = resolveInputSlotProps(inputSlotProps, ownerState)
          const { endAdornment, ...rest } = resolved

          return {
            ...rest,
            endAdornment: (
              <>
                {endAdornment}
                <ToggleVisibility
                  visible={visible}
                  setVisible={setVisible}
                  iconButtonProps={iconButtonProps}
                  withToggleVisibility={withToggleVisibility}
                />
              </>
            ),
          }
        },
      }}
    />
  )
}

function resolveInputSlotProps(
  inputSlotProps: InputSlotProps,
  ownerState: Parameters<Extract<NonNullable<InputSlotProps>, Function>>[0]
) {
  if (typeof inputSlotProps === 'function') {
    return inputSlotProps(ownerState)
  }

  return inputSlotProps ?? {}
}
