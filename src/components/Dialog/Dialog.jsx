//import styles from './style.module.scss';

import { NavLink } from 'react-router';

export const Dialog = ({ path, name }) => {
	return <NavLink to={path}>{name}</NavLink>;
};
