// @ts-check
import antfu from '@antfu/eslint-config'

export default antfu({
  typescript: {
    overridesTypeAware: {
      'ts/no-unnecessary-type-assertion': 'error',
    },
  },
})
