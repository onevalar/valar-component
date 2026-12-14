import { createRoot } from "react-dom/client";
import { StreamingText } from "./groups/chat/StreamingText";
import { FileUpload } from "./groups/workflow/FileUpload";
import { complete, connect, upload } from "../services/client";
import "./style.css";

createRoot(document.querySelector("main")!).render(
	<FileUpload onUpload={upload} onUploadComplete={complete} />
);
const stream = createRoot(document.querySelector("section")!);
connect((text) => stream.render(<StreamingText live text={text} />));
