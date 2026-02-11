import { Dialogs } from './Pages/Dialogs/Dialogs';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { NavBar } from './components/NavBar/NavBar';

import { Route, Routes } from 'react-router';
import { Profile } from './Pages/Profile/Profile.jsx';
import { News } from './Pages/News/News.jsx';
import { Musik } from './Pages/Musik/Musik.jsx';
import { Setting } from './Pages/Setting/Setting.jsx';

import LOGO from '/public/vite.svg';

import './App.scss';

export const App = () => {
	const title = 'KABZDA SOCIAL';

	return (
		<div className='app container'>
			<Header logo={LOGO} alt={title} title={title} />
			<main className='main'>
				<NavBar />
				<div className='wrapper'>
					<Routes>
						<Route path='/profile' element={<Profile />}></Route>
						<Route path='/dialogs' element={<Dialogs />}></Route>
						<Route path='/news' element={<News />}></Route>
						<Route path='/musik' element={<Musik />}></Route>
						<Route path='/setting' element={<Setting />}></Route>
					</Routes>
				</div>
			</main>
			<Footer />
		</div>
	);
};

// lesson26
