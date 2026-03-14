import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export default function Home() {
	const tools = [
		{
			id: 'homework',
			title: 'Homework Helper',
			description: 'Solve any problem',
			href: '/homework',
		},
		{
			id: 'test-prep',
			title: 'Test Prep',
			description: 'Practice tests',
			href: '/test-prep',
		},
		{
			id: 'concept-explainer',
			title: 'Explainer',
			description: 'Understand topics',
			href: '/concept-explainer',
		},
	]

	return (
		<div className="flex flex-col h-[100dvh] overflow-hidden bg-background">

			<Header />

			<main className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-4 sm:px-6">

				{/* HERO */}
				<div className="text-center mb-6 sm:mb-10">

					<h1 className="text-3xl sm:text-5xl font-semibold mb-2">
						Learn smarter
					</h1>

					<p className="text-sm sm:text-lg text-muted-foreground max-w-xl mx-auto">
						AI powered learning assistant
					</p>

				</div>


				{/* CARDS */}
				<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-10">

					{tools.map(tool => (
						<Link key={tool.id} href={tool.href}>

							<div className="border rounded-lg p-4 sm:p-6 h-full">

								<h2 className="text-base sm:text-xl mb-1">
									{tool.title}
								</h2>

								<p className="text-xs sm:text-sm text-muted-foreground mb-2">
									{tool.description}
								</p>

								<span className="text-sm">
									Start →
								</span>

							</div>

						</Link>
					))}

				</div>


				{/* FEATURES */}
				<div className="hidden sm:grid grid-cols-3 gap-6 text-center">

					<div>
						<h3 className="text-xs uppercase">
							Simple
						</h3>
					</div>

					<div>
						<h3 className="text-xs uppercase">
							Powerful
						</h3>
					</div>

					<div>
						<h3 className="text-xs uppercase">
							Reliable
						</h3>
					</div>

				</div>

			</main>

			<Footer />

		</div>
	)
}