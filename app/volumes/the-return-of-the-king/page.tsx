import Image from "next/image";
import Link from "next/link";

export default function VolumeThree() {
  return (
    <>
      <Link href="/volumes">← All Volumes</Link>
      <h1>The Return of the King</h1>
      <p>
        The Return of the King is the third and final volume of J. R. R.
        Tolkien's epic adventure The Lord of the Rings. It is preceded by The
        Fellowship of the Ring and The Two Towers.
      </p>
      <ul>
        <li>
          <p>Book V</p>
          <p>The War of the Ring</p>
        </li>
        <li>
          <p>Book VI</p>
          <p>The End of the Third Age</p>
        </li>
      </ul>
      <Image
        src="/images/the-return-of-the-king.png"
        alt="The Return of the King"
        height={230}
        width={140}
      />
      <Link href="/volumes/the-two-towers">← Previous Volume</Link>
    </>
  );
}
