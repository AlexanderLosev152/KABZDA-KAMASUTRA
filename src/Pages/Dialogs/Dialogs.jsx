import styles from './style.module.scss';

export const Dialogs = () => {
	return (<div className={styles.dialogs}>
		<ul className={styles.users}>
			<li>Дима</li>
			<li>Андрей</li>
			<li>Света</li>
			<li>Саша</li>
			<li>Виктор</li>
			<li>Валера</li>
		</ul>

		<ul className={styles.messages}>
			<li>Сообщение</li>
		</ul>
	</div>);
};
