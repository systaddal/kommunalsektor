import { defineField, defineType } from "sanity";

export default defineType({
  name: "ssPartnarPage",
  title: "Partnarsida",
  type: "document",
  fields: [
    defineField({ name: "tagline", title: "Taglinje", type: "string", description: "Liten tekst i pillen øvst" }),
    defineField({ name: "overskrift", title: "Overskrift", type: "string" }),
    defineField({ name: "ingress", title: "Ingress", type: "text", rows: 5 }),
  ],
  preview: { prepare: () => ({ title: "Partnarsida" }) },
});
