"use client";

import { useRef, useState } from "react";
import { person } from "../content";

export default function CvDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false); // the PDF is only fetched once someone asks for it

  const open = () => {
    setOpened(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <button type="button" onClick={open} className="button button-run">
        View CV
      </button>

      <dialog
        ref={dialogRef}
        aria-label={`CV of ${person.name}`}
        className="cv-dialog bg-panel text-text"
        onClick={(event) => {
          // A click on the dialog element itself is a click on the backdrop
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-3 max-[340px]:gap-2 max-[340px]:px-3">
            <h2 className="text-2xl font-bold">CV</h2>
            <div className="flex items-center gap-2">
              <a
                href={person.cv.href}
                download={person.cv.filename}
                className="button button-run max-[340px]:px-3"
              >
                Download
              </a>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="button button-plain max-[340px]:px-3"
              >
                Close
              </button>
            </div>
          </div>

          {opened && (
            <object data={person.cv.href} type="application/pdf" className="min-h-0 w-full flex-1">
              {/* Shown when the browser cannot display PDFs inline (most phones),
                  or when a download manager such as IDM intercepts the file */}
              <div className="grid h-full place-content-center gap-2 p-8 text-center">
                <p className="text-xl font-semibold">This browser can&apos;t preview the PDF.</p>
                <p>
                  <a href={person.cv.href} target="_blank" rel="noopener noreferrer" className="text-link">
                    Open it in a new tab
                  </a>{" "}
                  or use the Download button above.
                </p>
              </div>
            </object>
          )}
        </div>
      </dialog>
    </>
  );
}
