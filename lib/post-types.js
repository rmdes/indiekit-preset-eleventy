import plur from "plur";

/**
 * Get paths and URLs for configured post types
 * @param {Map<string, Partial<IndiekitPostType>>} postTypes - Post type configuration
 * @returns {Record<string, Partial<IndiekitPostType>>} Updated post type configuration
 */
export const getPostTypes = (postTypes) => {
  /**
   * @type {Record<string, Partial<IndiekitPostType>>}
   */
  const presetPostTypes = {};

  for (const [type, postType] of postTypes) {
    // A page has no date and lives under pages/, where the theme's directory
    // data gives it its layout (upstream writes it at the root instead)
    if (type === "page") {
      presetPostTypes[type] = {
        ...postType,
        post: {
          path: "pages/{slug}.md",
          url: "{slug}",
        },
        media: {
          path: "media/pages/{filename}",
        },
      };
      continue;
    }

    const collection = plur(type);

    /* eslint-disable unicorn/no-incorrect-template-string-interpolation */
    presetPostTypes[type] = {
      ...postType,
      post: {
        path: `${collection}/{yyyy}/{MM}/{dd}/{slug}.md`,
        url: `${collection}/{yyyy}/{MM}/{dd}/{slug}`,
      },
      media: {
        path: `media/${collection}/{yyyy}/{MM}/{dd}/{filename}`,
      },
    };
  }

  return presetPostTypes;
};
