"use client";

import { useRef } from "react";
import type { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Highlighter,
  Subscript,
  Superscript,
  Code,
  Heading2,
  Heading3,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  ListTodo,
  Quote,
  Code2,
  Minus,
  Link as LinkIcon,
  Image as ImageIcon,
  Undo2,
  Redo2,
  type LucideIcon,
} from "lucide-react";

type ToolbarButton = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
};

function ToolbarBtn({ label, icon: Icon, active, disabled, onClick }: ToolbarButton) {
  return (
    <button
      type="button"
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors disabled:opacity-30 ${
        active ? "bg-maitrii-navy text-white" : "text-maitrii-navy/60 hover:bg-maitrii-navy/10"
      }`}
    >
      <Icon size={15} strokeWidth={2} />
    </button>
  );
}

function ToolbarDivider() {
  return <span className="mx-1 h-5 w-px shrink-0 bg-maitrii-navy/10" />;
}

/** Every free-tier Tiptap mark/node exposed as a button, grouped by kind. */
export default function TiptapToolbar({
  editor,
  onImageUpload,
}: {
  editor: Editor;
  onImageUpload: (file: File) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL", previousUrl || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const marks: ToolbarButton[] = [
    { label: "Bold", icon: Bold, active: editor.isActive("bold"), onClick: () => editor.chain().focus().toggleBold().run() },
    { label: "Italic", icon: Italic, active: editor.isActive("italic"), onClick: () => editor.chain().focus().toggleItalic().run() },
    { label: "Underline", icon: Underline, active: editor.isActive("underline"), onClick: () => editor.chain().focus().toggleUnderline().run() },
    { label: "Strikethrough", icon: Strikethrough, active: editor.isActive("strike"), onClick: () => editor.chain().focus().toggleStrike().run() },
    { label: "Highlight", icon: Highlighter, active: editor.isActive("highlight"), onClick: () => editor.chain().focus().toggleHighlight().run() },
    { label: "Inline code", icon: Code, active: editor.isActive("code"), onClick: () => editor.chain().focus().toggleCode().run() },
    { label: "Subscript", icon: Subscript, active: editor.isActive("subscript"), onClick: () => editor.chain().focus().toggleSubscript().run() },
    { label: "Superscript", icon: Superscript, active: editor.isActive("superscript"), onClick: () => editor.chain().focus().toggleSuperscript().run() },
  ];

  const headings: ToolbarButton[] = [
    { label: "Heading 2", icon: Heading2, active: editor.isActive("heading", { level: 2 }), onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { label: "Heading 3", icon: Heading3, active: editor.isActive("heading", { level: 3 }), onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
  ];

  const align: ToolbarButton[] = [
    { label: "Align left", icon: AlignLeft, active: editor.isActive({ textAlign: "left" }), onClick: () => editor.chain().focus().setTextAlign("left").run() },
    { label: "Align center", icon: AlignCenter, active: editor.isActive({ textAlign: "center" }), onClick: () => editor.chain().focus().setTextAlign("center").run() },
    { label: "Align right", icon: AlignRight, active: editor.isActive({ textAlign: "right" }), onClick: () => editor.chain().focus().setTextAlign("right").run() },
    { label: "Justify", icon: AlignJustify, active: editor.isActive({ textAlign: "justify" }), onClick: () => editor.chain().focus().setTextAlign("justify").run() },
  ];

  const lists: ToolbarButton[] = [
    { label: "Bullet list", icon: List, active: editor.isActive("bulletList"), onClick: () => editor.chain().focus().toggleBulletList().run() },
    { label: "Numbered list", icon: ListOrdered, active: editor.isActive("orderedList"), onClick: () => editor.chain().focus().toggleOrderedList().run() },
    { label: "Task list", icon: ListTodo, active: editor.isActive("taskList"), onClick: () => editor.chain().focus().toggleTaskList().run() },
  ];

  const blocks: ToolbarButton[] = [
    { label: "Quote", icon: Quote, active: editor.isActive("blockquote"), onClick: () => editor.chain().focus().toggleBlockquote().run() },
    { label: "Code block", icon: Code2, active: editor.isActive("codeBlock"), onClick: () => editor.chain().focus().toggleCodeBlock().run() },
    { label: "Horizontal rule", icon: Minus, onClick: () => editor.chain().focus().setHorizontalRule().run() },
  ];

  const insert: ToolbarButton[] = [
    { label: "Link", icon: LinkIcon, active: editor.isActive("link"), onClick: setLink },
  ];

  const history: ToolbarButton[] = [
    { label: "Undo", icon: Undo2, disabled: !editor.can().undo(), onClick: () => editor.chain().focus().undo().run() },
    { label: "Redo", icon: Redo2, disabled: !editor.can().redo(), onClick: () => editor.chain().focus().redo().run() },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-maitrii-navy/10 p-2">
      {history.map((b) => (
        <ToolbarBtn key={b.label} {...b} />
      ))}
      <ToolbarDivider />
      {marks.map((b) => (
        <ToolbarBtn key={b.label} {...b} />
      ))}
      <ToolbarDivider />
      {headings.map((b) => (
        <ToolbarBtn key={b.label} {...b} />
      ))}
      <ToolbarDivider />
      {align.map((b) => (
        <ToolbarBtn key={b.label} {...b} />
      ))}
      <ToolbarDivider />
      {lists.map((b) => (
        <ToolbarBtn key={b.label} {...b} />
      ))}
      <ToolbarDivider />
      {blocks.map((b) => (
        <ToolbarBtn key={b.label} {...b} />
      ))}
      <ToolbarDivider />
      {insert.map((b) => (
        <ToolbarBtn key={b.label} {...b} />
      ))}
      <ToolbarBtn
        label="Insert image"
        icon={ImageIcon}
        onClick={() => fileInputRef.current?.click()}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onImageUpload(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}
