import app from '../../peakai.app.mjs';
export default {
key: 'peakai-get-contact',
name: 'Get Contact Info',
description: 'Get a verified phone number, personal email, or work email from a public LinkedIn profile URL.',
version: '0.0.1',
type: 'action',
props: {
app,
profileUrl: { propDefinition: [app, 'profileUrl'] },
contactType: {
type: 'string',
label: 'Contact Type',
description: 'Which type of contact info to look up',
options: ['phone_no', 'email', 'work_email'],
},
},
async run({ $ }) {
const response = await this.app.lookup({
$,
params: { type: this.contactType, profile_url: this.profileUrl },
});
$.export('$summary', 'Looked up contact info for ' + this.profileUrl);
return response;
},
};
