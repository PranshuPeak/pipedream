import app from "../../peakai.app.mjs";

export default {
  key: "peakai-search-people",
  name: "Search People",
  description: "Search PeakAI's people database by job title, seniority, and other filters. [See the docs](https://docs.thepeakai.com/api/search-people)",
  version: "0.0.1",
  type: "action",
  props: {
    app,
    jobTitle: {
      propDefinition: [
        app,
        "jobTitle",
      ],
    },
    seniority: {
      propDefinition: [
        app,
        "seniority",
      ],
    },
    domain: {
      propDefinition: [
        app,
        "domain",
      ],
      optional: true,
    },
    maxResults: {
      propDefinition: [
        app,
        "maxResults",
      ],
    },
  },
  async run({ $ }) {
    const response = await this.app.searchPeople({
      $,
      data: {
        job_title: this.jobTitle,
        seniority: this.seniority,
        domain: this.domain,
        max_results: this.maxResults,
      },
    });

    $.export("$summary", `Found ${response?.results?.length ?? 0} matching people`);
    return response;
  },
};
