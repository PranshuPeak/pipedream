import app from '../../peakai.app.mjs';
export default {
  key: 'peakai-search-people',
  name: 'Search People',
  description: 'Search PeakAI leads by job title and location. 2 credits per page, 25 results per page.',
  version: '0.0.1',
  type: 'action',
  props: {
    app,
    jobTitles: { propDefinition: [app, 'jobTitles'] },
    locations: { propDefinition: [app, 'locations'] },
    searchName: { type: 'string', label: 'Search Name', description: 'A label for this saved search', optional: true },
    page: { type: 'integer', label: 'Page', description: 'Page number', default: 1 },
  },
  async run({ $ }) {
    const response = await this.app.leadSearch({
      $,
      data: { filters: { jobTitles: this.jobTitles, locations: this.locations }, name: this.searchName, page: this.page },
    });
    $.export('$summary', 'Found ' + (response && response.total) + ' matching people');
    return response;
  },
};
