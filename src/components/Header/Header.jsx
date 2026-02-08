import classNames from 'classnames';

import styles from './style.module.scss';

export const Header = ({ logo, alt, title }) => {
	return (
		<header className={classNames(styles.header, 'bg')}>
			<div className={styles.logo}>
				<img src={logo} alt={alt} />
			</div>
			<h1 className={styles.title}>{title}</h1>
		</header>
	);
};
