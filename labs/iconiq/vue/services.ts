import { createApp, h, ref } from "vue";
import StreamingText from "./groups/chat/StreamingText.vue";
import FileUpload from "./groups/workflow/FileUpload.vue";
import { complete, connect, upload } from "../services/client";
import "./style.css";

createApp(FileUpload, { onUpload: upload, onUploadComplete: complete }).mount("main");
const text = ref("");
createApp(() => h(StreamingText, { live: true, text: text.value })).mount("section");
connect((value) => (text.value = value));
