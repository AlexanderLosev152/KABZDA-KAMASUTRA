import styles from './style.module.scss';

export const Post = ({ src, alt, message, like }) => {
	return (
		<li className={styles.post}>
			<img src={src} alt={alt} />
			<p>{message}</p>
			<span>{like}</span>
		</li>
	);
};
