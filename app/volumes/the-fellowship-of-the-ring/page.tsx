import Link from "next/link";
import Image from "next/image";

export default function VolumeOne() {
  return (
    <>
      <Link href="/volumes">← All Volumes</Link>
      <h1>The Fellowship of the Rings</h1>
      <p>
        The Fellowship of the Ring is the first volume of J. R. R. Tolkien's
        epic adventure The Lord of the Rings. It is followed by The Two Towers
        and The Return of the King.
      </p>
      <ul>
        <li>
          <p>Book I</p>
          <p>The Ring Sets Out</p>
        </li>
        <li>
          <p>Book II</p>
          <p>The Ring Goes South</p>
        </li>
      </ul>
      <Image
        src="/images/the-fellowship-of-the-ring.png"
        alt="The Fellowship of the Rings"
        height={230}
        width={140}
      />
      <Link href="/volumes/the-two-towers">Next Volume →</Link>
    </>
  );
}
