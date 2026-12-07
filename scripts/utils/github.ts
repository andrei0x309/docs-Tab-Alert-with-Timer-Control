import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const REPOSITORY = {
  username: 'andrei0x309',
  repo: 'Tab-Alert-with-Timer-Control',
};

interface GitHubFileResponse {
  content?: unknown;
  encoding?: unknown;
  message?: unknown;
}

export const createMDHeader = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => `---
title: ${title}
description: ${description}
---

`;

export const base64Decode = (content: string) =>
  Buffer.from(content, 'base64').toString('utf-8');

export const getGithubFile = async ({
  username,
  repo,
  path,
}: {
  username: string;
  repo: string;
  path: string;
}): Promise<string> => {
  const encodedPath = path.split('/').map(encodeURIComponent).join('/');
  const url = `https://api.github.com/repos/${username}/${repo}/contents/${encodedPath}`;

  console.log(url)

  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'tab-alert-docs-changelog-updater',
    },
  });

  if (!response.ok) {
    throw new Error(
      `Could not fetch ${path} from ${username}/${repo}: ${response.status} ${response.statusText}`,
    );
  }

  const file: GitHubFileResponse = await response.json();
  if (file.encoding !== 'base64' || typeof file.content !== 'string') {
    throw new Error(`GitHub returned an unexpected response for ${username}/${repo}/${path}.`);
  }

  return base64Decode(file.content);
};

export const createChangeLog = async () => {
  const content = await getGithubFile({
    ...REPOSITORY,
    path: 'CHANGELOG.md',
  })

  return `${createMDHeader({
    title: 'Changelog',
    description: 'Release information for Tab Alert with Timer Control.',
  })}${content.replace('# Changelog', '')}`;
};

export const writeChangeLog = async () => {
  const changeLog = await createChangeLog();



  const destination = fileURLToPath(
    new URL('../../src/content/docs/changelog/index.md', import.meta.url),
  );
  await writeFile(destination, changeLog, 'utf-8');
};
