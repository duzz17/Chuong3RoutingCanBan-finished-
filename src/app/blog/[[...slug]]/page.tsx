const BlogInfo = async (props: PageProps<"/blog/[[...slug]]">) => {
  const params = await props.params;

  if (!params.slug) {
    return <div>no blog</div>;
  }

  return (
    <>
      <h1>BlogInfo</h1>
      <h2>{params.slug?.join("/")}</h2>
    </>
  );
};

export default BlogInfo;
