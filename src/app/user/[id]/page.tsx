// ======================================
// sử dụng params
// const UserDetailPage = async ({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) => {
//   const { id } = await params;
//   return (
//     <div>
//       <h1>UserID: {id}</h1>
//     </div>
//   );
// };
// export default UserDetailPage;
//==========================================

import { notFound } from "next/navigation";

// sử dụng props
const UserDetailPage = async (props: PageProps<"/user/[id]">) => {
  const params = await props.params;
  const id = params.id;
  if (id === "999") {
    return notFound();
  }
  return (
    <div>
      <h1>UserID: {id}</h1>
    </div>
  );
};
export default UserDetailPage;
