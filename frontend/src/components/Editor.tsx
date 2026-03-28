import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import {CodeBlockLowlight} from "@tiptap/extension-code-block-lowlight"
import Image from "@tiptap/extension-image"
import { createLowlight } from "lowlight"

const lowlight = createLowlight()

export default function Editor({ value, onChange }: any) {

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      CodeBlockLowlight.configure({
        lowlight
      })
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    }
  })

  return (
    <div className="border rounded p-2">
        
      <EditorContent editor={editor} />
    </div>
  )
}