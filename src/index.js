import { NetlifyExtension } from '@netlify/sdk';
import { scanDirectory } from './scanner.js';

const extension = new NetlifyExtension();

extension.addBuildEventHandler('onPostBuild', ({ constants, utils }) => {
  const publishDir = constants.PUBLISH_DIR || 'dist';
  const findings = scanDirectory(publishDir);
  const suspects = findings.filter((f) => f.status === 'suspect_truncated');

  if (suspects.length > 0) {
    utils.status.show({
      title: 'AllSwap Address Validator: Suspect truncated crypto address detected',
      summary: `Found ${suspects.length} suspect address(es) in ${publishDir}.`
    });
  } else {
    utils.status.show({
      title: 'AllSwap Address Validator: Passed',
      summary: `Scanned ${publishDir}: ${findings.length} valid crypto address(es), 0 truncated.`
    });
  }
});

export { extension };
