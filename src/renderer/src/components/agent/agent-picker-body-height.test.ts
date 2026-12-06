import { expect, it } from 'vitest'
import { agentPickerBodyHeight, agentPickerWholeRowListHeight } from './AgentPickerAgentRail'

it('ends a row-height list on a whole row within the mock’s list area, and leaves the launch picker as it was', () => {
  const px = agentPickerWholeRowListHeight(32)
  // 4px of group padding, then whole rows, no taller than the mock's 213px list.
  expect((px - 4) % 32).toBe(0)
  expect(px).toBe(196)
  expect(agentPickerBodyHeight(5, true, 82)).toBe('calc(max(17rem, 197px) + 82px)')
})
