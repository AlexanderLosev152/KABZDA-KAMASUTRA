import './App.scss';
import { Content } from './components/Content/Content';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { NavBar } from './components/NavBar/NavBar';

import { posts } from './data/posts';

import LOGO from '/public/vite.svg';
import CONTENT_IMG from '/public/reka.jpg';

export const App = () => {
	const title = 'KABZDA SOCIAL';

	return (
		<div className='app container'>
			<Header logo={LOGO} alt={title} title={title} />
			<main className='main'>
				<NavBar />
				<Content img={CONTENT_IMG} alt={title} posts={posts} />
			</main>
			<Footer />
		</div>
	);
};
