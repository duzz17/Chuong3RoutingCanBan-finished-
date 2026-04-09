export default function HomePage() {
  const shouldThrow = Math.random() < 0.5;
  console.log(shouldThrow);
  if (shouldThrow) {
    throw Error("shjagdjgs");
  }
  return <h1>Home Page</h1>;
}
