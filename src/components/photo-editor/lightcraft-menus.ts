/**
 * Every item in LightCraft's own menu bar (File, Edit, View, Photo, Window, Help), so Help search
 * finds them the way the Help menu does in macOS apps. LightCraft draws its menus on a canvas
 * inside the engine, so they can't be read from the page; this list was taken from the menus
 * of the bundled engine (public/lightcraft), and `command` ids were checked against it.
 *
 * `command`: runs the item directly from search. Left out for items that open a submenu, act on
 * LightCraft's own library (ShootPortal manages the photos), or would leave ShootPortal.
 * Re-check this list when public/lightcraft is upgraded.
 */

export type LightCraftMenu = "File" | "Edit" | "View" | "Photo" | "Window" | "Help";

export interface LightCraftMenuItem {
  menu: LightCraftMenu;
  label: string;
  shortcut?: string;
  command?: string;
  /** Opens a submenu of choices. */
  submenu?: boolean;
  /** Extra search words. */
  keywords?: string[];
  /** Shown instead of the default "where to find it" text. */
  note?: string;
}

const LIBRARY_NOTE =
  "This acts on LightCraft's own photo library. In ShootPortal, photos come from your project: add them in the Media Library, and use Save to Project or Export to get them out.";

export const LIGHTCRAFT_MENU_ITEMS: LightCraftMenuItem[] = [
  // File
  { menu: "File", label: "Import Photos…", shortcut: "⇧⌘I", note: LIBRARY_NOTE },
  { menu: "File", label: "Import from Folder…", note: LIBRARY_NOTE },
  { menu: "File", label: "Import from Device", submenu: true, note: LIBRARY_NOTE },
  { menu: "File", label: "New Library…", note: LIBRARY_NOTE },
  { menu: "File", label: "Open Library…", shortcut: "⌘O", note: LIBRARY_NOTE },
  { menu: "File", label: "Open Recent Library", submenu: true, note: LIBRARY_NOTE },
  { menu: "File", label: "Back Up Library…", note: LIBRARY_NOTE },
  { menu: "File", label: "Restore Library from Backup…", note: LIBRARY_NOTE },
  { menu: "File", label: "New Album…", shortcut: "⌘N" },
  { menu: "File", label: "New Folder…", shortcut: "⇧⌘N" },
  { menu: "File", label: "New Smart Album…" },
  { menu: "File", label: "New Smart Album from Filter…", shortcut: "⌥⌘N" },
  { menu: "File", label: "Import Profiles & Presets…", keywords: ["preset", "profile", "lut"] },
  { menu: "File", label: "Export Presets…", keywords: ["preset"] },
  { menu: "File", label: "Import Keywords…" },
  { menu: "File", label: "Export Keywords…" },
  {
    menu: "File",
    label: "Export…",
    keywords: ["download", "save", "jpeg"],
    note: "LightCraft's own Export dialog. ShootPortal's Export button (top bar) is simpler: pick a size, add a watermark, export one or many photos.",
  },
  { menu: "File", label: "Export with Previous", shortcut: "⌥⇧⌘E" },
  { menu: "File", label: "Export with Preset", submenu: true },
  { menu: "File", label: "Automatically Write Changes into XMP", keywords: ["sidecar", "xmp"] },
  { menu: "File", label: "Previews", submenu: true },
  { menu: "File", label: "Print…", shortcut: "⌘P" },
  { menu: "File", label: "Contact Sheet PDF…" },
  { menu: "File", label: "Import Lightroom Catalog…", keywords: ["lightroom", "catalog", "lrcat"], note: LIBRARY_NOTE },
  { menu: "File", label: "Find Missing Photos…", note: LIBRARY_NOTE },
  { menu: "File", label: "Optimize Library", note: LIBRARY_NOTE },
  { menu: "File", label: "Discard Preview Cache", note: LIBRARY_NOTE },

  // Edit
  { menu: "Edit", label: "Undo", shortcut: "⌘Z", command: "edit.undo" },
  { menu: "Edit", label: "Redo", shortcut: "⇧⌘Z", command: "edit.redo" },
  { menu: "Edit", label: "Copy Edit Settings", shortcut: "⌘C", keywords: ["copy adjustments"] },
  { menu: "Edit", label: "Choose Edit Settings to Copy…", shortcut: "⇧⌘C", keywords: ["copy adjustments"] },
  { menu: "Edit", label: "Paste Edit Settings", shortcut: "⌘V", keywords: ["paste adjustments", "sync"] },
  { menu: "Edit", label: "Paste Selected Settings…", shortcut: "⇧⌘V", keywords: ["paste adjustments"] },
  { menu: "Edit", label: "Paste Settings from Previous", shortcut: "⌥⌘V", keywords: ["paste adjustments"] },
  { menu: "Edit", label: "Auto Sync", shortcut: "⌥⇧⌘A", keywords: ["sync", "batch"] },
  { menu: "Edit", label: "Select All", shortcut: "⌘A", command: "library.selectAll" },
  { menu: "Edit", label: "Deselect All", shortcut: "⇧⌘A", command: "library.selectNone" },
  { menu: "Edit", label: "Select Only Active Photo", shortcut: "⇧⌘D", command: "library.selectOnlyActive" },
  { menu: "Edit", label: "Select by", submenu: true },
  { menu: "Edit", label: "Find…", shortcut: "⌘F", command: "view.focusSearch", keywords: ["search photos"] },
  { menu: "Edit", label: "Settings…", shortcut: "⌘,", keywords: ["preferences"] },
  { menu: "Edit", label: "Language", submenu: true },

  // View
  { menu: "View", label: "Photo Grid", shortcut: "G", command: "view.photoGrid", keywords: ["grid", "thumbnails", "library"] },
  { menu: "View", label: "Square Grid", shortcut: "G", command: "view.squareGrid", keywords: ["grid", "thumbnails"] },
  { menu: "View", label: "Grid Info", submenu: true, keywords: ["grid"] },
  { menu: "View", label: "Increase Grid Thumbnail Size", shortcut: "=", command: "view.thumbSizeUp", keywords: ["bigger", "larger"] },
  { menu: "View", label: "Decrease Grid Thumbnail Size", shortcut: "-", command: "view.thumbSizeDown", keywords: ["smaller"] },
  { menu: "View", label: "Detail View", shortcut: "D", command: "view.detail", keywords: ["loupe", "single photo"] },
  { menu: "View", label: "Compare", shortcut: "⇧C", command: "view.compare" },
  { menu: "View", label: "Survey", shortcut: "N", command: "view.survey" },
  { menu: "View", label: "People", command: "view.people", keywords: ["faces"] },
  { menu: "View", label: "My Photos Panel", shortcut: "⇧⌘L", command: "view.leftPanel", keywords: ["left panel", "sidebar"] },
  { menu: "View", label: "Sidebar Sections", submenu: true },
  { menu: "View", label: "Photo Counts", command: "view.photoCounts" },
  { menu: "View", label: "Face Boxes", command: "view.faceBoxes" },
  { menu: "View", label: "Focus Point", shortcut: "⌥F", command: "view.focusPoint" },
  { menu: "View", label: "Zoom to Focus Point", command: "view.zoomToFocus" },
  {
    menu: "View",
    label: "Filmstrip",
    shortcut: "/",
    command: "view.filmstrip",
    note: "Shows or hides LightCraft's own filmstrip. ShootPortal's filmstrip at the bottom of the editor shows your project's photos and their edit status.",
  },
  { menu: "View", label: "Histogram", shortcut: "⇧⌘H", command: "view.histogram" },
  { menu: "View", label: "Navigator", command: "view.navigator" },
  { menu: "View", label: "Cycle Info Overlay", shortcut: "⌘I", command: "view.infoOverlay", keywords: ["metadata", "exif"] },
  { menu: "View", label: "Loupe Overlay", submenu: true, keywords: ["grid overlay", "guides"] },
  { menu: "View", label: "Appearance", submenu: true, keywords: ["theme", "dark", "light"] },
  { menu: "View", label: "Full Screen Preview", shortcut: "F", command: "view.fullScreenPreview" },
  { menu: "View", label: "Lights Out", shortcut: "⇧L", command: "view.lightsOut", keywords: ["dim"] },
  { menu: "View", label: "Enter Full Screen", shortcut: "⇧⌘F", command: "view.enterFullScreen" },
  { menu: "View", label: "Show Original", shortcut: "\\", command: "view.showOriginal", keywords: ["before", "compare"] },
  { menu: "View", label: "Before/After Side by Side", shortcut: "Y", command: "view.beforeAfter", keywords: ["compare"] },
  { menu: "View", label: "Before/After Split", shortcut: "⇧Y", command: "view.beforeAfterSplit", keywords: ["compare"] },
  { menu: "View", label: "Before/After Settings", submenu: true },
  { menu: "View", label: "Zoom In", shortcut: "⌘=", command: "view.zoomIn" },
  { menu: "View", label: "Zoom Out", shortcut: "⌘-", command: "view.zoomOut" },
  { menu: "View", label: "Toggle Zoom", shortcut: "Z" },
  { menu: "View", label: "Zoom to Fit", shortcut: "⌘0", command: "view.zoomFit" },
  { menu: "View", label: "Zoom 100%", shortcut: "⌥⌘0", command: "view.zoom100" },
  { menu: "View", label: "Clipping", shortcut: "J", command: "view.clipping", keywords: ["highlights", "blown", "warning"] },
  { menu: "View", label: "Visualize HDR", command: "view.visualizeHdr" },
  { menu: "View", label: "Soft Proofing", shortcut: "S", command: "view.softProof", keywords: ["print", "color"] },
  { menu: "View", label: "Mask Overlay", shortcut: "O", command: "view.maskOverlay" },
  { menu: "View", label: "All Mask Overlays", shortcut: "⇧⌘O", command: "view.maskOverlayAll" },
  { menu: "View", label: "Cycle Mask Overlay Mode", command: "view.maskOverlayMode" },
  { menu: "View", label: "Cycle Mask Overlay Color", command: "view.maskOverlayColor" },
  { menu: "View", label: "Mask Pins", command: "view.maskPins" },
  { menu: "View", label: "Tool Overlay", submenu: true },
  { menu: "View", label: "Cycle Crop Overlay", shortcut: "⇧O", command: "view.cropOverlay", keywords: ["rule of thirds", "golden"] },
  { menu: "View", label: "Cycle Crop Overlay Orientation", command: "view.cropOverlayOrientation" },
  { menu: "View", label: "Sort", submenu: true, keywords: ["order"] },
  { menu: "View", label: "Stacks", submenu: true },
  { menu: "View", label: "Filter Bar", shortcut: "⇧F", command: "view.filterBar" },
  { menu: "View", label: "Enable Filters", shortcut: "⌘L", command: "library.toggleFilters" },
  { menu: "View", label: "Clear Filters", command: "library.clearFilter" },
  { menu: "View", label: "Refresh View", command: "library.refresh" },
  { menu: "View", label: "Hold View Until Refreshed", command: "library.holdView" },
  { menu: "View", label: "Swap Compare Photos", command: "compare.swap" },
  { menu: "View", label: "Make Candidate the Select", command: "compare.makeSelect" },
  { menu: "View", label: "View Options…", shortcut: "⌘J", command: "view.viewOptions" },
  { menu: "View", label: "Reference View", shortcut: "⇧R", command: "view.reference" },
  { menu: "View", label: "Right Panel", command: "view.rightPanel", keywords: ["edit panel", "sidebar"] },
  { menu: "View", label: "Before/After Top/Bottom", shortcut: "⌥Y", command: "view.beforeAfterTopBottom", keywords: ["compare"] },
  { menu: "View", label: "Before/After Split Top/Bottom", shortcut: "⌥⇧Y", command: "view.beforeAfterSplitTopBottom", keywords: ["compare"] },
  { menu: "View", label: "Visualize Spots", shortcut: "A", command: "view.visualizeSpots", keywords: ["dust", "sensor"] },
  { menu: "View", label: "Choose Layout Image…", command: "view.chooseLayoutImage" },
  { menu: "View", label: "Layout Image", shortcut: "⌥⌘O", command: "view.layoutImage" },
  { menu: "View", label: "Slideshow", shortcut: "⌥⌘↩", command: "view.slideshow" },
  { menu: "View", label: "Slideshow Options", command: "view.slideshowOptions" },

  // Photo
  { menu: "Photo", label: "Add to Album", submenu: true },
  { menu: "Photo", label: "Set Rating", submenu: true, keywords: ["stars"] },
  { menu: "Photo", label: "Set Flag", submenu: true, keywords: ["pick", "reject"] },
  { menu: "Photo", label: "Set Color Label", submenu: true, keywords: ["colour"] },
  { menu: "Photo", label: "Metadata Preset", submenu: true },
  { menu: "Photo", label: "Auto Advance", command: "view.autoAdvance" },
  { menu: "Photo", label: "Rotate Left", shortcut: "⌘[", command: "photo.rotateLeft" },
  { menu: "Photo", label: "Rotate Right", shortcut: "⌘]", command: "photo.rotateRight" },
  { menu: "Photo", label: "Flip Horizontal", command: "photo.flipHorizontal", keywords: ["mirror"] },
  { menu: "Photo", label: "Flip Vertical", command: "photo.flipVertical", keywords: ["mirror"] },
  { menu: "Photo", label: "Create Version", shortcut: "⇧⌘S" },
  { menu: "Photo", label: "Create Virtual Copy", shortcut: "⌘'" },
  { menu: "Photo", label: "Stack", submenu: true, keywords: ["group", "bracket"] },
  {
    menu: "Photo",
    label: "Photo Merge",
    submenu: true,
    keywords: ["hdr", "panorama", "bracket"],
    note: "Photo Merge doesn't run in the web editor. Use ShootPortal's HDR merge instead: select the brackets in the filmstrip (or press Auto-stack), then HDR merge.",
  },
  { menu: "Photo", label: "Auto Settings", shortcut: "⇧A", command: "develop.auto", keywords: ["auto", "automatic", "enhance"] },
  { menu: "Photo", label: "Black & White", shortcut: "V", command: "develop.treatment", keywords: ["monochrome", "grayscale", "b&w"] },
  { menu: "Photo", label: "Reset Edits", shortcut: "⇧⌘R", keywords: ["revert", "original"] },
  { menu: "Photo", label: "Update to Current Process" },
  { menu: "Photo", label: "Create Preset…", shortcut: "⇧⌘P", keywords: ["preset", "save look"] },
  { menu: "Photo", label: "Save Metadata to File", shortcut: "⌘S" },
  { menu: "Photo", label: "Read Metadata from File" },
  { menu: "Photo", label: "Reload from Disk" },
  { menu: "Photo", label: "Read Focus Points" },
  { menu: "Photo", label: "Show in File Manager", shortcut: "⌘R" },
  { menu: "Photo", label: "Show in Folders" },
  { menu: "Photo", label: "Rename Photos…", shortcut: "F2" },
  { menu: "Photo", label: "Edit Capture Time…", keywords: ["date", "time"] },
  { menu: "Photo", label: "Auto-Tag from Tracklog…", keywords: ["gps"] },
  { menu: "Photo", label: "Enable Painting", shortcut: "⌥⌘K" },
  { menu: "Photo", label: "Delete Photo", shortcut: "⌫", note: "Photos are removed in ShootPortal's Media Library, not in the editor." },
  { menu: "Photo", label: "All Metadata…", keywords: ["exif", "info"] },
  { menu: "Photo", label: "Assisted Culling…", keywords: ["cull", "select best"] },
  { menu: "Photo", label: "Copy Metadata", shortcut: "⌥⇧⌘C" },
  { menu: "Photo", label: "Paste Metadata", shortcut: "⌥⇧⌘V" },
  { menu: "Photo", label: "Match Total Exposures", keywords: ["exposure", "consistent"] },
  { menu: "Photo", label: "Find Similar Photos" },
  { menu: "Photo", label: "Convert to DNG" },
  { menu: "Photo", label: "Duplicate" },
  { menu: "Photo", label: "Add to My Photos" },
  { menu: "Photo", label: "Fill Location from GPS" },
  { menu: "Photo", label: "Detect Faces" },
  { menu: "Photo", label: "Edit In", submenu: true },

  // Window
  { menu: "Window", label: "Edit Panel", shortcut: "E", command: "panel.edit", keywords: ["sliders", "adjust"] },
  { menu: "Window", label: "Crop & Rotate", shortcut: "C", command: "panel.crop", keywords: ["crop", "straighten"] },
  { menu: "Window", label: "Remove", shortcut: "H", command: "panel.remove", keywords: ["heal", "spot", "erase", "clone"] },
  { menu: "Window", label: "Masking", shortcut: "M", command: "panel.masking", keywords: ["mask", "sky", "subject"] },
  { menu: "Window", label: "Red Eye", command: "panel.redeye" },
  { menu: "Window", label: "Presets", command: "panel.presets", keywords: ["preset", "look"] },
  { menu: "Window", label: "Versions", shortcut: "⇧V", command: "panel.versions" },
  { menu: "Window", label: "History", keywords: ["undo", "steps"] },
  { menu: "Window", label: "Info", shortcut: "I", command: "panel.info", keywords: ["metadata", "exif"] },
  { menu: "Window", label: "Keywords", shortcut: "K", command: "panel.keywords", keywords: ["tags"] },
  { menu: "Window", label: "Edit Sections", submenu: true },
  { menu: "Window", label: "Tools", submenu: true },
  { menu: "Window", label: "Reset Panel Layout" },
  { menu: "Window", label: "Profile Browser", command: "panel.profiles", keywords: ["profile", "look"] },
  { menu: "Window", label: "Second Window", shortcut: "⌘F11" },

  // Help
  { menu: "Help", label: "What's New", command: "app.whatsNew" },
  { menu: "Help", label: "Keyboard Shortcuts", command: "app.shortcuts", keywords: ["keys", "hotkeys"] },
  { menu: "Help", label: "System Info…", command: "app.systemInfo" },
  { menu: "Help", label: "About LightCraft", command: "app.about" },
];
