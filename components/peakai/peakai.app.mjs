import { axios } from "@pipedream/platform";

export default {
  type: "app",
  app: "peakai",
  propDefinitions: {
    domain: {
      type: "string",
      label: "Company Domain",
      description: "The company's website domain, e.g. `acme.com`",
    },
    fullName: {
      type: "string",
      label: "Full Name",
      description: "The full name of the person to search or enrich",
    },
    jobTitle: {
      type: "string",
      label: "Job Title",
      description: "Filter by job title, e.g. `VP of Sales`",
      optional: true,
    },
    seniority: {
      type: "string",
      label: "Seniority",
      description: "Filter by seniority level",
      optional: true,
      options: [
        "owner",
        "founder",
        "c_suite",
        "vp",
        "director",
        "manager",
        "senior",
        "entry",
      ],
    },
    maxResults: {
      type: "integer",
      label: "Max Results",
      description: "Maximum number of results to return",
      optional: true,
      default: 10,
    },
  },
  methods: {
    _baseUrl() {
      return "https://api.thepeakai.com/v1";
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
    async enrichPerson(args = {}) {
      return this._makeRequest({
        method: "POST",
        path: "/enrich/person",
        ...args,
      });
    },
    async enrichCompany(args = {}) {
      return this._makeRequest({
        method: "POST",
        path: "/enrich/company",
        ...args,
      });
    },
    async searchPeople(args = {}) {
      return this._makeRequest({
        method: "POST",
        path: "/search/people",
        ...args,
      });
    },
  },
};
