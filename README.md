# mui-passwordtextfield

A password field built on the MUI Text Field. It adds a button that shows or hides the value.

Requires React 17, 18, or 19 and Material UI 9.

## Installation

```bash
npm install mui-passwordtextfield @mui/material @mui/icons-material @emotion/react @emotion/styled
```

`react` and `react-dom` must already be installed. Those packages, plus Material UI and Emotion, are peer dependencies so the field uses the same copies as the rest of the app.

## Usage

```jsx
import PasswordTextField from 'mui-passwordtextfield'

const App = () => {
  return (
    <PasswordTextField
      label="Password"
      withToggleVisibility={<span>hint</span>}
      slotProps={{
        input: {
          endAdornment: <span>units</span>,
        },
      }}
    />
  )
}

export default App
```

The component sets the input type to `password` or `text`. Other [Text Field](https://mui.com/material-ui/api/text-field/) props are passed through. Content passed as `slotProps.input.endAdornment` stays in the field and is rendered before the visibility button.

## API

### PasswordTextField

| Name | Type | Description |
| --- | --- | --- |
| iconButtonProps | [IconButton props](https://mui.com/material-ui/api/icon-button/) | Props forwarded to the visibility toggle button. |
| withToggleVisibility | React node | Content rendered immediately before the visibility toggle. |
| slotProps | [Text Field slot props](https://mui.com/material-ui/api/text-field/) | Props for the slots inside the text field, including `input`. |
| …TextField props | Text Field props | Every other Text Field prop except `type`, which this component controls. |

## Upgrading from 1.x

Version 2 targets Material UI 9. `InputProps` was removed from Text Field in that release.

- Move input props from `InputProps` to `slotProps.input`.
- Move `InputProps.withToggleVisibility` to the `withToggleVisibility` prop.

## Development

```bash
yarn
yarn test
yarn build
yarn example
```

`yarn example` starts a Vite playground that renders the source component.

## License

MIT
