// Sidebar Drag — frontend. One content script; its stylesheet stays live while it runs.
import { definePluginApp } from "@get-bb/plugin-sdk/app";
import { mountSidebarDrag } from "./sidebar-drag";
import "./styles.css";

export default definePluginApp((app) => {
  app.contentScripts.register({ id: "sidebar-drag", mount: ({ signal }) => mountSidebarDrag(signal) });
});
