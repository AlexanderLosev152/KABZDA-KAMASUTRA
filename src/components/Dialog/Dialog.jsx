//import styles from './style.module.scss';

import { NavLink } from 'react-router';

export const Dialog = ({ path, name }) => {
	return (
		<li>
			<NavLink to={path}>{name}</NavLink>
		</li>
	);
};
