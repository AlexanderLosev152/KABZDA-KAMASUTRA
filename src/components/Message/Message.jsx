//import styles from './style.module.scss';

import { NavLink } from 'react-router';

export const Message = ({ message }) => {
	return (
		<li>
			<NavLink>{message}</NavLink>
		</li>
	);
};
