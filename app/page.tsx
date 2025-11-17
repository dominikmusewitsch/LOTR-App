import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Welcome to the LOTR-App</h1>
      <Link href="/volumes">Click here to see all volumes!</Link>
    </>
  );
}
