"use client";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

// Renders a PDF with pdf.js onto canvases, so certificates show on phones too
// (mobile browsers cannot display a PDF inside an <iframe>). Loaded only on the
// client (see the dynamic import in Achievements / Pop_Up) and only once the
// preview scrolls near the viewport.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function PdfPreview({ file, allPages = false, className = "" }) {
  const boxRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pages, setPages] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const resize = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    resize.observe(box);
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          seen.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    seen.observe(box);
    return () => {
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  const placeholder = (
    <div className="flex h-full min-h-[120px] w-full items-center justify-center text-sm text-gray-400">
      Loading certificate…
    </div>
  );

  return (
    <div ref={boxRef} className={className}>
      {visible && width > 0 ? (
        <Document
          file={file}
          onLoadSuccess={({ numPages }) => setPages(numPages)}
          loading={placeholder}
          error={
            <div className="flex h-full min-h-[120px] w-full items-center justify-center text-sm">
              <a href={file} target="_blank" rel="noopener noreferrer" className="underline">
                Open certificate (PDF)
              </a>
            </div>
          }
        >
          {Array.from({ length: allPages ? pages : Math.min(pages, 1) }, (_, i) => (
            <Page
              key={i}
              pageNumber={i + 1}
              width={width}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              loading={placeholder}
              className={i > 0 ? "mt-3" : ""}
            />
          ))}
        </Document>
      ) : (
        placeholder
      )}
    </div>
  );
}
