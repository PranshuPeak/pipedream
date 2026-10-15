import app from "../../peakai.app.mjs";

export default {
  key: "peakai-enrich-person",
  name: "Enrich Person",
  description: "Get a full profile (name, current role, experience, education, skills) from a public LinkedIn profile URL. [See the docs](https://docs.thepeakai.com/#3-contact-lookup)",
  version: "0.0.1",
  type: "action",
  props: {
    app,
    profileUrl: {
      propDefinition: [
        app,
        "profileUrl",
        ],
    },
  },
  async run({ $ }) {
    const response = await this.app.lookup({
      $,
      params: {
        type: "enrich",
        profile_url: this.profileUrl,
      },
    });

  $.export("$summary", `Enriched profile for "${this.profileUrl}"`);
    return response;
  },
};
