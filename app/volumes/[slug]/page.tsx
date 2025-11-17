import Link from "next/link";
import Image from "next/image";
import { volumes } from "@/lib/data";

interface Params {
  params: { slug: string };
}

export default async function VolumeDetail({ params }: Params) {
  const { slug } = await params;

  // Finde Index des aktuellen Volumes
  const currentIndex = volumes.findIndex((volume) => volume.slug === slug);

  if (currentIndex === -1) {
    return <p>Volume not found</p>;
  }

  const volume = volumes[currentIndex];
  const prevVolume = volumes[currentIndex - 1] || null;
  const nextVolume = volumes[currentIndex + 1] || null;

  return (
    <>
      <Link href="/volumes">← All Volumes</Link>

      <h1>{volume.title}</h1>
      <p>{volume.description}</p>

      <ul>
        {volume.books.map((book, index) => (
          <li key={index}>
            <p>{book.ordinal}</p>
            <p>{book.title}</p>
          </li>
        ))}
      </ul>

      <Image src={volume.cover} alt={volume.title} height={230} width={140} />

      {prevVolume && (
        <Link href={`/volumes/${prevVolume.slug}`}>← Previous Volume</Link>
      )}
      {nextVolume && (
        <Link href={`/volumes/${nextVolume.slug}`}>Next Volume →</Link>
      )}
    </>
  );
}
