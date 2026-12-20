"use client";
import type data from "../data.json";

export type Item = (typeof data)[number];
type Props = {
  item: Item;
  saved: boolean;
  onToggle: () => void;
  trending?: boolean;
};

export default function Card({ item, saved, onToggle, trending }: Props) {
  const images = trending ? item.thumbnail.trending! : item.thumbnail.regular;
  const src = (path: string) => path.slice(1);
  const info = (
    <div className={trending ? "absolute bottom-4 left-4" : "mt-2"}>
      <p className="flex items-center gap-2 text-xs text-white/75">
        {item.year}
        <img
          src={`/assets/icon-category–${item.category === "Movie" ? "movie" : "tv"}.svg`}
          alt=""
        />
        {item.category}
        <span>{item.rating}</span>
      </p>
      <h3 className={trending ? "text-xl" : "text-sm md:text-lg"}>
        {item.title}
      </h3>
    </div>
  );

  return (
    <article className={trending ? "w-60 shrink-0 md:w-[29rem]" : ""}>
      <div className="group relative overflow-hidden rounded-lg bg-[#161D2F]">
        <picture>
          <source media="(min-width: 768px)" srcSet={src(images.large)} />
          <img
            src={src(images.small)}
            alt=""
            className={`w-full object-cover ${trending ? "aspect-[47/23]" : "aspect-[41/26]"}`}
          />
        </picture>
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100">
          <button className="flex items-center gap-3 rounded-full bg-white/25 p-2 pr-6">
            <img src="/assets/icon-play.svg" alt="" /> Play
          </button>
        </div>
        <button
          onClick={onToggle}
          aria-label={`${saved ? "Remove bookmark from" : "Bookmark"} ${item.title}`}
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-[#10141E]/60 hover:bg-[#FC4747]"
        >
          <img
            src={`/assets/icon-bookmark-${saved ? "full" : "empty"}.svg`}
            alt=""
          />
        </button>
        {trending && info}
      </div>
      {!trending && info}
    </article>
  );
}
