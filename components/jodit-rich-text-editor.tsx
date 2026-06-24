"use client";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import { useRef } from "react";

// Dynamically import Jodit Editor to avoid SSR issues
const JoditEditor = dynamic(() => import("jodit-react"), { 
  ssr: false,
});

export default function JoditRichTextEditor({ content, setContent }: { content: string; setContent: (content: string) => void }) {
  const editor = useRef(null);

  const { theme } = useTheme();

  // Jodit configuration
  const config = {
    readonly: false,
    height: 500,
    toolbarAdaptive: false,
    enableDragAndDropFileToEditor: true,
    buttons: ["source", "|", "bold", "strikethrough", "underline", "italic", "|", "ul", "ol", "|", "outdent", "indent", "|", "font", "fontsize", "brush", "paragraph", "|", "image", "video", "table", "link", "|", "align", "undo", "redo", "|", "hr", "eraser", "copyformat", "|", "symbol", "fullsize", "print", "about"],
    uploader: {
      insertImageAsBase64URI: true,
    },
    removeButtons: ["file"],
    showXPathInStatusbar: false,
    showCharsCounter: false,
    showWordsCounter: false,
    toolbarSticky: true,
    toolbarStickyOffset: 0,
    askBeforePasteHTML: false,
    askBeforePasteFromWord: false,
    defaultActionOnPaste: "insert_clear_html",
    maxHeight: 800,
    minHeight: 300,
    theme: theme === "dark" ? "dark" : "light",
  };

  return (
    <div>
      <JoditEditor
        ref={editor}
        value={content}
        config={config as any}
        onBlur={(newContent) => setContent(newContent)}
        onChange={(newContent) => {}}
        tabIndex={1}
        key={theme}
      />
    </div>
  );
}