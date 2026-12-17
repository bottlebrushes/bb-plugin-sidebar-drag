# bb-plugin-sidebar-drag

Drag bb's sidebar closed instead of clicking a button.

| | |
|---|---|
| ![The sidebar dims while a release would close it](screenshots/closing.png) | ![The sidebar closed](screenshots/closed.png) |

- Drag the sidebar's edge past its minimum width toward the window edge and let go: the sidebar closes (it dims while a release would close it).
- With the sidebar closed, drag from the window's left edge to open it; the edge follows the pointer.
- The sidebar toggle button is hidden on wide layouts. ⌘\ still toggles. Compact layouts keep the button.

Release: bump `version`, `bb plugin build`, commit (dist/ included), tag `vX.Y.Z`, push with tags.
Installed from `git:https://github.com/bottlebrushes/bb-plugin-sidebar-drag@^0`, `bb plugin update sidebar-drag` picks it up.
