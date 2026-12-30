import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  SquareCode,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  CornerDownLeft,
  SeparatorHorizontal,
  Pilcrow,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  RemoveFormatting,
  Text,
  // DropletOff,
} from "lucide-react";

export function MenuBar({ editor }: { editor: Editor }) {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isBold: ctx.editor.isActive("bold") ?? false,
        canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
        isItalic: ctx.editor.isActive("italic") ?? false,
        canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
        isStrike: ctx.editor.isActive("strike") ?? false,
        canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
        isCode: ctx.editor.isActive("code") ?? false,
        canCode: ctx.editor.can().chain().toggleCode().run() ?? false,
        canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
        isParagraph: ctx.editor.isActive("paragraph") ?? false,
        isHeading1: ctx.editor.isActive("heading", { level: 1 }) ?? false,
        isHeading2: ctx.editor.isActive("heading", { level: 2 }) ?? false,
        isHeading3: ctx.editor.isActive("heading", { level: 3 }) ?? false,
        isHeading4: ctx.editor.isActive("heading", { level: 4 }) ?? false,
        isHeading5: ctx.editor.isActive("heading", { level: 5 }) ?? false,
        isHeading6: ctx.editor.isActive("heading", { level: 6 }) ?? false,
        isBulletList: ctx.editor.isActive("bulletList") ?? false,
        isOrderedList: ctx.editor.isActive("orderedList") ?? false,
        isCodeBlock: ctx.editor.isActive("codeBlock") ?? false,
        isBlockquote: ctx.editor.isActive("blockquote") ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
        color: ctx.editor.getAttributes("textStyle").color,
      };
    },
  });

  const buttonBase =
    "px-3 py-1.5 m-1 text-sm rounded-md transition-colors transition-transform duration-150 ease-in-out";

  const buttonActive =
    "bg-blue-600 text-white shadow-md transform translate-y-[-1px] border-2 border-blue-600 hover:bg-blue-700 hover:border-blue-700";

  const buttonInactive =
    "border-2 border-gray-200 text-gray-700 bg-gray-100 hover:bg-gray-200";

  return (
    <div className="control-group mx-1">
      <div className="button-group flex flex-wrap items-center">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editorState.canBold}
          className={`${buttonBase} ${editorState.isBold ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Bold size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editorState.canItalic}
          className={`${buttonBase} ${editorState.isItalic ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Italic size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editorState.canStrike}
          className={`${buttonBase} ${editorState.isStrike ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Strikethrough size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          disabled={!editorState.canCode}
          className={`${buttonBase} ${editorState.isCode ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Code size={16} />
        </button>
        <input
          type="color"
          className="w-12 h-9 p-1"
          onInput={(event) =>
            editor.chain().focus().setColor(event.currentTarget.value).run()
          }
          value={editorState.color}
          data-testid="setColor"
        />
        {/*<button
          onClick={() => editor.chain().focus().unsetColor().run()}
          type="button"
          className={`${buttonBase} border-2 border-gray-200`}
        >
          <DropletOff size={16} />
        </button>*/}
        <button
          onClick={() => editor.chain().focus().unsetAllMarks().run()}
          className={`${buttonBase} border-2 border-gray-200`}
          type="button"
        >
          <RemoveFormatting size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().clearNodes().run()}
          className={`${buttonBase} border-2 border-gray-200`}
          type="button"
        >
          <Text size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={`${buttonBase} ${editorState.isParagraph ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Pilcrow size={16} />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          className={`${buttonBase} ${editorState.isHeading1 ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Heading1 size={16} />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={`${buttonBase} ${editorState.isHeading2 ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Heading2 size={16} />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={`${buttonBase} ${editorState.isHeading3 ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Heading3 size={16} />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 4 }).run()
          }
          className={`${buttonBase} ${editorState.isHeading4 ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Heading4 size={16} />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 5 }).run()
          }
          className={`${buttonBase} ${editorState.isHeading5 ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Heading5 size={16} />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 6 }).run()
          }
          className={`${buttonBase} ${editorState.isHeading6 ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Heading6 size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`${buttonBase} ${editorState.isBulletList ? buttonActive : buttonInactive}`}
          type="button"
        >
          <List size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`${buttonBase} ${editorState.isOrderedList ? buttonActive : buttonInactive}`}
          type="button"
        >
          <ListOrdered size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`${buttonBase} ${editorState.isCodeBlock ? buttonActive : buttonInactive}`}
          type="button"
        >
          <SquareCode size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`${buttonBase} ${editorState.isBlockquote ? buttonActive : buttonInactive}`}
          type="button"
        >
          <Quote size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={`${buttonBase} border-2 border-gray-200`}
          type="button"
        >
          <SeparatorHorizontal size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().setHardBreak().run()}
          className={`${buttonBase} border-2 border-gray-200`}
          type="button"
        >
          <CornerDownLeft size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editorState.canUndo}
          className={`${buttonBase} border-2 border-gray-200`}
          type="button"
        >
          <Undo size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editorState.canRedo}
          className={`${buttonBase} border-2 border-gray-200`}
          type="button"
        >
          <Redo size={16} />
        </button>
      </div>
    </div>
  );
}
