import React from "react";
import Head from "next/head";
import Hero from "../app/components/Hero";

export default function Home() {
	return (
		<>
			<Head>
				<title>hack&inspire — creative motivation</title>
				<meta name="description" content="hack&inspire — a single page to motivate designers, builders and thinkers. Fast, creative and inspiring." />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>

			<main>
				<Hero />

				<section className="info">
					<div className="container">
						<h2>Motivation & Psychology</h2>
						<p>
							Motivation follows action — starting small creates momentum. Use micro-habits to reduce friction and let consistency
							build competence. Creativity thrives when curiosity and constraints meet: design constraints guide exploration.
						</p>

						<h3>Design Philosophy</h3>
						<ul>
							<li>Clarity first: remove friction and noise.</li>
							<li>Delight in details: micro-interactions make tools feel alive.</li>
							<li>Speed matters: responsive interfaces keep motivation high.</li>
						</ul>

						<h3>Psychological Tips</h3>
						<ul>
							<li>Chunk tasks; celebrate each small win.</li>
							<li>Limit choices to reduce decision fatigue.</li>
							<li>Pair accountability with compassion — harsh self-judgement undermines progress.</li>
						</ul>
					</div>
				</section>

				<footer className="footer">
					<div className="container">Made with curiosity — hack&amp;inspire</div>
				</footer>

				<style jsx>{`
					main { font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial; color:#dbeafe; background: transparent; }
					.info { padding: 48px 20px; background: linear-gradient(180deg, rgba(6,10,25,0.6), transparent); }
					.container { max-width: 920px; margin: 0 auto; }
					h2 { margin: 0 0 8px; color:#e6eef8; font-size:22px; }
					h3 { margin-top:18px; color:#cfe6ff; }
					p, li { color:#bcd4f5; line-height:1.6; }
					ul { margin:8px 0 0 18px; }
					.footer { padding: 18px 0; text-align:center; color:#9fb6e6; font-size:13px; }
				`}</style>
			</main>
		</>
	);
}
