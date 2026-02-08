import styles from './style.module.scss';

export const Posts = ({ children }) => {
	return <ul className={styles.posts}>{children}</ul>;
};
