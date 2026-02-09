import styles from './style.module.scss';

import {NavLink} from 'react-router';
import classNames from 'classnames';

export const NavBar = () => {
	return <nav className={classNames(styles.nav, 'bg')}>
		<ul className={styles.menu}>
			<li><NavLink className={({isActive}) => isActive && styles.active} to={'/profile'}>Профиль</NavLink></li>
			<li><NavLink className={({isActive}) => isActive && styles.active} to={'/dialogs'}>Сообщения</NavLink></li>
			<li><NavLink className={({isActive}) => isActive && styles.active} to={'/news'}>Новости</NavLink></li>
			<li><NavLink className={({isActive}) => isActive && styles.active} to={'/musik'}>Музыка</NavLink></li>
			<li><NavLink className={({isActive}) => isActive && styles.active} to={'/setting'}>Настройки</NavLink></li>
		</ul>
	</nav>;
};
