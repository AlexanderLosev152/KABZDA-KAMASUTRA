import { Dialog } from '../../components/Dialog/Dialog';
import { Message } from '../../components/Message/Message';

import { dialogs } from '../../data/dialogs';
import { messages } from '../../data/messages';

import styles from './style.module.scss';

export const Dialogs = () => {
	return (
		<div className={styles.dialogs}>
			<ul className={styles.users}>
				{dialogs.map((dialog, index) => (
					<Dialog key={index} name={dialog.name} />
				))}
			</ul>

			<ul className={styles.messages}>
				{messages.map((message, index) => (
					<Message key={index} message={message.message} />
				))}
			</ul>
		</div>
	); 
};
