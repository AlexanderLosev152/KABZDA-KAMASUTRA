import styles from './style.module.scss';



export const Content = ({ img, alt }) => {
	return (
		<div className={styles.content}>
			<div className={styles.image}>
				<img src={img} alt={alt} />
			</div>
			content
		</div>
	);
};
