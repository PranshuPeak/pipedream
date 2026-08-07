import app from "../../peakai.app.mjs";

export default {
  key: "peakai-enrich-person",
  name: "Enrich Person",
  description: "Look up verified contact details (email, phone, title) for a person by name and company domain. [See the docs](https://docs.thepeakai.com/api/enrich-person)",
  version: "0.0.1",
  type: "action",
  props: {
    app,
    fullName: {
      propDefinition: [
        app,
        "fullName",
      ],
    },
    domain: {
      propDefinition: [
        app,
        "domain",
      ],
    },
  },
  async run({ $ }) {
    const response = await this.app.enrichPerson({
      $,
      data: {
        full_name: this.fullName,
        domain: this.domain,
      },
    });

    $.export("$summary", `Enriched data for "${this.fullName}"`);
    return response;
  },
};
