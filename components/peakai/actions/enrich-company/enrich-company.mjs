import app from '../../peakai.app.mjs';
export default {
  key: 'peakai-search-companies',
  name: 'Search Companies',
  description: 'Search PeakAI companies by name, industry, and location. 2 credits per page, 50 results per page.',
  version: '0.0.1',
  type: 'action',
  props: {
    app,
    search: { type: 'string', label: 'Search', description: 'Free text search, e.g. a company name', optional: true },
    locations: { propDefinition: [app, 'locations'] },
    page: { type: 'integer', label: 'Page', description: 'Page number', default: 1 },
  },
  async run({ $ }) {
    const response = await this.app.companySearch({
      $,
      data: { filters: { search: this.search, locations: this.locations }, page: this.page },
    });
    $.export('$summary', 'Found ' + (response && response.total) + ' matching companies');
    return response;
  },
};
