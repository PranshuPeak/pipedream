import app from "../../peakai.app.mjs";

export default {
  key: "peakai-enrich-company",
  name: "Enrich Company",
  description: "Look up firmographic data (industry, headcount, HQ, revenue) for a company by domain. [See the docs](https://docs.thepeakai.com/api/enrich-company)",
  version: "0.0.1",
  type: "action",
  props: {
    app,
    domain: {
      propDefinition: [
        app,
        "domain",
      ],
    },
  },
  async run({ $ }) {
    const response = await this.app.enrichCompany({
      $,
      data: {
        domain: this.domain,
      },
    });

    $.export("$summary", `Enriched data for "${this.domain}"`);
    return response;
  },
};
