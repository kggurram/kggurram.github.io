import Link from "next/link";
// import { FaGithub, FaLinkedin, FaFileAlt, FaXTwitter } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { FaSpotify } from "react-icons/fa";
import { BsAppleMusic, BsYoutube } from "react-icons/bs";
import Image from "next/image";

export const metadata = {
  title: "Kaye",
  description: "",
  robots: {
    index: false,
    follow: false,
  },
};

const links = [
  {
    name: "Told You So",
    href: "https://music.apple.com/us/album/told-you-so-single/1873498680?uo=4&app=music&at=1001lry3&ct=dashboard",
    description: "Apple Music",
    icon: <ArrowOutwardIcon className="text-lg" />,
    platform: (
      <BsAppleMusic className="my-auto shrink-0 text-4xl text-rose-400 transition group-hover:text-white" />
    ),
    border:
      "group flex block rounded-2xl border border-blue-300 bg-neutral-950/80 p-5 transition duration-200 hover:border-neutral-600 hover:bg-neutral-900",
    cover: "https://i.scdn.co/image/ab67616d0000b273412208b6780c7b8d6f98a5df",
  },
  {
    name: "Told You So",
    href: "https://open.spotify.com/album/5NfAEDbTBhFMoL0vvW3EiN",
    description: "Spotify",
    icon: <ArrowOutwardIcon className="text-lg" />,
    platform: (
      <FaSpotify className="my-auto shrink-0 text-4xl text-green-500 transition group-hover:text-white" />
    ),
    border:
      "group flex block rounded-2xl border border-blue-300 bg-neutral-950/80 p-5 transition duration-200 hover:border-neutral-600 hover:bg-neutral-900",
    cover: "https://i.scdn.co/image/ab67616d0000b273412208b6780c7b8d6f98a5df",
  },
  {
    name: "Told You So",
    href: "https://music.youtube.com/watch?v=I2HOjce-BQ8&si=_lVzFsrkLeWkANtc",
    description: "YouTube",
    icon: <ArrowOutwardIcon className="text-lg" />,
    platform: (
      <BsYoutube className="my-auto shrink-0 text-4xl text-red-500 transition group-hover:text-white" />
    ),
    border:
      "group flex block rounded-2xl border border-blue-300 bg-neutral-950/80 p-5 transition duration-200 hover:border-neutral-600 hover:bg-neutral-900",
    cover: "https://i.scdn.co/image/ab67616d0000b273412208b6780c7b8d6f98a5df",
  },
  {
    name: "Kaye",
    href: "https://music.apple.com/ca/artist/kaye/1873203441",
    description: "Apple Music",
    icon: <ArrowOutwardIcon className="text-lg" />,
    platform: (
      <BsAppleMusic className="my-auto shrink-0 text-4xl text-rose-400 transition group-hover:text-white" />
    ),
    border:
      "group flex block rounded-2xl border border-grey-800 bg-neutral-950/80 p-5 transition duration-200 hover:border-neutral-600 hover:bg-neutral-900",
    cover: "https://i.scdn.co/image/ab6761610000939b687c139ea2d59d609904e78a",
  },
  {
    name: "Kaye",
    href: "https://open.spotify.com/artist/6JX0hQzUTsr3D54Yw8MqwR?si=snQ_NyvqQ3y6gdDbESEaEA",
    description: "Spotify",
    icon: <ArrowOutwardIcon className="text-lg" />,
    platform: (
      <FaSpotify className="my-auto shrink-0 text-4xl text-green-500 transition group-hover:text-white" />
    ),
    border:
      "group flex block rounded-2xl border border-grey-800 bg-neutral-950/80 p-5 transition duration-200 hover:border-neutral-600 hover:bg-neutral-900",
    cover: "https://i.scdn.co/image/ab6761610000939b687c139ea2d59d609904e78a",
  },
];

export default function Kaye() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6 py-12 sm:px-8">
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-neutral-500">
            direct links
          </p>

          <h1 className="text-9xl font-semibold tracking-tight sm:text-5xl">
            Kaye
          </h1>

          {/* <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
          </p> */}
        </div>

        <div className="space-y-4">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={link.border}
            >
              <Image
                src={link.cover}
                width={50}
                height={50}
                alt="Cover"
                priority={true}
                className="md:block mr-6 rounded-xl md:w-50 md:h-50 my-auto"
              />
              <div className="flex justify-between gap-4 w-full">
                <div className="flex items-start gap-4">
                  <div>
                    <h2 className="text-lg font-medium text-white">
                      {link.name}
                    </h2>
                    <p className="mt-1 text-sm text-neutral-400">
                      {link.description}
                    </p>
                  </div>
                </div>

                {link.platform}
                {/* <div className="my-auto text-neutral-300">{link.icon}</div> */}
              </div>
            </Link>
          ))}
        </div>

        {/* <div className="mt-10 border-t border-neutral-900 pt-6">
          <p className="text-xs text-neutral-600">Kaye Music</p>
        </div> */}
      </div>
    </main>
  );
}
