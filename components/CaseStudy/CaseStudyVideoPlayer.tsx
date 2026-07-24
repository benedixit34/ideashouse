import { Dialog } from '@mui/material'

interface VIDEOPLAYERPRops {
	open: boolean
	onClose: () => void
	videoLink: string
}
export default function CaseStudyVideoPlayer({
	open,
	onClose,
	videoLink,
}: VIDEOPLAYERPRops) {
	return (
		<Dialog maxWidth='lg' fullWidth open={open} onClose={onClose}>
			{videoLink && (
				<iframe
					width='100%'
					height='600'
					src={videoLink}
					title='YouTube video player'
					// frameBorder='0'
					allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
					referrerPolicy='strict-origin-when-cross-origin'
					allowFullScreen
				></iframe>
			)}
		</Dialog>
	)
}
