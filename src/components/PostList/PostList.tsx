import Post from "../Post/Post";
import type { PostType } from "../types/PostType";
import avatar from "../../assets/images/Container.png";


const dummyPosts: PostType[] = [
  {
    id: "1",
    username: "Farshad Hosseini",
    handle: "farshad",
    content: "Hello Socially!",
    createdAt: "8 days ago",
    likes: 1,
    comments: 1,
    avatarUrl: avatar,
  },
];

const PostList = () => {
  return (
    <div className="w-xl">
      {dummyPosts.map((p) => (
        <Post key={p.id} post={p} />
      ))}
    </div>
  );
};

export default PostList;
