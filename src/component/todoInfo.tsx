"use client";

import { useParams } from "next/navigation";

const TodoInfo = () => {
  const params = useParams();

  return (
    <div>
      <h1>Todo Info Page</h1>
      <h2>Todo id: {params.id}</h2>
    </div>
  );
};

export default TodoInfo;
