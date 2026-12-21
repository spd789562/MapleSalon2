import { Show, onMount } from 'solid-js';
import { styled } from 'styled-system/jsx';
import { useTranslate } from '@/context/i18n';

import { useStore } from '@nanostores/solid';

import {
  $latestVersion,
  $latestReleaseUrl,
  $hasNewVersion,
  updateLatestVersion,
} from '@/store/version';

import { Text } from '@/components/ui/text';

export const LatestVersionLink = () => {
  const t = useTranslate();
  const version = useStore($latestVersion);
  const releaseUrl = useStore($latestReleaseUrl);
  const hasNewVersion = useStore($hasNewVersion);

  onMount(() => {
    updateLatestVersion().catch(console.error);
  });

  return (
    <Show when={hasNewVersion()}>
      <Text color="fg.subtle" size="sm" fontWeight="bold">
        {t('setting.newVersion')}:&nbsp;
        <Link
          as="a"
          href={releaseUrl()}
          title={t('setting.goToDownload')}
          target="_blank"
        >
          {version()}
        </Link>
      </Text>
    </Show>
  );
};

const Link = styled(Text, {
  base: {
    color: 'accent.default',
  },
});
