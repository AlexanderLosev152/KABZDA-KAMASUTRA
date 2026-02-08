import {Post} from '../Post/Post';
import {Posts} from '../Posts/Posts';

import styles from './style.module.scss';

export const Content = ({img, alt, posts}) => {
    return (
        <div className={styles.content}>
            <div className={styles.image}>
                <img src={img} alt={alt}/>
            </div>
            <Posts>
                {posts.map((post) => (
                    <Post
                        key={post.id}
                        src={post.img}
                        alt={alt}
                        message={post.text}
                        like={post.like}
                    />
                ))}
            </Posts>
        </div>
    );
};
