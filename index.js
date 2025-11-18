import { render } from '@forge/ui';
import api, { route } from '@forge/api';

import IssuePanel from './src/issue-panel.js';
import ProjectPage from './src/project-page.js';
import ConfigPage from './src/config-page.js';

export const runIssuePanel = render(() => IssuePanel());
export const runProjectPage = render(() => ProjectPage());
export const runConfig = render(() => ConfigPage());

// Example webhook/automation handler
export async function runAutomation(request) {
  try {
    const payload = await request.json();
    return { statusCode: 200, body: JSON.stringify({ ok: true, payload }) };
  } catch (e) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: e.message })
    };
  }
}
