"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaVk, FaYoutube, FaInstagram, FaDiscord } from "react-icons/fa";
import Container from "./Container";
import Flex from "./Flex";
import styles from "./Navbar.module.css";

const socials = [
  { href: "https://vk.com/firehorn", icon: FaVk, label: "VK" },
  {
    href: "https://www.youtube.com/@firehornleague679",
    icon: FaYoutube,
    label: "YouTube",
  },
  {
    href: "https://www.instagram.com/firehornleague/",
    icon: FaInstagram,
    label: "Instagram",
  },
  {
    href: "https://discord.com/invite/TaNjrHm",
    icon: FaDiscord,
    label: "Discord",
  },
];

type Props = {
  topScrollFull?: boolean;
  topScrollHeight?: number;
};

export default function Navbar({
  topScrollFull = false,
  topScrollHeight = 200,
}: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollHeight = topScrollFull
        ? window.innerHeight * 0.7
        : topScrollHeight;
      setScrolled(window.scrollY > scrollHeight);
    };
    onScroll();
    requestAnimationFrame(() => setReady(true));
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${styles.root} ${scrolled ? styles.scrolled : ""} ${ready ? "" : styles.noTransition}`}
    >
      <Container maxWidth={1900}>
        <Flex justify="space-between" align="flex-start">
          <Link href="/" className={styles.logo}>
            <Image
              src="/logo.svg"
              alt="Fire Horn League"
              width={150}
              height={150}
              priority
              className={`${styles.logoImage} ${scrolled ? styles.logoScrolled : ""} ${ready ? "" : styles.noTransition}`}
            />
          </Link>
          <ul className={styles.socials}>
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={social.label}
                >
                  <social.icon size={26} />
                </a>
              </li>
            ))}
          </ul>
        </Flex>
      </Container>
    </header>
  );
}
