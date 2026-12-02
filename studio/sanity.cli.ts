import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '4pl784sf',
    dataset: 'production'
  },
  // El panel queda en https://guaridafoto.sanity.studio
  studioHost: 'guaridafoto',
  deployment: {
    appId: 'cqhgych7ghsej49w7ybvzuye',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: false,
  },
})
