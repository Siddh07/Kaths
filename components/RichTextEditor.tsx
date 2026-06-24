'use client'
import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';

export type RichTextEditorHandle = {
  getContent: () => string;
};

const RichTextEditor = forwardRef<RichTextEditorHandle, { initialValue?: string }>(({ initialValue }, ref) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<Quill | null>(null);

  useEffect(() => {
    if (editorRef.current && !quillRef.current) {
      const container = editorRef.current;
      
      // Remove any existing toolbar before initialization
      const existingToolbar = container.parentElement?.querySelector('.ql-toolbar');
      if (existingToolbar) {
        existingToolbar.remove();
      }

      quillRef.current = new Quill(container, {
        theme: 'snow',
        modules: {
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ list: 'ordered' }, { list: 'bullet' }],
            ['link', 'image'],
            ['clean'],
          ],
        },
        placeholder: 'Write something...',
      });

      // Set initial content if provided
      if (initialValue) {
        quillRef.current.root.innerHTML = initialValue;
      }

      // Prevent form submission when pressing Enter inside the editor
      quillRef.current.root.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          // Allow Enter key in editor without submitting form
          e.stopPropagation();
        }
      });
    }

    return () => {
      if (quillRef.current) {
        // Cleanup
        quillRef.current = null;
      }
    };
  }, [initialValue]);

  useImperativeHandle(ref, () => ({
    getContent: () => {
      if (quillRef.current) {
        const html = quillRef.current.root.innerHTML;
        // Return empty string if only contains empty paragraph
        if (html === '<p><br></p>' || html === '<p></p>') {
          return '';
        }
        return html;
      }
      return '';
    },
  }));

  return (
    <div className="quill-wrapper">
      <div ref={editorRef} style={{ height: '300px', background: 'white' }} />
    </div>
  );
});

RichTextEditor.displayName = 'RichTextEditor';
export default RichTextEditor;