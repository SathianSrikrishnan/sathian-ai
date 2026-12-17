import { describe, expect, it } from 'vitest'

import { CHAT_SUGGESTIONS } from '@/lib/constants'

describe('site-agent suggestion actions', () => {
  const suggestions = CHAT_SUGGESTIONS as readonly unknown[]

  it('leads with trust and on-chain verification questions as question submissions', () => {
    const noTokenCheck = suggestions.find((suggestion) =>
      typeof suggestion === 'object'
      && suggestion !== null
      && 'id' in suggestion
      && suggestion.id === 'no-token-check')
    const onchainProof = suggestions.find((suggestion) =>
      typeof suggestion === 'object'
      && suggestion !== null
      && 'id' in suggestion
      && suggestion.id === 'onchain-proof')

    expect(noTokenCheck).toEqual({
      id: 'no-token-check',
      label: 'Is Tooth Fairy Bank a crypto token?',
      action: 'submit_question',
      message: 'Is Tooth Fairy Bank a crypto token or does it promise APY?',
    })
    expect(onchainProof).toEqual({
      id: 'onchain-proof',
      label: 'Show me real on-chain proof',
      action: 'submit_question',
      message: 'Show me real on-chain Solana proof for Tooth Fairy Bank.',
    })
  })

  it('opens note composition without submitting the suggestion text', () => {
    const leaveNote = suggestions.find((suggestion) =>
      typeof suggestion === 'object'
      && suggestion !== null
      && 'id' in suggestion
      && suggestion.id === 'leave-note')

    expect(leaveNote).toEqual({
      id: 'leave-note',
      label: 'I want to leave Sathian a note',
      action: 'compose_note',
    })
    expect(leaveNote).not.toHaveProperty('message')
  })
})
