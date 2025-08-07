export default {
  info: {
    singularName: "category",
    pluralName: "categories",
    displayName: "Category",
  },
  options: {
    draftAndPublish: false,
  },
  attributes: {
    name: {
      type: "string",
      required: true,
    },
    slug: {
      type: "uid",
      targetField: "name",
      required: true,
    },
    bonus_offers: {
      type: "relation",
      relation: "oneToMany",
      target: "api::bonus-offer.bonus-offer",
      mappedBy: "category",
    },
  },
} as const;
