import { mount } from "svelte";
import StreamingText from "./groups/chat/StreamingText.svelte";
import FileUpload from "./groups/workflow/FileUpload.svelte";
import { complete, connect, upload } from "../services/client";
import "./style.css";

mount(FileUpload, {
	target: document.querySelector("main")!,
	props: { onUpload: upload, onUploadComplete: complete },
});
const props = $state({ live: true, text: "" });
mount(StreamingText, { target: document.querySelector("section")!, props });
connect((value) => (props.text = value));
