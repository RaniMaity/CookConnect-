export const generalInformationFields = [
  {
    label: "Recipe Title",
    name: "title",
    type: "text",
    placeholder: "e.g. Signature Braised Short Ribs",
  },

  {
    label: "Story & Description",
    name: "description",
    isTextarea: true,
    rows: 5,
    placeholder:
      "Describe the flavors, origin and sensory experience...",
  },

  {
    label: "Prep Time (min)",
    name: "prepTime",
    type: "number",
    placeholder: "20",
  },

  {
    label: "Cook Time (min)",
    name: "cookTime",
    type: "number",
    placeholder: "40",
  },
];