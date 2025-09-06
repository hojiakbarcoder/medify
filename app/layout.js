import Header from '@/components/header'
import { ThemeProvider } from '@/components/theme-provider'
import { ClerkProvider } from '@clerk/nextjs'
import { dark } from '@clerk/themes'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

// export const metadata = {
// 	metadataBase: new URL('https://medimeet.com'),
// 	title: 'Doctors Appointment App',
// 	description:'Connect with doctors anytime, anywhere',
// 	authors: [{ name: 'Hojiakbar Habibullayev', url: 'https://medimeet.com' }],
// 	icons: { icon: '/logo-single' },
// 	keywords:
// 		"Hojiakbar Habibullayev, davolash, klinikalar, clinics, stomatologiya",
// 	openGraph: {
// 		title: 'Sammi dasturlashga oid maqolalar',
// 		description:
// 			'Dasturlash haqida yangiliklar, maslahatlar, va dasturlash sohasidagi eng soʻnggi xabarlar. Bizning blogda dasturlashni oʻrganish va rivojlantirish uchun qoʻllanma topishingiz mumkin.',
// 		type: 'website',
// 		url: 'https://test-blog.sammi.ac',
// 		locale: 'en_EN',
// 		images: 'https://media.graphassets.com/kXL006lyRnW46IKTHdHs',
// 		countryName: 'Uzbekistan',
// 		siteName: 'medimeet',
// 		emails: 'hojiakbarhabibullayevvv@gmail.com',
// 	},
// }

export const metadata = {
	title: 'Doctors Appointment App',
	description: 'Connect with doctors anytime, anywhere',
}

export default function RootLayout({ children }) {
	return (
		<ClerkProvider
			appearance={{
				baseTheme: dark,
			}}
		>
			<html lang='uz' suppressHydrationWarning>
				<head>
					<link rel='icon' href='/logo-single.png' sizes='any' />
				</head>
				<body className={`${inter.className}`}>
					<ThemeProvider
						attribute='class'
						defaultTheme='dark'
						enableSystem
						disableTransitionOnChange
					>
						<Header />
						<main className='min-h-screen'>{children}</main>
						<Toaster richColors />

						<footer className='bg-muted/50 py-12'>
							<div className='container mx-auto px-4 text-center text-gray-200'>
								<p>Made by ilonia team</p>
							</div>
						</footer>
					</ThemeProvider>
				</body>
			</html>
		</ClerkProvider>
	)
}
