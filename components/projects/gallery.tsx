"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import { IconButton } from "@/components/ui/controls";
import type { Screenshot } from "@/data/projects";

export function GalleryImage({
  image,
  src,
  mobile,
}: {
  image: Screenshot;
  src: string;
  mobile: boolean;
}) {
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  return (
    <figure>
      <a
        ref={trigger}
        href={src}
        aria-label={`Enlarge ${image.caption}`}
        className={`relative block overflow-hidden rounded-panel border bg-surface hover:border-accent ${mobile ? "aspect-[1/2]" : "aspect-video"}`}
        onClick={(event) => {
          if (
            !dialog.current ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            !dialog.current.showModal
          )
            return;
          event.preventDefault();
          dialog.current.showModal();
        }}
      >
        <Image
          fill
          src={src}
          alt={image.alt}
          sizes={mobile ? "340px" : "(min-width: 768px) 580px, 95vw"}
          className="object-contain"
        />
        <span className="absolute right-3 bottom-3 rounded-control border bg-background p-2">
          <Expand size={18} aria-hidden />
        </span>
      </a>
      <figcaption className="mt-3 text-sm text-muted">
        {image.caption}
      </figcaption>
      <dialog
        ref={dialog}
        aria-label={image.caption}
        className="m-auto w-fit max-w-[96vw] rounded-panel border bg-background p-3 text-foreground backdrop:bg-black/80"
        onClose={() => {
          setZoomed(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="mb-2 flex items-center justify-between gap-2 pl-2">
          <strong className="mr-auto">{image.caption}</strong>
          <IconButton
            icon={zoomed ? ZoomOut : ZoomIn}
            label={zoomed ? "Zoom out" : "Zoom in"}
            onClick={() => setZoomed(!zoomed)}
          />
          <IconButton
            icon={X}
            label="Close image"
            onClick={() => dialog.current?.close()}
          />
        </div>
        <div
          tabIndex={zoomed ? 0 : undefined}
          role="region"
          aria-label="Image viewer"
          className={`overflow-auto max-h-[min(75dvh,900px)] ${mobile ? "w-[min(85vw,40dvh)]" : "w-[min(85vw,1500px)]"}`}
        >
          <Image
            width={image.width}
            height={image.height}
            src={src}
            unoptimized={zoomed}
            sizes={mobile ? "480px" : "90vw"}
            alt={image.alt}
            className={
              zoomed
                ? "h-auto w-[200%] max-w-none"
                : "h-auto max-h-[min(75dvh,900px)] w-full object-contain"
            }
          />
        </div>
      </dialog>
    </figure>
  );
}
