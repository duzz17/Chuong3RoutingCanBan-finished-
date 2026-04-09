"use client";
import { useState } from "react";

export default function TodoPage() {
  const [error, setError] = useState<Error | null>(null);
  const handleClick = () => {
    try {
      throw new Error("fdfdfdfd");
    } catch (error) {
      setError(error instanceof Error ? error : new Error(String(error)));
    }
  };
  if (error) {
    return <h1>{error.message}</h1>;
  }
  return (
    <>
      <h1>Todo Page</h1>
      <button onClick={handleClick}>Click Me</button>
    </>
  );
}
