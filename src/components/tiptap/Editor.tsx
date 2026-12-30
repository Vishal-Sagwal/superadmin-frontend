import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Color, TextStyle } from "@tiptap/extension-text-style";
import { MenuBar } from "./MenuBar";

const extensions = [StarterKit, TextStyle, Color];

interface EditorProps {
  content: string;
  setContent: (content: string) => void;
}

export const Editor = ({ content, setContent }: EditorProps) => {
  const editor = useEditor({
    extensions,
    content,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
    // autofocus: true,
  });
  return (
    <div className="mx-auto p-2 max-w-3xl border border-gray-200 rounded-lg">
      <MenuBar editor={editor} />
      <EditorContent
        editor={editor}
        className="tiptap mt-3 mb-2 mx-2 border border-gray-300 rounded-xs"
      />
    </div>
  );
};
