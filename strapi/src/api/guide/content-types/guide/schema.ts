export default {
  info: {
    singularName: "guide",
    pluralName: "guides",
    displayName: "Guide",
  },
  options: {
    draftAndPublish: false,
  },
  attributes: {
    title: { type: "string", required: true },
    slug: {
      type: "uid",
      targetField: "title",
      required: true,
    },
    excerpt: { type: "string" },
    content: { type: "richtext" },
    coverImage: {
      type: "media",
      allowedTypes: ["images"],
      multiple: false,
    },
  },
} as const;
