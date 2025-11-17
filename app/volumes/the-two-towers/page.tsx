import Image from "next/image";
import Link from "next/link";

export default function VolumeTwo() {
  return (
    <>
      <Link href="/volumes">← All Volumes</Link>
      <h1>The Two Towers</h1>
      <p>
        The Two Towers is the second volume of J. R. R. Tolkien's epic adventure
        The Lord of the Rings. It is preceded by The Fellowship of the Ring and
        followed by The Return of the King.
      </p>
      <ul>
        <li>
          <p>Book III</p>
          <p>The Treason of Isengard</p>
        </li>
        <li>
          <p>Book IV</p>
          <p>The Ring Goes East</p>
        </li>
      </ul>
      <Image
        src="/images/the-two-towers.png"
        alt="The Two Towers"
        height={230}
        width={140}
      />
      <Link href="/volumes/the-fellowship-of-the-ring">← Previous Volume</Link>
      <Link href="/volumes/the-return-of-the-king">Next Volume →</Link>
    </>
  );
}
