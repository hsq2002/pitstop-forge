import { Fragment, Text, Button, useProductContext } from '@forge/ui';

export default function IssuePanel() {
  const context = useProductContext();
  const issueKey = context.platformContext.issueKey;

  return (
    <Fragment>
      <Text>PitStop Playbooks</Text>
      <Text>Issue: {issueKey}</Text>
      <Button text="Run Incident Triage" onClick={() => {}} />
    </Fragment>
  );
}
