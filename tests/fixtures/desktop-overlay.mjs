const base = { tone: "accent", label: null };
export const overlaySnapshots = [
  {
    revision: 1,
    items: [],
    target: null,
    virtual_cursor: null,
    ttl_ms: null,
  },
  {
    revision: 2,
    items: [
      { ...base, kind: "point", id: "point", x: 0, y: 1000 },
      { ...base, kind: "label", id: "label", x: 1, y: 2, text: "Here" },
      { ...base, kind: "box", id: "box", x: 30, y: 40, width: 50, height: 60 },
      {
        ...base,
        kind: "ellipse",
        id: "ellipse",
        x: 1,
        y: 2,
        width: 3,
        height: 4,
      },
      { ...base, kind: "arrow", id: "arrow", x1: 0, y1: 0, x2: 1000, y2: 1000 },
    ],
    target: { mount: "desktop", target_id: null, share_epoch: 0 },
    virtual_cursor: { action: "move", x: 0, y: 1000 },
    ttl_ms: 0,
  },
];
