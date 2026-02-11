import { Post } from '../../components/Post/Post';
import { Posts } from '../../components/Posts/Posts';
import { Profileinfo } from '../../components/Profileinfo/Profileinfo';

import { posts } from '../../data/posts';

import IMG from '../../../public/reka.jpg';

export const Profile = () => {
	return (
		<div>
			<Profileinfo src={IMG} alt={'img'} />
			<Posts>
				{posts.map((post) => (
					<Post
						key={post.id}
						src={post.img}
						alt={'img'}
						message={post.text}
						like={post.like}
					/>
				))}
			</Posts>
		</div>
	);
};
