export default {
  info: {
    singularName: "bonus-offer",
    pluralName: "bonus-offers",
    displayName: "Bonus Offer",
  },
  options: {
    draftAndPublish: false,
  },
  attributes: {
    name: { type: "string", required: true },
    logo: {
      type: "media",
      allowedTypes: ["images"],
      multiple: false,
    },
    bonusTitle: { type: "string", required: true },
    bonusTerms: { type: "richtext" },
    rating: { type: "decimal" },
    affiliateUrl: { type: "string" },
    isFeatured: { type: "boolean" },
    category: {
      type: "relation",
      relation: "manyToOne",
      target: "api::category.category",
      inversedBy: "bonus_offers",
    },
  },
} as const;
