const UserPostPage = async (props: PageProps<"/user/[id]/[post]">) => {
  const params = await props.params;
  const id = params.id;
  const post = params.post;
  return (
    <div>
      <h1>UserPostPage</h1>
      <h2>
        UserID: {id} and UserPost:{post}
      </h2>
    </div>
  );
};
export default UserPostPage;
