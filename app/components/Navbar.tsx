"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <StyledDiv>
        <Image src="/LOTRLogo.svg" alt="Logo" width={25} height={25} />
        <Link href="/">Home</Link>
        <Link href="/volumes">Volumes</Link>
      </StyledDiv>
    </nav>
  );
}

const StyledDiv = styled.div`
  display: flex;
  justify-content: space-between;
`;
