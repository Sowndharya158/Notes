import Quill from "quill";
import { useRef, useEffect } from "react";
import "quill/dist/quill.snow.css";
export default function Notes() {
  const editorRef = useRef(null);
  const quillRef = useRef(null);
  console.log(editorRef.current, quillRef.current);
  useEffect(() => {
    if (editorRef.current && !quillRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: "snow" });
    }
  }, []);

  return <div ref={editorRef} style={{ height: "200px" }} />;
}
