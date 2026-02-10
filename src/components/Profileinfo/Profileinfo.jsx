import styles from './style.module.scss';

export const Profileinfo = ({ src, alt }) => {
	return (
		<div className={styles.profileinfo}>
			<div className={styles.img}>
				<img src={src} alt={alt} />
			</div>
			<div className={styles.descr}>ava + descr</div>
		</div>
	);
};
