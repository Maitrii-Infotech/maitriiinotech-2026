"use client";

import { useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import TiptapToolbar from "./TiptapToolbar";

/** Rich-text body editor for blog posts — uploads images straight to Mongo via /api/admin/blog/upload. */
export default function TiptapEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, autolink: true }),
      Image,
      Placeholder.configure({ placeholder: "Write the post…" }),
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight,
      Subscript,
      Superscript,
      TaskList,
      TaskItem.configure({ nested: true }),
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class: "blog-content blog-editor-body",
      },
    },
  });

  // Sync in an externally-loaded value once (e.g. prefilling the edit form) —
  // not on every `value` change, since that's just an echo of our own onUpdate.
  const hydrated = useRef(false);
  useEffect(() => {
    if (editor && !hydrated.current && value) {
      editor.commands.setContent(value, { emitUpdate: false });
      hydrated.current = true;
    }
  }, [editor, value]);

  const uploadAndInsertImage = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/admin/blog/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (data.ok && editor) {
      editor.chain().focus().setImage({ src: data.url }).run();
    }
  };

  if (!editor) return null;

  return (
    <div className="rounded-lg border-2 border-maitrii-navy/10 bg-bg">
      <TiptapToolbar editor={editor} onImageUpload={uploadAndInsertImage} />
      <EditorContent editor={editor} className="blog-editor-content px-4 py-3" />
    </div>
  );
}
