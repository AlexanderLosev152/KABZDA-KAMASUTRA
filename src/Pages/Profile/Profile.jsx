import { Post } from '../../components/Post/Post';
import { Posts } from '../../components/Posts/Posts';
import { Profileinfo } from '../../components/Profileinfo/Profileinfo';

import IMG from '../../../public/reka.jpg';

export const Profile = () => {
	return (
		<div>
			<Profileinfo src={IMG} alt={'img'} />
			<Posts>
				<Post src={'img'} alt={'img'} message={'message'} like={1} />
			</Posts>
		</div>
	);
};
