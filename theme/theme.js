'use client'
// import { tajawal } from "@/app/ui/fonts";
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
	//   typography: {
	//     fontFamily: tajawal,
	//   },
	components: {
		MuiDialog: {
			styleOverrides: {
				paper: {
					borderRadius: 5,
					padding: 0,
				},
			},
		},
		MuiDialogTitle: {
			styleOverrides: {
				root: {
					paddingTop: 40,
				},
			},
			defaultProps: {
				fontWeight: 700,
			},
		},
		// MuiTypography: {
		//   styleOverrides: {
		//     fontFamily: "revert-layer",
		//   },
		// },
		MuiButton: {
			defaultProps: {
				disableElevation: true,
			},
			styleOverrides: {
				contained: {
					textTransform: 'capitalize',
				},
				text: {
					textTransform: 'capitalize',
				},
			},
		},
	},

	palette: {
		mode: 'light',
		primary: {
			main: '#000000',
			contrastText: '#fff',
		},

		secondary: {
			main: '#4D4D4D',
			contrastText: '#fff',
		},
	},
})

export default theme
