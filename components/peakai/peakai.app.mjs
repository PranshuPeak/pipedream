import { axios } from "@pipedream/platform";

export default {
    type: "app",
    app: "peakai",
    propDefinitions: {
          profileUrl: {
                  type: "string",
                  label: "LinkedIn Profile URL",
                  description: "A LinkedIn profile URL, e.g. `https://www.linkedin.com/in/janedoe`",
          },
          jobTitles: {
                  type: "string[]",
                  label: "Job Titles",
                  description: "Filter by job title(s), e.g. `Head of Growth`",
                  optional: true,
          },
          locations: {
                  type: "string[]",
                  label: "Locations",
                  description: "Filter by location(s), e.g. `India`",
                  optional: true,
          },
    },
    methods: {
          _baseUrl() {
                  return "https://build.thepeakai.com";
          },
          _headers() {
                  return {
                            Authorization: `Bearer ${this.$auth.api_key}`,
                            "Content-Type": "application/json",
                  };
          },
          async _makeRequest(opts = {}) {
                  const {
                            $ = this, method = "GET", path, ...otherOpts
                  } = opts;
                  return axios($, {
                            method,
                            url: `${this._baseUrl()}${path}`,
                            headers: this._headers(),
                            ...otherOpts,
                  });
          },
          async lookup(args = {}) {
                  return this._makeRequest({
                            method: "POST",
                            path: "/api",
                            ...args,
                  });
          },
          async leadSearch(args = {}) {
                  return this._makeRequest({
                            method: "POST",
                            path: "/api/lead-search",
                            ...args,
                  });
          },
          async companySearch(args = {}) {
                  return this._makeRequest({
                            method: "POST",
                            path: "/api/company-search",
                            ...args,
                  });
          },
    },
};
